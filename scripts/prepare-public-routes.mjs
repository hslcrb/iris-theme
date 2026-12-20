import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parsePublicRouteIndex } from "../lib/public-route-index.ts";

export const origin = "https://iristheme.rhee.life";
const pageFile = /^page\.(?:tsx|ts|jsx|js)$/;
const groups = [
    ["Portal and original presentation · 포털 및 기존 발표", route => !/^\/(?:third-portfolio|old-third-portfolio|development|docs)(?:\/|$)/.test(route) && !route.endsWith(".xml") && !route.endsWith(".txt")],
    ["Current Third Portfolio · 현행 제3 포트폴리오", route => route.startsWith("/third-portfolio/")],
    ["Archived Third Portfolio · 구 제3 포트폴리오", route => route.startsWith("/old-third-portfolio/")],
    ["Development journal · 개발기", route => route.startsWith("/development/")],
    ["Repository documents · 저장소 문서", route => route.startsWith("/docs/")],
    ["Metadata · 메타데이터", route => route === "/sitemap.xml" || route === "/robots.txt"],
];
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const safeSegment = value => {
    if (typeof value !== "string" || !value || value === "." || value === ".." || /[\/\\\x00-\x1f\x7f]/.test(value)) throw new Error("Invalid static route segment: " + JSON.stringify(value));
    return encodeURIComponent(value).replace(/[!'()*]/g, char => "%" + char.charCodeAt(0).toString(16).toUpperCase());
};

function discover(directory, segments = [], pages = []) {
    const entries = readdirSync(directory, { withFileTypes: true });
    const files = entries.filter(entry => entry.isFile() && pageFile.test(entry.name));
    if (files.length > 1) throw new Error("Multiple page files: " + directory);
    if (files.length === 1) pages.push({ directory, segments });
    for (const entry of entries.filter(entry => entry.isDirectory()).sort((a, b) => compare(a.name, b.name))) {
        const name = entry.name;
        if (name.startsWith("_")) continue;
        if (name.startsWith("@") || /^\(\.{1,3}\)/.test(name)) {
            // Never silently invent a page URL for an unsupported slot/interception.
            throw new Error("Route directory needs explicit support for parallel/intercepted routes: " + join(directory, name));
        }
        const routeGroup = /^\([^()]+\)$/.test(name);
        discover(join(directory, name), routeGroup ? segments : [...segments, name], pages);
    }
    return pages;
}

export function expandRoute(segments, params) {
    const pieces = [];
    for (const segment of segments) {
        const optional = /^\[\[\.\.\.([^\]]+)\]\]$/.exec(segment);
        const catchall = /^\[\.\.\.([^\]]+)\]$/.exec(segment);
        const dynamic = /^\[([^\]]+)\]$/.exec(segment);
        if (optional || catchall) {
            const value = params[(optional || catchall)[1]];
            if (optional && value === undefined) continue;
            if (!Array.isArray(value) || (!optional && !value.length)) throw new Error("Expected catch-all array for " + segment);
            pieces.push(...value.map(safeSegment));
        } else if (dynamic) {
            pieces.push(safeSegment(params[dynamic[1]]));
        } else {
            if (/[\[\]]/.test(segment)) throw new Error("Unsupported route segment: " + segment);
            pieces.push(safeSegment(/^%5f/i.test(segment) ? "_" + segment.slice(3) : segment));
        }
    }
    return pieces.length ? "/" + pieces.join("/") + "/" : "/";
}

function fallbackLabel(href) {
    if (href === "/docs/routes/") return "Automatic page directory · 자동 생성 전체 페이지 주소";
    if (href === "/") return "Main portal · 메인";
    if (href === "/3d-worlds/") return "3D Worlds · 3D 월드";
    const parts = href.split("/").filter(Boolean).map(part => decodeURIComponent(part).replace(/-/g, " ").replace(/[|\r\n\x60]/g, " "));
    return parts.join(" / ");
}

