import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { collectPublicRoutes, expandRoute, preparePublicRoutes, routeMarkdown } from "./prepare-public-routes.mjs";
import { parsePublicRouteIndex } from "../lib/public-route-index.ts";

const hrefs = groups => groups.flatMap(group => group.links.map(link => link.href));
function fixture(t) {
    const root = mkdtempSync(join(tmpdir(), "iris-route-test-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const put = (path, source = "") => { const file = join(root, path); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, source); };
    put("app/page.tsx");
    return { root, put };
}

test("adding and removing ordinary pages updates both build outputs without touching a view", async t => {
    const { root, put } = fixture(t);
    put("app/(exhibitions)/new-study/page.tsx");
    put("app/_private/page.tsx");
    put("app/sitemap.ts");
    put("app/robots.ts");
    put("public/assets/standalone.html");
    const first = await preparePublicRoutes(root);
    assert.deepEqual(hrefs(first), ["/", "/new-study/", "/robots.txt", "/sitemap.xml"]);
    assert.deepEqual(parsePublicRouteIndex(readFileSync(join(root, "public/docs/route-inventory.md"), "utf8")), first);
    assert.deepEqual(JSON.parse(readFileSync(join(root, "artifacts/public-route-index.json"), "utf8")), first);
    rmSync(join(root, "app/(exhibitions)/new-study/page.tsx"));
    put("app/another/page.tsx");
    const second = await preparePublicRoutes(root);
    assert.ok(hrefs(second).includes("/another/"));
    assert.ok(!hrefs(second).includes("/new-study/"));
    assert.deepEqual(parsePublicRouteIndex(routeMarkdown(second)), second);
});

test("a shared parameter provider expands every concrete dynamic route", async t => {
    const { root, put } = fixture(t);
    put("app/[locale]/work/[slug]/page.tsx");
    put("app/[locale]/work/[slug]/route-params.mjs", 'export function routeParams() { return ["en", "ko"].flatMap(locale => ["first", "second"].map(slug => ({locale, slug}))); }');
    const routes = hrefs(await collectPublicRoutes(root));
    assert.deepEqual(routes, ["/", "/en/work/first/", "/en/work/second/", "/ko/work/first/", "/ko/work/second/"]);
    assert.equal(expandRoute(["notes", "[...slug]"], {slug: ["a", "b"]}), "/notes/a/b/");
    assert.equal(expandRoute(["notes", "[[...slug]]"], {}), "/notes/");
    assert.throws(() => expandRoute(["[slug]"], {slug: "../bad"}), /Invalid static route segment/);
});

test("unknown dynamic pages and duplicate public paths fail rather than disappear", async t => {
    const { root, put } = fixture(t);
    put("app/[missing]/page.tsx");
    await assert.rejects(collectPublicRoutes(root), /requires a shared route-params/);
    rmSync(join(root, "app/[missing]"), { recursive: true });
    put("app/(a)/same/page.tsx");
    put("app/(b)/same/page.tsx");
    await assert.rejects(collectPublicRoutes(root), /Duplicate authored route/);
});

test("the real route tree and its generated document agree, including both editions", async () => {
    const groups = await collectPublicRoutes();
    const routes = hrefs(groups);
    assert.deepEqual(parsePublicRouteIndex(routeMarkdown(groups)), groups);
    for (const path of ["/third-portfolio/ko/", "/old-third-portfolio/ko/", "/docs/routes/", "/third-portfolio/levitating-ecosystem/"]) assert.ok(routes.includes(path), path);
    assert.equal(new Set(routes).size, routes.length);
});
