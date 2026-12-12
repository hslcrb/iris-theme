import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";
import { createContext, runInContext } from "node:vm";

const source = stripTypeScriptTypes(
    readFileSync(new URL("../lib/color-mode.ts", import.meta.url), "utf8"),
).replace(/^export /gm, "");

function page({ saved = null, blockedStorage = false, metas } = {}) {
    const root = {
        dataset: { unrelated: "preserved" },
        removeAttribute(name) {
            assert.equal(name, "data-color-mode");
            delete this.dataset.colorMode;
        },
    };
    const themeColors = metas ?? [
        { media: "(prefers-color-scheme: light)", content: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", content: "#000000" },
        { media: "print", content: "#123456" },
    ];
    const storageReads = [];
    const context = createContext({
        document: {
            documentElement: root,
            querySelectorAll(selector) {
                assert.equal(selector, 'meta[name="theme-color"]');
                return themeColors;
            },
        },
        localStorage: {
            getItem(key) {
                storageReads.push(key);
                if (blockedStorage) throw new Error("Storage access denied");
                return saved;
            },
        },
    });
    runInContext(`${source}\nglobalThis.mode = { deepModeBootstrap, applyDeepMode };`, context);
    return {
        root,
        themeColors,
        storageReads,
        bootstrap: () => runInContext(context.mode.deepModeBootstrap, context),
        apply: context.mode.applyDeepMode,
    };
}

test("the head bootstrap restores the saved Deep palette synchronously", () => {
    const browser = page({ saved: "deep" });
    browser.bootstrap();
    assert.equal(browser.root.dataset.colorMode, "deep");
    assert.equal(browser.root.dataset.unrelated, "preserved");
    assert.deepEqual(browser.storageReads, ["iris-color-mode"]);
});

test("a missing or obsolete saved preference leaves automatic appearance available", () => {
    for (const saved of [null, "", "light", "dark", "DEEP", "unknown"]) {
        const browser = page({ saved });
        browser.bootstrap();
        assert.equal(Object.hasOwn(browser.root.dataset, "colorMode"), false, String(saved));
        assert.deepEqual(browser.themeColors.map(meta => meta.content), ["#ffffff", "#000000", "#123456"]);
    }
});

test("storage denial does not stop rendering or a later in-memory Deep toggle", () => {
    const browser = page({ blockedStorage: true });
    assert.doesNotThrow(browser.bootstrap);
    assert.equal(Object.hasOwn(browser.root.dataset, "colorMode"), false);
    browser.apply(true);
    assert.equal(browser.root.dataset.colorMode, "deep");
    browser.apply(false);
    assert.equal(Object.hasOwn(browser.root.dataset, "colorMode"), false);
    assert.deepEqual(browser.storageReads, ["iris-color-mode"]);
});

test("leaving Deep restores both automatic browser chrome colors and preserves other metadata", () => {
    const browser = page({ saved: "deep" });
    browser.bootstrap();
    browser.apply(true);
    assert.deepEqual(browser.themeColors.map(meta => meta.content), ["#000000", "#000000", "#123456"]);
    browser.apply(false);
    assert.equal(Object.hasOwn(browser.root.dataset, "colorMode"), false);
    assert.deepEqual(browser.themeColors.map(meta => meta.content), ["#ffffff", "#000000", "#123456"]);
    assert.equal(browser.root.dataset.unrelated, "preserved");
    assert.deepEqual(browser.themeColors.map(meta => meta.media), ["(prefers-color-scheme: light)", "(prefers-color-scheme: dark)", "print"]);
});

test("repeated theme synchronization is safe without theme-color metadata", () => {
    const browser = page({ metas: [] });
    for (const enabled of [false, false, true, true, false]) {
        assert.doesNotThrow(() => browser.apply(enabled));
        assert.equal(browser.root.dataset.colorMode, enabled ? "deep" : undefined);
    }
    assert.deepEqual(browser.storageReads, []);
});
