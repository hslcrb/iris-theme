import assert from "node:assert/strict";
import test from "node:test";
import { advanceWorldTime, graphemes, WORLD_COPY, WORLD_LINE_DURATION, WORLD_RISE_DURATION, worldIntroductionFrame } from "../app/third-portfolio/world-introduction.ts";

test("both languages complete every introduction and hold it before rising", () => {
    for (const lines of Object.values(WORLD_COPY)) {
        lines.forEach((text, index) => {
            for (const offset of [3500, 5000, WORLD_LINE_DURATION - 1]) {
                const frame = worldIntroductionFrame(index * WORLD_LINE_DURATION + offset, lines);
                assert.equal(frame.text, text);
                assert.equal(frame.typing, false);
                assert.equal(frame.y, 0);
            }
        });
    }
});

test("a new line enters from below while the completed old line rises, including wraparound", () => {
    for (const lines of Object.values(WORLD_COPY)) {
        for (let cycle = 1; cycle <= lines.length + 1; cycle++) {
            const start = cycle * WORLD_LINE_DURATION;
            const before = worldIntroductionFrame(start, lines);
            assert.equal(before.previous, lines[(cycle - 1) % lines.length]);
            assert.equal(before.previousOpacity, 1);
            assert.equal(before.y, 100);
            const moving = worldIntroductionFrame(start + WORLD_RISE_DURATION / 2, lines);
            assert.ok(moving.y > 0 && moving.y < 100);
            assert.ok(moving.previousY < 0 && moving.previousY > -100);
            const settled = worldIntroductionFrame(start + WORLD_RISE_DURATION, lines);
            assert.equal(settled.y, 0);
            assert.equal(settled.previousOpacity, 0);
        }
    }
});

test("typing never splits composed Korean, emoji families or combining accents", () => {
    const value = "한👨‍👩‍👧‍👦é";
    const units = graphemes(value);
    assert.equal(units.length, 3);
    for (let i = 0; i <= 3; i++) {
        assert.equal(worldIntroductionFrame(350 + i * 55, [value]).text, units.slice(0, i).join(""));
    }
});

test("reduced motion has a complete stable introduction without typing or vertical transitions", () => {
    for (const lines of Object.values(WORLD_COPY)) {
        const initial = worldIntroductionFrame(0, lines, true);
        assert.equal(initial.text, lines.at(-1));
        assert.equal(initial.typing, false);
        assert.equal(initial.opacity, 1);
        assert.equal(initial.y, 0);
        assert.deepEqual(worldIntroductionFrame(100000, lines, true), initial);
    }
});

test("suspension freezes elapsed time and resuming cannot jump several lines", () => {
    assert.equal(advanceWorldTime(4500, 100000, true), 4500);
    assert.equal(advanceWorldTime(4500, 100000, false), 4564);
    assert.equal(advanceWorldTime(4500, -20, false), 4500);
    assert.equal(advanceWorldTime(4500, NaN, false), 4500);
    assert.equal(advanceWorldTime(4500, 16, false), 4516);
});
