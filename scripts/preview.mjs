import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const port = Number(process.env.PORT || 3000);
const mime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json",
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
    ".txt": "text/plain; charset=utf-8",
    ".xml": "application/xml",
};

createServer(async (request, response) => {
    try {
        if (!["GET", "HEAD"].includes(request.method)) {
            response.writeHead(405, { Allow: "GET, HEAD" }).end();
            return;
        }
        const url = new URL(request.url, "http://localhost");
        const pathname = decodeURIComponent(url.pathname);
        let file = path.resolve(root, `.${pathname}`);
        if (file !== root && !file.startsWith(root + path.sep)) {
            response.writeHead(403).end();
            return;
        }
        let status = 200;
        try {
            if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
            await stat(file);
        } catch {
            file = path.join(root, "404.html");
            status = 404;
        }
        const data = await readFile(file);
        response.writeHead(status, {
            "Content-Type": mime[path.extname(file)] || "application/octet-stream",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
        });
        response.end(request.method === "HEAD" ? undefined : data);
    } catch {
        response.writeHead(400).end("Unable to serve this request.");
    }
}).listen(port, "127.0.0.1", () => {
    console.log(`IRIS production preview: http://localhost:${port}`);
});
