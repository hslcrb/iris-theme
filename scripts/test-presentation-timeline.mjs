import assert from "node:assert/strict";
import test from "node:test";
import { createPresentationTimeline, formatPresentationTime } from "../lib/presentation-timeline.ts";
import { portfolioScenes } from "../lib/portfolio-show-data.ts";

const scenes = [
    { id: "open", durationMs: 10000, cueTimesMs: [0, 3000, 6000] },
    { id: "why", durationMs: 70000, cueTimesMs: [0, 10000, 30000, 50000] },
    { id: "how", durationMs: 80000, cueTimesMs: [0, 10000, 30000, 60000] },
    { id: "close", durationMs: 20000, cueTimesMs: [0, 10000] },
];

test("exact scene and cue boundaries have no drift or off-by-one movement", () => {
    const timeline = createPresentationTimeline(scenes);
    assert.equal(timeline.durationMs, 180000);
    assert.deepEqual(timeline.at(2999), { scene: 0, cue: 0 });
    assert.deepEqual(timeline.at(3000), { scene: 0, cue: 1 });
    assert.deepEqual(timeline.at(9999), { scene: 0, cue: 2 });
    assert.deepEqual(timeline.at(10000), { scene: 1, cue: 0 });
    assert.deepEqual(timeline.at(180000), { scene: 3, cue: 1 });
    assert.deepEqual(timeline.at(900000), { scene: 3, cue: 1 });
    assert.deepEqual(timeline.at(-20), { scene: 0, cue: 0 });
});

test("one input reveals one cue, then changes section; backward travel is symmetric", () => {
    const timeline = createPresentationTimeline(scenes);
    const expected = [
        { scene: 0, cue: 0 }, { scene: 0, cue: 1 }, { scene: 0, cue: 2 },
        { scene: 1, cue: 0 }, { scene: 1, cue: 1 }, { scene: 1, cue: 2 }, { scene: 1, cue: 3 },
        { scene: 2, cue: 0 }, { scene: 2, cue: 1 }, { scene: 2, cue: 2 }, { scene: 2, cue: 3 },
        { scene: 3, cue: 0 }, { scene: 3, cue: 1 },
    ];
    let position = { scene: 0, cue: 0 };
    assert.deepEqual(timeline.step(position, -1), position);
    for (const next of expected.slice(1)) {
        position = timeline.step(position, 1);
        assert.deepEqual(position, next);
        assert.deepEqual(timeline.at(timeline.timeFor(position)), next);
    }
    assert.deepEqual(timeline.step(position, 1), position);
    for (const previous of expected.slice(0, -1).reverse()) {
        position = timeline.step(position, -1);
        assert.deepEqual(position, previous);
    }
});

test("invalid timing definitions fail before a presentation can render", () => {
    assert.throws(() => createPresentationTimeline([]));
    assert.throws(() => createPresentationTimeline([...scenes, scenes[0]]));
    assert.throws(() => createPresentationTimeline([{ id: "bad", durationMs: 0, cueTimesMs: [0] }]));
    assert.throws(() => createPresentationTimeline([{ id: "bad", durationMs: 1000, cueTimesMs: [0, 1000] }]));
    assert.throws(() => createPresentationTimeline([{ id: "bad", durationMs: 1000, cueTimesMs: [0, 500, 400] }]));
});

test("the display reaches exactly 0:00 after three minutes", () => {
    assert.equal(formatPresentationTime(180000), "3:00");
    assert.equal(formatPresentationTime(60001), "1:01");
    assert.equal(formatPresentationTime(60000), "1:00");
    assert.equal(formatPresentationTime(1), "0:01");
    assert.equal(formatPresentationTime(0), "0:00");
});

test("the authored show has eight scenes, exactly three minutes, and nine evidenced claims per project", () => {
    assert.equal(portfolioScenes.length, 8);
    assert.equal(createPresentationTimeline(portfolioScenes).durationMs, 180000);
    for (const project of ["sejong", "hetras"]) {
        const parts = portfolioScenes.filter(scene => scene.kind === "project" && scene.project === project);
        assert.deepEqual(parts.map(scene => scene.phase), ["WHY", "HOW", "WHAT"]);
        assert.equal(parts.reduce((count, scene) => count + scene.claims.length, 0), 9);
        for (const scene of parts) {
            assert.equal(scene.claims.length, 3);
            assert.equal(scene.cueTimesMs.length, 4);
            assert.ok(scene.claims.every(claim => claim.title && claim.detail && claim.source));
        }
    }
});
