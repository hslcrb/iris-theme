import assert from "node:assert/strict";
import test from "node:test";
import { hetrasPresentation as hetras } from "./hetras-content.ts";
import { sejongPresentation as sejong } from "./sejong-content.ts";
import { beatForChoice, movePresentation, slideBeats } from "./steps.ts";

test("the introductory explanation completes before the comparison starts", () => {
    assert.deepEqual(movePresentation(hetras.slides, { slide: 0, beat: 0 }, 1), { slide: 0, beat: 1 });
    assert.deepEqual(movePresentation(hetras.slides, { slide: 0, beat: 3 }, 1), { slide: 1, beat: 0 });
    assert.deepEqual(movePresentation(hetras.slides, { slide: 1, beat: 0 }, -1), { slide: 0, beat: 3 });
});

test("a gift's real reverse is visited before the next card", () => {
    const gift = hetras.slides.find(slide => slide.id === "gift-cards");
    assert.deepEqual(slideBeats(gift).map(beat => [beat.choice, beat.flipped]), [
        [0, false], [0, true], [1, false], [2, false], [3, false],
    ]);
    assert.equal(beatForChoice(gift, 0, true), 1);
    assert.equal(beatForChoice(gift, 3), 4);
});

test("direct option selection and following steps use one position", () => {
    const slide = sejong.slides.findIndex(item => item.id === "reference-decisions");
    const beat = beatForChoice(sejong.slides[slide], 1);
    assert.deepEqual(movePresentation(sejong.slides, { slide, beat }, 1), { slide, beat: 2 });
    assert.deepEqual(movePresentation(sejong.slides, { slide, beat }, -1), { slide, beat: 0 });
    assert.deepEqual(movePresentation(sejong.slides, { slide, beat: 2 }, 1), { slide: slide + 1, beat: 0 });
});

test("the manuscript's opening, reference, demonstration and closing order is preserved", () => {
    assert.deepEqual(hetras.slides.map(slide => slide.id), [
        "purchase-questions", "information-order", "reference-criteria", "representative-scent", "fig-notes", "application-steps", "scent-families", "product-size", "gift-cards", "product-information", "hetras-complete",
    ]);
    assert.deepEqual(sejong.slides.map(slide => slide.id), [
        "opening", "audience-question", "reference-decisions", "information-architecture", "wireframe-to-screen", "purpose-pathways", "calendar-and-programs", "program-categories", "visit-planning", "review-process", "closing",
    ]);
    assert.equal(hetras.next.href, "/third-portfolio/pres-2/");
    for (const deck of [hetras, sejong]) assert.ok(deck.sourceHref.endsWith("26.12.02.%EB%B0%9C%ED%91%9C/Note.md"));
});

test("every presented step is reversible and both ends stay bounded", () => {
    for (const deck of [hetras, sejong]) {
        let position = { slide: 0, beat: 0 };
        const visited = [];
        assert.deepEqual(movePresentation(deck.slides, position, -1), position);
        for (let guard = 0; guard < 200; guard += 1) {
            visited.push(position);
            const next = movePresentation(deck.slides, position, 1);
            if (next.slide === position.slide && next.beat === position.beat) break;
            position = next;
        }
        assert.equal(visited.length, 32);
        assert.equal(position.slide, deck.slides.length - 1);
        assert.deepEqual(movePresentation(deck.slides, position, 1), position);
        for (let index = visited.length - 2; index >= 0; index -= 1) {
            position = movePresentation(deck.slides, position, -1);
            assert.deepEqual(position, visited[index]);
        }
    }
});
