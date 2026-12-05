import { createHash } from "node:crypto";
import { isRecordAnnouncementLine, readJournalRecordAnnouncements } from "./journal-record-announcements.mjs";

const revisionPattern = /^<!-- announcement:revision ([a-f0-9]{40}|PENDING) -->$/;
const entryPattern = /^<!-- announcement:entry (\{.*\}) -->$/;
const anchorPattern = /^<a id="([a-z0-9-]+)"><\/a>$/;
const ledger = "## Recorded commit sequence";
const fail = message => { throw new Error("[ANNOUNCEMENT REQUIRED] " + message + " Add a bilingual announcement to the journal and run npm run register:announcement."); };

export function journalAnnouncementRevision(source) {
    const normalized = source.replace(/^<!-- announcement:revision (?:[a-f0-9]{40}|PENDING) -->$/m, "<!-- announcement:revision PENDING -->");
    return createHash("sha1").update("blob " + Buffer.byteLength(normalized, "utf8") + "\0").update(normalized, "utf8").digest("hex");
}

export function isAnnouncementMetadataLine(line) {
    return revisionPattern.test(line) || entryPattern.test(line) || isRecordAnnouncementLine(line);
}

function parseEntry(line, anchor, seen) {
    let value;
    try { value = JSON.parse(entryPattern.exec(line)[1]); } catch { fail("Invalid announcement JSON for " + anchor); }
    if (!value || typeof value !== "object" || Array.isArray(value) ||
        Object.keys(value).sort().join(",") !== "anchor,en,ko" || value.anchor !== anchor || seen.has(anchor)) {
        fail("Announcement must uniquely match its journal anchor: " + anchor);
    }
    for (const locale of ["en", "ko"]) {
        const message = value[locale];
        if (typeof message !== "string" || message !== message.trim() || !message ||
            Array.from(message).length > 100 || /[\x00-\x1f\x7f<>]/.test(message)) {
            fail("Announcement " + anchor + " needs a plain " + locale + " message of 1 to 100 characters");
        }
    }
    if (!/[A-Za-z]/.test(value.en) || !/[가-힣]/.test(value.ko)) fail("Both announcement languages are required: " + anchor);
    seen.add(anchor);
    return { anchor: value.anchor, en: value.en, ko: value.ko };
}

// Older journal text is retained verbatim. Every new chapter after the
// revision boundary is an anchored, registered English/Korean pair.
export function readJournalAnnouncements(source, { verifyRevision = true } = {}) {
    const records = readJournalRecordAnnouncements(source);
    const lines = source.split("\n").filter(line => !isRecordAnnouncementLine(line));
    const revisions = lines.map((line, i) => revisionPattern.test(line) ? i : -1).filter(i => i >= 0);
    const ledgers = lines.map((line, i) => line === ledger ? i : -1).filter(i => i >= 0);
    if (revisions.length !== 1 || ledgers.length !== 1 || revisions[0] >= ledgers[0]) fail("Missing or misplaced announcement revision boundary");
    const start = revisions[0], end = ledgers[0];
    const entries = [], seen = new Set();
    let state = "anchor", anchor = "", hasEnglish = false, hasKorean = false;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (i <= start || i >= end) {
            if (i !== start && /^<!-- announcement:/.test(line)) fail("Announcement metadata outside the managed journal section");
            continue;
        }
        if (state === "anchor") {
            if (!line.trim()) continue;
            const match = anchorPattern.exec(line);
            if (!match) fail("Each new journal entry must begin with an explicit anchor and announcement (line " + (i + 1) + ")");
            anchor = match[1];
            if (lines.filter(candidate => candidate === line).length !== 1) fail("Duplicate journal anchor: " + anchor);
            state = "notice";
        } else if (state === "notice") {
            if (!line.trim()) continue;
            if (!entryPattern.test(line)) fail("Missing announcement for " + anchor);
            entries.push(parseEntry(line, anchor, seen));
            state = "en-marker";
        } else if (state === "en-marker") {
            if (!line.trim()) continue;
            if (line !== "<!-- journal:en -->") fail("Expected English journal block for " + anchor);
            hasEnglish = false; hasKorean = false; state = "en";
        } else if (state === "en") {
            if (line === "<!-- journal:ko -->") {
                if (!hasEnglish) fail("Empty English journal block for " + anchor);
                state = "ko";
            } else {
                if (/^<!-- (?:announcement:|journal:)/.test(line)) fail("Unexpected marker in English journal block for " + anchor);
                if (line.trim()) hasEnglish = true;
            }
        } else if (state === "ko") {
            if (line === "<!-- journal:end -->") {
                if (!hasKorean) fail("Empty Korean journal block for " + anchor);
                state = "anchor";
            } else {
                if (/^<!-- (?:announcement:|journal:)/.test(line)) fail("Unexpected marker in Korean journal block for " + anchor);
                if (line.trim()) hasKorean = true;
            }
        }
    }
    if (state !== "anchor" || entries.length === 0) fail("Incomplete or missing registered journal entry");
    if (verifyRevision && revisionPattern.exec(lines[start])[1] !== journalAnnouncementRevision(source)) fail("Journal changed after its announcement revision was registered");
    return { entries, records, latest: entries[entries.length - 1] };
}

export function registerJournalAnnouncement(source) {
    readJournalAnnouncements(source, { verifyRevision: false });
    return source.replace(revisionPatternWithMultiline(), "<!-- announcement:revision " + journalAnnouncementRevision(source) + " -->");
}
function revisionPatternWithMultiline() { return new RegExp(revisionPattern.source, "m"); }
