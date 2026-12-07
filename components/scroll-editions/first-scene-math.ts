export type EditionProps = { progress: number; active: boolean };

export function ramp(value: number, from: number, to: number) {
    return Math.min(1, Math.max(0, (value - from) / (to - from)));
}

export function ease(value: number, from: number, to: number) {
    const fraction = ramp(value, from, to);
    return fraction * fraction * (3 - 2 * fraction);
}
