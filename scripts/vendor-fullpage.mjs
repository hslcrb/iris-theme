import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.join(root, "node_modules", "fullpage.js");
const destination = path.join(root, "public", "vendor", "fullpage");

await mkdir(destination, { recursive: true });
await mkdir(path.join(root, "public", "licenses"), { recursive: true });
await Promise.all([
    copyFile(path.join(packageRoot, "dist", "fullpage.min.js"), path.join(destination, "fullpage.min.js")),
    copyFile(path.join(packageRoot, "dist", "fullpage.min.css"), path.join(destination, "fullpage.min.css")),
    copyFile(path.join(packageRoot, "LICENSE"), path.join(root, "public", "licenses", "fullpage-js.txt")),
]);
console.log("Copied fullPage.js distribution unchanged, including its license notices.");
