import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import vm from "node:vm";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import sharp from "sharp";
import { compileBlog, GENERATED_MARKER } from "./compile-blog.mjs";

function fixture(t) {
    const root = mkdtempSync(join(tmpdir(), "iris-blog-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const put = (path, contents) => { const file = join(root, path); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, contents); return file; };
    const post = (slug, body = "본문입니다.", fields = "") => put(`content/posts/${slug}.md`, `---\ntitle: '글의 제목'\ndate: 2026-12-12\ndescription: 글의 설명입니다.\n${fields}---\n\n${body}\n`);
    const page = slug => readFileSync(join(root, "app", "(generated-posts)", slug, "page.tsx"), "utf8");
    return { root, put, post, page };
}

function render(source) {
    const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true }, fileName: "page.tsx", reportDiagnostics: true });
    assert.deepEqual(compiled.diagnostics, []);
    const exports = {};
    vm.runInNewContext(compiled.outputText, {
        exports, React,
        require: name => {
            assert.equal(name, "@/components/blog-post");
            return { __esModule: true, default: ({ children, post }) => React.createElement("div", { id: "top" },
                React.createElement("h1", { id: "post-title" }, post.title),
                React.createElement("nav", null, post.headings.map(heading => React.createElement("a", { key: heading.id, href: `#${heading.id}` }, heading.text))),
                React.createElement("article", { id: "post-body", lang: post.lang }, children)) };
        },
    });
    return renderToStaticMarkup(React.createElement(exports.default));
}

test("an empty source creates an empty manifest without publishing a sample post", async t => {
    const { root } = fixture(t);
    assert.deepEqual(await compileBlog({ root }), []);
    assert.equal(readFileSync(join(root, "artifacts/blog-posts.json"), "utf8"), "[]\n");
    assert.equal(existsSync(join(root, "app/(generated-posts)")), false);
});

test("Markdown becomes actual JSX with Korean text, nested lists, tasks, tables and unique heading targets", async t => {
    const { root, post, page } = fixture(t);
    post("first", "## 첫 문단\n\n**굵게** *기울임* ~~취소~~ `literal`\n\n- [x] 완료\n- [ ] 할 일\n  - 안쪽 항목\n\n3. 셋\n4. 넷\n\n> 인용문\n\n| 항목 | 값 |\n| :--- | ---: |\n| **본문** | 2 |\n\n---\n\n## 첫 문단\n\n[다른 글](/another/)  \n다음 줄");
    const posts = await compileBlog({ root });
    assert.equal(posts[0].lang, "ko");
    assert.deepEqual(posts[0].headings, [{ id: "첫-문단", text: "첫 문단" }, { id: "첫-문단-2", text: "첫 문단" }]);
    const source = page("first");
    assert.ok(source.startsWith(GENERATED_MARKER));
    assert.match(source, /<BlogPost post=\{post\}>/);
    assert.doesNotMatch(source, /dangerouslySetInnerHTML/);
    const html = render(source);
    for (const fragment of ['lang="ko"', '<h2 id="첫-문단">첫 문단</h2>', '<h2 id="첫-문단-2">첫 문단</h2>', "<strong>굵게</strong>", "<em>기울임</em>", "<del>취소</del>", "<blockquote>", '<ol start="3">', "<ul>", 'type="checkbox"', 'checked=""', '<th scope="col" style="text-align:left">', 'href="/another/"', "<br/>", "<hr/>"]) assert.ok(html.includes(fragment), fragment);
});

test("braces, code and quoted frontmatter stay inert through TSX compilation and server rendering", async t => {
    const { root, put, page } = fixture(t);
    put("content/posts/escaping.md", [
        "---", `title: ${JSON.stringify('A "quoted" title')}`, 'date: "2026-12-12"',
        "description: 'It''s a test'", "lang: en", "---", "", "## A &amp; B", "",
        "{globalThis.hacked = true} &amp; \\<literal\\>", "", "```tsx",
        '</code><script>alert("x")</script>', 'const x = { value: "&amp;" };', "```",
    ].join("\n"));
    const posts = await compileBlog({ root });
    assert.equal(posts[0].description, "It's a test");
    assert.deepEqual(posts[0].headings, [{ id: "a-b", text: "A & B" }]);
    const html = render(page("escaping"));
    assert.ok(html.includes("{globalThis.hacked = true}"));
    assert.ok(html.includes("A &amp; B"));
    assert.ok(html.includes("&lt;literal&gt;"));
    assert.ok(html.includes("&lt;script&gt;"));
    assert.ok(html.includes("&amp;amp;"));
    assert.ok(!html.includes("<script>"));
});

