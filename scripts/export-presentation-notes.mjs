import { writeFile } from "node:fs/promises";
import { portfolioScenes } from "../lib/portfolio-show-data.ts";
import { createPresentationTimeline, formatPresentationTime } from "../lib/presentation-timeline.ts";

const timeline = createPresentationTimeline(portfolioScenes);
const paragraphs = [
    "# IRIS — three-minute speaker script",
    "Generated from `lib/portfolio-show-data.ts`. Keep the source model as the single authority for timing, screen copy, and narration.",
    "The timed show is exactly 180 seconds. The spoken text is a rehearsal script; practise the delivery against the on-screen clock. Use left/right to reveal individual arguments, Space to play or pause, and Home to restart.",
];

let words = 0;
portfolioScenes.forEach((scene, index) => {
    const start = timeline.starts[index];
    const end = start + scene.durationMs;
    const title = scene.kind === "project" ? `${scene.projectName} — ${scene.phase}` : scene.kind === "intro" ? "Introduction" : "Closing";
    paragraphs.push(`## ${formatPresentationTime(start)}–${formatPresentationTime(end)} · ${title}`, scene.narration);
    words += scene.narration.trim().split(/\s+/u).length;
    if (scene.kind === "project") {
        paragraphs.push(scene.claims.map((claim, claimIndex) => `${claimIndex + 1}. **${claim.title}** ${claim.detail}`).join("\n"));
    }
});
paragraphs.push(`Rehearsal length: ${words} words / 3 minutes. Source references and screenshots are available in the online reading edition at https://iristheme.rhee.life/portfolio-shows/transcript/.`);
await writeFile(new URL("../docs/portfolio-script.md", import.meta.url), `${paragraphs.join("\n\n")}\n`);
console.log(JSON.stringify({ scenes: portfolioScenes.length, durationMs: timeline.durationMs, narrationWords: words, wordsPerMinute: words / 3 }));
