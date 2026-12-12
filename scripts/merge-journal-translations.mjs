import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { splitBilingualJournal, journalProtectionVersion, journalSourceHash, journalTranslationModel, journalTranslationPrompt, journalTranslationLegacyPrompt, journalTranslationSegments, restoreJournalSegment, validateJournalTranslation } from "../lib/development-journal-translations.mjs";

const directory = process.argv[2];
if (!directory) throw new Error("Pass the scratch directory containing translation responses");
const rawSource = await readFile(new URL("../docs/portfolio-development-log.md", import.meta.url), "utf8");
const { markdown: source, entries: authoredTranslations } = splitBilingualJournal(rawSource);
const segments = journalTranslationSegments(source).filter(({ id }) => !authoredTranslations[id]);
const byId = new Map(segments.map((segment) => [segment.id, segment]));
const destination = new URL("../docs/translations/development-journal.ko.json", import.meta.url);
let previous = { entries: {} };
try { previous = JSON.parse(await readFile(destination, "utf8")); } catch (error) {
    if (error.code !== "ENOENT") throw error;
}
const entries = {};
const entryModels = {};
const entryPrompts = {};
const entryReviews = {};
const prompts = {};
const models = new Set();
for (const segment of segments) {
    if (!/[A-Za-z]/.test(segment.text.replace(/__J\d{4}__/g, ""))) {
        entries[segment.id] = restoreJournalSegment(segment, segment.text);
        entryModels[segment.id] = "deterministic-literal-preservation";
    } else if (previous.protectionVersion === journalProtectionVersion && previous.entries[segment.id]) {
        entries[segment.id] = previous.entries[segment.id];
        entryModels[segment.id] = previous.entryModels?.[segment.id] ?? "@cf/google/gemma-4-26b-a4b-it";
        if (previous.entryPrompts?.[segment.id]) entryPrompts[segment.id] = previous.entryPrompts[segment.id];
        if (previous.entryReviews?.[segment.id]) entryReviews[segment.id] = previous.entryReviews[segment.id];
    }
}
const failures = [];
const usage = { promptTokens: 218, completionTokens: 140, estimatedUsd: 0.0000638 };
let unknownReservations = [];
try {
    unknownReservations = JSON.parse(await readFile(join(directory, "../journal-translation-unknown.json"), "utf8")).events;
} catch (error) {
    if (error.code !== "ENOENT") throw error;
}
await mkdir(directory, { recursive: true });
for (const name of (await readdir(directory)).filter((name) => name.endsWith(".json")).sort()) {
    const response = JSON.parse(await readFile(join(directory, name), "utf8"));
    const prompt = response.prompt ?? (response.model?.includes("glm-4.7") ? journalTranslationPrompt : journalTranslationLegacyPrompt);
    prompts[journalSourceHash(prompt)] = prompt;
    if (response.model) models.add(response.model);
    if (response.usage) {
        usage.promptTokens += response.usage.prompt_tokens ?? 0;
        usage.completionTokens += response.usage.completion_tokens ?? 0;
        const inputRate = response.inputRate ?? 0.1;
        const outputRate = response.outputRate ?? 0.3;
        usage.estimatedUsd += (response.usage.prompt_tokens ?? 0) * inputRate / 1e6 + (response.usage.completion_tokens ?? 0) * outputRate / 1e6;
    }
    if (response.protectionVersion !== journalProtectionVersion) continue;
    try {
        if (response.finishReason !== "stop") throw new Error(`Incomplete model output: ${response.finishReason}`);
        const translations = JSON.parse(response.content).translations;
        if (!Array.isArray(translations) || JSON.stringify(translations.map(({ id }) => id)) !== JSON.stringify(response.ids)) throw new Error("Translation item order or coverage differs");
        for (const translation of translations) {
            const segment = byId.get(translation.id);
            if (!segment) continue;
            try {
                entries[segment.id] = restoreJournalSegment(segment, translation.text);
                entryModels[segment.id] = response.model;
                entryPrompts[segment.id] = journalSourceHash(prompt);
                delete entryReviews[segment.id];
            } catch (error) {
                failures.push({ file: name, id: segment.id, error: error.message });
            }
        }
    } catch (error) {
        failures.push({ file: name, error: error.message });
    }
}
const reviewedSources = [];
for (const name of ["journal-reviewed-current-chapter.json", "journal-reviewed-failed-fragments.json", "journal-reviewed-failed-round2.json", "journal-reviewed-failed-round3.json", "journal-reviewed-gemma-corrections.json", "journal-reviewed-semantic-corrections.json", "journal-reviewed-known-pattern-corrections.json", "journal-reviewed-known-pattern-addendum.json", "journal-root-shortness-corrections.json", "journal-reviewed-prose-finish.json", "journal-reviewed-final-missing-0.json", "journal-reviewed-final-missing-1.json", "journal-reviewed-final-chapter.json", "journal-reviewed-corrections.json"]) {
    try {
        const reviewedSource = await readFile(join(directory, "..", name), "utf8");
        const reviewed = JSON.parse(reviewedSource);
        for (const [id, text] of Object.entries(reviewed.entries)) {
            const segment = byId.get(id);
            if (!segment) throw new Error(`Reviewed correction has no current source: ${id}`);
            entries[id] = validateJournalTranslation(segment, text);
            entryModels[id] = "source-compared-agent-translation";
            entryReviews[id] = journalSourceHash(reviewedSource);
            delete entryPrompts[id];
        }
        const { entries: reviewedEntries, ...metadata } = reviewed;
        reviewedSources.push({ file: name, sourceSha256: journalSourceHash(reviewedSource), entries: Object.keys(reviewedEntries).length, entryIds: Object.keys(reviewedEntries), provenance: metadata });
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }
}
const missing = segments.filter(({ id }) => !entries[id]).map(({ id, kind }) => ({ id, kind }));
const catalog = {
    schemaVersion: 1,
    protectionVersion: journalProtectionVersion,
    locale: "ko",
    sourceSha256: journalSourceHash(source),
    model: journalTranslationModel,
    promptSha256: journalSourceHash(journalTranslationPrompt),
    prompt: journalTranslationPrompt,
    generatedAt: new Date().toISOString(),
    coverage: { total: segments.length, translated: Object.keys(entries).length, missing: missing.length },
    provenance: { method: "Machine translation with deterministic evidence protection and source-block validation", models: [...models], prompts, reviewedSources, authorizedEstimatedUsdCap: 1, usage, unknownReservations, estimatedMaximumUsd: usage.estimatedUsd + unknownReservations.reduce((total, entry) => total + entry.reservedMaximumUsd, 0) },
    entryModels,
    entryPrompts,
    entryReviews,
    entries,
};
await mkdir(new URL("../docs/translations/", import.meta.url), { recursive: true });
await writeFile(destination, JSON.stringify(catalog, null, 4) + "\n");
await writeFile(join(directory, "../journal-translation-validation.json"), JSON.stringify({ coverage: catalog.coverage, usage, missing, failures }, null, 4) + "\n");
console.log(JSON.stringify({ ...catalog.coverage, failures: failures.length, estimatedUsd: usage.estimatedUsd }));
