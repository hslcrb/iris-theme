import assert from "node:assert/strict";
import test from "node:test";
import { drawHeroScene } from "../app/third-portfolio/hero-scene.ts";

// Record the renderer's drawing commands without substituting its geometry.
// These checks establish drawing invariants, not browser paint performance.
function recordingSurface() {
    let frame;
    let path = [];
    const context = {
        globalAlpha: 1,
        globalCompositeOperation: "source-over",
        fillStyle: "#000000",
        save() {},
        restore() {},
        fillRect(...rectangle) {
            frame.background.push({ rectangle, color: this.fillStyle });
        },
        beginPath() { path = []; },
        moveTo() {},
        arc(x, y, radius, start, end) {
            path.push({ x, y, radius, start, end });
        },
        fill() {
            frame.batches.push({
                color: this.fillStyle,
                alpha: this.globalAlpha,
                dots: [...path],
            });
        },
    };
    return {
        render({ width = 1440, height = 900, elapsed = 0, pointer = { x: 0, y: 0, active: false }, reduced = false } = {}) {
            frame = { background: [], batches: [] };
            drawHeroScene(context, width, height, elapsed, pointer, reduced);
            return frame;
        },
    };
}

function dotsByPosition(frame) {
    return new Map(frame.batches.flatMap(({ color, alpha, dots }) =>
        dots.map(({ x, y, radius }) => [`${x},${y}`, { x, y, radius, color, alpha }])));
}

test("dots exist on the first frame and idle drawing never depends on elapsed time", () => {
    const surface = recordingSurface();
    const first = surface.render();
    assert.ok(first.batches.length > 0, "initial draw must already contain dots");
    assert.ok(first.batches.flatMap(batch => batch.dots).length > 1000);
    for (const elapsed of [1, 4750, 6500, 13200, 60000, 3600000, Number.NaN]) {
        assert.deepEqual(surface.render({ elapsed }), first);
    }
});

test("pointer contact affects only its local neighborhood and rest is fully restored", () => {
    const surface = recordingSurface();
    const baseline = surface.render();
    const pointer = { x: 144, y: 270, active: true };
    const active = surface.render({ elapsed: 60000, pointer });
    assert.notDeepEqual(active, baseline, "pointer contact must visibly change the field");
    assert.deepEqual(surface.render({ elapsed: 90000, pointer }), active,
        "holding still must not create an ambient wave");

    const before = dotsByPosition(baseline);
    const after = dotsByPosition(active);
    assert.equal(after.size, before.size, "contact must not create or remove particles");
    let unchanged = 0;
    let affected = 0;
    for (const [position, dot] of before) {
        // A conservative contact neighborhood avoids coupling this invariant to
        // the exact original falloff coefficient.
        if (Math.hypot(dot.x - pointer.x, dot.y - pointer.y) > 220) {
            assert.deepEqual(after.get(position), dot, "distant dots must be unchanged");
            unchanged++;
        } else if (JSON.stringify(after.get(position)) !== JSON.stringify(dot)) {
            affected++;
        }
    }
    assert.ok(unchanged > 1000);
    assert.ok(affected > 50);
    assert.deepEqual(surface.render({ elapsed: 120000 }), baseline,
        "pointer departure must restore the exact idle drawing");
});

test("reduced motion stays identical despite pointer input or time", () => {
    const surface = recordingSurface();
    const still = surface.render({ reduced: true });
    for (const elapsed of [0, 13200, 3600000]) {
        assert.deepEqual(surface.render({
            elapsed,
            reduced: true,
            pointer: { x: 144, y: 270, active: true },
        }), still);
    }
});

test("resizing produces finite bounded drawing batches and returning restores geometry", () => {
    const surface = recordingSurface();
    const desktop = surface.render();
    const mobile = surface.render({ width: 390, height: 844 });
    assert.notDeepEqual(mobile, desktop);
    for (const frame of [desktop, mobile]) {
        for (const batch of frame.batches) {
            assert.ok(batch.dots.length > 0 && batch.dots.length <= 8);
            for (const dot of batch.dots) {
                assert.ok(Number.isFinite(dot.x) && Number.isFinite(dot.y));
                assert.ok(Number.isFinite(dot.radius) && dot.radius > 0);
            }
        }
    }
    assert.deepEqual(surface.render(), desktop);
});

test("unusable canvas sizes emit no drawing commands", () => {
    const surface = recordingSurface();
    for (const dimensions of [
        { width: 0, height: 900 },
        { width: 1440, height: -1 },
        { width: Number.NaN, height: 900 },
        { width: 1440, height: Number.POSITIVE_INFINITY },
    ]) {
        assert.deepEqual(surface.render(dimensions), { background: [], batches: [] });
    }
});
