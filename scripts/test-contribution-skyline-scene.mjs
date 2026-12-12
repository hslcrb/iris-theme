import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";
import * as modelHelpers from "../app/third-portfolio/contribution-skyline-model.ts";
import { readContributions } from "../app/third-portfolio/github-activity-data.ts";

const component = readFileSync(new URL("../app/third-portfolio/ContributionSkyline.tsx", import.meta.url), "utf8");
const start = component.indexOf("type View =");
const end = component.indexOf("function ViewIcon", start);
assert.ok(start >= 0 && end > start, "the actual scene implementation must be available to the test");
const sceneSource = stripTypeScriptTypes(component.slice(start, end), { mode: "transform" });
const snapshot = readContributions(JSON.parse(readFileSync(new URL("../app/third-portfolio/github-activity-snapshot.json", import.meta.url), "utf8")));

/*
 * Execute the production renderer, not a second implementation of its states or
 * projection. Only browser surfaces are simulated. Recorded paint paths provide
 * pointer targets, so hit testing uses the polygons the renderer actually draws.
 * These tests establish event/animation behavior, not visual browser acceptance.
 */
class EventSurface {
    listeners = new Map();

    addEventListener(name, callback) {
        if (!this.listeners.has(name)) this.listeners.set(name, new Set());
        this.listeners.get(name).add(callback);
    }

    removeEventListener(name, callback) {
        this.listeners.get(name)?.delete(callback);
    }

    emit(name, supplied = {}) {
        const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...supplied };
        for (const callback of this.listeners.get(name) ?? []) callback(event);
        return event;
    }

    get listenerCount() {
        return [...this.listeners.values()].reduce((sum, listeners) => sum + listeners.size, 0);
    }
}

function styleDeclaration() {
    return { setProperty(name, value) { this[name] = value; } };
}

function geometrySignature(fills) {
    // Equal-depth faces may keep another valid paint order after orbiting.
    const polygons = fills.map((fill) => JSON.stringify(fill.path)).sort();
    return createHash("sha256").update(JSON.stringify(polygons)).digest("hex");
}

