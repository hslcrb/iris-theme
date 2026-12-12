export const JOURNEY_COPY = [
    { title: "Lorem ipsum.", body: "Dolor sit amet, consectetur adipiscing elit." },
    { title: "Dolor sit amet.", body: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
    { title: "Consectetur.", body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
    { title: "Adipiscing elit.", body: "Duis aute irure dolor in reprehenderit in voluptate velit esse." },
    { title: "Lorem ipsum.", body: "Excepteur sint occaecat cupidatat non proident." },
] as const;

export function clampProgress(value: number): number {
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

/** Absolute native scroll position, so touch, keys, restoring and reverse travel agree. */
export function journeyProgress(top: number, height: number, viewportHeight: number): number {
    return clampProgress(-top / Math.max(1, height - viewportHeight));
}

export function journeyCopyFrame(progress: number, index: number, reducedMotion = false) {
    const p = clampProgress(progress);
    const centers = [0, .26, .5, .74, 1];
    const distance = p - (centers[index] ?? 0);
    const radius = index === 0 || index === 4 ? .17 : .13;
    const visibility = Math.max(0, 1 - Math.abs(distance) / radius);
    return {
        opacity: visibility * visibility * (3 - 2 * visibility),
        y: reducedMotion ? 0 : -distance * 300,
        active: visibility > .06,
    };
}

/** A bounded exponential response, independent of refresh rate and scroll direction. */
export function approachJourney(current: number, target: number, deltaMs: number, reducedMotion: boolean) {
    if (reducedMotion) return clampProgress(target);
    const delta = Math.min(80, Math.max(0, Number.isFinite(deltaMs) ? deltaMs : 0));
    return current + (clampProgress(target) - current) * (1 - Math.exp(-delta / 150));
}
