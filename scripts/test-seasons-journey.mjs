import test from "node:test";
import assert from "node:assert/strict";
import { journeyProgress, journeyCopyFrame, approachJourney } from "../app/third-portfolio/seasons-journey.ts";

test("native scrolling, restoration, overscroll and reverse travel map to the same journey", () => {
    assert.equal(journeyProgress(0, 7000, 1000), 0);
    assert.equal(journeyProgress(-3000, 7000, 1000), .5);
    assert.equal(journeyProgress(-6000, 7000, 1000), 1);
    assert.equal(journeyProgress(-9000, 7000, 1000), 1);
    assert.equal(journeyProgress(200, 7000, 1000), 0);
    assert.equal(journeyProgress(-1500, 7000, 1000), .25);
    assert.equal(journeyProgress(NaN, 0, 0), 0);
});

test("the opening and ending remain readable and each intermediate copy is fully visible at its resting center", () => {
    const centers = [0, .26, .5, .74, 1];
    centers.forEach((p, index) => {
        assert.equal(journeyCopyFrame(p, index).opacity, 1);
        assert.equal(journeyCopyFrame(p, index).active, true);
        assert.equal(journeyCopyFrame(p, index).y, -0);
        for(let other = 0; other < centers.length; other++) {
            if(other !== index) assert.ok(journeyCopyFrame(p, other).opacity < .01);
        }
    });
});

test("copy crosses upward on forward travel and returns symmetrically without autoplay state", () => {
    assert.ok(journeyCopyFrame(.23, 1).y > 0);
    assert.ok(journeyCopyFrame(.29, 1).y < 0);
    assert.ok(Math.abs(journeyCopyFrame(.23, 1).opacity - journeyCopyFrame(.29, 1).opacity) < 1e-9);
    assert.equal(journeyCopyFrame(.23, 1, true).y, 0);
});

test("camera input easing converges in both directions while reduced motion follows native position immediately", () => {
    let p = 0;
    for(let i = 0; i < 90; i++) p = approachJourney(p, .8, 16.667, false);
    assert.ok(Math.abs(p - .8) < .0001);
    for(let i = 0; i < 90; i++) p = approachJourney(p, .2, 16.667, false);
    assert.ok(Math.abs(p - .2) < .0001);
    assert.equal(approachJourney(.8, .2, 16, true), .2);
    assert.equal(approachJourney(.8, .2, -16, false), .8);
    assert.ok(approachJourney(0, 1, 60000, false) < .5);
});
