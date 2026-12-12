import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const report = JSON.parse(readFileSync(path.join(root, "components/twentyfirst/generated/build-report.json"), "utf8"));
const inventory = JSON.parse(readFileSync(path.join(root, "reference/21st/manifest.json"), "utf8"));
const stylesheet = readFileSync(path.join(root, "components/twentyfirst/generated/styles.css"), "utf8");
let checkedSelectors = 0;

for (const file of report.files) {
  const actual = readFileSync(path.join(root, file.path));
  assert.equal(actual.length, file.bytes, `Generated file size changed: ${file.path}`);
  assert.equal(createHash("sha256").update(actual).digest("hex"), file.sha256, `Generated file changed: ${file.path}`);
}
const sheet = postcss.parse(stylesheet);
sheet.walkAtRules("layer", () => assert.fail("Generated utilities must not lose to the host's unlayered styles."));
sheet.walkRules((rule) => {
  for (let parent = rule.parent; parent; parent = parent.parent) {
    if (parent.type === "rule" || (parent.type === "atrule" && /keyframes$/i.test(parent.name))) return;
  }
  selectorParser((selectors) => {
    selectors.each((selector) => {
      const classes = [];
      selector.walkClasses((node) => classes.push(node.value));
      assert.ok(classes.includes("twentyfirst-original"), `Unscoped rule could alter the existing portfolio: ${selector}`);
      checkedSelectors += 1;
    });
  }).processSync(rule.selector);
});

// These exercise arbitrary values, theme tokens, variants, and the author helper.
for (const expected of [".bg-background", ".text-muted-foreground", ".rounded-", ":hover", "@media"]) {
  assert.ok(stylesheet.includes(expected), `Missing original styling feature: ${expected}`);
}
assert.ok(stylesheet.includes("[data-original-id=\"isaiahbjork-profile-hover-card\"]"), "Author registry CSS must remain scoped to its package.");
assert.ok(stylesheet.includes("--bjork-accent"), "Author registry tokens must be present.");
if (report.ready.includes("skyleen77-flip-card")) {
  assert.ok(stylesheet.includes(".perspective-1000"), "The original Flip Card perspective utility must be generated.");
  assert.ok(stylesheet.includes("perspective: 1000px"), "The Flip Card theme contract must resolve its original 1000px distance.");
}
const ready = new Set(report.ready);
const blocked = new Map(report.blocked.map((item) => [item.id, item]));
for (const item of inventory.packages) {
  assert.ok(ready.has(item.id) !== blocked.has(item.id), `Every copied package must have exactly one reported runtime state: ${item.id}`);
  if (blocked.has(item.id)) assert.ok(blocked.get(item.id).unresolvedImports.length > 0);
}
console.log(`Verified ${report.files.length} generated files, ${checkedSelectors} scoped selectors, and ${ready.size} complete runtime closures.`);
if (blocked.size) console.log(`${blocked.size} copied package(s) remain explicitly blocked on original supporting imports.`);
