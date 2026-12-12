import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { createRequire } from "node:module";

const read = name => readFileSync(new URL(name, import.meta.url), "utf8");
const nativeRequire = createRequire(import.meta.url);
const modules = new Map();
function load(name) {
    if (modules.has(name)) return modules.get(name);
    const result = ts.transpileModule(read(name + ".ts"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
    const compiledModule = { exports: {} };
    modules.set(name, compiledModule.exports);
    const require = spec => spec.startsWith("./") ? load(spec) : nativeRequire(spec);
    new Function("module", "exports", "require", result.outputText)(compiledModule, compiledModule.exports, require);
    modules.set(name, compiledModule.exports);
    return compiledModule.exports;
}
const { scrollProgress, fieldPose, damping } = load("./field-motion");
const { makeField, FIELD_POINTS, STRIDE } = load("./field-geometry");

test("native scroll is clamped, reversible and independent of elapsed time", () => {
    assert.equal(scrollProgress(120, 1100, 100, 40), 0);
    assert.equal(scrollProgress(-460, 1100, 100, 40), .5);
    assert.equal(scrollProgress(-1600, 1100, 100, 40), 1);
    for (let i = 0; i <= 1000; i++) {
        const p = i / 1000;
        const pose = fieldPose(p);
        assert.ok(Object.values(pose).every(Number.isFinite));
        assert.deepEqual(pose, fieldPose(p));
        assert.ok(pose.dissolve >= 0 && pose.dissolve <= 1);
    }
    assert.equal(fieldPose(0).travel, 0);
    assert.equal(fieldPose(1).travel, 18);
    assert.equal(fieldPose(0).dissolve, 0);
    assert.equal(fieldPose(1).dissolve, 1);
    let value = 0;
    for (let i = 0; i < 120; i++) value = damping(value, 1, 1 / 60, 8.5);
    assert.ok(value > .999);
    for (let i = 0; i < 120; i++) value = damping(value, 0, 1 / 60, 8.5);
    assert.ok(value < .001);
});
test("seeded field has finite, reproducible, far-to-near data and varied blossoms", () => {
    const a = makeField(FIELD_POINTS), b = makeField(FIELD_POINTS);
    assert.equal(a.length, FIELD_POINTS * STRIDE);
    assert.deepEqual(a, b);
    let flowers = 0, previousZ = -Infinity;
    for (let i = 0; i < a.length; i += STRIDE) {
        assert.ok(a.subarray(i, i + STRIDE).every(Number.isFinite));
        assert.ok(a[i + 2] >= previousZ);
        previousZ = a[i + 2];
        assert.ok(a[i + 3] > 0);
        flowers += a[i + 7];
    }
    assert.ok(flowers > FIELD_POINTS * .25 && flowers < FIELD_POINTS * .6);
});
test("interactive route uses GPU geometry, not a video or a frame sequence", () => {
    const renderer = read("./field-webgl.ts"), ui = read("./WildflowerField.tsx");
    const shaders = read("./field-shaders.ts"), css = read("./WildflowerField.module.css");
    assert.match(renderer, /getContext\("webgl"/);
    assert.match(renderer, /drawArrays\(context\.POINTS/);
    assert.match(shaders, /gl_PointCoord/);
    assert.match(shaders, /uDissolve/);
    assert.match(ui, /window\.addEventListener\("scroll"/);
    assert.match(ui, /webglcontextlost/);
    assert.match(ui, /IntersectionObserver/);
    assert.match(css, /prefers-reduced-motion/);
    assert.doesNotMatch(ui + renderer, /<video|\.mp4|addEventListener\("wheel"/i);
});