function harness({ records = snapshot, reduced = false, contextAvailable = true } = {}) {
    let clock = 0;
    let nextFrame = 1;
    let paintCount = 0;
    let fills = [];
    let strokes = [];
    let path = [];
    let scene = null;
    const frames = new Map();
    const observers = [];
    const dimensions = { left: 0, top: 0, width: 850, height: 405 };
    const state = { active: null, pinned: null, announced: null, activeEvents: 0 };
    const motion = Object.assign(new EventSurface(), { matches: reduced });
    const document = Object.assign(new EventSurface(), { hidden: false, activeElement: null, fonts: { ready: Promise.resolve() } });
    const context = {
        fillStyle: "",
        setTransform() {},
        clearRect() { fills = []; strokes = []; paintCount += 1; },
        beginPath() { path = []; },
        moveTo(x, y) { path.push([x, y]); },
        lineTo(x, y) { path.push([x, y]); },
        arcTo(x, y) { path.push([x, y]); },
        closePath() {},
        fill() { fills.push({ path, color: this.fillStyle }); },
        stroke() { strokes.push({ path }); },
        measureText(value) { return { width: value.length * 6 }; },
        fillText() {},
    };
    const captures = new Set();
    const canvas = Object.assign(new EventSurface(), {
        style: styleDeclaration(),
        dataset: {},
        getContext: () => contextAvailable ? context : null,
        getBoundingClientRect: () => ({ ...dimensions }),
        setPointerCapture(id) { captures.add(id); },
        hasPointerCapture: (id) => captures.has(id),
        releasePointerCapture(id) { captures.delete(id); canvas.emit("lostpointercapture", { pointerId: id }); },
        focus() {
            if (document.activeElement === canvas) return;
            document.activeElement = canvas;
            canvas.emit("focus");
        },
        blur() {
            document.activeElement = null;
            canvas.emit("blur");
        },
    });
    const stage = { getBoundingClientRect: () => ({ ...dimensions }) };
    const tooltip = { style: styleDeclaration(), dataset: {}, offsetWidth: 170, offsetHeight: 52 };

    class Observer {
        disconnected = false;
        constructor(callback) { this.callback = callback; observers.push(this); }
        observe(target) { this.target = target; }
        disconnect() { this.disconnected = true; }
    }

    const createScene = runInNewContext(`${sceneSource}\ncreateScene`, {
        ...modelHelpers,
        window: { matchMedia: () => motion, devicePixelRatio: 3 },
        document,
        performance: { now: () => clock },
        requestAnimationFrame(callback) { const id = nextFrame++; frames.set(id, callback); return id; },
        cancelAnimationFrame(id) { frames.delete(id); },
        ResizeObserver: Observer,
        IntersectionObserver: Observer,
        getComputedStyle: () => ({ fontFamily: "Manrope" }),
        queueMicrotask,
    });

    function mount(nextRecords = records) {
        scene?.destroy();
        records = nextRecords;
        scene = createScene({
            canvas, stage, tooltip,
            model: modelHelpers.buildSkylineModel(records),
            locale: "ko",
            initialDate: state.pinned,
            onActive(cell) { state.active = cell; state.activeEvents += 1; },
            onPinned(date) { state.pinned = date; },
            onAnnounce(cell) { state.announced = cell; },
        });
        // This is the renderer API that the React adapter invokes after mounting.
        scene?.measureTooltip();
        return scene;
    }

    function advance(count = 1) {
        for (let index = 0; index < count && frames.size; index += 1) {
            clock += 1000 / 60;
            const queued = [...frames.values()];
            frames.clear();
            queued.forEach((callback) => callback(clock));
        }
    }

    function settle() {
        let steps = 0;
        while (frames.size && steps < 240) { advance(); steps += 1; }
        assert.equal(frames.size, 0, "the scene must stop requesting frames after settling");
        return steps;
    }

    function center(paintedPath) {
        const x = paintedPath.map(([value]) => value);
        const y = paintedPath.map(([, value]) => value);
        return { clientX: (Math.min(...x) + Math.max(...x)) / 2, clientY: (Math.min(...y) + Math.max(...y)) / 2 };
    }

    function pointer(name, point, pointerType = "mouse") {
        return canvas.emit(name, { button: 0, pointerId: 7, pointerType, ...point });
    }

    function tap(point, pointerType = "mouse") {
        pointer("pointerdown", point, pointerType);
        pointer("pointerup", point, pointerType);
    }

    mount();
    return {
        state, canvas, document, tooltip, motion, observers, dimensions,
        mount, advance, settle, pointer, tap, center,
        ready: () => Promise.resolve(),
        key: (key) => canvas.emit("keydown", { key }),
        point: (index = 100) => center(fills[index].path),
        get scene() { return scene; },
        get fills() { return fills; },
        get strokes() { return strokes; },
        get pendingFrames() { return frames.size; },
        get paintCount() { return paintCount; },
    };
}

test("actual scene handles first Home/End, keyboard pinning and Escape", async () => {
    const h = harness();
    await h.ready();
    assert.equal(h.state.active, null);
    assert.equal(h.key("Home").defaultPrevented, true);
    assert.equal(h.state.active.date, snapshot[0].date);
    h.key("End");
    assert.equal(h.state.active.date, snapshot.at(-1).date);
    h.key("ArrowLeft");
    assert.equal(h.state.active.date, snapshot.at(-8).date);
    assert.equal(h.state.pinned, null, "arrow exploration is temporary");
    h.key("Enter");
    const pinned = h.state.active.date;
    h.canvas.blur();
    assert.equal(h.state.active.date, pinned);
    assert.equal(h.state.pinned, pinned);
    assert.equal(h.state.announced.date, pinned);
    h.key("Escape");
    assert.equal(h.state.active, null);
    assert.equal(h.state.pinned, null);
    assert.equal(h.state.announced, null);
    assert.equal(h.key("Tab").defaultPrevented, false, "Tab remains native");
    h.scene.destroy();
});

