/**
 * Dot palette, grid, mask and radial pointer response restored from
 * 0c40a472a7bfb303fddf92dca9b4a526cc47b234 (1 December 2026).
 * Only its dots are retained: the reveal is complete, ambient time is fixed at
 * zero, and the later bounded path batches remain for predictable raster work.
 */
export type HeroPointer = { x: number; y: number; active: boolean };

type SceneCache = {
    width: number;
    height: number;
    pitch: number;
    count: number;
    x: Float32Array;
    y: Float32Array;
    field: Float32Array;
    detail: Float32Array;
    mask: Float32Array;
    phase: Float32Array;
    radius: Float32Array;
    currentX: Float32Array;
    currentY: Float32Array;
    next: Int32Array;
    heads: Int32Array;
};

const caches = new WeakMap<CanvasRenderingContext2D, SceneCache>();
const TAU = Math.PI * 2;
const COLOR_STOPS = [
    [18, 15, 126],
    [35, 45, 229],
    [40, 88, 255],
    [92, 171, 255],
    [137, 240, 239],
    [114, 244, 174],
    [185, 250, 101],
    [246, 246, 112],
    [255, 187, 83],
    [245, 105, 69],
    [223, 75, 219],
    [146, 47, 232],
];
const PALETTE = Array.from({ length: 64 }, (_, index) => {
    const position = index / 63 * (COLOR_STOPS.length - 1);
    const first = Math.floor(position);
    const second = Math.min(COLOR_STOPS.length - 1, first + 1);
    const fraction = position - first;
    const channels = COLOR_STOPS[first].map((value, channel) =>
        Math.round(value + (COLOR_STOPS[second][channel] - value) * fraction));
    return `rgb(${channels[0]} ${channels[1]} ${channels[2]})`;
});
// Bound each fill instead of rasterizing a viewport-wide compound path.
const PATH_BATCH_SIZE = 8;

function clamp(value: number, minimum = 0, maximum = 1) {
    return Math.min(maximum, Math.max(minimum, value));
}

function smoothstep(start: number, end: number, value: number) {
    const progress = clamp((value - start) / (end - start));
    return progress * progress * (3 - 2 * progress);
}

function hash(x: number, y: number) {
    let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
    value = Math.imul(value ^ (value >>> 13), 1274126177);
    return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function noise(x: number, y: number) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const sx = smoothstep(0, 1, x - ix);
    const sy = smoothstep(0, 1, y - iy);
    const top = hash(ix, iy) * (1 - sx) + hash(ix + 1, iy) * sx;
    const bottom = hash(ix, iy + 1) * (1 - sx) + hash(ix + 1, iy + 1) * sx;
    return top * (1 - sy) + bottom * sy;
}

function fractal(x: number, y: number) {
    return noise(x, y) * 0.6 + noise(x * 2.07 + 9, y * 2.07 + 17) * 0.28
        + noise(x * 4.13 + 31, y * 4.13 + 3) * 0.12;
}

function createScene(width: number, height: number): SceneCache {
    // Square cells stay square, with at most approximately 18,000 dot samples.
    const pitch = Math.max(width < 650 ? 7.5 : 8.5, Math.sqrt(width * height / 17500));
    const columns = Math.ceil(width / pitch) + 1;
    const rows = Math.ceil(height / pitch) + 1;
    const count = columns * rows;
    const cache: SceneCache = {
        width, height, pitch, count,
        x: new Float32Array(count),
        y: new Float32Array(count),
        field: new Float32Array(count),
        detail: new Float32Array(count),
        mask: new Float32Array(count),
        phase: new Float32Array(count),
        radius: new Float32Array(count),
        currentX: new Float32Array(count),
        currentY: new Float32Array(count),
        next: new Int32Array(count),
        heads: new Int32Array(PALETTE.length),
    };
    const mobile = width < 650;
    const voidWidth = mobile ? 0.61 : 0.355;
    const voidHeight = mobile ? 0.265 : 0.34;

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const index = row * columns + column;
            const x = column * pitch;
            const y = row * pitch;
            const nx = x / width;
            const ny = y / height;
            const warp = fractal(nx * 3.6 + 6, ny * 3.8 + 11);
            const fine = fractal(nx * 32 + 41, ny * 24 + 23);
            const detail = fractal(nx * 10 + warp, ny * 8 + warp) * 0.78 + fine * 0.22;
            const islands = fractal(nx * 5 + warp * 2 + 17, ny * 4 + warp * 2 + 5);
            const lower = smoothstep(0.32, 0.93, ny + (warp - 0.5) * 0.32);
            const blueRivers = smoothstep(0.56, 0.69, islands) * lower;
            const upperCyan = Math.exp(-((nx - 0.83) ** 2 * 19 + (ny - 0.06) ** 2 * 28));
            let color = 0.01 + warp * 0.42 + lower * 0.43 - blueRivers * 0.44 + upperCyan * 0.11
                + (fine - 0.5) * 0.15;
            if (ny < 0.27 && nx < 0.36 && detail > 0.57 && islands < 0.49) color = 0.9 + warp * 0.08;
            const dx = (nx - 0.505) / voidWidth;
            const dy = (ny - 0.46) / voidHeight;
            const angle = Math.atan2(dy, dx);
            const distance = Math.sqrt(dx * dx + dy * dy);
            const roughness = Math.sin(angle * 3 + 0.7) * 0.11 + Math.sin(angle * 7 - 0.9) * 0.07
                + (detail - 0.5) * 0.24;
            cache.x[index] = x;
            cache.y[index] = y;
            cache.field[index] = clamp(color);
            cache.detail[index] = detail;
            cache.mask[index] = distance + roughness;
            cache.phase[index] = nx * 9 + ny * 6 + warp * 5;
        }
    }
    return cache;
}

