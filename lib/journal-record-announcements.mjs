const recordPattern = /^<!-- announcement:record (\{.*\}) -->$/;
const headingPattern = /^(#{2,3}) (.+)$/;
const ledger = "## Recorded commit sequence";
const fail = message => { throw new Error("[ANNOUNCEMENT REQUIRED] " + message + " Register the missing English and Korean record notices in the canonical Markdown, then run npm run register:announcement."); };

export function isRecordAnnouncementLine(line) {
    return recordPattern.test(line);
}

export function readJournalRecordAnnouncements(source) {
    const records = [];
    let pending = null, korean = false, ended = false, fence = null;
    for (const [index, line] of source.split("\n").entries()) {
        if (line === ledger && !korean && !fence) ended = true;
        if (line === "<!-- journal:ko -->" && !fence) korean = true;
        if (line === "<!-- journal:end -->" && !fence) korean = false;
        const delimiter = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
        if (delimiter) {
            if (!fence) fence = delimiter[1];
            else if (delimiter[1][0] === fence[0] && delimiter[1].length >= fence.length && !delimiter[2].trim()) fence = null;
            if (pending) fail("Record notice must immediately precede its heading at line " + (index + 1));
            continue;
        }
        if (fence) continue;
        if (isRecordAnnouncementLine(line)) {
            if (ended || korean || pending) fail("Misplaced record notice at line " + (index + 1));
            let value;
            try { value = JSON.parse(recordPattern.exec(line)[1]); } catch { fail("Invalid record notice JSON at line " + (index + 1)); }
            if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).sort().join(",") !== "en,ko") fail("Record notice requires exactly en and ko");
            for (const locale of ["en", "ko"]) {
                const message = value[locale];
                if (typeof message !== "string" || !message || message.trim() !== message || Array.from(message).length > 100 || /[\x00-\x1f\x7f<>]/.test(message)) fail("Invalid " + locale + " record notice at line " + (index + 1));
            }
            if (!/[A-Za-z]/.test(value.en) || !/[가-힣]/.test(value.ko)) fail("Both record languages are required at line " + (index + 1));
            pending = value;
            continue;
        }
        if (/^<!-- announcement:record\b/.test(line)) fail("Malformed record notice at line " + (index + 1));
        const heading = !ended && !korean && headingPattern.exec(line);
        if (heading) {
            if (!pending) fail("Missing record announcement for " + heading[2]);
            records.push({ heading: heading[2].trim(), depth: heading[1].length, en: pending.en, ko: pending.ko });
            pending = null;
        } else if (pending) {
            fail("Record notice must immediately precede its heading at line " + (index + 1));
        }
    }
    if (pending || !ended) fail("Incomplete record announcement section");
    return records;
}
