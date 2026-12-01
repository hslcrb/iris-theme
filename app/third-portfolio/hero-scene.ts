import { drawSuwonScene, getSuwonSpark, releaseSuwonScene } from "./suwon-scene";

/** Canvas-only artwork. All meaningful copy and controls live in the hero HTML. */
export type HeroPointer = {
    x: number;
    y: number;
    active: boolean;
    ripple?: { x: number; y: number; time: number };
};

type GlowLayer = {
    canvas: HTMLCanvasElement | OffscreenCanvas;
    context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
    blurredCanvas: HTMLCanvasElement | OffscreenCanvas;
    blurredContext: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
    scale: number;
};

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
    focus: Float32Array;
    light: Float32Array;
    originX: Float32Array;
    originY: Float32Array;
    glow: GlowLayer | null;
    pointerX: number;
    pointerY: number;
    pointerStrength: number;
    pointerVelocityX: number;
    pointerVelocityY: number;
    lastElapsed: number | null;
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
const LIGHT_LEVELS = 8;
const PATH_BATCH_SIZE = 8;
const GLOW_PIXEL_BUDGET = 400_000;
const REVEAL_START = 10800;
const REVEAL_END = 13200;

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

/** Blur stays within detached, bounded surfaces; the visible canvas only composites pixels. */
function createGlowLayer(context: CanvasRenderingContext2D, width: number, height: number, pitch: number): GlowLayer | null {
    const scale = Math.min(0.5, Math.sqrt(GLOW_PIXEL_BUDGET / (width * height)));
    function createSurface() {
        const surface = context.canvas.ownerDocument?.createElement("canvas")
            ?? (typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(1, 1) : null);
        if (!surface) return null;
        surface.width = Math.max(1, Math.floor(width * scale));
        surface.height = Math.max(1, Math.floor(height * scale));
        return surface;
    }
    const canvas = createSurface();
    const blurredCanvas = createSurface();
    if (!canvas || !blurredCanvas) return null;
    const brush = canvas.getContext("2d") as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
    const blurredContext = blurredCanvas.getContext("2d") as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
    if (!brush || !blurredContext) {
        canvas.width = canvas.height = blurredCanvas.width = blurredCanvas.height = 0;
        return null;
    }
    brush.setTransform(scale, 0, 0, scale, 0, 0);
    // Filtering uses buffer pixels; the final upscale restores the intended CSS radius.
    blurredContext.filter = `blur(${pitch * 0.32 * scale}px)`;
    return { canvas, context: brush, blurredCanvas, blurredContext, scale };
}

function createScene(context: CanvasRenderingContext2D, width: number, height: number): SceneCache {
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
        heads: new Int32Array(PALETTE.length * LIGHT_LEVELS),
        focus: new Float32Array(count),
        light: new Float32Array(count),
        originX: new Float32Array(count),
        originY: new Float32Array(count),
        glow: createGlowLayer(context, width, height, pitch),
        pointerX: width / 2,
        pointerY: height / 2,
        pointerStrength: 0,
        pointerVelocityX: 0,
        pointerVelocityY: 0,
        lastElapsed: null,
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
            const spark = getSuwonSpark(index % 600, width, height);
            cache.originX[index] = spark.x;
            cache.originY[index] = spark.y;
        }
    }
    return cache;
}

function followPointer(cache: SceneCache, elapsed: number, pointer: HeroPointer, still: boolean) {
    const previous = cache.lastElapsed;
    const reset = previous === null || elapsed < previous || still;
    const delta = reset ? 0 : clamp(elapsed - previous, 0, 100);
    cache.lastElapsed = elapsed;
    if (reset) {
        cache.pointerX = pointer.active && !still ? pointer.x : cache.width / 2;
        cache.pointerY = pointer.active && !still ? pointer.y : cache.height / 2;
        cache.pointerStrength = pointer.active && !still ? 1 : 0;
        cache.pointerVelocityX = 0;
        cache.pointerVelocityY = 0;
        return;
    }
    // Follow is time-based, so the lens does not change character at 30 vs 60 Hz.
    const follow = 1 - Math.exp(-delta / 72);
    const fade = 1 - Math.exp(-delta / 230);
    const x = cache.pointerX;
    const y = cache.pointerY;
    if (pointer.active) {
        cache.pointerX += (pointer.x - x) * follow;
        cache.pointerY += (pointer.y - y) * follow;
    }
    cache.pointerStrength += ((pointer.active ? 1 : 0) - cache.pointerStrength) * fade;
    cache.pointerVelocityX += ((cache.pointerX - x) * 2.5 - cache.pointerVelocityX) * follow;
    cache.pointerVelocityY += ((cache.pointerY - y) * 2.5 - cache.pointerVelocityY) * follow;
}

