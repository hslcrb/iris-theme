import { mkdir, readFile, writeFile } from "node:fs/promises";
import { splitBilingualJournal, journalProtectionVersion, journalSourceHash, journalTranslationModel, journalTranslationPrompt, journalTranslationSegments } from "../lib/development-journal-translations.mjs";

const rawSource = await readFile(new URL("../docs/portfolio-development-log.md", import.meta.url), "utf8");
const { markdown: source, entries: authoredTranslations } = splitBilingualJournal(rawSource);
const directory = new URL("../docs/translations/", import.meta.url);
const catalogPath = new URL("development-journal.ko.json", directory);
let catalog = { schemaVersion: 1, locale: "ko", model: journalTranslationModel, entries: {} };
try { catalog = JSON.parse(await readFile(catalogPath, "utf8")); } catch (error) {
    if (error.code !== "ENOENT") throw error;
}
const segments = journalTranslationSegments(source).filter(({ id }) => !authoredTranslations[id]);
const missing = segments.filter(({ id }) => !catalog.entries[id] || catalog.protectionVersion !== journalProtectionVersion);
const batches = [];
let batch = [];
let size = 0;
for (const segment of missing) {
    const length = JSON.stringify(segment).length;
    if (batch.length && size + length > 14000) {
        batches.push(batch);
        batch = [];
        size = 0;
    }
    batch.push(segment);
    size += length;
}
if (batch.length) batches.push(batch);
const workPath = process.argv[2];
if (!workPath) throw new Error("Pass a scratch JSON path for the translation work manifest");
await mkdir(directory, { recursive: true });
await writeFile(workPath, JSON.stringify({ protectionVersion: journalProtectionVersion, sourceSha256: journalSourceHash(source), prompt: journalTranslationPrompt, promptSha256: journalSourceHash(journalTranslationPrompt), model: journalTranslationModel, segments: segments.length, missing: missing.length, batches }, null, 4) + "\n");
console.log(JSON.stringify({ segments: segments.length, missing: missing.length, batches: batches.length, sourceSha256: journalSourceHash(source) }));
