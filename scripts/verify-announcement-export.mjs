import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { readJournalAnnouncements } from "../lib/journal-announcements.mjs";

const { latest, records } = readJournalAnnouncements(readFileSync("docs/portfolio-development-log.md","utf8"));
const root = "out";
const published = new Set();
function walk(dir) {
    for (const entry of readdirSync(dir,{withFileTypes:true})) {
        if (entry.name === "_next") continue;
        const path = join(dir,entry.name);
        if (entry.isDirectory()) walk(path);
        else if (entry.name.endsWith(".html")) {
            const html = readFileSync(path,"utf8");
            const route = relative(root,path);
            const marker = 'data-iris-announcement="' + latest.anchor + '"';
            // Public assets can contain standalone HTML documents, outside Next routing.
            if (!html.includes('id="__NEXT_DATA__"') && !html.includes("self.__next_f") && !html.includes(marker)) continue;
            assert.equal(html.split(marker).length - 1,1,"Missing or duplicate announcement: "+route);
            assert.ok(html.includes("/#"+latest.anchor+'"'),"Missing journal link: "+route);
            published.add(route);
        }
    }
}
walk(root);
for (const page of ["index.html","development/index.html","development/en/index.html","development/ko/index.html","third-portfolio/ko/index.html","old-third-portfolio/ko/index.html"]) assert.ok(published.has(page),"Expected exported page missing: "+page);
console.log("Verified a single global announcement on "+published.size+" exported Next pages.");

for (const page of ["development/index.html", "development/en/index.html", "development/ko/index.html"]) {
    const html = readFileSync(join(root,page),"utf8");
    const ids = [...html.matchAll(/data-journal-announcement="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length,records.length,"Missing record announcements: "+page);
    assert.equal(new Set(ids).size,records.length,"Duplicate record announcements: "+page);
    console.log("Verified "+records.length+" chapter/task announcements on "+page+".");
}
