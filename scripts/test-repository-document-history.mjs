import assert from "node:assert/strict";
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { buildDocumentHistory } from "./repository-document-history.mjs";

const run = (root, ...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const commit = (root, message) => {
    run(root, "add", ".");
    run(root, "-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "-m", message);
    return run(root, "rev-parse", "HEAD");
};

test("one history traversal preserves exact blob IDs, merged branches and literal paths", () => {
    const root = mkdtempSync(join(tmpdir(), "iris-history-"));
    try {
        run(root, "init", "-b", "main");
        mkdirSync(join(root, "docs"));
        const path = "docs/한글 [a].md";
        writeFileSync(join(root, path), "# one\r\n");
        writeFileSync(join(root, "README.md"), "# original");
        const first = commit(root, "Initial docs");
        const originalBlob = run(root, "rev-parse", first + ":" + path);
        run(root, "checkout", "-b", "side");
        writeFileSync(join(root, path), "# two\n");
        const side = commit(root, "Update document on merged branch");
        run(root, "checkout", "main");
        writeFileSync(join(root, "README.md"), "# main change");
        commit(root, "Unrelated change");
        run(root, "-c", "user.name=Test", "-c", "user.email=test@example.com", "merge", "--no-ff", "-m", "Merge docs", "side");
        const head = run(root, "rev-parse", "HEAD");
        const result = buildDocumentHistory(root, head, [path, "README.md"]);
        assert.equal(result.complete, true);
        assert.equal(result.commitSha, head);
        const rows = result.histories[path];
        assert.ok(rows.some(row => row.sha === first && row.blobSha === originalBlob));
        assert.ok(rows.some(row => row.sha === side));
        assert.ok(rows.some(row => row.sha === head));
        for (const row of rows) assert.equal(row.blobSha, run(root, "rev-parse", row.sha + ":" + path));
        assert.equal(new Set(rows.map(row => row.sha)).size, rows.length);
        assert.ok(rows.every(row => row.message !== "Unrelated change"));
        run(root, "rm", "--", path);
        const deleted = commit(root, "Delete document");
        mkdirSync(join(root, "docs"), { recursive: true });
        writeFileSync(join(root, path), "# restored\n");
        const restored = commit(root, "Restore document");
        const again = buildDocumentHistory(root, restored, [path]);
        assert.ok(again.histories[path].some(row => row.sha === restored));
        assert.ok(!again.histories[path].some(row => row.sha === deleted));
    } finally { rmSync(root, { recursive: true, force: true }); }
});

test("shallow checkouts report partial history without fetching by default", () => {
    const root = mkdtempSync(join(tmpdir(), "iris-shallow-"));
    try {
        const source = join(root, "source"), copy = join(root, "copy");
        mkdirSync(source);
        run(source, "init", "-b", "main");
        writeFileSync(join(source, "README.md"), "one");
        commit(source, "First");
        writeFileSync(join(source, "README.md"), "two");
        const latest = commit(source, "Second");
        run(root, "clone", "--depth=1", pathToFileURL(source).href, copy);
        const result = buildDocumentHistory(copy, latest, ["README.md"]);
        assert.equal(result.complete, false);
        assert.equal(result.histories["README.md"].length, 1);
        assert.equal(result.histories["README.md"][0].sha, latest);
    } finally { rmSync(root, { recursive: true, force: true }); }
});
