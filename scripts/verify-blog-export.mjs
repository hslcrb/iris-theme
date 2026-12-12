import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "out";
const posts = JSON.parse(readFileSync("artifacts/blog-posts.json", "utf8"));
const expected = ["/", "/development/", "/development/en/", "/development/ko/", ...posts.map(post => `/${post.slug}/`)];
const framework = new Set(["/404/", "/500/", "/_not-found/", "/_global-error/"]);
const actual = [];
function walk(directory, route = "/") {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        if (entry.name === "_next") continue;
        const path = join(directory, entry.name);
        if (entry.isDirectory()) walk(path, route + entry.name + "/");
        else if (entry.name === "index.html" && !framework.has(route)) actual.push(route);
    }
}
walk(root);
assert.deepEqual(actual.sort(), expected.sort(), "Static export contains missing or retired pages");
const home = readFileSync(join(root, "index.html"), "utf8");
const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
for (const path of expected) assert.ok(sitemap.includes(`https://iristheme.rhee.life${path}`), `Missing sitemap entry: ${path}`);
for (const post of posts) {
    assert.ok(home.includes(`href="/${post.slug}/"`), `Missing post on home: ${post.slug}`);
    const html = readFileSync(join(root, post.slug, "index.html"), "utf8");
    assert.ok(html.includes('id="post-body"'), `Missing generated post body: ${post.slug}`);
    for (const heading of post.headings) assert.ok(html.includes(`id="${heading.id}"`) && html.includes(`href="#${heading.id}"`), `Missing heading or index target: ${post.slug}#${heading.id}`);
}
for (const route of expected) {
    const html = readFileSync(join(root, route.slice(1), "index.html"), "utf8");
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#]*)(?:#[^"]*)?"/g)) {
        if (href.startsWith("//")) continue;
        const pathname = new URL(href.replaceAll("&amp;", "&"), "https://iristheme.rhee.life").pathname;
        const target = join(root, decodeURIComponent(pathname).slice(1), pathname.endsWith("/") ? "index.html" : "");
        assert.ok(existsSync(target), `Missing internal link from ${route}: ${href}`);
    }
}
for (const retired of ["third-portfolio", "old-third-portfolio", "portfolio-shows", "pres-2", "docs"]) {
    assert.ok(!existsSync(join(root, retired)), `Retired surface still exported: ${retired}`);
    assert.ok(!sitemap.includes(`/${retired}/`), `Retired route in sitemap: ${retired}`);
}
console.log(`Verified ${expected.length} blog/journal pages, generated posts, local navigation, sitemap and retired-route removal.`);
