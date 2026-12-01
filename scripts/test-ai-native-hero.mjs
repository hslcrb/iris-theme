import assert from "node:assert/strict";
import test from "node:test";
import {
    advanceHeroTime, chooseHeroCanvasPaint, finishHeroCanvasPaint, heroFrame,
    HERO_ROLES, INTRO_DURATION, ROLE_DURATION, ROLE_HANDOFF, ROLE_START,
} from "../app/third-portfolio/hero-timeline.ts";

test("the Suwon story moves through restoration, construction, ascent, celebration and the live field", () => {
    const times = [0, 1599, 1600, 4299, 4300, 6999, 7000, 9199, 9200, 10799, 10800, 13199, 13200];
    assert.deepEqual(times.map(time => heroFrame(time).phase), [
        "build", "build", "restore", "restore", "connect", "connect", "ascend", "ascend",
        "celebrate", "celebrate", "reveal", "reveal", "live",
    ]);
    assert.equal(INTRO_DURATION, 13200);
    assert.equal(heroFrame(INTRO_DURATION).progress, 1);
    assert.equal(heroFrame(10800).headline, 0);
    assert.equal(heroFrame(0).title, "");
    assert.equal(heroFrame(12050).title, "AI native.");
    assert.equal(heroFrame(11850).headline, 1);
});

test("all four requested roles repeat exactly 1.5 times faster while preserving full readable holds", () => {
    assert.deepEqual(HERO_ROLES.map(role => role.text), ["Publisher", "Developer", "(your) Partner", "A-HumanResource"]);
    assert.equal(ROLE_DURATION, 4200 / 1.5);
    assert.equal(ROLE_DURATION * HERO_ROLES.length, 11200);
    for (let i = 0; i < 4; i++) {
        const start = ROLE_START + i * ROLE_DURATION;
        assert.equal(heroFrame(start).text, "");
        for (const local of [700, 1500, 2400, 2799]) {
            const frame = heroFrame(start + local);
            assert.equal(frame.text, HERO_ROLES[i].text);
            assert.equal(frame.roleOpacity, 1);
            assert.equal(frame.roleY, 0);
        }
        assert.equal(heroFrame(start + ROLE_DURATION).roleIndex, (i + 1) % 4);
    }
});

test("overlapping role layers keep text and illustrations present at every handoff including the loop", () => {
    for (let cycle = 1; cycle <= 5; cycle++) {
        const start = ROLE_START + cycle * ROLE_DURATION;
        const previousIndex = (cycle - 1) % 4;
        const incomingIndex = cycle % 4;
        const boundary = heroFrame(start);
        assert.equal(boundary.roleLayers[previousIndex].opacity, 1);
        assert.equal(boundary.roleLayers[previousIndex].text, HERO_ROLES[previousIndex].text);
        assert.equal(boundary.roleLayers[previousIndex].y, 0);
        assert.equal(boundary.roleLayers[incomingIndex].opacity, 0);
        for (let local = 0; local <= ROLE_HANDOFF + 100; local += 8) {
            const frame = heroFrame(start + local);
            const opacity = frame.roleLayers.reduce((sum, layer) => sum + layer.opacity, 0);
            assert.ok(Math.abs(opacity - 1) < 1e-10, `continuous image coverage at cycle ${cycle}, ${local}ms`);
            assert.ok(frame.roleLayers.some(layer => layer.text.length > 0 && layer.opacity >= 0.49),
                `readable text survives at cycle ${cycle}, ${local}ms`);
        }
        const midpoint = heroFrame(start + ROLE_HANDOFF / 2);
        assert.ok(midpoint.roleLayers[previousIndex].y < 0);
        assert.ok(midpoint.roleLayers[incomingIndex].y > 0);
        assert.ok(midpoint.roleLayers[previousIndex].text.length < HERO_ROLES[previousIndex].text.length);
    }
});

test("role transforms and opacities do not jump when the active role changes", () => {
    for (let cycle = 1; cycle <= 4; cycle++) {
        const time = ROLE_START + cycle * ROLE_DURATION;
        const before = heroFrame(time - 0.01);
        const after = heroFrame(time + 0.01);
        const outgoing = (cycle - 1) % 4;
        assert.ok(Math.abs(before.roleLayers[outgoing].opacity - after.roleLayers[outgoing].opacity) < 0.001);
        assert.ok(Math.abs(before.roleLayers[outgoing].y - after.roleLayers[outgoing].y) < 0.001);
    }
});

test("simultaneously visible role and caption lines stay geometrically separated", () => {
    // CSS percentage transforms use each line's own height; cover both typography scales.
    const layouts = [
        { name: "desktop", roleHeights: [88.8, 88.8, 88.8, 79.2], captionHeight: 22.4 },
        { name: "narrow mobile", roleHeights: [34.8, 34.8, 34.8, 28.8], captionHeight: 19.2 },
        { name: "wide mobile", roleHeights: [55.2, 55.2, 55.2, 45.6], captionHeight: 19.2 },
    ];
    for (const layout of layouts) {
        for (let cycle = 1; cycle <= 4; cycle++) {
            const outgoingIndex = (cycle - 1) % 4;
            const incomingIndex = cycle % 4;
            for (let local = 0; local <= ROLE_HANDOFF; local += 8) {
                const frame = heroFrame(ROLE_START + cycle * ROLE_DURATION + local);
                const outgoing = frame.roleLayers[outgoingIndex];
                const incoming = frame.roleLayers[incomingIndex];
                if (outgoing.opacity <= 0.2 || incoming.opacity <= 0.2) continue;
                const outgoingBottom = (outgoing.y / 100 + 0.5) * layout.roleHeights[outgoingIndex];
                const incomingTop = (incoming.y / 100 - 0.5) * layout.roleHeights[incomingIndex];
                assert.ok(incomingTop > outgoingBottom,
                    `${layout.name} role boxes overlap at handoff ${cycle}, ${local}ms`);
                const outgoingCaptionBottom = (outgoing.y / 100 + 0.5) * layout.captionHeight;
                const incomingCaptionTop = (incoming.y / 100 - 0.5) * layout.captionHeight;
                assert.ok(incomingCaptionTop > outgoingCaptionBottom,
                    `${layout.name} caption boxes overlap at handoff ${cycle}, ${local}ms`);
            }
        }
    }
});

