import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { BURST_DURATION, PARTICLE_COUNT, coastalFrame, mayAnimate, particleSample } from "../app/third-portfolio/coastal-finale.ts";

test("finishes once, never fully flashes and ignores nonfinite time", () => {
    assert.equal(coastalFrame(-50).opacity, 0);
    assert.equal(coastalFrame(Number.NaN).opacity, 0);
    assert.equal(coastalFrame(BURST_DURATION).opacity, 0);
    assert.equal(coastalFrame(100).done, true);
    const frames = Array.from({ length: 420 }, (_, index) => coastalFrame(index / 100));
    assert.ok(Math.max(...frames.map(({ opacity }) => opacity)) <= 0.62);
    assert.ok(Math.min(...frames.map(({ opacity }) => opacity)) === 0);
    for (let i = 1; i < frames.length; i++) assert.ok(Math.abs(frames[i].opacity - frames[i - 1].opacity) < 0.03);
});

test("only animates while visible and enabled, unless reduced motion is requested", () => {
    assert.equal(mayAnimate(true, true, false, false), true);
    assert.equal(mayAnimate(false, true, false, false), false);
    assert.equal(mayAnimate(true, false, false, false), false);
    assert.equal(mayAnimate(true, true, true, false), false);
    assert.equal(mayAnimate(true, true, false, true), false);
});

test("bounded reproducible particles stay finite and within modest world extents", () => {
    assert.ok(PARTICLE_COUNT <= 192);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const a = particleSample(i, 1.17);
        assert.deepEqual(particleSample(i, 1.17), a);
        assert.ok(a.every(Number.isFinite));
        const [x, y, z] = a;
        assert.ok(Math.abs(x) < 40);
        assert.ok(y > 1 && y < 32);
        assert.ok(z < -28 && z > -90);
    }
});

test("Blender source, GLB and poster match the authored catalog, none disguises the fallback", () => {
    const dir = new URL("../public/third-portfolio/coastal-finale/", import.meta.url);
    const files = JSON.parse(readFileSync(new URL("manifest.json", dir), "utf8"));
    assert.ok(files.meshes >= 12);
    assert.equal(files.runtimeFireworks, "browser-only, not baked into poster");
    const root = new URL("../", import.meta.url);
    for (const [path, digest] of Object.entries(files.sha256)) {
        const bytes = readFileSync(new URL(path, root));
        assert.equal(createHash("sha256").update(bytes).digest("hex"), digest);
    }
    const bytes = readFileSync(new URL("coastal-finale.glb", dir));
    assert.equal(bytes.toString("ascii", 0, 4), "glTF");
    assert.equal(bytes.readUInt32LE(4), 2);
    assert.equal(bytes.readUInt32LE(8), bytes.length);
    assert.ok(bytes.length < 600_000);
    const json = JSON.parse(bytes.toString("utf8", 20, 20 + bytes.readUInt32LE(12)));
    assert.ok(json.meshes.length >= 12);
    assert.ok(json.materials.every(material => "KHR_materials_unlit" in material.extensions));
    assert.ok(json.meshes[0].primitives[0].attributes.COLOR_0 >= 0);
    assert.ok(json.accessors.some(({ type, count }) => type === "VEC3" && count > 100));
});

test("fallback and normal teardown share idempotent owned graphics cleanup", () => {
    const source = readFileSync(new URL("../app/third-portfolio/CoastalFinale.tsx", import.meta.url), "utf8");
    assert.match(source, /function releaseGraphics\(\) \{[\s\S]+?release\(scene\);\s+scene = undefined;[\s\S]+?renderer\?\.dispose\(\);\s+renderer = undefined;/);
    assert.match(source, /function fallback\(\) \{\s+if \(failed \|\| disposed\) return;[\s\S]+?releaseGraphics\(\);\s+setStage\("fallback"\);/);
    assert.match(source, /exposure\.disconnect\(\);\s+releaseGraphics\(\);/);
});
