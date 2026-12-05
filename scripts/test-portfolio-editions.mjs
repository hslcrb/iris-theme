import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { collectPublicRoutes } from "./prepare-public-routes.mjs";
import { irisProgress, shaderSize, MAX_SHADER_PIXELS } from "../app/third-portfolio/entry-shader-timing.ts";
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
test("IRIS navigation reaches both editions and the current landing opens with shaders before the seasonal world", async () => {
    const home = read("components/iris-experience.tsx");
    const desktopNav = home.match(/<nav className="desktop-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    const chapterNav = home.match(/<nav aria-label="Chapter index">[\s\S]*?<\/nav>/)?.[0];
    const routeNav = home.match(/<nav className="index-route-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(desktopNav && chapterNav && routeNav, "Both navigation sections and chapter links must remain available");
    assert.match(chapterNav, /chapters\.map\(/);
    assert.match(routeNav, /routeGroups\.map\(/);
    assert.match(routeNav, /<a href=\{route\.href\}>/);
    assert.match(read("app/page.tsx"), /routeGroups=\{groups\}/);
    assert.match(read("app/page.tsx"), /public-route-index\.json/);
    const inventory = await collectPublicRoutes();
    const hrefs = inventory.flatMap(group => group.links.map(link => link.href));
    for (const href of ["/third-portfolio/ko/", "/old-third-portfolio/ko/"]) {
        assert.ok(desktopNav.includes('href="' + href + '"'), "Missing desktop edition link: " + href);
        assert.equal(hrefs.filter(value => value === href).length, 1, "Missing or duplicate Index edition link: " + href);
    }
    assert.ok(hrefs.includes("/third-portfolio/levitating-ecosystem/"), "Missing ecosystem Index link");
    const current = read("app/third-portfolio/PortfolioExperience.tsx");
    assert.match(current, /<FullpagePrelude opening=\{<ShaderArrival locale=\{locale\} \/>\} statement=\{<BloomStatement locale=\{locale\} \/>\} \/>\s*<SeasonsJourney locale=\{locale\} \/>/);
    assert.ok(!current.includes("<PortfolioEntry"));
    assert.ok(!current.includes("<GlassTilesDemo"));
    assert.ok(!current.includes("<IntroductionOutline"));
    const entry = read("app/third-portfolio/PortfolioEntry.tsx");
    assert.ok(entry.includes("/old-third-portfolio/"));
    assert.ok(entry.includes("/work/"));
    assert.ok(entry.includes("/third-portfolio/pres/"));
    assert.ok(entry.includes("/third-portfolio/pres-2/"));
});

test("the independent landing copy immediately follows the seasonal hero", () => {
    const current = read("app/third-portfolio/PortfolioExperience.tsx");
    const edition = read("app/third-portfolio/edition.tsx");
    const archive = read("app/third-portfolio/archived-landing/PortfolioExperience.tsx");
    const theme = read("app/third-portfolio/archived-landing/PortfolioExperience.module.css");
    const font = read("app/third-portfolio/portfolio-font.css");
    const language = read("app/third-portfolio/archived-landing/locale-links.tsx");
    assert.match(edition, /archive=\{<ArchivedPortfolioExperience locale=\{locale\} embedded \/>\}/);
    assert.match(current, /<SeasonsJourney locale=\{locale\} \/>\s*\{archive\}\s*<NarrativeShowcase[\s\S]*\{finale\}[\s\S]*<NarrativeContact locale=\{locale\} \/>/);
    assert.match(edition, /from "\.\/archived-landing\/PortfolioExperience"/);
    assert.equal((current.match(/\{archive\}/g) ?? []).length, 1);
    assert.match(archive, /embedded \? "div" : "main"/);
    assert.match(archive, /if \(embedded\) return;/);
    assert.match(archive, /<AiNativeHero[\s\S]*<IntroductionOutline[\s\S]*<ProjectsOutline[\s\S]*<PresentationOutline[\s\S]*<CredentialsOutline[\s\S]*<SkillsOutline[\s\S]*<PortraitOutline[\s\S]*<GlassTilesDemo/);
    assert.match(theme, /:global\(html\):has\(\.portfolio:not\(\[data-portfolio-embedded="true"\]\)\)/);
    assert.match(font, /:not\(\[data-portfolio-embedded="true"\], \[data-portfolio-embedded="true"\] \*\)/);
    assert.match(language, /iris:third-portfolio:language/);
    assert.match(language, /iris:old-third-portfolio:language/);
    assert.match(language, /\/third-portfolio\/\$\{next\}\//);
    assert.match(read("app/old-third-portfolio/edition.tsx"), /<PortfolioExperience locale=\{locale\} \/>/);
});

test("the cloned landing has its own source and media paths", () => {
    const root = "app/third-portfolio/archived-landing/";
    for (const name of ["AiNativeHero.tsx", "GlassTilesDemo.tsx", "PortfolioOutline.tsx", "PortfolioExperience.module.css", "presentation/CasePresentation.tsx"]) {
        assert.ok(existsSync(new URL("../" + root + name, import.meta.url)), name);
    }
    assert.ok(existsSync(new URL("../public/third-portfolio/archived-landing/profile/hanbom-crest-white.svg", import.meta.url)));
    assert.ok(read(root + "PortfolioOutline.tsx").includes("/third-portfolio/archived-landing/"));
    assert.equal(read(root + "AiNativeHero.tsx"), read("app/old-third-portfolio/AiNativeHero.tsx"));
});

test("shader opening timing is bounded and monotonic, and reduced motion skips the wipe", () => {
    assert.equal(irisProgress(0), 0);
    assert.equal(irisProgress(1.35), 0);
    assert.ok(irisProgress(2) > 0 && irisProgress(2) < 1);
    assert.equal(irisProgress(3), 1);
    assert.equal(irisProgress(9), 1);
    assert.equal(irisProgress(0, true), 1);
    for (let t = 0; t < 4; t += .05) assert.ok(irisProgress(t + .05) >= irisProgress(t));
    for (const [w,h,dpr] of [[390,844,3],[1920,1080,2],[3440,1440,1]]) {
        const size = shaderSize(w,h,dpr);
        assert.ok(size.width * size.height <= MAX_SHADER_PIXELS);
        assert.ok(Math.abs(size.width / size.height - w/h) < .02);
    }
    assert.ok(!read("app/old-third-portfolio/PortfolioExperience.tsx").includes("ShaderArrival"));
});

test("shader arrival starts on solid black with no placeholder gradient or visible undrawn canvas", () => {
    const css = read("app/third-portfolio/ShaderArrival.module.css");
    const component = read("app/third-portfolio/ShaderArrival.tsx");
    assert.match(css, /\.arrival\s*\{[^}]*\bbackground:\s*#000;/);
    assert.doesNotMatch(css, /(?:radial-gradient|conic-gradient|linear-gradient)\s*\(/);
    assert.doesNotMatch(component, /styles\.fallback/);
    assert.match(component, /data-renderer="loading"/);
    assert.match(css, /\.canvas\s*\{[^}]*\bopacity:\s*0;/);
    assert.match(css, /\.arrival\[data-renderer="ready"\]\s+\.canvas\s*\{\s*opacity:\s*1;/);
    assert.match(component, /resize\(\);\s*section\.dataset\.renderer = "ready";/);
    assert.match(component, /href="#ai-native-statement"/);
    assert.match(read("app/third-portfolio/FullpagePrelude.tsx"), /id="ai-native-statement"/);
    assert.match(component, /section!?\.dataset\.renderer = "fallback";/);
});
