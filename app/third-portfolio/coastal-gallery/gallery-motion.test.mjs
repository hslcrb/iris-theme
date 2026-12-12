import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { cameraAt, COLUMNS, panelPosition, PLACE_COUNT, placeAt, placeProgress, scrollProgress, WALL_RADIUS } from "./gallery-motion.ts";

test("native scroll progress clamps, reverses and handles a zero-length track", () => {
    assert.equal(scrollProgress(-20, 6000, 1000), 0);
    assert.equal(scrollProgress(2500, 6000, 1000), .5);
    assert.equal(scrollProgress(6000, 6000, 1000), 1);
    assert.equal(scrollProgress(20, 500, 500), 0);
    const positions = [0, 500, 2500, 5000, 2500, 500, 0];
    assert.deepEqual(positions.map(y => scrollProgress(y,6000,1000)), [0,.1,.5,1,.5,.1,0]);
});
test("every destination centers its physical wall station", () => {
    assert.equal(placeAt(0), -1);
    for (let i=0; i<PLACE_COUNT; i++) {
        const p = placeProgress(i), view = cameraAt(p, 1.6), panel = panelPosition(i*4, 1);
        assert.equal(placeAt(p), i);
        assert.ok(Math.abs(view.target[0] - panel.x) < 1e-9);
        assert.ok(Math.abs(view.target[2] - panel.z) < 1e-9);
        assert.ok(Math.abs(view.target[1] - panel.y) < .15);
        assert.equal(view.focus, 1);
    }
});
test("camera stays inside the curved wall and is deterministic across responsive viewports", () => {
    for (const aspect of [.42,.5,1,1.78,2.4]) {
        for(let i=0; i<=1000; i++){
            const p=i/1000, view=cameraAt(p,aspect,.8,-.9);
            assert.ok([...view.position,...view.target,view.focus].every(Number.isFinite));
            assert.ok(Math.hypot(view.position[0],view.position[2]) < WALL_RADIUS-2);
            assert.ok(view.focus >= 0 && view.focus <= 1);
            assert.deepEqual(view, cameraAt(p,aspect,.8,-.9));
        }
    }
    assert.ok(Math.hypot(...[cameraAt(.2,.42).position[0],cameraAt(.2,.42).position[2]]) < Math.hypot(...[cameraAt(.2,1.8).position[0],cameraAt(.2,1.8).position[2]]));
    for(let c=0;c<COLUMNS;c++) assert.ok(Math.abs(Math.hypot(panelPosition(c,1).x,panelPosition(c,1).z)-WALL_RADIUS)<1e-9);
});
test("route uses shader meshes, scroll invalidation and no autoplay or human silhouette", () => {
    const component=readFileSync(new URL("./CoastalGallery.tsx",import.meta.url),"utf8");
    const renderer=readFileSync(new URL("./gallery-webgl.ts",import.meta.url),"utf8");
    assert.match(component,/addEventListener\("scroll", schedule, \{ passive: true \}\)/);
    assert.match(renderer,/new THREE\.WebGLRenderer/);
    assert.match(renderer,/new THREE\.ShaderMaterial/);
    assert.match(renderer,/new THREE\.PerspectiveCamera/);
    assert.match(renderer,/new THREE\.Raycaster/);
    assert.doesNotMatch(component,/\b(?:Visitor|playingRef|DURATION|setInterval)\b|<video\b/);
    assert.doesNotMatch(renderer,/\b(?:uTime|clock|Visitor)\b/);
});
