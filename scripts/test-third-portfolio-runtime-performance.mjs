import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const root = "app/third-portfolio/";
function between(source, start, end) {
    const a = source.indexOf(start);
    const b = source.indexOf(end, a + start.length);
    assert.ok(a >= 0 && b > a, "expected source boundary: " + start);
    return source.slice(a, b);
}

// Execute the actual selection function with deterministic substitutes for Three.js.
// This checks the selected ordered indices and calls, not the GPU or a browser.
function selectionHarness(width, optimized) {
    let writes = 0;
    let uploads = 0;
    let now = 0;
    let progress = 0;
    const camera = { position: { x: 0, distanceTo: point => Math.abs(camera.position.x - point) }, updateMatrixWorld() {} };
    const fog = { density: .01 };
    const frustum = { setFromProjectionMatrix() {}, intersectsSphere: sphere => sphere.center >= -50 };
    const canvas = { dataset: {} };
    const treeBatches = [false, true].map(isPine => ({
        isPine, selected: [],
        records: Array.from({ length: 145 }, (_, index) => ({ matrix: index, sphere: { center: (index % 4 === 0 ? 1 : -1) * index, radius: index % 7 } })),
        parts: [0, 1].map(localMatrix => ({
            localMatrix,
            mesh: { count: 0, slots: [], setMatrixAt(slot, value) { writes++; this.slots[slot] = value; }, instanceMatrix: { set needsUpdate(value) { if (value) uploads++; } } },
        })),
    }));
    const carMatrix = { multiplyMatrices: (matrix, local) => matrix * 2 + local };
    const projectionView = { multiplyMatrices() {} };
    const performance = { now: () => now };
    let run;
    if (optimized) {
        const source = between(read(root + "seasons-scene.ts"), "    function selectVisibleTrees() {", "    function applyPixelBudget()");
        const body = source.replace("const candidates: { index: number; distance: number }[]", "const candidates");
        run = new Function("treeBatches", "camera", "projectionView", "frustum", "fog", "canvas", "carMatrix", "width", "performance",
            "let lastSelectionTime = -Infinity, lastSelectionProgress = -Infinity, easedProgress = 0;\n" + body +
            "\nreturn value => { easedProgress = value; selectVisibleTrees(); };"
        )(treeBatches, camera, projectionView, frustum, fog, canvas, carMatrix, width, performance);
    } else {
        let lastSelectionTime = -Infinity, lastSelectionProgress = -Infinity;
        // Reference behavior from the pre-optimization source: keep stable sort,
        // exact distance/frustum predicates, budgets and repeated writes.
        run = easedProgress => {
            if (now - lastSelectionTime < 180 && Math.abs(easedProgress - lastSelectionProgress) < .012) return;
            lastSelectionTime = now;
            lastSelectionProgress = easedProgress;
            const maxDistance = Math.min(360, 2.5 / fog.density);
            let count = 0;
            for (const batch of treeBatches) {
                const budget = width < 720 ? (batch.isPine ? 36 : 28) : (batch.isPine ? 60 : 44);
                const visible = batch.records.map((record, index) => ({ index, distance: camera.position.distanceTo(record.sphere.center) - record.sphere.radius }))
                    .filter(item => item.distance < maxDistance && frustum.intersectsSphere(batch.records[item.index].sphere))
                    .sort((a, b) => a.distance - b.distance).slice(0, budget);
                count += visible.length;
                for (const part of batch.parts) {
                    visible.forEach((item, slot) => part.mesh.setMatrixAt(slot, carMatrix.multiplyMatrices(batch.records[item.index].matrix, part.localMatrix)));
                    part.mesh.count = visible.length;
                    part.mesh.instanceMatrix.needsUpdate = true;
                }
            }
            canvas.dataset.visibleTrees = String(count);
        };
    }
    return {
        step(x, time, value) { camera.position.x = x; now = time; progress = value; run(progress); },
        snapshot() { return { total: canvas.dataset.visibleTrees, batches: treeBatches.map(batch => batch.parts.map(part => part.mesh.slots.slice(0, part.mesh.count))) }; },
        counts() { return { writes, uploads }; },
    };
}

