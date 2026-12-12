import { watch } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { compileBlog } from "./compile-blog.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const next = spawn(process.execPath, [join(root, "node_modules/next/dist/bin/next"), "dev", "--hostname", "0.0.0.0", ...process.argv.slice(2)], { cwd: root, stdio: "inherit" });
let timer;
let pending = false;
let running = false;

async function rebuildPosts() {
    pending = true;
    if (running) return;
    running = true;
    while (pending) {
        pending = false;
        try {
            const posts = await compileBlog({ root });
            console.log(`[blog] Updated ${posts.length} Markdown post(s).`);
        } catch (error) {
            console.error(error.message);
        }
    }
    running = false;
}

const watcher = watch(join(root, "content/posts"), { recursive: true }, (_event, name) => {
    if (!name?.toString().toLowerCase().endsWith(".md")) return;
    clearTimeout(timer);
    timer = setTimeout(rebuildPosts, 120);
});
function close() { clearTimeout(timer); watcher.close(); }
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => { close(); next.kill(signal); });
next.on("exit", code => { close(); process.exit(code ?? 0); });
next.on("error", error => { close(); console.error(error.message); process.exitCode = 1; });