function drawDots(context: CanvasRenderingContext2D, cache: SceneCache, elapsed: number, pointer: HeroPointer, still: boolean) {
    const reveal = still ? 1 : smoothstep(REVEAL_START, REVEAL_END, elapsed);
    const expansion = 1 - (1 - reveal) ** 3;
    const time = still ? 0 : Math.max(0, elapsed - REVEAL_START) * 0.00048;
    const pointerRadius = Math.min(cache.width, cache.height) * 0.23;
    const pointerRadiusSquared = pointerRadius * pointerRadius;
    const baseRadius = cache.pitch * 0.43;
    const rippleAge = still || !pointer.ripple ? -1 : (elapsed - pointer.ripple.time) / 1000;
    const rippleProgress = rippleAge >= 0 && rippleAge < 2.4 ? rippleAge / 2.4 : -1;
    const rippleRadius = rippleProgress * Math.max(cache.width, cache.height) * 0.72;
    const rippleWidth = cache.pitch * 6;
    const strength = cache.pointerStrength * expansion;
    const revealOpacity = still ? 1 : smoothstep(0, 0.32, reveal);
    cache.heads.fill(-1);

    for (let index = 0; index < cache.count; index++) {
        const phase = cache.phase[index];
        const wave = Math.sin(phase - time) * 0.58 + Math.sin(phase * 1.71 + time * 0.69) * 0.42;
        const breathing = 0.5 + 0.5 * Math.sin(phase * 1.23 - time * 1.65);
        const focusWave = 0.5 + 0.5 * Math.sin(phase * 0.81 + time * 1.2);
        const mask = smoothstep(0.78, 1.36, cache.mask[index] + wave * 0.055);
        // Keep a quiet text pocket even during a click ripple or pointer pass.
        if (mask < 0.025 || reveal < 0.0001) {
            cache.radius[index] = 0;
            continue;
        }
        const targetX = cache.x[index];
        const targetY = cache.y[index];
        const drift = still ? 0 : cache.pitch * 0.22 * expansion;
        let x = cache.originX[index] + (targetX - cache.originX[index]) * expansion
            + Math.sin(phase * 0.71 + time * 0.7) * drift;
        let y = cache.originY[index] + (targetY - cache.originY[index]) * expansion
            + Math.cos(phase + time * 0.56) * drift;
        let influence = 0;
        let ripple = 0;
        if (strength > 0.001 && !still) {
            const dx = x - cache.pointerX;
            const dy = y - cache.pointerY;
            const squared = dx * dx + dy * dy;
            if (squared < pointerRadiusSquared) {
                const distance = Math.sqrt(squared);
                influence = (1 - distance / pointerRadius) ** 2 * strength;
                const displacement = influence * cache.pitch * 3.9;
                const vortex = influence * cache.pitch * 0.65;
                x += dx / Math.max(1, distance) * displacement - dy / Math.max(1, distance) * vortex
                    + clamp(cache.pointerVelocityX, -18, 18) * influence;
                y += dy / Math.max(1, distance) * displacement + dx / Math.max(1, distance) * vortex
                    + clamp(cache.pointerVelocityY, -18, 18) * influence;
            }
        }
        if (rippleProgress >= 0 && pointer.ripple) {
            const dx = targetX - pointer.ripple.x;
            const dy = targetY - pointer.ripple.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const front = (distance - rippleRadius) / rippleWidth;
            ripple = Math.exp(-front * front) * (1 - rippleProgress) ** 2;
            const lift = Math.sin(front * 2.2) * ripple * cache.pitch * 1.65;
            x += dx / Math.max(1, distance) * lift;
            y += dy / Math.max(1, distance) * lift;
        }
        const focus = still ? 0.12 : clamp(focusWave * 0.8 + (1 - breathing) * 0.15 - influence * 0.85 - ripple * 0.7);
        const light = clamp(0.46 + breathing * 0.43 + influence * 0.28 + ripple * 0.24);
        cache.currentX[index] = x;
        cache.currentY[index] = y;
        cache.focus[index] = focus;
        cache.light[index] = light;
        cache.radius[index] = baseRadius * mask * (0.8 + cache.detail[index] * 0.25)
            * (0.72 + reveal * 0.28) * (0.91 + breathing * 0.09 + influence * 0.12 + ripple * 0.12);
        const chroma = cache.field[index] + wave * 0.068 + Math.sin(time * 0.44 + phase * 0.43) * 0.028
            + influence * 0.105 + ripple * 0.075;
        const color = Math.round(clamp(chroma) * (PALETTE.length - 1));
        const luminance = Math.min(LIGHT_LEVELS - 1, Math.floor(light * (1 - focus * 0.42) * LIGHT_LEVELS));
        const bucket = color * LIGHT_LEVELS + luminance;
        cache.next[index] = cache.heads[bucket];
        cache.heads[bucket] = index;
    }

    // Small paths bound rasterization work; large scattered compound paths are costly.
    // The half-resolution focus layer is blurred before reaching the visible canvas.
    if (cache.glow) {
        const glow = cache.glow.context;
        glow.clearRect(0, 0, cache.width, cache.height);
        for (let bucket = 0; bucket < cache.heads.length; bucket++) {
            if (cache.heads[bucket] === -1) continue;
            const color = Math.floor(bucket / LIGHT_LEVELS);
            const level = bucket % LIGHT_LEVELS;
            glow.fillStyle = PALETTE[color];
            glow.globalAlpha = revealOpacity * (0.16 + (level + 0.5) / LIGHT_LEVELS * 0.24);
            let pathSize = 0;
            glow.beginPath();
            for (let index = cache.heads[bucket]; index !== -1; index = cache.next[index]) {
                const focus = cache.focus[index];
                if (focus < 0.2) continue;
                const radius = cache.radius[index] * (0.8 + focus * 1.1);
                const x = cache.currentX[index];
                const y = cache.currentY[index];
                glow.moveTo(x + radius, y);
                glow.arc(x, y, radius, 0, TAU);
                if (++pathSize === PATH_BATCH_SIZE) {
                    glow.fill();
                    glow.beginPath();
                    pathSize = 0;
                }
            }
            if (pathSize > 0) glow.fill();
        }
        const blurred = cache.glow.blurredContext;
        blurred.clearRect(0, 0, cache.glow.blurredCanvas.width, cache.glow.blurredCanvas.height);
        blurred.drawImage(cache.glow.canvas, 0, 0);
        context.globalAlpha = 1;
        context.drawImage(cache.glow.blurredCanvas, 0, 0, cache.width, cache.height);
    }

    // Retain color/light grouping without building a viewport-wide circle path.
    for (let bucket = 0; bucket < cache.heads.length; bucket++) {
        if (cache.heads[bucket] === -1) continue;
        const color = Math.floor(bucket / LIGHT_LEVELS);
        const level = bucket % LIGHT_LEVELS;
        context.globalAlpha = revealOpacity * (0.18 + (level + 0.5) / LIGHT_LEVELS * 0.76);
        context.fillStyle = PALETTE[color];
        let pathSize = 0;
        context.beginPath();
        for (let index = cache.heads[bucket]; index !== -1; index = cache.next[index]) {
            const x = cache.currentX[index];
            const y = cache.currentY[index];
            const radius = cache.radius[index] * (1 - cache.focus[index] * 0.44);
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
 * Render artwork for the shared clock. Dimensions and pointer coordinates are CSS pixels;
 * the caller owns DPR scaling, elapsed-time progression, visibility and playback.
 * With reduced motion, elapsed time and pointer input cannot change the still frame.
 */
export function drawHeroScene(
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    elapsedMs: number,
    pointer: HeroPointer,
    reducedMotion: boolean,
): void {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
    let cache = caches.get(context);
    if (!cache || cache.width !== width || cache.height !== height) {
        if (cache?.glow) {
            cache.glow.canvas.width = 0;
            cache.glow.canvas.height = 0;
            cache.glow.blurredCanvas.width = 0;
            cache.glow.blurredCanvas.height = 0;
        }
        cache = createScene(context, width, height);
        caches.set(context, cache);
    }
    const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : REVEAL_END;
    context.save();
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);

    followPointer(cache, elapsed, pointer, reducedMotion);
    if (!reducedMotion && elapsed < REVEAL_END) drawSuwonScene(context, width, height, elapsed);
    else releaseSuwonScene(context);
    if (reducedMotion || elapsed >= REVEAL_START) drawDots(context, cache, elapsed, pointer, reducedMotion);

    context.restore();
}
