import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";
import { readContributions } from "./github-activity-data.ts";
import {
    DAY_MS,
    barHeight,
    buildSkylineModel,
    camera,
    depthOf,
    easeInOutCubic,
    navigateSkylineDay,
    pointInQuad,
    project,
    riseAt,
} from "./contribution-skyline-model.ts";

const snapshot = JSON.parse(readFileSync(new URL("./github-activity-snapshot.json", import.meta.url), "utf8"));
const actualRecords = readContributions(snapshot);
const suppliedSource = readFileSync(new URL("../../docs/references/contribution-skyline.component.txt", import.meta.url), "utf8");
const suppliedMath = suppliedSource.split("// #region contributions")[1].split("// #endregion")[0];
const original = await import(`data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(suppliedMath)).toString("base64")}`);

function near(actual, expected, message) {
    assert.ok(Number.isFinite(actual), `${message}: finite value`);
    assert.ok(Math.abs(actual - expected) < 1e-10, `${message}: ${actual} versus ${expected}`);
}

function dailyRecords(first, counts) {
    const origin = Date.parse(`${first}T00:00:00Z`);
    return counts.map((count, index) => ({
        date: new Date(origin + index * DAY_MS).toISOString().slice(0, 10),
        count,
        level: count === 0 ? 0 : Math.min(4, Math.ceil(count / 2)),
    }));
}

test("the real saved calendar keeps every date, count and official level without changing its range", () => {
    const immutable = Object.freeze(actualRecords.map((day) => Object.freeze({ ...day })));
    const model = buildSkylineModel(immutable);
    assert.deepEqual(model.cells.map(({ date, count, level }) => ({ date, count, level })), actualRecords);
    assert.equal(model.first, actualRecords[0].date);
    assert.equal(model.last, actualRecords.at(-1).date);
    assert.equal(model.total, actualRecords.reduce((sum, day) => sum + day.count, 0));
    assert.equal(model.max, Math.max(...actualRecords.map((day) => day.count)));
    for (const cell of model.cells) {
        assert.equal(cell.time, Date.parse(`${cell.date}T00:00:00Z`));
        assert.equal(cell.day, new Date(cell.time).getUTCDay());
        assert.equal(cell.gridIndex, cell.week * 7 + cell.day);
    }
});

test("partial weeks retain blank leading and trailing slots instead of invented zero activity", () => {
    const records = dailyRecords("2026-11-25", [2, 0, 4, 1, 0, 3, 2, 1]);
    const model = buildSkylineModel(records);
    assert.equal(model.weeks, 2);
    assert.deepEqual(model.cells.map((cell) => cell.gridIndex), [3, 4, 5, 6, 7, 8, 9, 10]);
    assert.deepEqual(model.cells.map((cell) => [cell.week, cell.day]), [
        [0, 3], [0, 4], [0, 5], [0, 6], [1, 0], [1, 1], [1, 2], [1, 3],
    ]);
    const occupied = new Set(model.cells.map((cell) => cell.gridIndex));
    assert.deepEqual(Array.from({ length: 14 }, (_, index) => index).filter((index) => !occupied.has(index)), [0, 1, 2, 11, 12, 13]);
    assert.equal(model.cells.length, records.length);
    assert.deepEqual(model.months, [{ week: 0, date: "2026-11-25" }, { week: 1, date: "2026-12-01" }]);
});

test("UTC leap day and an unreturned date occupy their real calendar positions", () => {
    const records = readContributions({ contributions: dailyRecords("2024-02-28", [2, 3, 4]) });
    const model = buildSkylineModel(records);
    assert.deepEqual(model.cells.map((cell) => [cell.date, cell.gridIndex, cell.day]), [
        ["2024-02-28", 3, 3], ["2024-02-29", 4, 4], ["2024-03-01", 5, 5],
    ]);
    assert.equal(model.cells[2].time - model.cells[0].time, 2 * DAY_MS);
    const withGap = buildSkylineModel([records[2], records[0]]);
    assert.deepEqual(withGap.cells.map((cell) => cell.gridIndex), [3, 5]);
    assert.equal(withGap.stats.longest.days, 1, "an unknown day cannot join two activity runs");
});

