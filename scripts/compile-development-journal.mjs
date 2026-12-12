import { mkdir, writeFile } from "node:fs/promises";
import { compileDevelopmentJournal } from "../lib/development-journal.ts";

const artifact = compileDevelopmentJournal();
const directory = new URL("../artifacts/", import.meta.url);
await mkdir(directory, { recursive: true });
await writeFile(new URL("development-journal.json", directory), JSON.stringify(artifact) + "\n");
console.log(`Compiled complete development journal from Markdown: ${artifact.sourceSha256}`);
console.log(`English headings: ${artifact.editions.en.headings.length}; Korean headings: ${artifact.editions.ko.headings.length}; source-language fragments in Korean: ${artifact.editions.ko.sourceLanguageFragments}.`);
