import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { Box3, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createRig, frames } from '../components/scroll-editions/atlas-rig.ts';
import { atlasModels, verifyMotionAtlasExport } from './verify-motion-atlas-export.mjs';

const route = 'third-portfolio/motion-atlas/';
const modelFile = name => readFile(new URL(`../public/${route}models/${name}.glb`, import.meta.url));
const parseModel = bytes => new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '');

async function fixture(t) {
    const root = await mkdtemp(join(tmpdir(), 'atlas-export-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    const put = async (name, content) => {
        const file = join(root, name);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, content);
    };
    const scenes = Array.from({ length: 14 }, (_, i) => `<section data-scroll-scene="${i + 1}"></section>`).join('');
    const html = `<link href="/_next/static/chunks/a.css" rel="stylesheet"><script async src="/_next/static/chunks/a.js"></script>${scenes}`;
    await put(route + 'index.html', html);
    await put(route + '__next._full.txt', '1:I[123,["static/chunks/flight.js"],"default"]');
    await put(route + '__next._tree.txt', 'tree');
    await put('_next/static/chunks/a.js', 'initial');
    await put('_next/static/chunks/a.css', 'body{}');
    await put('_next/static/chunks/flight.js', 'flight');
    for (const name of atlasModels) await put(`${route}models/${name}.glb`, await modelFile(name));
    return { root, put, route, html };
}

test('lists initial and route-payload assets with SHA-256 hashes', async t => {
    const { root } = await fixture(t);
    const result = await verifyMotionAtlasExport(root);
    assert.equal(result.scenes, 14);
    assert.equal(result.scripts, 1);
    assert.equal(result.styles, 1);
    assert.equal(result.assets.length, 3 + atlasModels.length);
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

test('rejects a missing or stale model even when the initial page is complete', async t => {
    const { root, put } = await fixture(t);
    const path = route + 'models/camera.glb';
    await rm(join(root, path));
    await assert.rejects(verifyMotionAtlasExport(root), /missing referenced asset .*camera\.glb/);
    await put(path, await modelFile('bottle'));
    await assert.rejects(verifyMotionAtlasExport(root), /model differs from source .*camera\.glb/);
});

// Test the same loader and named parts used by the renderer. Avoid fixing tessellation or exporter versions.
const parts = {
    iris: { materials: ['Silver'] },
    tower: { nodes: ['Tower'] },
    camera: { nodes: ['Focus'] },
    kitchen: { nodes: ['Cooker', 'Left', 'Right', 'Pots', 'Pan0', 'Pan1', 'Pan2', 'Pan3', 'Lid0', 'Lid1'] },
    bottle: { materials: ['Drink', 'Lid', 'Seal', 'Label'] },
    portrait: { materials: ['Rose', 'Thread'] },
    prism: { materials: ['Crystal', 'Bevel'] },
};
for (const [name, { nodes = [], materials = [] }] of Object.entries(parts)) {
    test(`${name}.glb contains a loadable Blender scene and its runtime parts`, async () => {
        assert.ok(atlasModels.includes(name), `${name} missing from the export checks`);
        const bytes = await modelFile(name);
        assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
        assert.equal(bytes.readUInt32LE(8), bytes.length);
        const { scene, asset } = await parseModel(bytes);
        assert.match(asset.generator, /Blender/i);
        const size = new Box3().setFromObject(scene, true).getSize(new Vector3());
        assert.ok(size.toArray().every(n => Number.isFinite(n) && n > 0), 'Expected 3D geometry');
        for (const node of nodes) assert.ok(scene.getObjectByName(node), `Missing node ${node}`);
        const found = new Set();
        scene.traverse(object => {
            if (!object.isMesh) return;
            found.add(object.material.name);
            if (object.material.name === 'Rose') assert.ok(object.geometry.hasAttribute('color'), 'Portrait needs pigment');
            if (object.material.name === 'Label') assert.ok(object.geometry.hasAttribute('uv'), 'Bottle label needs UVs');
        });
        for (const material of materials) assert.ok(found.has(material), `Missing material ${material}`);
    });
}

// Compare the drawn parts in world space, including transforms inherited from animated parents.
for (const subject of Object.keys(frames)) {
    test(`${subject} moves and restores the same pose on reverse seeks`, async t => {
        const name = subject === 'cooker' || subject === 'pots' ? 'kitchen' : subject;
        const { scene } = await parseModel(await modelFile(name));
        const score = createRig(scene, subject);
        t.after(() => score.kill());
        function pose(progress) {
            score.progress(progress);
            scene.updateMatrixWorld(true);
            const values = [];
            scene.traverseVisible(object => {
                if (object.isMesh) values.push(...object.matrixWorld.elements);
            });
            assert.ok(values.length && values.every(Number.isFinite));
            return values.map(n => Math.round(n * 1e5));
        }
        const start = pose(0);
        const middle = pose(.5);
        assert.notDeepEqual(pose(1), start);
        assert.deepEqual(pose(.5), middle);
        assert.deepEqual(pose(0), start);
        assert.ok(score.paused());
    });
}
