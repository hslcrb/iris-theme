import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";

const prefix = new URL("../public/third-portfolio/secret-garden/", import.meta.url);
const root = new URL("../reference/third-portfolio/manwoldae/", import.meta.url);
const manifest = new URL("build-manifest.json", root);
const optimized = process.argv[2];
if (!optimized) throw new Error("Pass the gltfpack output path");

const data = await readFile(optimized);
if (data.toString("ascii", 0, 4) !== "glTF") throw new Error("Expected a binary glTF");
const scene = JSON.parse(data.toString("utf8", 20, 20 + data.readUInt32LE(12)));
if (!scene.extensionsRequired.includes("EXT_meshopt_compression") || data.length > 1_400_000) throw new Error("Model compression budget exceeded");
await mkdir(prefix, { recursive: true });
await copyFile(optimized, new URL("manwoldae.glb", prefix));
const before = JSON.parse(await readFile(manifest, "utf8"));
const positions = {};
for (const [layout, width, height] of [["wide", 1440, 900], ["portrait", 760, 1200]]) {
    const source = `/tmp/iris-garden-${layout}.png`;
    const original = await sharp(source).metadata();
    if (original.width !== width || original.height !== height) throw new Error("Export a full-resolution Blender poster");
    const info = await sharp(source).webp({ quality: 86, effort: 6 }).toFile(new URL(`garden-${layout}.webp`, prefix).pathname);
    if (info.size > 280_000) throw new Error("Poster budget exceeded");
    positions[layout] = { width, height, bytes: info.size };
}
const { glbBytes, ...start } = before;
await writeFile(manifest, JSON.stringify({
    ...start,
    rawGlbBytes: start.rawGlbBytes ?? glbBytes,
    glb: {
        bytes: data.length,
        sha256: createHash("sha256").update(data).digest("hex"),
        bufferExtension: "EXT_meshopt_compression",
        meshes: scene.meshes.length,
        nodes: scene.nodes.length,
        imageTextures: scene.images?.length ?? 0,
    },
    posters: positions,
}, null, 2) + "\n");