test("painted polygons support hover, click/touch pinning and the first latest-day click", async () => {
    const h = harness();
    await h.ready();
    const point = h.point();
    h.pointer("pointermove", point);
    h.settle();
    const date = h.state.active.date;
    assert.ok(snapshot.some((record) => record.date === date && record.count === h.state.active.count));
    assert.equal(h.state.pinned, null);
    h.pointer("pointerleave", point);
    assert.equal(h.state.active, null);
    h.pointer("pointermove", point);
    h.tap(point);
    h.pointer("pointerleave", point);
    assert.equal(h.state.active.date, date);
    assert.equal(h.state.pinned, date);
    h.tap(point, "touch");
    assert.equal(h.state.active, null);
    assert.equal(h.state.pinned, null);
    h.tap(point, "touch");
    assert.equal(h.state.pinned, date);
    h.scene.clear();

    h.key("End");
    h.settle();
    const latestPoint = h.center(h.strokes.at(-1).path);
    h.canvas.blur();
    h.settle();
    h.tap(latestPoint);
    h.pointer("pointerleave", latestPoint);
    assert.equal(h.state.pinned, snapshot.at(-1).date, "focus selecting the latest day must not consume its first click");
    assert.equal(h.state.active.date, snapshot.at(-1).date);
    h.scene.destroy();
});

test("a refreshed model clears transient selection and preserves only an explicit pin with fresh values", async () => {
    const h = harness();
    await h.ready();
    h.pointer("pointermove", h.point());
    assert.ok(h.state.active);
    assert.equal(h.state.pinned, null);
    h.mount(snapshot.map((record) => ({ ...record })));
    await h.ready();
    assert.equal(h.state.active, null, "old hover content must not survive reconnection");
    h.pointer("pointerleave", { clientX: 0, clientY: 0 });
    assert.equal(h.state.active, null);
    h.key("Home");
    h.canvas.blur();
    h.mount();
    await h.ready();
    assert.equal(h.state.active, null, "a blurred keyboard selection cannot become persistent on refresh");

    const point = h.point();
    h.tap(point, "touch");
    const date = h.state.pinned;
    const oldCount = h.state.active.count;
    const refreshed = snapshot.map((record) => record.date === date ? { ...record, count: oldCount + 10, level: record.level || 1 } : { ...record });
    h.tooltip.offsetWidth = 212;
    h.mount(refreshed);
    await h.ready();
    assert.equal(h.state.active.date, date);
    assert.equal(h.state.active.count, oldCount + 10);
    assert.equal(h.state.pinned, date);
    const coordinates = h.tooltip.style.transform.match(/translate\(([-\d.]+)px, ([-\d.]+)px\)/);
    assert.ok(coordinates, "a reconnected pinned tooltip receives geometry immediately");
    assert.ok(Number(coordinates[1]) >= 4 && Number(coordinates[1]) <= h.dimensions.width - h.tooltip.offsetWidth - 4);
    assert.ok(Number(coordinates[2]) >= 4 && Number(coordinates[2]) <= h.dimensions.height - h.tooltip.offsetHeight - 4);
    h.scene.destroy();
});

test("intensity selection dims other painted levels and restores the original colors", async () => {
    const records = [0, 1, 2, 4].map((level, index) => ({
        date: new Date(Date.UTC(2026, 10, 29 + index)).toISOString().slice(0, 10),
        count: level * 3,
        level,
    }));
    const h = harness({ records });
    await h.ready();
    const original = h.fills.map((fill) => fill.color);
    h.scene.setLevel(4);
    h.settle();
    const emphasized = h.fills.map((fill) => fill.color);
    assert.equal(emphasized[3], original[3], "the chosen intensity keeps its own color");
    assert.notEqual(emphasized[1], original[1]);
    assert.notEqual(emphasized[2], original[2]);
    h.scene.setLevel(null);
    h.settle();
    assert.deepEqual(h.fills.map((fill) => fill.color), original);
    h.scene.destroy();
});