function drawDots(context: CanvasRenderingContext2D, cache: SceneCache, pointer: HeroPointer, still: boolean) {
    // The restored field starts complete and keeps the original time-zero pattern.
    const reveal = 1;
    const expansion = 1;
    const time = 0;
    const centerX = cache.width * 0.505;
    const centerY = cache.height * 0.46;
    const pointerRadius = Math.min(cache.width, cache.height) * 0.19;
    const pointerRadiusSquared = pointerRadius * pointerRadius;
    const baseRadius = cache.pitch * 0.445;
    cache.heads.fill(-1);

    for (let index = 0; index < cache.count; index++) {
        const wave = Math.sin(cache.phase[index] + time) * 0.5 + Math.sin(cache.phase[index] * 1.71 - time * 0.69) * 0.5;
        const mask = smoothstep(0.78, 1.36, cache.mask[index] + wave * 0.035);
        // The original hard inner pocket protects the real text.
        if (mask < 0.025 || reveal < 0.005) {
            cache.radius[index] = 0;
            continue;
        }
        let x = centerX + (cache.x[index] - centerX) * expansion;
        let y = centerY + (cache.y[index] - centerY) * expansion;
        let influence = 0;
        if (pointer.active && !still) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const squared = dx * dx + dy * dy;
            if (squared < pointerRadiusSquared) {
                const distance = Math.sqrt(squared);
                influence = (1 - distance / pointerRadius) ** 2;
                const displacement = influence * cache.pitch * 1.7;
                x += dx / Math.max(1, distance) * displacement;
                y += dy / Math.max(1, distance) * displacement;
            }
        }
        cache.currentX[index] = x;
        cache.currentY[index] = y;
        cache.radius[index] = baseRadius * mask * (0.8 + cache.detail[index] * 0.25)
            * (0.74 + reveal * 0.26) * (1 + influence * 0.16);
        const color = Math.round(clamp(cache.field[index] + wave * 0.024 + influence * 0.09) * (PALETTE.length - 1));
        cache.next[index] = cache.heads[color];
        cache.heads[color] = index;
    }

    // Reuse typed linked lists and batch fills by color: no per-frame particle objects.
    context.globalAlpha = smoothstep(0, 0.24, reveal);
    for (let color = 0; color < PALETTE.length; color++) {
        if (cache.heads[color] === -1) continue;
        context.fillStyle = PALETTE[color];
        let pathSize = 0;
        context.beginPath();
        for (let index = cache.heads[color]; index !== -1; index = cache.next[index]) {
            const x = cache.currentX[index];
            const y = cache.currentY[index];
            const radius = cache.radius[index];
            context.moveTo(x + radius, y);
            context.arc(x, y, radius, 0, TAU);
            if (++pathSize === PATH_BATCH_SIZE) {
                context.fill();
                context.beginPath();
                pathSize = 0;
            }
        }
        if (pathSize > 0) context.fill();
    }
    context.globalAlpha = 1;
}

/**
 * Draw the restored pointer-only field. The elapsed argument stays compatible
 * with the hero's separate role clock, but cannot animate this artwork.
 * Reduced motion disables contact distortion as well as autonomous movement.
 */
export function drawHeroScene(
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    _elapsedMs: number,
    pointer: HeroPointer,
    reducedMotion: boolean,
): void {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
    let cache = caches.get(context);
    if (!cache || cache.width !== width || cache.height !== height) {
        cache = createScene(width, height);
        caches.set(context, cache);
    }
    context.save();
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    drawDots(context, cache, pointer, reducedMotion);
    context.restore();
}
