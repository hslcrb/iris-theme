import { cp, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const source = new URL("../docs/images/development/", import.meta.url);
const destination = new URL("../public/images/development/", import.meta.url);

await mkdir(destination, { recursive: true });
await cp(fileURLToPath(source), fileURLToPath(destination), { recursive: true });
console.log("Prepared development journal screenshots from their canonical sources.");
