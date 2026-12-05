import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parsePublicRouteIndex } from "../lib/public-route-index.ts";

const inventory = readFileSync("docs/public-route-inventory.md", "utf8");
const groups = parsePublicRouteIndex(inventory);
const hrefs = groups.flatMap(group => group.links.map(link => link.href));
const rows = [...inventory.matchAll(/^\|\s*\[\x60([^\x60]+)\x60\]\(/gm)].map(match => match[1]);

assert.deepEqual(hrefs, rows, "Every inventory row must appear exactly once in Index");
assert.equal(new Set(hrefs).size, hrefs.length, "Duplicate Index URL");
assert.ok(hrefs.includes("/") && hrefs.includes("/sitemap.xml") && hrefs.includes("/robots.txt"));
assert.throws(() => parsePublicRouteIndex(inventory + "\n| [`/`](https://iristheme.rhee.life/) | Duplicate |\n"), /Duplicate public route/);
assert.throws(() => parsePublicRouteIndex(inventory.replace("https://iristheme.rhee.life/)", "https://example.invalid/)")), /Invalid public route/);
assert.throws(() => parsePublicRouteIndex("## No routes"), /empty or missing/);
console.log("Verified " + hrefs.length + " unique links in " + groups.length + " inventory groups.");

if (process.argv.includes("--export")) {
    const root = "out";
    const html = readFileSync(join(root, "index.html"), "utf8");
    const nav = html.match(/<nav\b[^>]*\bclass="index-route-nav"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav, "Exported root is missing the Index page directory");
    const anchors = [...nav[1].matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(anchors, hrefs, "Exported Index anchors differ from the inventory");

    for (const href of hrefs) {
        const target = href.endsWith("/") ? join(root, href.slice(1), "index.html") : join(root, href.slice(1));
        assert.ok(existsSync(target), "Missing exported Index destination: " + href);
    }

    // Next's generated error documents are not authored pages. Ignore standalone public HTML.
    const framework = new Set(["/404/", "/500/", "/_not-found/", "/_global-error/"]);
    const actual = [];
    function walk(directory, prefix = "") {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
            if (entry.name === "_next") continue;
            const file = join(directory, entry.name);
            if (entry.isDirectory()) walk(file, prefix + "/" + entry.name);
            else if (entry.name === "index.html") {
                const route = prefix + "/";
                if (!framework.has(route) && readFileSync(file, "utf8").includes("data-iris-announcement=")) actual.push(route);
            }
        }
    }
    walk(root);
    assert.deepEqual(actual.sort(), hrefs.filter(href => href.endsWith("/")).sort(), "Authored static routes differ from the Index");
    console.log("Verified " + anchors.length + " exported anchors and their destinations.");
}
