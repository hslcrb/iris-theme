import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Marked } from "marked";
import { journalDestination, renderDevelopmentJournal } from "../lib/development-journal.ts";

test("the complete canonical journal renders all headings, anchors, images and table rows", () => {
    const source = readFileSync(new URL("../docs/portfolio-development-log.md", import.meta.url), "utf8");
    const parsed = new Marked().lexer(source);
    const journal = renderDevelopmentJournal(source);
    assert.deepEqual(journal.headings.map(({ text, depth }) => ({ text, depth })), parsed.filter((token) => token.type === "heading").map(({ text, depth }) => ({ text, depth })));
    assert.equal((journal.html.match(/<tbody>/g) || []).length, parsed.filter((token) => token.type === "table").length);
    assert.equal((journal.html.match(/<tr>/g) || []).length, parsed.filter((token) => token.type === "table").reduce((total, table) => total + table.rows.length + 1, 0));
    for (const [, id] of source.matchAll(/<a id="([a-z0-9-]+)"><\/a>/g)) {
        assert.ok(journal.html.includes(`id="${id}"`));
    }
    for (const [, alt, destination] of source.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
        assert.ok(journal.html.includes(`alt="${alt}"`));
        assert.ok(journal.html.includes(`src="${journalDestination(destination, true)}"`));
    }
    const ids = [...journal.html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(ids.length, new Set(ids).size);
    assert.ok(journal.html.includes('role="region" aria-label="Development record table" tabindex="0"'));
});

test("source-relative links resolve against docs, while images use published paths", () => {
    assert.equal(journalDestination("content-sources.md"), "https://github.com/hslcrb/iris-theme/blob/main/docs/content-sources.md");
    assert.equal(journalDestination("../lib/content.ts#test"), "https://github.com/hslcrb/iris-theme/blob/main/lib/content.ts#test");
    assert.equal(journalDestination("images/development/initial-portal.png", true), "/images/development/initial-portal.png");
    assert.equal(journalDestination("#original-portal"), "#original-portal");
    assert.equal(journalDestination("https://rhee.life/"), "https://rhee.life/");
    assert.throws(() => journalDestination("javascript:alert(1)"));
    assert.throws(() => journalDestination("../private/image.png", true));
});

test("heading fragments remain unique beside published anchors and unsupported raw HTML fails closed", () => {
    const rendered = renderDevelopmentJournal('<a id="same"></a>\n\n## Same\n\nA **complete** paragraph with `code`.\n\n## Same\n');
    assert.deepEqual(rendered.headings.map(({ id }) => id), ["same-2", "same-3"]);
    assert.ok(rendered.html.includes("A <strong>complete</strong> paragraph with <code>code</code>."));
    assert.throws(() => renderDevelopmentJournal('<script>alert("test")</script>'));
    assert.throws(() => renderDevelopmentJournal('<a onclick="alert(1)">unsafe</a>'));
});

test("the task index groups dated and continuing headings without altering article fragments", () => {
    const markdown = [
        "## Part I", "### 29 November 2026 — First task", "### Additional work",
        "## Part II", "### 30 November 2026, 00:13–00:15 — Theme & motion",
        "### Verification", "## Part III", "### 29 November 2026 — Follow-up",
    ].join("\n\n");
    const { headings, taskGroups, html } = renderDevelopmentJournal(markdown);
    assert.deepEqual(taskGroups.map(({ date, tasks }) => [date, tasks.map(({ title, time }) => [title, time])]), [
        ["29 November 2026", [["First task", null], ["Additional work", null], ["Follow-up", null]]],
        ["30 November 2026", [["Theme & motion", "00:13–00:15"], ["Verification", null]]],
    ]);
    assert.deepEqual(taskGroups.flatMap(({ tasks }) => tasks.map(({ id }) => id)).sort(),
        headings.filter(({ depth }) => depth === 3).map(({ id }) => id).sort());
    for (const { tasks } of taskGroups) {
        for (const { id } of tasks) assert.ok(html.includes(`id="${id}"`));
    }
});

test("the canonical index reaches every task once and leaves the long-form source in the article", () => {
    const source = readFileSync(new URL("../docs/portfolio-development-log.md", import.meta.url), "utf8");
    const { headings, taskGroups, html } = renderDevelopmentJournal(source);
    const allIds = taskGroups.flatMap(({ tasks }) => tasks.map(({ id }) => id));
    assert.equal(allIds.length, new Set(allIds).size);
    assert.equal(allIds.length, headings.filter(({ depth }) => depth === 3).length);
    assert.ok(taskGroups.some(({ date }) => date === "29 November 2026"));
    assert.ok(taskGroups.some(({ date }) => date === "30 November 2026"));
    assert.ok(html.includes('id="recorded-commit-sequence"'));
});
