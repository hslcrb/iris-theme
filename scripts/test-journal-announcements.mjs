import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { readJournalAnnouncements, registerJournalAnnouncement } from "../lib/journal-announcements.mjs";

const entry = (anchor, notice = true) => [
    '<a id="' + anchor + '"></a>',
    ...(notice ? ['<!-- announcement:entry ' + JSON.stringify({anchor, en:"A new update",ko:"새로운 업데이트"}) + ' -->'] : []),
    "<!-- journal:en -->", "## English", "A complete record.",
    "<!-- journal:ko -->", "## 한국어", "완전한 기록입니다.",
    "<!-- journal:end -->", ""
].join("\n");
const fixture = entries => ["# Legacy history", "", "<!-- announcement:revision PENDING -->", "", ...entries, "## Recorded commit sequence", ""].join("\n");

test("registration seals the source and selects the latest bilingual notice", () => {
    const sealed = registerJournalAnnouncement(fixture([entry("first"), entry("second")]));
    assert.equal(readJournalAnnouncements(sealed).latest.anchor, "second");
    assert.equal(readJournalAnnouncements(sealed).entries.length, 2);
    assert.equal(registerJournalAnnouncement(sealed), sealed);
});
test("an unregistered or changed journal revision fails closed", () => {
    const source = fixture([entry("first")]);
    assert.throws(() => readJournalAnnouncements(source), /ANNOUNCEMENT REQUIRED/);
    const sealed = registerJournalAnnouncement(source);
    assert.throws(() => readJournalAnnouncements(sealed.replace("complete record", "changed record")), /ANNOUNCEMENT REQUIRED/);
    assert.throws(() => registerJournalAnnouncement(fixture([entry("first"), entry("second",false)])), /ANNOUNCEMENT REQUIRED/);
});
test("duplicate anchors, missing language and misplaced markers are rejected", () => {
    assert.throws(() => registerJournalAnnouncement(fixture([entry("first"), entry("first")])), /ANNOUNCEMENT REQUIRED/);
    assert.throws(() => registerJournalAnnouncement(fixture([entry("first")]).replace("새로운 업데이트","")), /ANNOUNCEMENT REQUIRED/);
    assert.throws(() => registerJournalAnnouncement(fixture([entry("first")]).replace("<!-- journal:end -->","")), /ANNOUNCEMENT REQUIRED/);
});
test("canonical source is sealed and the global root mounts the announcement once", () => {
    const source = readFileSync(new URL("../docs/portfolio-development-log.md",import.meta.url),"utf8");
    assert.ok(readJournalAnnouncements(source).latest.anchor);
    const layout = readFileSync(new URL("../app/layout.tsx",import.meta.url),"utf8");
    assert.equal((layout.match(/<SiteAnnouncement\b/g)||[]).length,1);
    assert.match(layout,/<body>\s*<SiteAnnouncement\b/);
});
