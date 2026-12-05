/** Spatial model: progress is a normalized native scroll position, never a clock. */
export const PLACE_COUNT = 5;
export const WALL_RADIUS = 10.5;
export const COLUMNS = 20;
export const STEP = Math.PI * 2 / PLACE_COUNT;
export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function scrollProgress(offset: number, trackHeight: number, viewportHeight: number) {
    const travel = trackHeight - viewportHeight;
    return travel > 0 ? clamp(offset / travel) : 0;
}

export function placeProgress(index: number) {
    return (clamp(Math.round(index), 0, PLACE_COUNT - 1) + 1) / PLACE_COUNT;
}

export function placeAt(progress: number) {
    const p = clamp(progress);
    return p < .1 ? -1 : clamp(Math.round(p * PLACE_COUNT) - 1, 0, PLACE_COUNT - 1);
}

export function panelPosition(column: number, row: number) {
    const angle = column * Math.PI * 2 / COLUMNS;
    return { x: Math.sin(angle) * WALL_RADIUS, y: .15 + row * 2.13, z: Math.cos(angle) * WALL_RADIUS, angle };
}

export function cameraAt(progress: number, aspect: number, pointerX = 0, pointerY = 0) {
    const p = clamp(progress);
    const phase = p * PLACE_COUNT - 1;
    const angle = phase < 0 ? phase * .62 : phase * STEP;
    const focus = phase < 0 ? p * PLACE_COUNT : Math.pow(Math.cos(Math.PI * phase), 4);
    const narrow = clamp((aspect - .42) / .85);
    const approach = .45 + (2.25 + 3.1 * narrow) * focus;
    const px = clamp(pointerX, -1, 1), py = clamp(pointerY, -1, 1);
    const x = Math.sin(angle), z = Math.cos(angle);
    return {
        angle, focus, index: placeAt(p),
        position: [x * approach + z * px * .32, 1.9 + (1 - focus) * .8 + py * .18, z * approach - x * px * .32] as const,
        target: [x * WALL_RADIUS + z * px * .48, 2.15 + py * .23, z * WALL_RADIUS - x * px * .48] as const,
    };
}