export async function collectPublicRoutes(root = process.cwd()) {
    const app = join(root, "app");
    const known = new Map();
    const history = join(root, "docs/public-route-inventory.md");
    if (existsSync(history)) {
        for (const group of parsePublicRouteIndex(readFileSync(history, "utf8"))) {
            for (const link of group.links) known.set(link.href, link.label);
        }
    }
    const seen = new Set();
    function add(href) {
        if (seen.has(href)) throw new Error("Duplicate authored route: " + href);
        seen.add(href);
    }
    for (const page of discover(app)) {
        const dynamic = page.segments.some(segment => segment.startsWith("["));
        let rows = [{}];
        if (dynamic) {
            const provider = join(page.directory, "route-params.mjs");
            if (!existsSync(provider)) throw new Error("Dynamic page requires a shared route-params.mjs provider: " + page.directory);
            const { routeParams } = await import(pathToFileURL(provider).href);
            if (typeof routeParams !== "function") throw new Error("Missing routeParams export: " + provider);
            rows = await routeParams();
            if (!Array.isArray(rows) || !rows.length || rows.some(row => !row || typeof row !== "object" || Array.isArray(row))) throw new Error("Invalid or empty static parameters: " + provider);
        }
        for (const row of rows) add(expandRoute(page.segments, row));
    }
    for (const name of ["sitemap", "robots"]) {
        if (["ts", "js"].some(ext => existsSync(join(app, name + "." + ext)))) add(name === "sitemap" ? "/sitemap.xml" : "/robots.txt");
    }
    if (!seen.has("/")) throw new Error("Missing main portal");
    const buckets = groups.map(([title, match]) => ({
        title, links: [...seen].filter(match).sort(compare).map(href => ({ href, label: known.get(href) ?? fallbackLabel(href) })),
    })).filter(group => group.links.length);
    if (buckets.flatMap(group => group.links).length !== seen.size) throw new Error("A route is missing a group or belongs to multiple groups");
    return buckets;
}

export function routeMarkdown(routeGroups) {
    const links = routeGroups.flatMap(group => group.links);
    const pages = links.filter(link => link.href.endsWith("/")).length;
    const lines = [
        "# IRIS public route inventory · 전체 페이지 주소", "",
        "Automatically generated from the App Router and the same static parameter providers used by Next.js.",
        "App Router와 Next.js가 공유하는 정적 매개변수 함수에서 빌드마다 자동 생성합니다.", "",
        "Authored pages · 작성 페이지: **" + pages + "**. Metadata endpoints · 메타데이터: **" + (links.length - pages) + "**.", "",
        "Production origin · 운영 도메인: \x60" + origin + "\x60. This is a source-derived directory, not an HTTP availability report.",
        "검색용 사이트맵과 별개입니다. 문서별 쿼리 주소, 페이지 내부 앵커, 외부 링크, 정적 자산과 프레임워크 오류 문서는 별도로 세지 않습니다.", "",
    ];
    for (const group of routeGroups) {
        lines.push("## " + group.title + " (" + group.links.length + ")", "", "| URL | Purpose · 용도 |", "| --- | --- |");
        for (const { href, label } of group.links) {
            if (/[\r\n|]/.test(label)) throw new Error("Invalid directory label for " + href);
            lines.push("| [" + "\x60" + href + "\x60](" + origin + href + ") | " + label + " |");
        }
        lines.push("");
    }
    return lines.join("\n");
}

export async function preparePublicRoutes(root = process.cwd()) {
    const routeGroups = await collectPublicRoutes(root);
    const markdown = routeMarkdown(routeGroups);
    // One discovery pass, two consumers: JSON for the header, Markdown for /docs.
    mkdirSync(join(root, "artifacts"), { recursive: true });
    mkdirSync(join(root, "public", "docs"), { recursive: true });
    writeFileSync(join(root, "artifacts/public-route-index.json"), JSON.stringify(routeGroups, null, 2) + "\n");
    writeFileSync(join(root, "public/docs/route-inventory.md"), markdown);
    console.log("Public route directory:", routeGroups.flatMap(group => group.links).length, "unique destinations");
    return routeGroups;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await preparePublicRoutes();
