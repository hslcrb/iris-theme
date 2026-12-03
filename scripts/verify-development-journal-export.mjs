import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const compiled = JSON.parse(readFileSync(new URL("../artifacts/development-journal.json", import.meta.url), "utf8"));
const pages = [["development/index.html", "en"], ["development/en/index.html", "en"], ["development/ko/index.html", "ko"]];
for (const [page, locale] of pages) {
    const actual = readFileSync(new URL("../out/" + page, import.meta.url), "utf8");
    const journal = compiled.editions[locale];
    assert.ok(actual.includes(journal.html), `Complete compiled article missing from ${page}`);
    for (const group of journal.taskGroups) {
        for (const task of group.tasks) {
            assert.ok(actual.includes(`href="#${task.id}"`), `Task link missing: ${task.id} in ${page}`);
            assert.ok(journal.html.includes(`id="${task.id}"`), `Task target missing: ${task.id}`);
        }
    }
    for (const [, path] of journal.html.matchAll(/<img\b[^>]*\bsrc="(\/images\/development\/[^"]+)"/g)) {
        assert.ok(existsSync(new URL("../out" + path, import.meta.url)), `Exported journal image missing: ${path}`);
    }
    if (locale === "ko" && journal.sourceLanguageFragments > 0) assert.ok(actual.includes("journal-source-language-note"), "Missing source-language disclosure");
    console.log(`Verified ${page}: complete compiled article, task links and local images.`);
}
