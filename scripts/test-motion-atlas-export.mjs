import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { verifyMotionAtlasExport } from './verify-motion-atlas-export.mjs';

async function fixture(t) {
    const root = await mkdtemp(join(tmpdir(), 'atlas-export-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    const put = async (name, content) => {
        const file = join(root, name);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, content);
    };
    const route = 'third-portfolio/motion-atlas/';
    const scenes = Array.from({ length: 14 }, (_, i) => `<section data-scroll-scene="${i + 1}"></section>`).join('');
    const html = `<link href="/_next/static/chunks/a.css" rel="stylesheet"><script async src="/_next/static/chunks/a.js"></script>${scenes}`;
    await put(route + 'index.html', html);
    await put(route + '__next._full.txt', '1:I[123,["static/chunks/flight.js"],"default"]');
    await put(route + '__next._tree.txt', 'tree');
    await put('_next/static/chunks/a.js', 'initial');
    await put('_next/static/chunks/a.css', 'body{}');
    await put('_next/static/chunks/flight.js', 'flight');
    return { root, put, route, html };
}

test('lists initial and route-payload assets with SHA-256 hashes', async t => {
    const { root } = await fixture(t);
    const result = await verifyMotionAtlasExport(root);
    assert.equal(result.scenes, 14);
    assert.equal(result.scripts, 1);
    assert.equal(result.styles, 1);
    assert.equal(result.assets.length, 3);
    assert.ok(result.assets.every(asset => /^[a-f0-9]{64}$/.test(asset.sha256) && asset.bytes > 0));
});

test('rejects a missing route-payload JavaScript chunk', async t => {
    const { root } = await fixture(t);
    await rm(join(root, '_next/static/chunks/flight.js'));
    await assert.rejects(verifyMotionAtlasExport(root), /missing referenced asset .*flight\.js/);
});

test('rejects an HTML document with no initial script', async t => {
    const { root, put, route, html } = await fixture(t);
    await put(route + 'index.html', html.replace(/<script[^>]*><\/script>/, ''));
    await assert.rejects(verifyMotionAtlasExport(root), /missing initial Next\.js script/);
});

test('rejects an incomplete or unordered scene export', async t => {
    const { root, put, route, html } = await fixture(t);
    await put(route + 'index.html', html.replace('data-scroll-scene="14"', 'data-scroll-scene="13"'));
    await assert.rejects(verifyMotionAtlasExport(root), /expected 14 ordered scene elements/);
});
