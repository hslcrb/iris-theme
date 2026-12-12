import assert from "node:assert/strict";
import test from "node:test";
import { createPresentationWheelGesture, readPresentationWheelGesture } from "./wheel-gesture.ts";

function read(gesture, time, delta, options = {}) {
    return readPresentationWheelGesture(gesture, { time, delta, ...options });
}

test("a long 150-pixel wheel burst advances one beat despite gaps and elapsed cooldown", () => {
    const gesture = createPresentationWheelGesture();
    const deltas = [-60, -8, -8, -60, -8, -6];
    const advances = deltas.map((delta, index) => read(gesture, index * 240, delta));
    assert.deepEqual(advances, [-1, 0, 0, 0, 0, 0]);
    for (let time = 1250; time <= 4000; time += 50) assert.equal(read(gesture, time, -1), 0);
});

test("a pause after the final event allows the next gesture in the same direction", () => {
    const gesture = createPresentationWheelGesture();
    assert.equal(read(gesture, 0, 80), 1);
    assert.equal(read(gesture, 300, 80), 0);
    assert.equal(read(gesture, 750, 80), 1);
    assert.equal(read(gesture, 1000, 80), 0);
});

test("small reverse jitter stays in the burst but a clear reverse advances once", () => {
    const gesture = createPresentationWheelGesture();
    assert.equal(read(gesture, 0, 80), 1);
    assert.equal(read(gesture, 40, -4), 0);
    assert.equal(read(gesture, 80, 5), 0);
    assert.equal(read(gesture, 120, -20), 0);
    assert.equal(read(gesture, 160, -20), 0);
    assert.equal(read(gesture, 200, -20), -1);
    assert.equal(read(gesture, 240, -90), 0);
});

test("native scrolling retains the entire gesture after the pointer leaves its region", () => {
    const gesture = createPresentationWheelGesture();
    assert.equal(read(gesture, 0, -100, { native: true }), 0);
    assert.equal(read(gesture, 250, -100), 0);
    assert.equal(read(gesture, 500, 100), 0);
    assert.equal(read(gesture, 950, 100), 1);
});

test("an unfinished transition does not consume the first eligible wheel step", () => {
    const gesture = createPresentationWheelGesture();
    assert.equal(read(gesture, 0, 80, { ready: false }), 0);
    assert.equal(read(gesture, 100, 10, { ready: false }), 0);
    assert.equal(read(gesture, 200, 1), 1);
    assert.equal(read(gesture, 400, 80), 0);
});

test("opposite travel before the first step starts its own threshold", () => {
    const gesture = createPresentationWheelGesture();
    assert.equal(read(gesture, 0, 30), 0);
    assert.equal(read(gesture, 50, -30), 0);
    assert.equal(read(gesture, 100, -30), -1);
});
