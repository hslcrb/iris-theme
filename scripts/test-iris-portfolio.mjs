import assert from "node:assert/strict";
import test from "node:test";
import { chooseLocale } from "../app/third-portfolio/locale.ts";
import { BIG_BANG_DURATION, BIG_BANG_PHASES, bigBangGrid, renderBigBang } from "../app/third-portfolio/ascii-scene.ts";
import { canStartPortfolioAutoplay, portfolioAnimationFrame } from "../app/third-portfolio/scene-playback.ts";

test("neutral entry prefers a saved supported language, then ordered supported browser languages", () => {
    assert.equal(chooseLocale("en", ["ko-KR"]), "en");
    assert.equal(chooseLocale("ko", ["en-US"]), "ko");
    assert.equal(chooseLocale(null, ["ja-JP", "ko-KR", "en"]), "ko");
    assert.equal(chooseLocale(null, ["en-US", "ko-KR"]), "en");
    assert.equal(chooseLocale("invalid", ["fr"]), "en");
});

test("mobile and desktop ASCII frames preserve readable printable characters and distinct phases", () => {
    for (const width of [320, 768, 1280]) {
        const { columns, rows } = bigBangGrid(width);
        const frames = BIG_BANG_PHASES.map(({ time }) => renderBigBang(time, columns, rows));
        assert.equal(new Set(frames).size, BIG_BANG_PHASES.length);
        for (const frame of frames) {
            assert.match(frame, /^[\x20-\x7e\n]+$/);
            assert.equal(frame.split("\n").length, rows);
            assert.ok(frame.split("\n").every(line => line.length === columns));
        }
    }
});

test("the absolute timeline ends exactly and reduced motion prevents autoplay", () => {
    assert.equal(portfolioAnimationFrame(6000, BIG_BANG_DURATION).time, BIG_BANG_DURATION);
    const visible = { intersection: 1, documentVisible: true, reducedMotion: false, interacted: false, alreadyPlayed: false };
    assert.equal(canStartPortfolioAutoplay(visible), true);
    assert.equal(canStartPortfolioAutoplay({ ...visible, reducedMotion: true }), false);
    assert.equal(canStartPortfolioAutoplay({ ...visible, documentVisible: false }), false);
});