test("the same scene reverses an unfinished morph, stops idle work and snaps under reduced motion", async () => {
    const h = harness();
    await h.ready();
    assert.equal(h.canvas.width, h.dimensions.width * 2, "pixel density is capped at two");
    assert.equal(h.canvas.height, h.dimensions.height * 2);
    h.scene.setView("3d");
    h.advance(20);
    const middle = Number(h.canvas.dataset.phase);
    assert.ok(middle > 0 && middle < 1);
    h.scene.setView("2d");
    h.advance();
    assert.ok(Number(h.canvas.dataset.phase) < middle, "reversal continues from the existing intermediate scene");
    h.settle();
    assert.equal(h.canvas.dataset.phase, "0.000");
    h.scene.setView("3d");
    h.settle();
    assert.equal(h.canvas.dataset.phase, "1.000");
    const painted = h.paintCount;
    h.advance(60);
    assert.equal(h.paintCount, painted, "a settled scene performs no background redraws");
    h.motion.matches = true;
    h.motion.emit("change");
    h.scene.setView("2d");
    h.advance();
    assert.equal(h.canvas.dataset.phase, "0.000", "reduced motion reaches its target on the first frame");
    h.settle();
    h.scene.destroy();
});

test("horizontal touch orbit resets, while a vertical gesture stays unconsumed", async () => {
    const h = harness({ reduced: true });
    await h.ready();
    h.scene.setView("3d");
    h.settle();
    const original = geometrySignature(h.fills);
    const point = { clientX: 400, clientY: 200 };
    h.pointer("pointerdown", point, "touch");
    const vertical = h.pointer("pointermove", { clientX: 400, clientY: 280 }, "touch");
    h.pointer("pointercancel", { clientX: 400, clientY: 280 }, "touch");
    h.settle();
    assert.equal(vertical.defaultPrevented, false);
    assert.equal(geometrySignature(h.fills), original);
    assert.equal(h.state.pinned, null);
    h.pointer("pointerdown", point, "touch");
    h.pointer("pointermove", { clientX: 480, clientY: 205 }, "touch");
    h.pointer("pointerup", { clientX: 480, clientY: 205 }, "touch");
    h.settle();
    assert.notEqual(geometrySignature(h.fills), original);
    assert.equal(h.state.pinned, null, "orbiting cannot accidentally pin a day");
    h.canvas.emit("dblclick");
    h.settle();
    assert.equal(geometrySignature(h.fills), original);
    h.scene.destroy();
});

test("visibility and teardown cancel scheduled drawing, observers and listeners", async () => {
    const h = harness();
    await h.ready();
    h.scene.setView("3d");
    h.advance(5);
    h.document.hidden = true;
    h.document.emit("visibilitychange");
    assert.equal(h.pendingFrames, 0);
    const painted = h.paintCount;
    h.advance(20);
    assert.equal(h.paintCount, painted);
    h.document.hidden = false;
    h.document.emit("visibilitychange");
    assert.ok(h.pendingFrames > 0);
    h.observers[1].callback([{ isIntersecting: false }]);
    assert.equal(h.pendingFrames, 0);
    h.observers[1].callback([{ isIntersecting: true }]);
    assert.ok(h.pendingFrames > 0);
    h.scene.destroy();
    assert.equal(h.pendingFrames, 0);
    assert.equal(h.canvas.listenerCount, 0);
    assert.equal(h.document.listenerCount, 0);
    assert.equal(h.motion.listenerCount, 0);
    assert.ok(h.observers.every((observer) => observer.disconnected));
    const activeEvents = h.state.activeEvents;
    h.mount();
    h.scene.destroy();
    await h.ready();
    assert.equal(h.state.activeEvents, activeEvents, "destroyed initialization cannot publish a delayed selection");
});

test("missing canvas support and empty data leave the static alternative available", async () => {
    const missingCanvas = harness({ contextAvailable: false });
    const empty = harness({ records: [] });
    await Promise.all([missingCanvas.ready(), empty.ready()]);
    for (const h of [missingCanvas, empty]) {
        assert.equal(h.scene, null);
        assert.equal(h.canvas.dataset.ready, undefined, "the renderer does not hide the static fallback");
        assert.equal(h.canvas.listenerCount, 0);
        assert.equal(h.observers.length, 0);
        assert.equal(h.pendingFrames, 0);
    }
});
