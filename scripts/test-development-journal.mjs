import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { Marked } from "marked";
import sharp from "sharp";
import { compileDevelopmentJournal, getDevelopmentJournal, journalDestination, renderDevelopmentJournal } from "../lib/development-journal.ts";
import { chooseJournalLocale, journalDateLabel, journalLocaleHref } from "../lib/development-journal-locale.ts";
import { journalSourceHash, journalTranslationSegments, normalizeJournalPunctuation, restoreJournalSegment, splitBilingualJournal } from "../lib/development-journal-translations.mjs";

test("the complete canonical journal renders all headings, anchors, images and table rows", () => {
    const source = splitBilingualJournal(readFileSync(new URL("../docs/portfolio-development-log.md", import.meta.url), "utf8")).markdown;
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
    assert.equal(journalDestination("../lib/content.ts#test"), "https://github.com/hslcrb/iris-theme/blob/b346d8b2dd27405d4935f70c194716965811bbee/lib/content.ts#test");
    assert.equal(journalDestination("../lib/blog.ts"), "https://github.com/hslcrb/iris-theme/blob/main/lib/blog.ts");
    assert.equal(journalDestination("https://github.com/hslcrb/iris-theme/blob/main/components/iris-experience.tsx"), "https://github.com/hslcrb/iris-theme/blob/b346d8b2dd27405d4935f70c194716965811bbee/components/iris-experience.tsx");
    assert.equal(journalDestination("images/development/initial-portal.png", true), "/images/development/initial-portal.png");
    assert.equal(journalDestination("#original-portal"), "#original-portal");
    assert.equal(journalDestination("https://rhee.life/"), "https://rhee.life/");
    assert.throws(() => journalDestination("javascript:alert(1)"));
    assert.throws(() => journalDestination("../private/image.png", true));
});

