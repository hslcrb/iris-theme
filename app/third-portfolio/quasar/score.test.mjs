import assert from "node:assert/strict";
import test from "node:test";
import { chapters, captionOpacity, chapterAt, lastFrame, settleScroll } from "./score.ts";

test("chapter links land on the intended fully legible pose", () => {
    chapters.forEach((chapter, index) => {
        assert.equal(chapterAt(chapter.settle), index);
        assert.equal(captionOpacity(index, chapter.settle), 1);
    });
    for (const frame of [100, 184]) {
        assert.ok(chapters.every((_, index) => captionOpacity(index, frame) === 0));
    }
});

test("damping converges in either direction at different refresh rates", () => {
    for (const elapsed of [1000 / 120, 1000 / 60, 1000 / 30]) {
        let progress = 0;
        for (const target of [1, 80 / lastFrame, 0]) {
            for (let i = 0; i < 180; i++) {
                const next = settleScroll(progress, target, elapsed);
                assert.ok(next >= Math.min(progress, target) && next <= Math.max(progress, target));
                progress = next;
            }
            assert.equal(progress, target);
        }
    }
});
