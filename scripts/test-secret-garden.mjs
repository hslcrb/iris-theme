import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const read = (path) => readFile(new URL(`../${path}`, import.meta.url));
const base = "public/third-portfolio/secret-garden/";

test("release exports actual shared tree, roof, flowers and moon geometry within budget", async () => {
    const [bin, raw] = await Promise.all([read(base + "manwoldae.glb"), read("reference/third-portfolio/manwoldae/build-manifest.json")]);
    const stats = JSON.parse(raw);
    assert.equal(bin.toString("ascii", 0, 4), "glTF");
    assert.equal(bin.readUInt32LE(4), 2);
    assert.equal(bin.readUInt32LE(8), bin.length);
    assert.equal(createHash("sha256").update(bin).digest("hex"), stats.glb.sha256);
    assert.ok(bin.length < 1_400_000);
    const gltf = JSON.parse(bin.toString("utf8", 20, 20 + bin.readUInt32LE(12)));
    assert.ok(gltf.extensionsRequired.includes("EXT_meshopt_compression"));
    const tags = gltf.nodes.map(node => node.name).join("\n");
    for (const place of ["Hoegyeongjeon", "grand stair", "Secret Garden | Pine", "Secret Garden | Blossom", "Rose moon", "Lotus petals"]) {
        assert.ok(tags.includes(place), place);
    }
    assert.ok(gltf.meshes.some(mesh => mesh.primitives.some(prim => prim.attributes.COLOR_0 !== undefined)));
    assert.ok(!gltf.images?.length);
});

test("both local still compositions fit the first-view size limit", async () => {
    for (const format of ["wide", "portrait"]) {
        const bytes = await read(base + `garden-${format}.webp`);
        assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
        assert.ok(bytes.length < 280_000);
    }
});

test("localized navigation and artwork exist before motion and keep the historic anchors", async () => {
    const hero = await read("app/third-portfolio/SecretGarden.tsx").then(body => body.toString());
    assert.match(hero, /id="journey"/);
    assert.match(hero, /id="seasons-world"/);
    assert.match(hero, /href="#selected-work"/);
    assert.match(hero, /the-moonlit-garden-at-manwoldae/);
    assert.match(hero, /prefers-reduced-motion: reduce/);
    assert.match(hero, /fetchPriority="high"/);
    assert.match(hero, /webglcontextlost/);
    assert.match(hero, /안|정지 화면/);
});
