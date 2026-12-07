import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import postcss from "postcss";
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
    const language = read("app/third-portfolio/archived-landing/locale-links.tsx");
    assert.match(edition, /archive=\{<ArchivedPortfolioExperience locale=\{locale\} embedded \/>\}/);
    assert.match(current, /<SeasonsJourney locale=\{locale\} \/>\s*\{archive\}\s*<NarrativeShowcase[\s\S]*\{finale\}[\s\S]*<NarrativeContact locale=\{locale\} \/>/);
    assert.match(edition, /from "\.\/archived-landing\/PortfolioExperience"/);
    assert.equal((current.match(/\{archive\}/g) ?? []).length, 1);
    assert.match(archive, /embedded \? "div" : "main"/);
    assert.match(archive, /if \(embedded\) return;/);
    assert.match(archive, /<AiNativeHero[\s\S]*<IntroductionOutline[\s\S]*<ProjectsOutline[\s\S]*<PresentationOutline[\s\S]*<CredentialsOutline[\s\S]*<SkillsOutline[\s\S]*<PortraitOutline[\s\S]*<GlassTilesDemo/);
    assert.match(theme, /:global\(html\):has\(\.portfolio:not\(\[data-portfolio-embedded="true"\]\)\)/);
    assert.match(language, /iris:third-portfolio:language/);
    assert.match(language, /iris:old-third-portfolio:language/);
    assert.match(language, /\/third-portfolio\/\$\{next\}\//);
    assert.match(read("app/old-third-portfolio/edition.tsx"), /<PortfolioExperience locale=\{locale\} \/>/);
});

test("the default GOV face covers Hangul and English together without selecting other writing systems", () => {
    const stylesheet = postcss.parse(read("app/third-portfolio/portfolio-font.css"));
    const faces = [];
    stylesheet.walkAtRules("font-face", rule => {
        faces.push(Object.fromEntries(rule.nodes.filter(node => node.type === "decl").map(d => [d.prop, d.value])));
    });
    const gov = faces.find(face => face["font-family"] === '"Pretendard GOV Portfolio"');
    assert.ok(gov, "Expected the portfolio's default GOV face");
    assert.ok(gov.src.includes("/fonts/pretendard-gov/PretendardGOVVariable.woff2"));
    assert.equal(gov["font-weight"], "100 900");
    const allowed = new Set();
    for (const item of gov["unicode-range"].split(",")) {
        const match = /^U\+([0-9a-f]+)(?:-([0-9a-f]+))?$/i.exec(item.trim());
        assert.ok(match, "Invalid Unicode range: " + item);
        const first = Number.parseInt(match[1], 16);
        const last = Number.parseInt(match[2] ?? match[1], 16);
        for (let point = first; point <= last; point++) allowed.add(point);
    }
    const hangulScript = /\p{Script=Hangul}/u;
    for (let point = 0; point <= 0x10ffff; point++) {
        if (hangulScript.test(String.fromCodePoint(point)) && !allowed.has(point)) {
            assert.fail("Missing Hangul at U+" + point.toString(16).toUpperCase());
        }
    }
    for (let point = 0x20; point <= 0x7e; point++) assert.ok(allowed.has(point), "Missing printable ASCII " + point);
    for (const letter of "Rhee’s résumé — “Portfolio 2026”…") assert.ok(allowed.has(letter.codePointAt(0)), "Missing " + letter);
    for (const letter of "駅時刻表カタカナひらがなЖλع🙂") assert.ok(!allowed.has(letter.codePointAt(0)), "Unexpected GOV selection for " + letter);
});

test("the important GOV default stays on the route wrapper while nested family definitions can override it", () => {
    const stylesheet = postcss.parse(read("app/third-portfolio/portfolio-font.css"));
    const scope = stylesheet.nodes.find(node => node.type === "rule" && [":where(#third-portfolio-font-scope)", "#third-portfolio-font-scope"].includes(node.selector));
    assert.ok(scope);
    const variables = new Map([["--font-sans", "OriginalSans"], ["--font-serif", "OriginalSerif"]]);
    const resolve = value => value.replace(/var\((--[\w-]+)\)/g, (_, name) => resolve(variables.get(name) ?? name));
    const root = stylesheet.nodes.find(node => node.type === "rule" && node.selector === ":root");
    root.walkDecls(/^--/, decl => variables.set(decl.prop, resolve(decl.value)));
    scope.walkDecls(/^--/, decl => variables.set(decl.prop, decl.value));
    for (const [name, fallback] of [["--font-sans", "OriginalSans"], ["--font-serif", "OriginalSerif"], ["--font-portfolio", "OriginalSans"]]) {
        const stack = resolve(variables.get(name)).split(",").map(family => family.trim());
        assert.equal(stack[0], '"Pretendard GOV Portfolio"', name);
        assert.ok(stack.includes(fallback), name + " must retain its fallback family");
        assert.ok(!stack.includes('"Pretendard GOV Variable"'), name + " would select the unrestricted face for other scripts");
    }
    const declarations = [];
    stylesheet.walkRules(rule => rule.walkDecls(/^(font|font-family)$/, decl => declarations.push(decl)));
    const defaultFamily = declarations.find(decl => decl.parent === scope && decl.prop === "font-family");
    assert.equal(defaultFamily?.important, true, "The default is important on the route wrapper");
    assert.match(resolve(defaultFamily.value), /^"Pretendard GOV Portfolio",/);
    for (const decl of declarations) {
        if (decl === defaultFamily) continue;
        assert.equal(decl.important, undefined, decl.parent.selector);
        assert.equal(decl.value, "inherit", decl.parent.selector);
    }
    for (const tag of ["input", "select", "textarea", "button"]) {
        const control = declarations.find(decl => decl.value === "inherit" && decl.parent.selector.includes(tag));
        assert.ok(control, "Native control must inherit: " + tag);
        assert.match(control.parent.selector, /^:where\(.+\)$/, "An ordinary class must be able to set the control family");
    }
    const embedded = read("app/third-portfolio/archived-landing/PortfolioExperience.module.css");
    assert.doesNotMatch(embedded, /fonts\/wanted-sans\/|"IRIS Wanted Hangul"/);
    assert.match(read("app/old-third-portfolio/PortfolioExperience.module.css"), /"IRIS Wanted Hangul"/);
});

test("portfolio exhibit wrappers and the station board use the route family for unstyled children", () => {
    const wrappers = [
        ["coastal-gallery/CoastalGallery.module.css", ".track"],
        ["wildflower-field/WildflowerField.module.css", ".track"],
        ["shoreline-motion/scene.module.css", ".root"],
        ["levitating-ecosystem/EcosystemExperience.module.css", ".experience"],
        ["review-drift.css", ".review-drift-demo"],
        ["archived-landing/review-drift.css", ".review-drift-demo"],
        ["ui-shows/show.module.css", ".index"],
        ["ui-shows/seoul-station-tids/board.module.css", ".board"],
    ];
    for (const [file, selector] of wrappers) {
        const stylesheet = postcss.parse(read("app/third-portfolio/" + file));
        const rules = [];
        stylesheet.walkRules(selector, rule => rules.push(rule));
        assert.ok(rules.length, file + " " + selector);
        for (const rule of rules) {
            rule.walkDecls(/^(font|font-family)$/, decl => {
                assert.match(decl.value, /^(?:inherit$|var\(--(?:third-portfolio-default-font|font-portfolio|font-sans)\b)/, file + " " + selector);
            });
        }
    }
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