test("reduced motion immediately shows one complete stable role and no animated caret", () => {
    const expected = heroFrame(0, true);
    for (const time of [0, 3300, 18000, 62000, Number.NaN]) {
        const frame = heroFrame(time, true);
        assert.deepEqual(frame, expected);
        assert.equal(frame.phase, "live");
        assert.equal(frame.text, "Publisher");
        assert.equal(frame.title, "AI native.");
        assert.equal(frame.roleY, 0);
        assert.equal(frame.caretVisible, false);
        assert.deepEqual(frame.roleLayers.map(layer => layer.opacity), [1, 0, 0, 0]);
    }
});

test("skip lands in a fully readable live introduction", () => {
    const frame = heroFrame(Math.max(INTRO_DURATION, ROLE_START + 1000));
    assert.equal(frame.phase, "live");
    assert.equal(frame.title, "AI native.");
    assert.equal(frame.text, "Publisher");
    assert.equal(frame.headline, 1);
    assert.equal(frame.roleOpacity, 1);
    assert.equal(frame.captionOpacity, 1);
});

test("pause freezes the shared clock and delayed frames cannot skip the story", () => {
    assert.equal(advanceHeroTime(1200, 30000, true), 1200);
    assert.equal(advanceHeroTime(1200, 30000, false), 1300);
    assert.equal(advanceHeroTime(1200, 33, false), 1233);
    assert.equal(advanceHeroTime(1200, -1, false), 1200);
    assert.equal(advanceHeroTime(1200, Number.NaN, false), 1200);
    assert.equal(advanceHeroTime(Number.NaN, 20, false), 20);
    assert.equal(advanceHeroTime(-50, 20, false), 20);
    for (const time of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, -1]) {
        assert.deepEqual(heroFrame(time), heroFrame(0));
    }
});

test("cheap canvas drawing retains the wide 60 Hz and compact 30 Hz cadence", () => {
    for (const [interval, expectedPaints] of [[1000 / 60, 60], [1000 / 30, 30]]) {
        let schedule = finishHeroCanvasPaint(0, 0, 2, interval);
        let paints = 0;
        for (let frame = 1; frame <= 60; frame++) {
            const now = frame * 1000 / 60;
            const turn = chooseHeroCanvasPaint(schedule, now, now, interval);
            schedule = turn.schedule;
            if (turn.paint) {
                paints++;
                schedule = finishHeroCanvasPaint(now, now, now + 2, interval);
            }
        }
        assert.equal(paints, expectedPaints);
    }
});

test("an expensive paint leaves a canvas-free callback and a measured recovery window", () => {
    const interval = 1000 / 60;
    const expensive = finishHeroCanvasPaint(100, 100, 180, interval);
    const first = chooseHeroCanvasPaint(expensive, 196, 196, interval);
    assert.equal(first.paint, false);
    assert.equal(chooseHeroCanvasPaint(first.schedule, 245, 245, interval).paint, false);
    assert.equal(chooseHeroCanvasPaint(first.schedule, 260, 260, interval).paint, true);

    // Even a delayed callback must yield once; an expired deadline alone is insufficient.
    const delayed = chooseHeroCanvasPaint(expensive, 1000, 1000, interval);
    assert.equal(delayed.paint, false);
    assert.equal(chooseHeroCanvasPaint(delayed.schedule, 1017, 1017, interval).paint, true);
});

test("canvas recovery does not throttle the shared clock and HTML opportunities", () => {
    const interval = 1000 / 60;
    let schedule = finishHeroCanvasPaint(0, 0, 40, interval);
    let elapsed = 0;
    let lastFrame = 0;
    const paints = [];
    for (const now of [56, 72, 88, 144, 160, 176]) {
        elapsed = advanceHeroTime(elapsed, now - lastFrame, false);
        lastFrame = now;
        const turn = chooseHeroCanvasPaint(schedule, now, now, interval);
        schedule = turn.schedule;
        paints.push(turn.paint);
        if (turn.paint) schedule = finishHeroCanvasPaint(now, now, now + 40, interval);
    }
    assert.deepEqual(paints, [false, false, true, false, false, true]);
    assert.equal(elapsed, 176);
});

test("forced control paints bypass canvas recovery and use the newest drawing cost", () => {
    const interval = 1000 / 60;
    const expensive = finishHeroCanvasPaint(100, 100, 180, interval);
    assert.equal(chooseHeroCanvasPaint(expensive, 190, 190, interval, true).paint, true);
    const refreshed = finishHeroCanvasPaint(190, 190, 192, interval);
    assert.equal(chooseHeroCanvasPaint(refreshed, 190, 192, interval).paint, false);
    assert.equal(chooseHeroCanvasPaint(refreshed, 207, 207, interval).paint, true);
});