test("the data boundary rejects incomplete, duplicate and impossible records before rendering", () => {
    const records = dailyRecords("2024-02-28", [2, 3, 4]);
    const invalid = [
        [records[0], records[2]],
        [records[0], records[0]],
        [{ ...records[0], date: "2023-02-29" }],
        [{ ...records[0], count: -1 }],
        [{ ...records[0], count: Number.MAX_SAFE_INTEGER + 1 }],
        [{ ...records[0], count: 0, level: 2 }],
        [{ ...records[0], level: 0 }],
        [{ ...records[0], level: 5 }],
    ];
    for (const contributions of invalid) assert.throws(() => readContributions({ contributions }));
    assert.throws(() => readContributions({ contributions: [] }));
});

test("statistics describe the supplied dates including zero days and interrupted runs", () => {
    const model = buildSkylineModel(dailyRecords("2026-01-01", [2, 3, 0, 7, 5, 1, 0, 4]));
    assert.equal(model.total, 22);
    assert.equal(model.max, 7);
    assert.deepEqual(model.stats.busiest, { date: "2026-01-04", count: 7, level: 4 });
    assert.deepEqual(model.stats.longest, { days: 3, start: "2026-01-04", end: "2026-01-06" });
    const emptyActivity = buildSkylineModel(dailyRecords("2026-01-01", [0, 0]));
    assert.equal(emptyActivity.total, 0);
    assert.equal(emptyActivity.max, 0);
    assert.deepEqual(emptyActivity.stats.longest, { days: 0, start: null, end: null });
    const noRecords = buildSkylineModel([]);
    assert.deepEqual([noRecords.cells, noRecords.weeks, noRecords.first, noRecords.last, noRecords.total, noRecords.stats.busiest], [[], 0, null, null, 0, null]);
});

test("Home and End work before any hover and date navigation remains bounded and reversible", () => {
    const cells = buildSkylineModel(dailyRecords("2026-11-25", Array(15).fill(1))).cells;
    assert.equal(navigateSkylineDay(cells, -1, "Home"), 0);
    assert.equal(navigateSkylineDay(cells, -1, "End"), 14);
    assert.equal(navigateSkylineDay(cells, -1, "ArrowLeft"), 7);
    assert.equal(navigateSkylineDay(cells, -1, "ArrowUp"), 13);
    assert.equal(navigateSkylineDay(cells, 0, "ArrowLeft"), 0);
    assert.equal(navigateSkylineDay(cells, 0, "ArrowUp"), 0);
    assert.equal(navigateSkylineDay(cells, 14, "ArrowRight"), 14);
    assert.equal(navigateSkylineDay(cells, 14, "ArrowDown"), 14);
    for (let index = 0; index < cells.length - 1; index += 1) {
        const next = navigateSkylineDay(cells, index, "ArrowDown");
        assert.equal(navigateSkylineDay(cells, next, "ArrowUp"), index);
    }
    for (let index = 0; index < cells.length - 7; index += 1) {
        const next = navigateSkylineDay(cells, index, "ArrowRight");
        assert.equal(cells[next].time - cells[index].time, 7 * DAY_MS);
        assert.equal(navigateSkylineDay(cells, next, "ArrowLeft"), index);
    }
    assert.equal(navigateSkylineDay(cells, 2, "Tab"), null);
    assert.equal(navigateSkylineDay([], -1, "Home"), null);
});

test("week navigation skips unknown dates without selecting an invented calendar cell", () => {
    const records = dailyRecords("2026-11-25", Array(22).fill(1));
    const cells = buildSkylineModel(records.filter((_, index) => index !== 7 && index !== 14)).cells;
    const right = navigateSkylineDay(cells, 0, "ArrowRight");
    assert.equal(cells[right].date, "2026-12-03");
    const previous = navigateSkylineDay(cells, cells.findIndex((cell) => cell.date === "2026-12-16"), "ArrowLeft");
    assert.equal(cells[previous].date, "2026-12-08");
});

