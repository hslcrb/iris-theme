import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const route = '/third-portfolio/motion-atlas/';
const origin = 'https://export.invalid';
// These public files are fetched on demand and do not appear in the initial HTML or Flight payloads.
export const atlasModels = ['kitchen', 'tower', 'prism', 'iris', 'bottle', 'portrait', 'camera'];

export async function verifyMotionAtlasExport(directory) {
    const root = resolve(directory);
    const html = await readFile(join(root, route.slice(1), 'index.html'), 'utf8');
    const scenes = [...html.matchAll(/\bdata-scroll-scene="(\d+)"/g)].map(match => Number(match[1]));
    if (scenes.length !== 14 || scenes.some((scene, index) => scene !== index + 1)) {
        throw new Error(`Motion Atlas export: expected 14 ordered scene elements, got ${scenes.join(',')}`);
    }
    const assets = new Set();
    let scripts = 0;
    let styles = 0;
    function addAsset(value) {
        const url = new URL(value, origin + route);
        if (url.origin !== origin || !url.pathname.startsWith('/_next/static/')) return false;
        const pathname = url.pathname;
        if (!/\.(?:js|css)$/.test(pathname)) return false;
        assets.add(pathname);
        return true;
    }
    for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/gi)) {
        const attrs = Object.fromEntries([...tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(match => [match[1].toLowerCase(), match[2] ?? match[3] ?? match[4]]));
        if (/^<script\b/i.test(tag) && attrs.src && addAsset(attrs.src)) scripts += 1;
        if (/^<link\b/i.test(tag) && attrs.href && addAsset(attrs.href) && attrs.rel === 'stylesheet') styles += 1;
    }
    if (!scripts || !styles) throw new Error('Motion Atlas export: missing initial Next.js script or stylesheet');
    const flight = await Promise.all(['__next._full.txt', '__next._tree.txt'].map(async name => {
        const content = await readFile(join(root, route.slice(1), name), 'utf8');
        if (!content.trim()) throw new Error(`Motion Atlas export: empty route payload ${name}`);
        return content;
    }));
    for (const content of [html, ...flight]) {
        for (const [value] of content.matchAll(/(?:\/_next\/)?static\/(?:chunks|css)\/[\w.%~/-]+\.(?:js|css)(?![\w.])/g)) {
            addAsset(value.startsWith('/_next/') ? value : '/_next/' + value);
        }
    }
    for (const model of atlasModels) assets.add(`${route}models/${model}.glb`);
    const checked = [];
    for (const pathname of [...assets].sort()) {
        const bytes = await readFile(join(root, decodeURIComponent(pathname.slice(1)))).catch(error => {
            throw new Error(`Motion Atlas export: missing referenced asset ${pathname}`, { cause: error });
        });
        if (!bytes.length) throw new Error(`Motion Atlas export: empty referenced asset ${pathname}`);
        if (pathname.endsWith('.glb')) {
            const source = await readFile(new URL(`../public${pathname}`, import.meta.url));
            if (!bytes.equals(source)) throw new Error(`Motion Atlas export: model differs from source ${pathname}`);
        }
        checked.push({ path: pathname, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
    }
    return { scenes: scenes.length, scripts, styles, assets: checked };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    const result = await verifyMotionAtlasExport(process.argv[2] || 'out');
    console.log(`Motion Atlas export: ${result.scenes} scenes; ${result.scripts} initial scripts; ${result.styles} stylesheets; ${result.assets.length} referenced assets`);
    for (const asset of result.assets) console.log(`Motion Atlas asset ${asset.path} bytes=${asset.bytes} sha256=${asset.sha256}`);
}
