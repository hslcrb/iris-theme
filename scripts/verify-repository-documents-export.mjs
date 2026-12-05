import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { documentFormat, documentHref, commitPattern, digestPattern } from "../lib/repository-documents.mjs";

const output = new URL("../out/", import.meta.url);
const index = readFileSync(new URL("docs/index.html", output), "utf8");
const reader = readFileSync(new URL("docs/read/index.html", output), "utf8");
const catalogue = JSON.parse(readFileSync(new URL("repository-documents/catalogue.json", output), "utf8"));
assert.equal(catalogue.version, 1);
assert.ok(commitPattern.test(catalogue.commitSha));
assert.ok(catalogue.documents.length > 0);
assert.ok(reader.includes("문서 원문과 무결성을 확인하는 중"));
const paths = new Set(), assets = new Set();
for (const doc of catalogue.documents) {
    assert.equal(documentFormat(doc.path), doc.format, "Unexpected document scope: " + doc.path);
    assert.ok(!paths.has(doc.path), "Duplicate path: " + doc.path);
    paths.add(doc.path);
    assert.ok(digestPattern.test(doc.sha256));
    assert.ok(index.includes(documentHref(doc.path).replaceAll("&", "&amp;")), "Missing document card: " + doc.path);
    if (doc.format === "binary") continue;
    const bytes = readFileSync(new URL("repository-documents/" + doc.sha256 + ".txt", output));
    assert.equal(bytes.length, doc.bytes, doc.path);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), doc.sha256, doc.path);
    assets.add(doc.sha256 + ".txt");
}
assert.ok(paths.has("docs/portfolio-development-log.md"), "Canonical journal missing");
assert.ok(![...paths].some(path => path.startsWith("lemonade-skills-main/")));
const names = readdirSync(new URL("repository-documents/", output)).filter(name => name.endsWith(".txt"));
assert.deepEqual(names.sort(), [...assets].sort(), "Unexpected or missing document assets");
console.log("Verified exported repository documents:", paths.size, "paths,", assets.size, "unique text assets.");
