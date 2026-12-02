import { writeFile } from "node:fs/promises";
import { CONTRIBUTION_API, readContributions } from "../app/third-portfolio/github-activity-data.ts";

const response = await fetch(CONTRIBUTION_API, {
    signal: AbortSignal.timeout(20_000),
    headers: { "User-Agent": "iris-theme-public-contribution-calendar" },
});

if (!response.ok) throw new Error(`Contribution API returned ${response.status}`);

const contributions = readContributions(await response.json());
const record = {
    account: "hslcrb",
    fetchedAt: new Date().toISOString(),
    source: "https://github.com/users/hslcrb/contributions",
    api: CONTRIBUTION_API,
    contributions,
};

await writeFile(new URL("../app/third-portfolio/github-activity-snapshot.json", import.meta.url), `${JSON.stringify(record, null, 4)}\n`);
console.log(`Saved ${contributions.length} actual GitHub calendar days for hslcrb`);
