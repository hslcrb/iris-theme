import { copyFile, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Next's Windows export can leave OS separators inside segment filenames.
// The browser requests dotted names. Keep the original output and add the
// protocol-correct names without patching node_modules or the asset server.
// https://github.com/vercel/next.js/issues/92339
export async function normalizeStaticSegments(output) {
    const root = path.resolve(output);
    const pending = [];
    async function walk(directory) {
        for (const entry of await readdir(directory, { withFileTypes: true })) {
            const absolute = path.join(directory, entry.name);
            if (entry.isDirectory()) await walk(absolute);
            else if (entry.isFile() && entry.name.endsWith(".txt")) {
                const parts = path.relative(root, absolute).split(path.sep);
                const segment = parts.findIndex((part) => part.startsWith("__next."));
                if (segment !== -1 && segment < parts.length - 1) {
                    pending.push({
                        source: absolute,
                        target: path.join(root, ...parts.slice(0, segment), parts.slice(segment).join(".")),
                    });
                }
            }
        }
    }
    await walk(root);
    for (const { source, target } of pending) {
        try {
            const existing = await readFile(target);
            if (!existing.equals(await readFile(source))) {
                throw new Error(`Conflicting static segment: ${path.relative(root, target)}`);
            }
        } catch (error) {
            if (error.code !== "ENOENT") throw error;
            await copyFile(source, target);
        }
    }
    return pending.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
    const count = await normalizeStaticSegments(path.resolve(import.meta.dirname, "../out"));
    console.log(`Static export: ${count} segment filename(s) normalized.`);
}
