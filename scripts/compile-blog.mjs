import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Marked } from "marked";
import he from "he";
import sharp from "sharp";

export const GENERATED_MARKER = "// Generated from content/posts by scripts/compile-blog.mjs. Do not edit.";
const reserved = new Set(["development", "docs", "third-portfolio", "old-third-portfolio", "portfolio-shows", "pres-2", "api", "not-found", "error", "global-error", "favicon", "robots", "sitemap", "images", "fonts"]);
const fail = (file, message) => { throw new Error(`[BLOG] ${file}: ${message}`); };
const literal = value => JSON.stringify(value).replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029");

// Decode Markdown entities once, then use a string expression so text can
// never become JSX or executable code. Code and escaped punctuation stay literal.
const text = value => `{${literal(he.decode(String(value)))}}`;
const attribute = value => he.decode(value, { isAttributeValue: true });

function scalar(source, file, key) {
    const value = source.trim();
    if (value.startsWith('"')) {
        try { const parsed = JSON.parse(value); if (typeof parsed === "string") return parsed; } catch { /* Report the authored key below. */ }
        fail(file, `invalid quoted ${key}; use a JSON quoted string`);
    }
    if (value.startsWith("'")) {
        if (!/^'(?:[^']|'')*'$/.test(value)) fail(file, `invalid single-quoted ${key}`);
        return value.slice(1, -1).replaceAll("''", "'");
    }
    if (/^[\[\]{|>]/.test(value)) fail(file, `${key} must be a single-line string`);
    return value;
}

function parsePost(source, slug, file) {
    const match = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/.exec(source.replace(/^\uFEFF/, "").replaceAll("\r\n", "\n"));
    if (!match) fail(file, "begin with --- frontmatter containing title, date and description");
    const fields = {};
    for (const line of match[1].split("\n")) {
        if (!line.trim() || line.trimStart().startsWith("#")) continue;
        const field = /^([a-z]+):\s*(.*)$/.exec(line);
        if (!field || !["title", "date", "description", "lang"].includes(field[1])) fail(file, `unsupported frontmatter line: ${line}`);
        if (Object.hasOwn(fields, field[1])) fail(file, `duplicate ${field[1]}`);
        fields[field[1]] = scalar(field[2], file, field[1]);
    }
    for (const key of ["title", "date", "description"]) {
        if (!fields[key]?.trim() || /[\x00-\x1f\x7f]/.test(fields[key])) fail(file, `${key} must be nonempty plain text on one line`);
        fields[key] = fields[key].trim();
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date) || !Number.isFinite(Date.parse(fields.date)) || new Date(fields.date).toISOString().slice(0, 10) !== fields.date) fail(file, "date must be a valid YYYY-MM-DD date");
    const lang = fields.lang ?? "ko";
    if (!["en", "ko"].includes(lang)) fail(file, "lang must be en or ko");
    if (!match[2].trim()) fail(file, "the Markdown body is empty");
    return { post: { slug, title: fields.title, date: fields.date, description: fields.description, lang, headings: [] }, markdown: match[2] };
}

function destination(value, file, image = false) {
    const href = attribute(value).trim();
    if (!href || /[\x00-\x20\x7f\\]/.test(href) || href.startsWith("//")) fail(file, `unsupported ${image ? "image" : "link"} URL: ${value}`);
    let url;
    try { url = new URL(href, "https://blog.invalid/"); } catch { fail(file, `invalid URL: ${value}`); }
    const allowed = image ? ["https:", "http:"] : ["https:", "http:", "mailto:", "tel:"];
    if (!allowed.includes(url.protocol)) fail(file, `unsafe URL protocol: ${value}`);
    if (href.startsWith("#")) return href;
    return url.origin === "https://blog.invalid" ? `${url.pathname}${url.search}${url.hash}` : href;
}

function walkTokens(tokens, visit) {
    for (const token of tokens) {
        visit(token);
        if (token.tokens) walkTokens(token.tokens, visit);
        if (token.items) for (const item of token.items) walkTokens(item.tokens, visit);
        if (token.type === "table") for (const cell of [...token.header, ...token.rows.flat()]) walkTokens(cell.tokens, visit);
    }
}

