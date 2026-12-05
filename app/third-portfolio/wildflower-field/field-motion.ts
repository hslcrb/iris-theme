export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
export const smooth = (a: number, b: number, value: number) => {
    const t = clamp((value - a) / (b - a));
    return t * t * (3 - 2 * t);
};
export function scrollProgress(trackTop: number, trackHeight: number, stageHeight: number, stickyTop: number) {
    return clamp((stickyTop - trackTop) / Math.max(1, trackHeight - stageHeight));
}
export function fieldPose(value: number) {
    const p = clamp(value);
    return {
        progress: p,
        travel: 18 * smooth(0.04, 0.81, p),
        bank: Math.sin(p * Math.PI * 2.1) * 0.34,
        pitch: 0.18 + 0.12 * smooth(0.35, 0.76, p),
        dissolve: smooth(0.79, 0.91, p),
    };
}
export function damping(current: number, target: number, dt: number, rate: number) {
    return target + (current - target) * Math.exp(-rate * clamp(dt, 0, 0.05));
}
export function createRandom(seed: number) {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}
