import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("the archived edition owns its route, language state and presentation navigation", () => {
    const old = read("app/old-third-portfolio/locale.ts");
    assert.ok(old.includes("/old-third-portfolio/"));
    assert.ok(read("app/old-third-portfolio/locale-links.tsx").includes("iris:old-third-portfolio:language"));
    assert.ok(read("app/old-third-portfolio/presentation/hetras-content.ts").includes("/old-third-portfolio/pres-2/"));
    assert.ok(read("app/old-third-portfolio/presentation/sejong-content.ts").includes("/old-third-portfolio/ko/"));
    assert.ok(read("app/old-third-portfolio/PortfolioExperience.tsx").includes("(구) 제3포트폴리오"));
    assert.ok(existsSync(new URL("../public/old-third-portfolio/profile/hanbom-crest-white.svg", import.meta.url)));
});
test("IRIS navigation reaches the current edition and its garden replaces the seasonal intro", () => {
    const home = read("components/iris-experience.tsx");
    assert.match(home, /<nav className="desktop-nav"[\s\S]*?href="\/third-portfolio\/ko\/"/);
    assert.match(home, /<nav aria-label="Chapter index">[\s\S]*?href="\/third-portfolio\/ko\/"/);
    const current = read("app/third-portfolio/PortfolioExperience.tsx");
    assert.ok(current.includes("<SecretGarden locale={locale} />"));
    assert.ok(!current.includes("<SeasonsJourney"));
    assert.ok(!current.includes("<PortfolioEntry"));
    assert.ok(!current.includes("<GlassTilesDemo"));
    assert.ok(!current.includes("<IntroductionOutline"));
    const entry = read("app/third-portfolio/PortfolioEntry.tsx");
    assert.ok(entry.includes("/old-third-portfolio/"));
    assert.ok(entry.includes("/work/"));
    assert.ok(entry.includes("/third-portfolio/pres/"));
    assert.ok(entry.includes("/third-portfolio/pres-2/"));
});
