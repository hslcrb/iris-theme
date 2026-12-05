import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { commitPattern, digestPattern, documentFormat, documentTitle } from "../lib/repository-documents.mjs";

const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const git = (root, args, options = {}) => execFileSync("git", args, { cwd: root, maxBuffer: 64 * 1024 * 1024, ...options });
const assetDirectory = "public/repository-documents";

export function prepareRepositoryDocuments(root = process.cwd()) {
    const ref = git(root, ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
    if (!commitPattern.test(ref)) throw new Error("Repository documents require a valid Git checkout.");
    // Pin both the paths and their bytes to the same commit, including in
    // shallow clones. Ignore symlinks, untracked work and the skill package.
    const entries = git(root, ["ls-tree", "-r", "-z", "--full-tree", ref], { encoding: "utf8" }).split("\0").filter(Boolean).map(row => {
        const tab = row.indexOf("\t");
        const [mode, type, oid] = row.slice(0, tab).split(" ");
        return { mode, type, oid, path: row.slice(tab + 1) };
    });
    if (entries.some(entry => entry.path.startsWith(assetDirectory + "/"))) throw new Error("Generated document assets must not be tracked.");
    const docs = entries.filter(entry => /^100(?:644|755)$/.test(entry.mode) && entry.type === "blob" && documentFormat(entry.path))
        .sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
    if (!docs.length) throw new Error("No tracked repository documents found.");
    const oids = [...new Set(docs.map(entry => entry.oid))];
    // One batched Git read instead of one process/API request per file.
    const batch = git(root, ["cat-file", "--batch"], { input: oids.join("\n") + "\n" });
    const content = new Map();
    let offset = 0;
    for (const oid of oids) {
        const end = batch.indexOf(10, offset);
        const [actual, type, length] = batch.subarray(offset, end).toString("ascii").split(" ");
        const size = Number(length);
        if (end < offset || actual !== oid || type !== "blob" || !Number.isSafeInteger(size) || size < 0 || end + 1 + size >= batch.length || batch[end + 1 + size] !== 10) throw new Error("Invalid Git blob response: " + oid);
        const bytes = batch.subarray(end + 1, end + 1 + size);
        content.set(oid, { bytes, digest: sha256(bytes) });
        offset = end + size + 2;
    }
    if (offset !== batch.length) throw new Error("Unexpected Git batch remainder.");
    const output = join(root, assetDirectory);
    mkdirSync(output, { recursive: true });
    if (lstatSync(output).isSymbolicLink()) throw new Error("Document output directory cannot be a symbolic link.");
    const assets = new Set();
    const documents = docs.map(({ path, oid }) => {
        const format = documentFormat(path);
        const { bytes, digest } = content.get(oid);
        const title = format === "markdown" ? documentTitle(bytes.toString("utf8"), path) : path.split("/").at(-1);
        if (format !== "binary") {
            const name = digest + ".txt";
            if (!assets.has(name)) writeFileSync(join(output, name), bytes);
            assets.add(name);
        }
        return { path, title, group: path.includes("/") ? path.split("/")[0] : "root", format, bytes: bytes.length, sha256: digest };
    });
    for (const name of readdirSync(output)) {
        if (name.endsWith(".txt") && digestPattern.test(name.slice(0, -4)) && !assets.has(name)) rmSync(join(output, name));
    }
    const catalogue = { version: 1, commitSha: ref, documents };
    writeFileSync(join(output, "catalogue.json"), JSON.stringify(catalogue));
    console.log("Repository documents:", documents.length, "documents,", assets.size, "unique text assets,", ref);
    return catalogue;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) prepareRepositoryDocuments();
