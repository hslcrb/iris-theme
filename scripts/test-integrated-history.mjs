import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {compileHistory, renderModule} from "./compile-integrated-history.mjs";
const source=readFileSync(new URL("../docs/integrated-development-history.md",import.meta.url),"utf8");
test("three locales and evidence parity",()=>{const value=compileHistory(source);assert.deepEqual(Object.keys(value.editions),["ko","en","ja"]);assert.equal(value.editions.ko.length,5);assert.equal(Object.keys(value.evidence).length,9);});
test("reject missing or duplicate locale, raw HTML and unsafe evidence",()=>{for(const bad of [source.replace("## ja","## en"),source.replace("## ko","## xx"),source.replace("README는","<script>README는"),source.replace("https://github.com/hslcrb/iris-theme/blob/","https://example.org/blob/"),source.replace("[E09]\n\n## en","[E99]\n\n## en")])assert.throws(()=>compileHistory(bad));});
test("source edit changes generated TSX, other languages preserved",()=>{const original=compileHistory(source);const revised=compileHistory(source.replace("README는","원본 README는"));assert.notEqual(renderModule(original),renderModule(revised));assert.deepEqual(original.editions.en,revised.editions.en);assert.deepEqual(original.editions.ja,revised.editions.ja);});
