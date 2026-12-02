import { cp, mkdir, readdir, writeFile } from "node:fs/promises";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = new URL("../docs/images/development/", import.meta.url);
const destination = new URL("../public/images/development/", import.meta.url);
const sourceDirectory = fileURLToPath(source);
const files = (await readdir(source, { recursive: true }))
    .filter((file) => /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(file))
    .sort();
const entries = await Promise.all(files.map(async (file) => {
    const metadata = await sharp(join(sourceDirectory, file)).metadata();
    const { width, height } = metadata.autoOrient;
    if (!Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) {
        throw new Error(`Invalid journal image dimensions: ${file}`);
    }
    const href = `/images/development/${file.split(sep).map(encodeURIComponent).join("/")}`;
    return [href, { width, height }];
}));

await mkdir(destination, { recursive: true });
await cp(sourceDirectory, fileURLToPath(destination), { recursive: true });
await writeFile(new URL("dimensions.json", destination), `${JSON.stringify({ schemaVersion: 1, images: Object.fromEntries(entries) }, null, 2)}\n`);
console.log(`Prepared ${entries.length} development journal images with their intrinsic dimensions.`);
