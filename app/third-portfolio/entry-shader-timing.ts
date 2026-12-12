export const RIPPLE_HOLD = 1.35;
export const IRIS_DURATION = 1.65;
export const MAX_SHADER_PIXELS = 900_000;

export function irisProgress(seconds: number, reduced = false): number {
    if (reduced) return 1;
    const x = Math.max(0, Math.min(1, (seconds - RIPPLE_HOLD) / IRIS_DURATION));
    return x * x * (3 - 2 * x);
}

export function shaderSize(width: number, height: number, dpr: number) {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const scale = Math.min(Math.max(1, dpr), 1.5, Math.sqrt(MAX_SHADER_PIXELS / (w * h)));
    return { width: Math.max(1, Math.floor(w * scale)), height: Math.max(1, Math.floor(h * scale)) };
}
