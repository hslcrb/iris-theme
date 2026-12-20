import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const projects = JSON.parse(read("./projects.json"));
const groups = new Set(["worlds", "twins", "experiences"]);

test("the index uses unique clean canonical URLs and bilingual copy", () => {
    assert.equal(new Set(projects.map(item => item.id)).size, projects.length);
    assert.equal(new Set(projects.map(item => item.url)).size, projects.length);
    for (const project of projects) {
        assert.match(project.id, /^[a-z0-9-]+$/);
        assert.ok(groups.has(project.group));
        assert.match(project.ko + project.summaryKo, /[가-힣]/);
        assert.match(project.en + project.summaryEn, /[A-Za-z]/);
        const url = new URL(project.url);
        assert.equal(url.protocol, "https:");
        assert.match(url.hostname, /\.rhee\.life$/);
        assert.equal(url.username + url.password + url.search + url.hash, "");
        assert.ok(url.pathname === "/" || url.pathname === "/suwon/");
        assert.deepEqual(Object.keys(project).sort(), ["en", "group", "id", "ko", "summaryEn", "summaryKo", "url"]);
    }
});

test("named collections are represented and the home page links to the directory", () => {
    for (const id of ["spirited-away", "hanging-gardens", "silla-palace", "youthhostel", "anmuryeong", "hanbom", "babel"]) {
        assert.ok(projects.some(item => item.id === id), "Missing " + id);
    }
    assert.match(read("../../components/iris-experience.tsx"), /href="\/3d-worlds\/"/);
});