for (const width of [640, 1200]) {
    test("tree selection is stable and avoids redundant uploads at width " + width, () => {
        const before = selectionHarness(width, false), after = selectionHarness(width, true);
        const sequence = [[0,0,0],[0,10,.001],[0,300,.03],[0,600,.06],[100,900,.09],[100,1200,.12],[-80,1500,.15],[-80,1800,.18],[0,2100,.21],[900,2400,.24],[900,2700,.27],[0,3000,.30]];
        let sawEmpty = false, sawRecovery = false;
        for (const [x, time, progress] of sequence) {
            before.step(x, time, progress);
            after.step(x, time, progress);
            const actual = after.snapshot();
            assert.deepEqual(actual, before.snapshot());
            if (actual.total === "0") sawEmpty = true;
            else if (sawEmpty) sawRecovery = true;
        }
        assert.ok(sawEmpty && sawRecovery, "empty selection and recovery must be exercised");
        assert.ok(after.counts().writes < before.counts().writes);
        assert.ok(after.counts().uploads < before.counts().uploads);
    });
}

function skylineHarness(source, cells, depthOf) {
    const declarations = between(source, "    const order = cells.map", "    const motionQuery");
    const sorting = between(source, "        if (view.cs !== previousDepthCs", "\n\n        for (const index of order)");
    return new Function("cells", "count", "depthOf", declarations + "\nreturn view => {" + sorting + "; return order.slice(); };")(cells, cells.length, depthOf);
}

test("skyline retains stable painter ordering and skips duplicate depth work", () => {
    const source = read(root + "ContributionSkyline.tsx");
    assert.equal(read(root + "archived-landing/ContributionSkyline.tsx"), source);
    const cells = Array.from({ length: 366 }, (_, index) => ({ week: Math.floor(index / 7), day: index % 7 }));
    const originalOrder = cells.map((_, index) => index);
    const depth = (view, x, y) => x * view.sn + y * view.cs;
    let calls = 0;
    const optimized = skylineHarness(source, cells, (view, x, y) => { calls++; return depth(view, x, y); });
    let previous;
    for (const yaw of [0,0,.1,.1,.6,.9,1,1,.8,0,0,0,.2,.2]) {
        const view = { cs: Math.cos(yaw), sn: Math.sin(yaw) };
        originalOrder.sort((left, right) => depth(view, cells[left].week + .5, cells[left].day + .5) - depth(view, cells[right].week + .5, cells[right].day + .5));
        const previousCalls = calls;
        assert.deepEqual(optimized(view), originalOrder);
        assert.equal(calls - previousCalls, previous === yaw ? 0 : cells.length);
        previous = yaw;
    }
});

test("cached labels match the original UTC formatters in both locales", () => {
    const source = read(root + "ContributionSkyline.tsx");
    const declarations = between(source, "    const monthLabels", "    let reduced");
    const months = Array.from({ length: 12 }, (_, index) => ({ date: "2026-" + String(index + 1).padStart(2, "0") + "-01", week: index * 4 }));
    const origin = Date.UTC(2025, 11, 28), DAY_MS = 86400000;
    for (const locale of ["ko", "en"]) {
        const monthFormat = new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-GB", { month: "short", timeZone: "UTC" });
        const weekdayFormat = new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-GB", { weekday: "short", timeZone: "UTC" });
        const labels = new Function("model", "monthFormat", "weekdayFormat", "origin", "DAY_MS", declarations + "\nreturn { monthLabels, weekdayLabels };")({ months }, monthFormat, weekdayFormat, origin, DAY_MS);
        assert.deepEqual(labels.monthLabels, months.map(month => ({ week: month.week, label: monthFormat.format(new Date(month.date + "T00:00:00Z")) })));
        assert.deepEqual(labels.weekdayLabels, [1,3,5].map(day => ({ day, label: weekdayFormat.format(new Date(origin + day * DAY_MS)) })));
    }
});

test("route preload matches the unchanged font-face URL and CORS mode", () => {
    const font = read(root + "portfolio-font.css").match(/src:\s*url\("([^"]+)"\)\s*format\("woff2"\)/);
    assert.ok(font);
    const layout = read(root + "layout.tsx");
    assert.ok(layout.includes('rel="preload" href="' + font[1] + '" as="font" type="font/woff2" crossOrigin="anonymous"'));
    assert.ok(layout.includes('<div id="third-portfolio-font-scope">{children}</div>'));
});
