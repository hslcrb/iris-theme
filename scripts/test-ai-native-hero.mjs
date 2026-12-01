import assert from "node:assert/strict";
import test from "node:test";
import { advanceHeroTime, heroFrame, HERO_ROLES, INTRO_DURATION, ROLE_DURATION, ROLE_START } from "../app/third-portfolio/hero-timeline.ts";

test("the entrance has ordered construction, infrastructure, collapse, reveal and live phases", () => {
    const times = [0, 2599, 2600, 4099, 4100, 4799, 4800, 6499, 6500];
    assert.deepEqual(times.map(time => heroFrame(time).phase), ["build", "build", "connect", "connect", "collapse", "collapse", "reveal", "reveal", "live"]);
    assert.equal(heroFrame(INTRO_DURATION).progress, 1);
    assert.equal(heroFrame(0).title, "");
    assert.equal(heroFrame(6000).title, "AI native.");
});

test("all four requested roles type, hold, erase and cycle without mutating copy", () => {
    assert.deepEqual(HERO_ROLES.map(role => role.text), ["Publisher", "Developer", "(your) Partner", "A-HumanResource"]);
    for (let i = 0; i < 4; i++) {
        const start = ROLE_START + i * ROLE_DURATION;
        assert.equal(heroFrame(start).text, "");
        assert.equal(heroFrame(start + 1700).text, HERO_ROLES[i].text);
        assert.equal(heroFrame(start + 4000).text, "");
        assert.ok(heroFrame(start + 1700).roleOpacity > 0.99);
        assert.equal(heroFrame(start + ROLE_DURATION).roleIndex, (i + 1) % 4);
    }
});

test("reduced motion immediately shows complete stable content", () => {
    for (const time of [0, 3300, 18000]) {
        const frame = heroFrame(time, true);
        assert.equal(frame.phase, "live");
        assert.equal(frame.text, "Publisher");
        assert.equal(frame.title, "AI native.");
        assert.equal(frame.roleY, 0);
        assert.equal(frame.caretVisible, false);
    }
});

test("pause freezes time and resuming from a hidden tab cannot skip the sequence", () => {
    assert.equal(advanceHeroTime(1200, 30000, true), 1200);
    assert.equal(advanceHeroTime(1200, 30000, false), 1300);
    assert.equal(advanceHeroTime(1200, 33, false), 1233);
    assert.equal(advanceHeroTime(1200, -1, false), 1200);
    assert.equal(heroFrame(Number.NaN).phase, "build");
});
