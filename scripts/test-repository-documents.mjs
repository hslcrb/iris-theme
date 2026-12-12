import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { documentFormat, documentTitle, documentHref, documentLink, sourceLinks } from "../lib/repository-documents.mjs";
import { prepareRepositoryDocuments } from "./prepare-repository-documents.mjs";

const ref = "a".repeat(40);

test("document formats, headings, encoded paths and unsafe links", () => {
    assert.equal(documentFormat("docs/README.MD"), "markdown");
    assert.equal(documentFormat("LICENSE"), "text");
    assert.equal(documentFormat("data.csv"), "text");
    assert.equal(documentFormat("a.pdf"), "binary");
    assert.equal(documentFormat("app/page.tsx"), null);
    assert.equal(documentFormat("lemonade-skills-main/nested/README.md"), null);
    assert.equal(documentFormat("lemonade-skills-main/nested/data.csv"), null);
    assert.equal(documentTitle("<!-- note -->\n~~~md\n# Fake\n~~~\n# 실제 제목 ##", "a.md"), "실제 제목");
    assert.equal(documentTitle("Title\n=====\n", "a.md"), "Title");
    assert.equal(documentTitle("", "docs/a.md"), "a.md");
    const path = "docs/한 글#?.md";
    assert.equal(new URL(documentHref(path, ref), "https://example.com").searchParams.get("doc"), path);
    assert.match(sourceLinks(path, ref).raw, /%23%3F\.md$/);
    assert.throws(() => sourceLinks(path, "../main"));
    const known = new Set(["docs/b.md"]);
    assert.equal(documentLink("b.md#section", "docs/a.md", ref, known, ref), documentHref("docs/b.md", ref, "#section"));
    assert.equal(documentLink("javascript:alert(1)", "docs/a.md", ref, known), null);
    assert.equal(documentLink("data:text/html,x", "docs/a.md", ref, known), null);
    assert.equal(documentLink("//tracker.example/a.png", "docs/a.md", ref, known, "", true), null);
    assert.match(documentLink("../public/image.png", "docs/a.md", ref, known, "", true), /^https:\/\/raw\.githubusercontent\.com\/hslcrb\/iris-theme\//);
});

test("tracked-only catalogue, byte-exact digest, deduplication and stale asset cleanup", () => {
    const root = mkdtempSync(join(tmpdir(), "iris-docs-"));
    const git = (...args) => execFileSync("git", args, { cwd: root, stdio: "ignore" });
    try {
        git("init");
        mkdirSync(join(root, "docs"));
        mkdirSync(join(root, "lemonade-skills-main"));
        writeFileSync(join(root, "lemonade-skills-main/README.md"), "# Skills not documents");
        const original = Buffer.from("# 한글\r\nbody\r\n", "utf8");
        writeFileSync(join(root, "docs", "a.md"), original);
        writeFileSync(join(root, "docs", "copy.md"), original);
        writeFileSync(join(root, "docs", "untracked.md"), "# not public");
        writeFileSync(join(root, "LICENSE"), "test license");
        git("add", "docs/a.md", "docs/copy.md", "LICENSE", "lemonade-skills-main/README.md");
        git("-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "-m", "Fixture");
        writeFileSync(join(root, "docs/a.md"), "# Worktree changes must not enter the pinned snapshot");
        const first = prepareRepositoryDocuments(root);
        assert.match(first.commitSha, /^[a-f0-9]{40}$/);
        assert.ok(!Object.hasOwn(first, "ref"));
        assert.deepEqual(first.documents.map(x => x.path), ["LICENSE", "docs/a.md", "docs/copy.md"]);
        const digest = createHash("sha256").update(original).digest("hex");
        const output = join(root, "public/repository-documents");
        assert.equal(first.documents[1].sha256, digest);
        assert.deepEqual(readFileSync(join(output, digest + ".txt")), original);
        assert.equal(readdirSync(output).filter(x => x.endsWith(".txt")).length, 2);
        const firstHistory = JSON.parse(readFileSync(join(output, "history-" + first.commitSha + ".json"), "utf8"));
        assert.equal(firstHistory.commitSha, first.commitSha);
        assert.deepEqual(Object.keys(firstHistory.histories).sort(), first.documents.map(doc => doc.path).sort());
        assert.equal(firstHistory.histories["docs/a.md"][0].blobSha, createHash("sha1").update("blob " + original.length + "\0").update(original).digest("hex"));
        git("rm", "-f", "docs/a.md", "docs/copy.md");
        git("-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "-m", "Remove fixtures");
        const second = prepareRepositoryDocuments(root);
        assert.equal(second.documents.length, 1);
        assert.notEqual(first.commitSha, second.commitSha);
        assert.equal(readdirSync(output).filter(x => x.endsWith(".txt")).length, 1);
        assert.deepEqual(readdirSync(output).filter(x => x.startsWith("history-")), ["history-" + second.commitSha + ".json"]);
        assert.deepEqual(JSON.parse(readFileSync(join(output, "catalogue.json"), "utf8")), second);
    } finally { rmSync(root, { recursive: true, force: true }); }
});