test("metadata failures stop generation before modifying the existing pages or manifest", async t => {
    const { root, post, put, page } = fixture(t);
    post("good");
    await compileBlog({ root });
    const original = page("good");
    const cases = [
        ["title: X\ndate: 2026-02-30\ndescription: X", /valid YYYY-MM-DD/],
        ["title: X\ndate: 2026-12-12", /description/],
        ["title: X\ntitle: Y\ndate: 2026-12-12\ndescription: X", /duplicate title/],
        ["title: X\ndate: 2026-12-12\ndescription: X\nlang: fr", /lang must/],
        ['title: "unclosed\ndate: 2026-12-12\ndescription: X', /invalid quoted title/],
    ];
    for (const [fields, error] of cases) {
        put("content/posts/bad.md", `---\n${fields}\n---\nBody`);
        await assert.rejects(compileBlog({ root }), error);
        assert.equal(page("good"), original);
        assert.equal(JSON.parse(readFileSync(join(root, "artifacts/blog-posts.json"), "utf8")).length, 1);
    }
});

test("raw HTML, page-title headings and dangerous URL schemes are rejected", async t => {
    const { root, post } = fixture(t);
    for (const body of ["<script>alert(1)</script>", "# Duplicate title", "[run](javascript:alert%281%29)", "[run](javascript&#x3a;alert%281%29)", "[run](data:text/html,bad)", "![bad](data:image/svg+xml,bad)", "[bad](//example.com)"]) {
        post("unsafe", body);
        await assert.rejects(compileBlog({ root }), /\[BLOG\]/, body);
        assert.equal(existsSync(join(root, "app/(generated-posts)/unsafe/page.tsx")), false);
    }
});

test("local images are checked against public assets and reserve real dimensions", async t => {
    const { root, post, put, page } = fixture(t);
    const image = await sharp({ create: { width: 37, height: 19, channels: 3, background: "white" } }).png().toBuffer();
    put("public/images/posts/actual.png", image);
    post("image", "![실제 그림](images/posts/actual.png)");
    await compileBlog({ root });
    const html = render(page("image"));
    assert.match(html, /src="\/images\/posts\/actual.png"/);
    assert.match(html, /width="37" height="19"/);
    assert.match(html, /alt="실제 그림"/);
    post("image", "![missing](/images/posts/missing.png)");
    await assert.rejects(compileBlog({ root }), /missing local image/);
    post("image", "![outside](../../private.png)");
    await assert.rejects(compileBlog({ root }), /inside public\/images\/posts/);
});

test("posts sort deterministically, renames remove only marked stale pages, and deletions empty the manifest", async t => {
    const { root, post, put } = fixture(t);
    post("zulu");
    post("alpha");
    put("content/posts/older.md", "---\ntitle: Old\ndate: 2025-12-12\ndescription: Earlier\n---\nEarlier.");
    assert.deepEqual((await compileBlog({ root })).map(post => post.slug), ["alpha", "zulu", "older"]);
    rmSync(join(root, "content/posts/zulu.md"));
    post("renamed");
    await compileBlog({ root });
    assert.equal(existsSync(join(root, "app/(generated-posts)/zulu")), false);
    for (const slug of ["alpha", "older", "renamed"]) rmSync(join(root, `content/posts/${slug}.md`));
    assert.deepEqual(await compileBlog({ root }), []);
    assert.equal(existsSync(join(root, "app/(generated-posts)/renamed")), false);
});