async function renderMarkdown(markdown, post, root, file) {
    const tokens = new Marked({ gfm: true }).lexer(markdown);
    const imageSources = new Map();
    walkTokens(tokens, token => {
        if (token.type === "html") fail(file, "raw HTML is not supported; use Markdown");
        if (token.type === "heading" && token.depth === 1) fail(file, "the page title comes from frontmatter; start body headings at ##");
        if (token.type === "link") destination(token.href, file);
        if (token.type === "image") imageSources.set(token.href, destination(token.href, file, true));
    });
    const images = new Map();
    for (const [original, src] of imageSources) {
        if (!src.startsWith("/")) { images.set(original, { src }); continue; }
        const pathname = decodeURIComponent(src.split(/[?#]/)[0]);
        if (!pathname.startsWith("/images/posts/")) fail(file, "local post images must be inside public/images/posts/");
        const publicRoot = resolve(root, "public");
        const imageRoot = resolve(publicRoot, "images", "posts");
        const imagePath = resolve(publicRoot, `.${pathname}`);
        if (!imagePath.startsWith(imageRoot + sep)) fail(file, "local post images must be inside public/images/posts/");
        if (!existsSync(imagePath) || !lstatSync(imagePath).isFile()) fail(file, `missing local image: ${src}`);
        const realImage = realpathSync(imagePath);
        if (!realImage.startsWith(realpathSync(imageRoot) + sep)) fail(file, `image escapes public/images/posts/: ${src}`);
        let dimensions;
        try { dimensions = (await sharp(imagePath).metadata()).autoOrient; } catch { fail(file, `cannot read image dimensions: ${src}`); }
        if (!dimensions?.width || !dimensions?.height) fail(file, `missing image dimensions: ${src}`);
        images.set(original, { src, width: dimensions.width, height: dimensions.height });
    }
    const ids = new Set(["top", "post-title", "post-body"]);
    const plain = items => items.map(token => token.tokens ? plain(token.tokens)
        : token.type === "codespan" || token.type === "escape" ? token.text
            : he.decode(token.text ?? (token.type === "br" ? " " : ""))).join("");
    const render = items => items.map(token => {
        const children = () => render(token.tokens ?? []);
        switch (token.type) {
            case "space": return "";
            // Marked 18 emits a checkbox token as well as item.task. The list
            // renderer owns the accessible input, including its language.
            case "checkbox": return "";
            case "text": return token.tokens ? children() : text(token.text);
            case "escape": return `{${literal(token.text)}}`;
            case "paragraph": return `<p>${children()}</p>`;
            case "heading": {
                const title = plain(token.tokens);
                const base = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";
                let id = base, suffix = 2;
                while (ids.has(id)) id = `${base}-${suffix++}`;
                ids.add(id);
                post.headings.push({ id, text: title });
                return `<h${token.depth} id={${literal(id)}}>${children()}</h${token.depth}>`;
            }
            case "strong": return `<strong>${children()}</strong>`;
            case "em": return `<em>${children()}</em>`;
            case "del": return `<del>${children()}</del>`;
            case "codespan": return `<code>{${literal(token.text)}}</code>`;
            case "code": return `<pre><code${token.lang ? ` className={${literal("language-" + token.lang.split(/\s/)[0])}}` : ""}>{${literal(token.text)}}</code></pre>`;
            case "blockquote": return `<blockquote>${children()}</blockquote>`;
            case "br": return "<br />";
            case "hr": return "<hr />";
            case "link": return `<a href={${literal(destination(token.href, file))}}${token.title ? ` title={${literal(attribute(token.title))}}` : ""}>${children()}</a>`;
            case "image": {
                const image = images.get(token.href);
                return `<img src={${literal(image.src)}} alt={${literal(attribute(token.text))}}${token.title ? ` title={${literal(attribute(token.title))}}` : ""}${image.width ? ` width={${image.width}} height={${image.height}}` : ""} loading="lazy" />`;
            }
            case "list": {
                const tag = token.ordered ? "ol" : "ul";
                const taskList = token.items.some(item => item.task);
                return `<${tag}${token.ordered && token.start !== 1 ? ` start={${token.start}}` : ""}${taskList ? ' className="blog-task-list"' : ""}>${token.items.map(item => `<li${item.task ? ' className="blog-task-item"' : ""}>${item.task ? `<input type="checkbox" checked={${Boolean(item.checked)}} disabled aria-label={${literal(post.lang === "ko" ? (item.checked ? "완료" : "미완료") : (item.checked ? "Complete" : "Incomplete"))}} />` : ""}${render(item.tokens)}</li>`).join("")}</${tag}>`;
            }
            case "table": {
                const cell = (value, tag, index) => `<${tag}${tag === "th" ? ' scope="col"' : ""}${token.align[index] ? ` style={{textAlign:${literal(token.align[index])}}}` : ""}>${render(value.tokens)}</${tag}>`;
                return `<div className="blog-table-scroll" role="region" aria-label={${literal(post.lang === "ko" ? "본문 표" : "Article table")}} tabIndex={0}><table><thead><tr>${token.header.map((value, i) => cell(value, "th", i)).join("")}</tr></thead><tbody>${token.rows.map(row => `<tr>${row.map((value, i) => cell(value, "td", i)).join("")}</tr>`).join("")}</tbody></table></div>`;
            }
            default: fail(file, `unsupported Markdown token: ${token.type}`);
        }
    }).join("");
    return { jsx: render(tokens), hasImages: imageSources.size > 0 };
}

function authoredRootRoutes(app, output) {
    const result = new Set();
    function visit(directory, segments = []) {
        if (!existsSync(directory)) return;
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
            const path = join(directory, entry.name);
            if (path === output || entry.name.startsWith("_")) continue;
            if (entry.isDirectory()) visit(path, entry.name.startsWith("(") ? segments : [...segments, entry.name]);
            else if (/^page\.(?:[jt]sx?|mdx)$/.test(entry.name) && segments.length === 1) result.add(segments[0].toLowerCase());
        }
    }
    visit(app);
    return result;
}

function ownedOutputs(output) {
    if (!existsSync(output)) return [];
    if (lstatSync(output).isSymbolicLink()) throw new Error("[BLOG] generated directory must not be a symbolic link");
    const pages = [];
    for (const entry of readdirSync(output, { withFileTypes: true })) {
        const directory = join(output, entry.name);
        if (!entry.isDirectory() || entry.isSymbolicLink()) throw new Error(`[BLOG] refusing to replace handwritten output: ${directory}`);
        const contents = readdirSync(directory);
        const page = join(directory, "page.tsx");
        if (contents.length !== 1 || contents[0] !== "page.tsx" || lstatSync(page).isSymbolicLink() || !readFileSync(page, "utf8").startsWith(GENERATED_MARKER + "\n")) throw new Error(`[BLOG] refusing to replace handwritten output: ${directory}`);
        pages.push({ slug: entry.name, page, directory });
    }
    return pages;
}

export async function compileBlog({ root = fileURLToPath(new URL("../", import.meta.url)) } = {}) {
    root = resolve(root);
    const source = join(root, "content", "posts");
    const output = join(root, "app", "(generated-posts)");
    const artifact = join(root, "artifacts", "blog-posts.json");
    const previous = ownedOutputs(output);
    const authored = authoredRootRoutes(join(root, "app"), output);
    const seen = new Set();
    const prepared = [];
    const files = existsSync(source) ? readdirSync(source, { withFileTypes: true }).filter(entry => entry.isFile() && /\.md$/i.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name, "en")) : [];
    for (const file of files) {
        const slug = file.name.slice(0, -3);
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(file.name, "filename must use lowercase words separated by hyphens");
        if (seen.has(slug) || reserved.has(slug) || authored.has(slug)) fail(file.name, `duplicate or reserved route: /${slug}/`);
        seen.add(slug);
        const { post, markdown } = parsePost(readFileSync(join(source, file.name), "utf8"), slug, file.name);
        const { jsx: body, hasImages } = await renderMarkdown(markdown, post, root, file.name);
        const imageRule = hasImages ? "/* eslint-disable @next/next/no-img-element -- Authored Markdown images use static HTML. */\n" : "";
        const page = `${GENERATED_MARKER}\n${imageRule}import type { Metadata } from "next";\nimport BlogPost from "@/components/blog-post";\n\nconst post = ${JSON.stringify(post, null, 2)} as const;\n\nexport const metadata: Metadata = { title: post.title, description: post.description, alternates: { canonical: ${literal(`/${slug}/`)} }, openGraph: { title: post.title, description: post.description, type: "article", locale: ${literal(post.lang === "ko" ? "ko_KR" : "en_US")}, publishedTime: post.date } };\n\nexport default function Page() {\n    return <BlogPost post={post}>\n${body}\n    </BlogPost>;\n}\n`;
        prepared.push({ post, page });
    }
    prepared.sort((a, b) => b.post.date.localeCompare(a.post.date) || a.post.slug.localeCompare(b.post.slug, "en"));
    // Validate every source and every existing output before the first write.
    for (const item of prepared) {
        const directory = join(output, item.post.slug);
        mkdirSync(directory, { recursive: true });
        writeFileSync(join(directory, "page.tsx"), item.page);
    }
    for (const item of previous) {
        if (seen.has(item.slug)) continue;
        const absolute = resolve(item.directory);
        if (relative(output, absolute).includes(sep) || !absolute.startsWith(resolve(output) + sep)) throw new Error("[BLOG] stale output escaped the generated directory");
        rmSync(item.page);
        rmdirSync(item.directory);
    }
    mkdirSync(dirname(artifact), { recursive: true });
    const posts = prepared.map(item => item.post);
    writeFileSync(artifact, JSON.stringify(posts, null, 2) + "\n");
    return posts;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    const posts = await compileBlog();
    console.log(`Compiled ${posts.length} Markdown post(s) into static TSX routes.`);
}
