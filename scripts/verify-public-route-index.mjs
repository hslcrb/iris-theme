import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parsePublicRouteIndex } from "../lib/public-route-index.ts";
import { collectPublicRoutes, origin } from "./prepare-public-routes.mjs";

const inventory = readFileSync("public/docs/route-inventory.md", "utf8");
const groups = JSON.parse(readFileSync("artifacts/public-route-index.json", "utf8"));
assert.deepEqual(parsePublicRouteIndex(inventory), groups, "Generated Markdown and JSON must match exactly");
assert.deepEqual(await collectPublicRoutes(), groups, "Generated route data is stale");
const hrefs = groups.flatMap(group => group.links.map(link => link.href));
assert.equal(new Set(hrefs).size, hrefs.length, "Duplicate Index URL");
assert.ok(hrefs.includes("/") && hrefs.includes("/sitemap.xml") && hrefs.includes("/robots.txt") && hrefs.includes("/docs/routes/"));
console.log("Verified " + hrefs.length + " unique links in " + groups.length + " automatic directory groups.");

if (process.argv.includes("--export")) {
    const root = "out";
    const html = readFileSync(join(root, "index.html"), "utf8");
    const nav = html.match(/<nav\b[^>]*\bclass="index-route-nav"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav, "Exported root is missing the Index page directory");
    const anchors = [...nav[1].matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(anchors, hrefs, "Exported Index anchors differ from generated directory");

    const docs = readFileSync(join(root, "docs/routes/index.html"), "utf8");
    const section = docs.match(/<section\b[^>]*\bdata-iris-route-document="true"[^>]*>([\s\S]*?)<\/section>/);
    assert.ok(section, "Exported docs page lacks the generated Markdown reader");
    const documentAnchors = [...section[1].matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
        .map(match => match[1]).filter(href => href.startsWith(origin + "/"))
        .map(href => new URL(href).pathname);
    assert.deepEqual(documentAnchors, hrefs, "Rendered document and header Index must have identical destinations");
    assert.equal(readFileSync(join(root, "docs", "route-inventory.md"), "utf8"), inventory, "Downloaded Markdown differs from generated document");

    for (const href of hrefs) {
        const path = href.slice(1);
        const target = href.endsWith("/") ? join(root, path, "index.html") : join(root, path);
        const decoded = href.endsWith("/") ? join(root, decodeURIComponent(path), "index.html") : join(root, decodeURIComponent(path));
        assert.ok(existsSync(target) || existsSync(decoded), "Missing exported Index destination: " + href);
    }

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
    assert.deepEqual(actual.map(decodeURIComponent).sort(), hrefs.filter(href => href.endsWith("/")).map(decodeURIComponent).sort(), "Authored static routes differ from the Index");
    console.log("Verified " + anchors.length + " exported header anchors, document anchors, Markdown and destinations.");
}
