import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { chapters, nextChapterIndex, showcaseCopy } from "../app/third-portfolio/narrative-showcase.ts";

test("the contact sheet has readable bilingual evidence and unique stable targets", async () => {
    assert.equal(chapters.length, 8);
    assert.equal(new Set(chapters.map(chapter => chapter.id)).size, chapters.length);
    for (const chapter of chapters) {
        assert.match(chapter.id, /^[a-z0-9-]+$/);
        assert.match(chapter.image, /^\/third-portfolio\//);
        await access(new URL(`../public${chapter.image}`, import.meta.url));
        for (const locale of ["ko", "en"]) {
            for (const field of ["title", "purpose", "decision", "stage", "evidence"])
                assert.ok(chapter.copy[locale][field].trim().length >= (field === "title" ? 2 : 5), `${chapter.id}:${locale}:${field}`);
        }
        if (chapter.visibility === "private") assert.equal(chapter.destination, undefined);
        else assert.match(chapter.destination, /^https:\/\//);
    }
    assert.match(showcaseCopy.ko.title, /[가-힣]/);
});

test("keyboard navigation wraps and honors Home/End without capturing other keys", () => {
    assert.equal(nextChapterIndex("ArrowLeft", 0, 8), 7);
    assert.equal(nextChapterIndex("ArrowRight", 7, 8), 0);
    assert.equal(nextChapterIndex("ArrowDown", 2, 8), 3);
    assert.equal(nextChapterIndex("ArrowUp", 2, 8), 1);
    assert.equal(nextChapterIndex("Home", 4, 8), 0);
    assert.equal(nextChapterIndex("End", 4, 8), 7);
    assert.equal(nextChapterIndex("Tab", 3, 8), null);
    assert.equal(nextChapterIndex("ArrowRight", 0, 0), null);
});

test("first render has native contents, reading and evidence routes independent of motion", async () => {
    const source = await readFile(new URL("../app/third-portfolio/NarrativeShowcase.tsx", import.meta.url), "utf8");
    const css = await readFile(new URL("../app/third-portfolio/NarrativeShowcase.module.css", import.meta.url), "utf8");
    assert.match(source, /role="tablist"/);
    assert.match(source, /aria-selected=/);
    assert.match(source, /role="tabpanel"/);
    assert.match(source, /<details/);
    assert.match(css, /prefers-reduced-motion/);
    assert.match(css, /pointer: fine/);
});
