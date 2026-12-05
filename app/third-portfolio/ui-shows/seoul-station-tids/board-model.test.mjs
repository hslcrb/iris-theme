import test from "node:test";
import assert from "node:assert/strict";
import { boardRows, demoTrains, DEMO_START, DEMO_DURATION, formatTime, VISIBLE_TRAINS } from "./board-model.ts";

test("clock is deterministic and wraps at midnight", () => {
    assert.equal(formatTime(DEMO_START), "10:14");
    assert.equal(formatTime(1440), "00:00");
    assert.equal(formatTime(-1), "23:59");
});

test("platform reveal uses the inclusive fifteen minute boundary", () => {
    const train = demoTrains[0];
    assert.equal(boardRows(train.minute - 16, [train])[0].boarding, false);
    assert.equal(boardRows(train.minute - 15, [train])[0].boarding, true);
    assert.equal(boardRows(train.minute, [train])[0].boarding, true);
    assert.equal(boardRows(train.minute + 1, [train]).length, 0);
});

test("board maintains sorted departures and fills the sample window", () => {
    for (let elapsed = 0; elapsed < DEMO_DURATION; elapsed++) {
        const rows = boardRows(DEMO_START + elapsed);
        assert.equal(rows.length, VISIBLE_TRAINS);
        assert.ok(rows.every((row, index) => index === 0 || rows[index - 1].minute <= row.minute));
    }
    assert.equal(boardRows(DEMO_START, [...demoTrains].reverse())[0].number, demoTrains[0].number);
});
