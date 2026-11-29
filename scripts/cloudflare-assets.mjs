import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

// Optional direct-upload helper for authenticated Cloudflare API integrations.
// Session/completion files contain short-lived credentials and stay in the
// ignored .cloudflare directory. They are never written to the console.
const root = path.resolve(import.meta.dirname, "..");
const output = path.join(root, "out");
const state = path.join(root, ".cloudflare", "iris-assets");
const manifestPath = path.join(state, "manifest.json");
const sessionPath = path.join(state, "session.json");
const completionPath = path.join(state, "completion.json");
const accountId = "bff4e9826cfff5627a12a9bcb9bbb356";

const mimeTypes = {
    ".avif": "image/avif",
    ".css": "text/css; charset=utf-8",
    ".gif": "image/gif",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".map": "application/json",
    ".mp4": "video/mp4",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".webm": "video/webm",
    ".webp": "image/webp",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".xml": "application/xml; charset=utf-8",
};

async function prepare() {
    const manifest = {};
    const walk = async (directory) => {
        for (const entry of await readdir(directory, { withFileTypes: true })) {
            const absolute = path.join(directory, entry.name);
            if (entry.isDirectory()) {
                await walk(absolute);
            } else if (entry.isFile()) {
                const relative = path.relative(output, absolute).split(path.sep).join("/");
                // These files configure the asset host; they are not public assets.
                if (relative === "_headers" || relative === "_redirects") continue;
                const content = await readFile(absolute);
                if (content.length > 25 * 1024 * 1024) {
                    throw new Error(`Asset exceeds Cloudflare's 25 MiB file limit: ${relative}`);
                }
                const hash = createHash("sha256")
                    .update(content.toString("base64") + path.extname(relative).slice(1))
                    .digest("hex")
                    .slice(0, 32);
                manifest[`/${relative}`] = { hash, size: content.length };
            }
        }
    };
    await stat(path.join(output, "index.html"));
    await walk(output);
    await mkdir(state, { recursive: true });
    await writeFile(manifestPath, JSON.stringify(manifest), "utf8");
    console.log(JSON.stringify({ files: Object.keys(manifest).length, manifestPath }));
}

async function upload() {
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    const session = JSON.parse(await readFile(sessionPath, "utf8"));
    if (!session.jwt || !Array.isArray(session.buckets)) {
        throw new Error("Invalid assets upload session.");
    }
    const files = new Map(Object.entries(manifest).map(([file, info]) => [info.hash, file]));
    let completionJwt = session.buckets.length === 0 ? session.jwt : undefined;

    try {
        for (const [index, bucket] of session.buckets.entries()) {
            const form = new FormData();
            for (const hash of bucket) {
                const file = files.get(hash);
                if (!file) throw new Error("Upload session requested an unknown asset hash.");
                const absolute = path.resolve(output, `.${file}`);
                if (!absolute.startsWith(`${output}${path.sep}`)) {
                    throw new Error("Asset path escapes the build directory.");
                }
                const content = await readFile(absolute);
                const expected = manifest[file];
                const currentHash = createHash("sha256")
                    .update(content.toString("base64") + path.extname(file).slice(1))
                    .digest("hex")
                    .slice(0, 32);
                if (content.length !== expected.size || currentHash !== hash) {
                    throw new Error(`Asset changed after manifest preparation: ${file}`);
                }
                const type = mimeTypes[path.extname(file)] ?? "application/octet-stream";
                form.append(hash, new Blob([content.toString("base64")], { type }), hash);
            }
            let response;
            for (let attempt = 0; attempt < 4; attempt++) {
                response = await fetch(
                    `https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/assets/upload?base64=true`,
                    { method: "POST", headers: { Authorization: `Bearer ${session.jwt}` }, body: form },
                );
                if (response.ok || (response.status < 500 && response.status !== 429)) break;
                await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt));
            }
            const result = await response.json();
            if (!response.ok || result.success === false) {
                // Do not log response payloads that could contain credentials.
                throw new Error(`Cloudflare asset upload failed with HTTP ${response.status}.`);
            }
            completionJwt = result.result?.jwt ?? result.jwt ?? completionJwt;
            console.log(`Uploaded asset group ${index + 1}/${session.buckets.length}.`);
        }
        if (!completionJwt) throw new Error("Cloudflare did not return an asset completion token.");
        await writeFile(completionPath, JSON.stringify({ jwt: completionJwt }), { mode: 0o600 });
        console.log("Asset upload complete. Ready to attach to a Worker version.");
    } finally {
        await rm(sessionPath, { force: true });
    }
}

const command = process.argv[2];
if (command === "prepare") await prepare();
else if (command === "upload") await upload();
else throw new Error("Usage: node scripts/cloudflare-assets.mjs <prepare|upload>");