test("reserved slugs and handwritten routes cannot be overwritten or cleaned up", async t => {
    const { root, post, put } = fixture(t);
    for (const slug of ["development", "docs", "third-portfolio", "api", "not-found", "Uppercase", "_private"]) {
        const source = post(slug);
        await assert.rejects(compileBlog({ root }), /filename|reserved/);
        rmSync(source);
    }
    post("existing");
    const handwritten = put("app/(authored)/existing/page.tsx", "export default function Page() { return null; }");
    await assert.rejects(compileBlog({ root }), /reserved route/);
    assert.equal(readFileSync(handwritten, "utf8"), "export default function Page() { return null; }");
    rmSync(join(root, "content/posts/existing.md"));
    const target = put("app/(generated-posts)/manual/page.tsx", "// Authored by a person\n");
    await assert.rejects(compileBlog({ root }), /handwritten output/);
    assert.equal(readFileSync(target, "utf8"), "// Authored by a person\n");
});

test("body headings avoid wrapper IDs and preserve entity text in the contents and attributes", async t => {
    const { root, post, page } = fixture(t);
    post("entities", [
        "## Top", "## Post title", "## Post body", "## A &copy; &amp; &#xAC00;", "",
        '[link](https://example.com/ "A &copy; &amp; &#169;")', "",
        '![A &copy; &amp; &#169;](https://example.com/image.png "A &copy; &amp; &#169;")', "",
        "## `&copy;`", "", "`&copy;` and \\&copy;",
    ].join("\n"));
    const posts = await compileBlog({ root });
    assert.deepEqual(posts[0].headings.map(heading => heading.id), ["top-2", "post-title-2", "post-body-2", "a-가", "copy"]);
    assert.equal(posts[0].headings[3].text, "A © & 가");
    assert.equal(posts[0].headings[4].text, "&copy;");
    const html = render(page("entities"));
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size);
    assert.ok(html.includes('<a href="#a-가">A © &amp; 가</a>'));
    assert.ok(html.includes('<h2 id="a-가">A © &amp; 가</h2>'));
    assert.ok(html.includes('title="A © &amp; ©"'));
    assert.ok(html.includes('alt="A © &amp; ©"'));
    assert.ok(html.includes("<code>&amp;copy;</code> and &amp;copy;"));
});

test("inline formatting preserves adjacent punctuation and word fragments", async t => {
    const { root, post, page } = fixture(t);
    post("punctuation", "**bold**, pre*fix*, [link](/target/). **붙인**말.");
    await compileBlog({ root });
    const html = render(page("punctuation"));
    assert.ok(html.includes('<p><strong>bold</strong>, pre<em>fix</em>, <a href="/target/">link</a>. <strong>붙인</strong>말.</p>'));
});

test("generated English and Korean routes pass semantic TypeScript checks", async t => {
    const { root, post, put, page } = fixture(t);
    post("english", "## Heading\n\nText.", "lang: en\n");
    post("korean", "## 제목\n\n본문입니다.");
    await compileBlog({ root });
    const declarations = put("compiler-contract.d.ts", [
        'declare module "next" { export interface Metadata { title: string; description: string; alternates: { canonical: string }; openGraph: { title: string; description: string; type: "article"; locale: "en_US" | "ko_KR"; publishedTime: string } } }',
        'declare module "@/components/blog-post" { export default function BlogPost(props: { post: { slug: string; title: string; date: string; description: string; lang: "en" | "ko"; headings: readonly { id: string; text: string }[] }; children?: unknown }): JSX.Element; }',
        "declare const React: { createElement: (...args: unknown[]) => JSX.Element };",
        "declare namespace JSX { interface Element {} interface IntrinsicElements { [name: string]: unknown } }",
    ].join("\n"));
    const files = ["english", "korean"].map(slug => join(root, "app", "(generated-posts)", slug, "page.tsx"));
    const program = ts.createProgram([...files, declarations], {
        noEmit: true, strict: true, skipLibCheck: true, types: [], target: ts.ScriptTarget.ES2020,
        module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.React,
    });
    const diagnostics = ts.getPreEmitDiagnostics(program);
    assert.deepEqual(diagnostics.map(diagnostic => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")), []);
    assert.match(page("english"), /locale: "en_US"/);
    assert.match(page("korean"), /locale: "ko_KR"/);
    assert.doesNotMatch(page("english"), /eslint-disable/);
    post("english", '![Photo](https://example.com/photo.png)', "lang: en\n");
    await compileBlog({ root });
    assert.match(page("english"), /eslint-disable @next\/next\/no-img-element/);
});