test("every lazy journal image reserves its real local aspect ratio in both languages", async () => {
    const checked = new Map();
    for (const locale of ["en", "ko"]) {
        const { html } = getDevelopmentJournal(locale);
        for (const [element] of html.matchAll(/<img\b[^>]*>/g)) {
            const attributes = Object.fromEntries([...element.matchAll(/([a-z]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
            assert.ok(attributes.src.startsWith("/images/development/"));
            if (!checked.has(attributes.src)) {
                const source = new URL(`../docs${attributes.src}`, import.meta.url);
                checked.set(attributes.src, (await sharp(fileURLToPath(source)).metadata()).autoOrient);
            }
            const { width, height } = checked.get(attributes.src);
            assert.equal(Number(attributes.width), width, attributes.src);
            assert.equal(Number(attributes.height), height, attributes.src);
            assert.equal(attributes.loading, "lazy");
        }
    }
    assert.ok(checked.size > 0);
    assert.throws(() => renderDevelopmentJournal("![Missing image](images/development/not-listed.png)"), /Missing or invalid journal image dimensions/);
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
    const source = splitBilingualJournal(readFileSync(new URL("../docs/portfolio-development-log.md", import.meta.url), "utf8")).markdown;
    const { headings, taskGroups, html } = renderDevelopmentJournal(source);
    const allIds = taskGroups.flatMap(({ tasks }) => tasks.map(({ id }) => id));
    assert.equal(allIds.length, new Set(allIds).size);
    assert.equal(allIds.length, headings.filter(({ depth }) => depth === 3).length);
    assert.ok(taskGroups.some(({ date }) => date === "29 November 2026"));
    assert.ok(taskGroups.some(({ date }) => date === "30 November 2026"));
    assert.ok(html.includes('id="recorded-commit-sequence"'));
});

test("journal locale selection respects manual choice, browser order and native fragments", () => {
    assert.equal(chooseJournalLocale("en", ["ko-KR"]), "en");
    assert.equal(chooseJournalLocale("ko", ["en-AU"]), "ko");
    assert.equal(chooseJournalLocale(null, ["fr-FR", "ko-KR", "en"]), "ko");
    assert.equal(chooseJournalLocale(null, ["en-AU", "ko-KR"]), "en");
    assert.equal(chooseJournalLocale("invalid", ["ja-JP"]), "en");
    assert.equal(journalLocaleHref("ko", "#original-portal"), "/development/ko/#original-portal");
    assert.equal(journalLocaleHref("en", "javascript:alert(1)"), "/development/en/");
    assert.equal(journalDateLabel("2 December 2026", "ko"), "2026년 12월 2일");
});

test("journal punctuation preserves generated destinations and accepts colon dates", () => {
    const original = "## Part I — Original\n\n### 29 November 2026 — First task\n\n### 2 December 2026: New task\n";
    const before = renderDevelopmentJournal(original);
    const after = renderDevelopmentJournal(normalizeJournalPunctuation(original));
    assert.deepEqual(after.headings.map(({ id }) => id), before.headings.map(({ id }) => id));
    assert.deepEqual(after.taskGroups.map(({ date }) => date), ["29 November 2026", "2 December 2026"]);
    assert.ok(!normalizeJournalPunctuation(original).includes("\u2014"));
});

test("the translation contract preserves complete dates, links and literal code", () => {
    const [segment] = journalTranslationSegments("2 December 2026: Built `npm run build` with [source](content-sources.md) and 37 checks.");
    const translated = segment.text.replace("Built", "실행").replace("with", "사용").replace("source", "원문").replace("and", "및").replace("checks", "개 검증");
    const restored = restoreJournalSegment(segment, translated);
    assert.ok(restored.includes("2026년 12월 2일"));
    assert.ok(restored.includes("`npm run build`"));
    assert.ok(restored.includes("[원문](content-sources.md)"));
    assert.ok(restored.includes("37"));
    assert.throws(() => restoreJournalSegment(segment, translated.replace("__J0000__", "")), /placeholders differ/);
    assert.throws(() => restoreJournalSegment(segment, `${translated} <script>bad</script>`), /raw HTML/);
    const [prose] = journalTranslationSegments("This complete paragraph must remain fully translated and preserve every qualification.");
    assert.throws(() => restoreJournalSegment(prose, prose.text), /Untranslated prose/);
    const [partialDate] = journalTranslationSegments("Expanded on 30 November with Hetras, No.17 Fig and lily of the valley.");
    const localizedDate = restoreJournalSegment(partialDate, partialDate.text.replace("Expanded on", "확장한 날짜:").replace("with", "사용:").replace("and", "및"));
    assert.ok(localizedDate.includes("11월 30일"));
    assert.ok(!localizedDate.includes("30년"));
    assert.ok(localizedDate.includes("헤트라스"));
    assert.ok(localizedDate.includes("No.17 Fig"));
    assert.ok(localizedDate.includes("은방울꽃"));
});

test("the localized fixture keeps every canonical heading, image, table and task target", () => {
    const source = "# Journal\n\n<a id=\"stable-anchor\"></a>\n\n### 2 December 2026: Complete task\n\nA [source](content-sources.md) with `literal`.\n\n![Actual image](images/development/initial-portal.png)\n\n| Evidence | Result |\n| --- | --- |\n| Build | Passed |\n";
    const dictionary = {
        Journal: "개발기",
        "2 December 2026: Complete task": "2026년 12월 2일: 전체 작업",
        "A [source](content-sources.md) with `literal`.": "`literal`과 [원문](content-sources.md).",
        "![Actual image](images/development/initial-portal.png)": "![실제 이미지](images/development/initial-portal.png)",
        Evidence: "근거", Result: "결과", Build: "빌드", Passed: "통과",
    };
    const entries = Object.fromEntries(journalTranslationSegments(source).map(({ id, source: text }) => [id, dictionary[text]]));
    const catalog = { schemaVersion: 1, locale: "ko", sourceSha256: journalSourceHash(source), entries };
    const english = renderDevelopmentJournal(source);
    const korean = renderDevelopmentJournal(source, "ko", catalog);
    assert.deepEqual(korean.headings.map(({ id }) => id), english.headings.map(({ id }) => id));
    assert.deepEqual(korean.taskGroups.map(({ date, tasks }) => [date, tasks.map(({ id }) => id)]), english.taskGroups.map(({ date, tasks }) => [date, tasks.map(({ id }) => id)]));
    assert.ok(korean.html.includes('id="stable-anchor"'));
    assert.ok(korean.html.includes('alt="실제 이미지"'));
    assert.ok(korean.html.includes('aria-label="개발 기록 표"'));
    assert.equal((korean.html.match(/<tr>/g) || []).length, (english.html.match(/<tr>/g) || []).length);
    assert.throws(() => renderDevelopmentJournal(source, "ko", { ...catalog, entries: {} }), /Missing Korean/);
    const altered = { ...entries };
    const linked = journalTranslationSegments(source).find(({ source: text }) => text.startsWith("A [source]"));
    altered[linked.id] = "`literal`과 [원문](different.md).";
    assert.throws(() => renderDevelopmentJournal(source, "ko", { ...catalog, entries: altered }), /evidence differs/);
});

test("the historical Korean catalog and new source fragments preserve the complete current journal", () => {
    const english = getDevelopmentJournal();
    const korean = getDevelopmentJournal("ko");
    assert.deepEqual(korean.headings.map(({ id }) => id), english.headings.map(({ id }) => id));
    assert.deepEqual(korean.taskGroups.map(({ date, tasks }) => [date, tasks.map(({ id }) => id)]), english.taskGroups.map(({ date, tasks }) => [date, tasks.map(({ id }) => id)]));
    for (const tag of ["img", "table", "tr", "li", "p"]) {
        assert.equal((korean.html.match(new RegExp(`<${tag}(?: |>)`, "g")) || []).length, (english.html.match(new RegExp(`<${tag}(?: |>)`, "g")) || []).length);
    }
    const destinations = (html) => [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]).sort();
    assert.deepEqual(destinations(korean.html), destinations(english.html));
    const images = (html) => [...html.matchAll(/<img src="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(images(korean.html), images(english.html));
    assert.ok(/[가-힣]/.test(korean.html));
    assert.ok(!korean.html.includes("\u2014"));
});


test("new Markdown publishes in both languages without changing the historical catalog", () => {
    const initial = "# Journal\n\n### 3 December 2026: Earlier task\n\nAn original paragraph.";
    const dictionary = { Journal: "개발기", "3 December 2026: Earlier task": "2026년 12월 3일: 이전 작업", "An original paragraph.": "원래 문단입니다." };
    const entries = Object.fromEntries(journalTranslationSegments(initial).map(({ id, source }) => [id, dictionary[source]]));
    const catalog = { schemaVersion: 1, locale: "ko", sourceSha256: journalSourceHash(initial), entries };
    const addition = "\n\n### 4 December 2026: New task\n\nNew [evidence](content-sources.md) and `literal`.\n\n![New diagram](images/development/initial-portal.png)";
    const source = initial + addition;
    const en = renderDevelopmentJournal(source);
    const ko = renderDevelopmentJournal(source, "ko", catalog, { allowSourceFallback: true });
    assert.ok(ko.html.includes("원래 문단입니다."));
    assert.ok(ko.html.includes("New <a href="));
    assert.ok(ko.html.includes("alt=\"New diagram\""));
    assert.ok(ko.html.includes("<code>literal</code>"));
    assert.equal(ko.sourceLanguageFragments, 3);
    assert.deepEqual(ko.headings.map(h => h.id), en.headings.map(h => h.id));
    assert.deepEqual(ko.taskGroups.at(-1).tasks.map(t => t.title), ["New task"]);
    assert.notEqual(journalSourceHash(source), catalog.sourceSha256);
    assert.throws(() => renderDevelopmentJournal(source, "ko", catalog), /Missing Korean/);
    const changed = initial.replace("An original paragraph.", "A revised paragraph.");
    const revised = renderDevelopmentJournal(changed, "ko", catalog, { allowSourceFallback: true });
    assert.ok(revised.html.includes("A revised paragraph."));
    assert.ok(!revised.html.includes("원래 문단입니다."));
});

test("the generated journal artifact is an exact current-source compilation for both locales", () => {
    const artifact = JSON.parse(readFileSync(new URL("../artifacts/development-journal.json", import.meta.url), "utf8"));
    assert.deepEqual(artifact, compileDevelopmentJournal());
    assert.deepEqual(artifact.editions.en, getDevelopmentJournal("en"));
    assert.deepEqual(artifact.editions.ko, getDevelopmentJournal("ko"));
    assert.equal(artifact.editions.en.sourceLanguageFragments, 0);
    assert.equal(artifact.editions.ko.sourceLanguageFragments, 0);
    assert.ok(!artifact.editions.en.html.includes("<!-- journal:"));
    assert.ok(!artifact.editions.ko.html.includes("<!-- journal:"));
});


test("one Markdown source compiles distinct complete English and Korean editions", () => {
    const initial = "# Journal\n\n";
    const pair = [
        "<!-- journal:en -->", "### 4 December 2026: A new bilingual task",
        "", "New [evidence](content-sources.md) with `literal`.",
        "", "![New diagram](images/development/initial-portal.png)",
        "", "- First item", "- Second item",
        "", "| Result | Count |", "| --- | --- |", "| Passed | 13 |",
        "<!-- journal:ko -->", "### 2026년 12월 4일: 새로운 이중 언어 작업",
        "", "`literal`을 포함한 새 [증거](content-sources.md).",
        "", "![새 도식](images/development/initial-portal.png)",
        "", "- 첫 번째 항목", "- 두 번째 항목",
        "", "| 결과 | 개수 |", "| --- | --- |", "| 통과 | 13 |",
        "<!-- journal:end -->", "",
    ].join("\n");
    const { markdown, entries, pairs } = splitBilingualJournal(initial + pair);
    assert.equal(pairs, 1);
    assert.ok(!markdown.includes("새로운"));
    const catalog = { schemaVersion: 1, locale: "ko", sourceSha256: journalSourceHash(initial), entries: { ...entries, ...Object.fromEntries(journalTranslationSegments(initial).map(({ id }) => [id, "개발기"])) } };
    const en = renderDevelopmentJournal(markdown);
    const ko = renderDevelopmentJournal(markdown, "ko", catalog);
    assert.ok(en.html.includes("A new bilingual task"));
    assert.ok(!en.html.includes("새로운"));
    assert.ok(ko.html.includes("새로운 이중 언어 작업"));
    assert.ok(!ko.html.includes("A new bilingual task"));
    assert.ok(ko.html.includes('alt="새 도식"'));
    assert.deepEqual(en.headings.map(h => h.id), ko.headings.map(h => h.id));
    assert.equal(ko.sourceLanguageFragments, 0);
    assert.throws(() => splitBilingualJournal(pair.replace("<!-- journal:end -->", "")), /Unclosed/);
    assert.throws(() => splitBilingualJournal(pair.replace("### 2026년", "## 2026년")), /structures differ/);
    assert.throws(() => splitBilingualJournal(pair.replace("[증거](content-sources.md)", "[증거](different.md)")), /literal evidence/);
    assert.throws(() => splitBilingualJournal(pair.replace("- 두 번째 항목\n", "")), /structures differ/);
    assert.throws(() => renderDevelopmentJournal(markdown + "\n\nMissing new translation.", "ko", catalog), /Missing Korean/);
});

test("registered record announcements render once per chapter and task in both editions", () => {
    const en = getDevelopmentJournal("en"), ko = getDevelopmentJournal("ko");
    const expected = en.headings.slice(0, en.headings.findIndex(h => h.text === "Recorded commit sequence")).filter(h => h.depth === 2 || h.depth === 3).map(h => h.id);
    assert.ok(expected.length > 0);
    for (const edition of [en, ko]) {
        const ids = [...edition.html.matchAll(/data-journal-announcement="([^"]+)"/g)].map(match => match[1]);
        assert.deepEqual(ids, expected);
        assert.equal(ids.length, new Set(ids).size);
        assert.ok(!edition.html.includes("<!-- announcement:record"));
    }
});