test("the adapted camera, projection, bar heights and wave retain the supplied geometry", () => {
    const examples = [[0, 0, 0], [1, 6, 0.2], [26, 3, 3.8], [52, 6, 7.6]];
    for (const amount of [0, 0.05, 0.25, 0.5, 0.75, 1]) {
        near(easeInOutCubic(amount), original.easeInOutCubic(amount), "camera easing");
        for (const [yaw, elevation] of [[0, 0], [-0.5, -0.25], [0.5, 0.4], [2, -2]]) {
            const actualCamera = camera(amount, yaw, elevation);
            const originalCamera = original.camera(amount, yaw, elevation);
            for (const key of ["cs", "sn", "se", "ce"]) near(actualCamera[key], originalCamera[key], key);
            for (const [x, y, z] of examples) {
                const actualPoint = project(actualCamera, x, y, z);
                const originalPoint = original.project(originalCamera, x, y, z);
                near(actualPoint[0], originalPoint[0], "projected x");
                near(actualPoint[1], originalPoint[1], "projected y");
                near(depthOf(actualCamera, x, y), original.depthOf(originalCamera, x, y), "painter depth");
            }
        }
        for (const weeks of [1, 2, 53, 54]) {
            for (const week of new Set([0, Math.floor((weeks - 1) / 2), weeks - 1])) {
                for (const day of [0, 3, 6]) near(riseAt(amount, week, weeks, day), original.riseAt(amount, week, weeks, day), "weekly wave");
            }
        }
    }
    for (const count of [0, 1, 143, 1000, 1900]) near(barHeight(count, 1900), original.barHeight(count, 1900), "bar height");
    near(barHeight(0, 0), original.barHeight(0, 0), "empty activity height");
});

test("morph endpoints stay flat or fully raised and reversal retraces the same finite scene", () => {
    const cells = buildSkylineModel(actualRecords).cells;
    const weeks = cells.at(-1).week + 1;
    const frames = Array.from({ length: 21 }, (_, index) => index / 20);
    for (const cell of [cells[0], cells[Math.floor(cells.length / 2)], cells.at(-1)]) {
        assert.equal(riseAt(0, cell.week, weeks, cell.day), 0);
        near(riseAt(1, cell.week, weeks, cell.day), 1, "raised endpoint");
        const flat = project(camera(0, 0.4, -0.3), cell.week, cell.day, 8);
        near(flat[0], cell.week, "flat x ignores orbit");
        near(flat[1], cell.day, "flat y ignores height and orbit");
        const height = barHeight(cell.count, 1900);
        const sequence = frames.map((amount) => project(camera(easeInOutCubic(amount)), cell.week, cell.day, height * riseAt(amount, cell.week, weeks, cell.day)));
        assert.ok(sequence.flat().every(Number.isFinite));
        const reverse = [...frames].reverse().map((amount) => project(camera(easeInOutCubic(amount)), cell.week, cell.day, height * riseAt(amount, cell.week, weeks, cell.day)));
        assert.deepEqual(reverse, [...sequence].reverse());
    }
    assert.equal(riseAt(0.1, 52, 53, 6), 0, "the newest week waits for the wave");
    assert.ok(riseAt(0.1, 0, 53, 0) > 0, "the oldest week has already started rising");
});

test("hit testing recognizes slanted faces, edges and either winding without accepting empty geometry", () => {
    const quad = [0, 2, 3, 0, 5, 2, 2, 4];
    const reversed = [2, 4, 5, 2, 3, 0, 0, 2];
    for (const vertices of [quad, reversed]) {
        const points = new Float32Array([99, 99, 99, 99, ...vertices]);
        assert.equal(pointInQuad(points, 4, 2.5, 2), true);
        assert.equal(pointInQuad(points, 4, 1.5, 1), true);
        assert.equal(pointInQuad(points, 4, 0, 2), true);
        assert.equal(pointInQuad(points, 4, 0, 0), false);
        assert.equal(pointInQuad(points, 4, 5, 4), false);
    }
    assert.equal(pointInQuad(new Float32Array(8), 0, 0, 0), false);
});
