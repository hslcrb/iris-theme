import type { Contribution } from "./github-activity-data";

/** Geometry adapted from the owner's supplied Contribution Skyline canvas source. */
export const DAY_MS = 86_400_000;
export const YAW_3D = Math.PI / 4;
export const ELEV_3D = (34 * Math.PI) / 180;
export const YAW_RANGE = [(8 * Math.PI) / 180, (82 * Math.PI) / 180] as const;
export const ELEV_RANGE = [(18 * Math.PI) / 180, (62 * Math.PI) / 180] as const;

export type SkylineCell = Contribution & {
    time: number;
    gridIndex: number;
    week: number;
    day: number;
};

export type SkylineModel = {
    cells: SkylineCell[];
    weeks: number;
    first: string | null;
    last: string | null;
    total: number;
    max: number;
    months: { week: number; date: string }[];
    stats: {
        busiest: Contribution | null;
        longest: { days: number; start: string | null; end: string | null };
    };
};

/** Place only supplied records. Padding and missing dates remain unpainted. */
export function buildSkylineModel(data: readonly Contribution[]): SkylineModel {
    const records = [...data].sort((left, right) => left.date.localeCompare(right.date));
    const first = records[0]?.date ?? null;
    const last = records.at(-1)?.date ?? null;
    const firstTime = first ? Date.parse(`${first}T00:00:00Z`) : 0;
    const origin = firstTime - new Date(firstTime).getUTCDay() * DAY_MS;
    const cells = records.map((record) => {
        const time = Date.parse(`${record.date}T00:00:00Z`);
        const gridIndex = Math.round((time - origin) / DAY_MS);
        return { ...record, time, gridIndex, week: Math.floor(gridIndex / 7), day: gridIndex % 7 };
    });
    const months: SkylineModel["months"] = [];
    let previousMonth = "";
    let total = 0;
    let busiest: Contribution | null = null;
    let run = 0;
    let runStart: string | null = null;
    let previousTime: number | null = null;
    let longest: SkylineModel["stats"]["longest"] = { days: 0, start: null, end: null };

    for (const cell of cells) {
        const month = cell.date.slice(0, 7);
        if (month !== previousMonth) months.push({ week: cell.week, date: cell.date });
        previousMonth = month;
        total += cell.count;
        if (!busiest || cell.count > busiest.count) busiest = { date: cell.date, count: cell.count, level: cell.level };
        if (cell.count > 0) {
            if (previousTime === null || cell.time - previousTime !== DAY_MS) run = 0;
            if (run === 0) runStart = cell.date;
            run += 1;
            if (run > longest.days) longest = { days: run, start: runStart, end: cell.date };
        } else {
            run = 0;
        }
        previousTime = cell.time;
    }

    return {
        cells,
        weeks: cells.length ? cells[cells.length - 1].week + 1 : 0,
        first,
        last,
        total,
        max: busiest?.count ?? 0,
        months,
        stats: { busiest, longest },
    };
}

/** Home and End work before selection. Navigation never creates an unknown day. */
export function navigateSkylineDay(cells: readonly SkylineCell[], activeIndex: number, key: string): number | null {
    if (!cells.length) return null;
    if (key === "Home") return 0;
    if (key === "End") return cells.length - 1;
    const index = Math.min(cells.length - 1, Math.max(0, activeIndex < 0 ? cells.length - 1 : activeIndex));
    if (key === "ArrowUp") return Math.max(0, index - 1);
    if (key === "ArrowDown") return Math.min(cells.length - 1, index + 1);
    if (key !== "ArrowLeft" && key !== "ArrowRight") return null;
    const direction = key === "ArrowLeft" ? -1 : 1;
    const wanted = cells[index].gridIndex + direction * 7;
    if (direction < 0) {
        for (let next = index; next >= 0; next -= 1) {
            if (cells[next].gridIndex <= wanted) return next;
        }
        return 0;
    }
    for (let next = index; next < cells.length; next += 1) {
        if (cells[next].gridIndex >= wanted) return next;
    }
    return cells.length - 1;
}

export const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));
export const lerp = (start: number, end: number, amount: number): number => start + (end - start) * amount;
export const easeInOutCubic = (value: number): number => {
    const amount = clamp01(value);
    return amount < 0.5 ? 4 * amount ** 3 : 1 - (-2 * amount + 2) ** 3 / 2;
};
export const easeOutCubic = (value: number): number => 1 - (1 - clamp01(value)) ** 3;
export const riseAt = (amount: number, week: number, weeks: number, day: number): number => {
    const delay = (weeks > 1 ? week / (weeks - 1) : 0) * 0.36 + (day / 6) * 0.06;
    return easeOutCubic((amount - delay) / 0.58);
};
export const barHeight = (count: number, max: number): number => count > 0 && max > 0
    ? 0.4 + (count / max) ** 0.85 * 7.2
    : 0.2;

export type Camera = { cs: number; sn: number; se: number; ce: number };
export function camera(amount: number, yawOffset = 0, elevationOffset = 0): Camera {
    const yaw = Math.min(YAW_RANGE[1], Math.max(0, lerp(0, YAW_3D + yawOffset, amount)));
    const elevation = lerp(Math.PI / 2, Math.min(ELEV_RANGE[1], Math.max(ELEV_RANGE[0], ELEV_3D + elevationOffset)), amount);
    return { cs: Math.cos(yaw), sn: Math.sin(yaw), se: Math.sin(elevation), ce: Math.cos(elevation) };
}

export const project = (view: Camera, x: number, y: number, z: number): [number, number] => [
    x * view.cs - y * view.sn,
    (x * view.sn + y * view.cs) * view.se - z * view.ce,
];
export const depthOf = (view: Camera, x: number, y: number): number => x * view.sn + y * view.cs;

export function pointInQuad(points: Float32Array, offset: number, x: number, y: number): boolean {
    let sign = 0;
    for (let corner = 0; corner < 4; corner += 1) {
        const next = (corner + 1) % 4;
        const ax = points[offset + corner * 2];
        const ay = points[offset + corner * 2 + 1];
        const bx = points[offset + next * 2];
        const by = points[offset + next * 2 + 1];
        const cross = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
        if (Math.abs(cross) < 1e-9) continue;
        const direction = cross > 0 ? 1 : -1;
        if (sign === 0) sign = direction;
        else if (direction !== sign) return false;
    }
    return sign !== 0;
}
