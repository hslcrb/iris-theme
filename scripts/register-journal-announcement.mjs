import { readFileSync, writeFileSync } from "node:fs";
import { registerJournalAnnouncement, readJournalAnnouncements } from "../lib/journal-announcements.mjs";

const file = new URL("../docs/portfolio-development-log.md", import.meta.url);
const source = readFileSync(file, "utf8");
const registered = registerJournalAnnouncement(source);
const { latest, entries, records } = readJournalAnnouncements(registered);
if (source !== registered) writeFileSync(file, registered);
console.log("Registered announcement:", latest.anchor, "(" + entries.length + " managed entries, " + records.length + " chapter/task records)");
