import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { commitPattern, digestPattern, documentFormat, documentTitle } from "../lib/repository-documents.mjs";

const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const git = (root, args) => execFileSync("git", args, { cwd: root, maxBuffer: 32 * 1024 * 1024, encoding: "utf8" });
const assetDirectory = "public/repository-documents";

export function prepareRepositoryDocuments(root = process.cwd()) {
    const ref = git(root, ["rev-parse", "HEAD"]).trim();
    if (!commitPattern.test(ref)) throw new Error("Repository documents require a valid Git checkout.");
    const paths = [...new Set(git(root, ["ls-files", "-z", "--cached"]).split("\0").filter(Boolean))].sort();
    if (paths.some(path => path.startsWith(assetDirectory + "/"))) throw new Error("Generated document assets must not be tracked.");
    const output = join(root, assetDirectory);
    mkdirSync(output, { recursive: true });
    if (lstatSync(output).isSymbolicLink()) throw new Error("Document output directory cannot be a symbolic link.");
    const docs = [], assets = new Set();
    for (const path of paths) {
        const format = documentFormat(path);
        if (!format) continue;
        const absolute = join(root, path);
        const stat = lstatSync(absolute, { throwIfNoEntry: false });
        if (!stat?.isFile() || stat.isSymbolicLink()) continue;
        const bytes = readFileSync(absolute);
        const digest = sha256(bytes);
        const title = format === "markdown" ? documentTitle(bytes.toString("utf8"), path) : path.split("/").at(-1);
        if (format !== "binary") {
            const name = digest + ".txt";
            if (!assets.has(name)) writeFileSync(join(output, name), bytes);
            assets.add(name);
        }
        docs.push({ path, title, group: path.includes("/") ? path.split("/")[0] : "root", format, bytes: bytes.length, sha256: digest });
    }
    if (!docs.length) throw new Error("No tracked repository documents found.");
    for (const name of readdirSync(output)) {
        if (name.endsWith(".txt") && digestPattern.test(name.slice(0, -4)) && !assets.has(name)) rmSync(join(output, name));
    }
    const catalogue = { version: 1, ref, documents: docs };
    writeFileSync(join(output, "catalogue.json"), JSON.stringify(catalogue));
    console.log("Repository documents:", docs.length, "documents,", assets.size, "unique text assets,", ref);
    return catalogue;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) prepareRepositoryDocuments();
