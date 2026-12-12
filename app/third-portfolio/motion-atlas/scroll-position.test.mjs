import assert from "node:assert/strict";
import test from "node:test";
import { chapterProgress, chapterOffset } from "./scroll-position.ts";

test("a chapter button and native scrolling address the same frame in either direction", () => {
    for (const [stage, inset, multiple] of [[406, 40, 4], [810, 56, 4], [438, 40, 3.3]]) {
        const height = Math.round(stage * multiple);
        const top = 7173;
        for (const frame of [0, 46, 84, 166, 209, 161, 32, 0]) {
            const fraction = frame / 209;
            const y = chapterOffset(fraction, top, inset, height, stage);
            assert.ok(Math.abs(chapterProgress(top - y, inset, height, stage) - fraction) < 1e-10);
        }
        assert.equal(chapterProgress(top, inset, height, stage), 0);
        assert.equal(chapterProgress(-height, inset, height, stage), 1);
    }
});

test("one-screen reduced motion chapters keep a finite seek destination", () => {
    assert.equal(chapterOffset(.8, 100, 40, 500, 500), 60);
    assert.equal(chapterProgress(40, 40, 500, 500), 0);
});
