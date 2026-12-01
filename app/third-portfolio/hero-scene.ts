/** Canvas-only artwork. All meaningful copy and controls live in the hero HTML. */
export type HeroPointer = { x: number; y: number; active: boolean };

type Glyph = {
    x: number;
    y: number;
    character: string;
    color: number;
    appears: number;
    seed: number;
    infrastructure: boolean;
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
    glyphs: Glyph[];
    fontSize: number;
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
const CITY_COLORS = ["#1c438f", "#3376f4", "#64b8ff", "#a2e5ff", "#dcfaff", "#ffffff"];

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

function makeGlyphs(width: number, height: number, fontSize: number) {
    const glyphs: Glyph[] = [];
    const cellWidth = fontSize * 0.64;
    const cellHeight = fontSize * 1.05;
    const horizon = height * 0.72;
    const compact = width < 650;
    const constructionWidth = Math.max(width, 600);
    const leftOffset = (width - constructionWidth) / 2;

    function add(x: number, y: number, character: string, color: number, appears: number, infrastructure = false) {
        if (x < -cellWidth || x > width + cellWidth || y < -cellHeight || y > height + cellHeight) return;
        glyphs.push({ x, y, character, color, appears, seed: hash(Math.round(x), Math.round(y)), infrastructure });
    }

    function line(x1: number, y1: number, x2: number, y2: number, color: number, appears: number, infrastructure = false) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const steps = Math.ceil(Math.max(Math.abs(dx) / cellWidth, Math.abs(dy) / cellHeight));
        const character = Math.abs(dy) < cellHeight ? "-" : Math.abs(dx) < cellWidth ? ":" : dx * dy > 0 ? "\\" : "/";
        for (let index = 0; index <= steps; index++) {
            const position = index / Math.max(1, steps);
            add(x1 + dx * position, y1 + dy * position, index === 0 || index === steps ? "+" : character,
                color, appears + position * (infrastructure ? 140 : 80), infrastructure);
        }
    }

    // A character-built perspective plane establishes scale before the towers rise.
    for (let ray = -9; ray <= 9; ray++) {
        const targetX = width / 2 + ray * constructionWidth * 0.17;
        for (let row = 0; row < 18; row++) {
            const depth = row / 17;
            const perspective = 0.08 + depth * depth * 0.92;
            add(width / 2 + (targetX - width / 2) * perspective,
                height * (0.61 + depth * 0.4), ray < 0 ? "/" : ray > 0 ? "\\" : "|", 0,
                80 + depth * 330);
        }
    }
    for (let row = 0; row < 8; row++) {
        const depth = row / 7;
        const y = height * (0.66 + depth * depth * 0.34);
        for (let x = 0; x < width; x += cellWidth * 2) {
            add(x, y, row % 2 ? "-" : ".", 0, 160 + depth * 320);
        }
    }

    const towerCount = compact ? 18 : 26;
    const towerStep = constructionWidth / towerCount;
    const nodes: Array<{ x: number; y: number }> = [];

    // Two overlapping depths read as architecture instead of a row of equal bars.
    for (let layer = 0; layer < 2; layer++) {
        const count = layer === 0 ? towerCount + 4 : towerCount;
        for (let tower = 0; tower < count; tower++) {
            const seed = hash(tower + 5, layer + 37);
            const x = leftOffset + tower * towerStep - (layer === 0 ? towerStep * 1.5 : 0);
            const floor = horizon + (layer === 0 ? -height * 0.035 : height * 0.07);
            const middle = 1 - Math.abs((tower / (count - 1)) * 2 - 1);
            const towerHeight = height * (0.12 + seed * 0.32 + middle * 0.13) * (layer === 0 ? 0.78 : 1);
            const columns = Math.max(3, Math.round(towerStep * (0.58 + seed * 0.34) / cellWidth));
            const rows = Math.max(5, Math.round(towerHeight / cellHeight));
            const top = floor - rows * cellHeight;
            const delay = 300 + hash(tower + 17, layer + 4) * 1050 + (layer ? 170 : 0);
            const shade = layer ? 2 : 0;
            const taper = tower % 5 === 0;

            for (let row = 0; row <= rows; row++) {
                const level = row / rows;
                const y = floor - row * cellHeight;
                const inset = taper && level > 0.72 ? Math.min(2, Math.floor((level - 0.72) * 11)) : 0;
                for (let column = inset; column < columns - inset; column++) {
                    const edge = column === inset || column === columns - inset - 1;
                    const roof = row === rows;
                    const window = (row + tower) % 3 !== 0 && column % 3 !== 0;
                    if (!edge && !roof && !window && row % 5 !== 0) continue;
                    const character = roof ? (edge ? "+" : "=") : edge ? "|"
                        : row % 5 === 0 ? "-" : (column + row + tower) % 7 === 0 ? "+"
                            : layer === 1 && (column + row + tower) % 4 === 0 ? "#" : ":";
                    add(x + column * cellWidth, y, character,
                        roof || edge ? shade + 1 : shade, delay + level * 1050);
                }
            }

            if (layer === 1 && columns > 4) {
                // A slanted return face gives the ASCII towers a modest isometric depth.
                const right = x + (columns - 1) * cellWidth;
                const depth = cellWidth * 2;
                line(right, top, right + depth, top - cellHeight * 1.5, 3, delay + 1000);
                line(right + depth, top - cellHeight * 1.5, right + depth, floor - cellHeight * 1.5, 1, delay + 1020);
                for (let row = 2; row < rows; row += 2) {
                    add(right + cellWidth, floor - row * cellHeight - cellHeight * 0.6, ":", 1,
                        delay + row / rows * 1050);
                }
            }

            if (layer === 1 && tower % 3 === 0) {
                const antennaX = x + Math.floor(columns / 2) * cellWidth;
                const antennaTop = top - cellHeight * (tower % 2 ? 4 : 7);
                line(antennaX, top, antennaX, antennaTop, 3, delay + 1030);
                add(antennaX, antennaTop - cellHeight, "+", 4, delay + 1170);
                nodes.push({ x: antennaX, y: antennaTop - cellHeight });
            }
        }
    }

    // Connected inference/data routes grow out of the completed skyline.
    nodes.forEach((node, index) => {
        const next = nodes[(index + 2) % nodes.length];
        const bridgeY = Math.min(node.y, next.y) - height * (0.04 + index % 3 * 0.018);
        const start = 2580 + index * 90;
        line(node.x, node.y, node.x, bridgeY, 3, start, true);
        line(node.x, bridgeY, next.x, bridgeY, 2, start + 100, true);
        line(next.x, bridgeY, next.x, next.y, 3, start + 200, true);
        add(node.x, node.y, "*", 5, start + 170, true);
    });

    // Server racks and their labels are also text, with no bitmap or shader dependency.
    const rackCenters = compact ? [0.2, 0.5, 0.8] : [0.16, 0.33, 0.5, 0.67, 0.84];
    const labels = ["COMPUTE", "INFERENCE", "NEURAL", "DATA", "NETWORK"];
    rackCenters.forEach((center, index) => {
        const columns = compact ? 8 : 11;
        const x = width * center - columns * cellWidth / 2;
        const y = height * (0.81 + (index % 2) * 0.025);
        for (let row = 0; row < 5; row++) {
            for (let column = 0; column < columns; column++) {
                const edge = column === 0 || column === columns - 1;
                const character = edge ? "|" : row === 0 || row === 4 ? "="
                    : column < 3 ? "+" : column % 3 === 0 ? ":" : "-";
                add(x + column * cellWidth, y + row * cellHeight, character,
                    edge || row === 0 ? 4 : 2, 2760 + index * 90 + row * 70, true);
            }
        }
        const label = labels[index];
        for (let letter = 0; letter < label.length; letter++) {
            add(width * center + (letter - label.length / 2) * cellWidth,
                y + cellHeight * 6.2, label[letter], 3, 3100 + index * 100 + letter * 18, true);
        }
    });

    // Sparse aerial bytes establish a quieter second scale in the unbuilt sky.
    for (let index = 0; index < 100; index++) {
        const x = hash(index, 101) * width;
        const y = hash(index, 207) * height * 0.48;
        add(x, y, index % 3 === 0 ? "+" : index % 2 ? "0" : "1", index % 4 === 0 ? 2 : 0,
            800 + hash(index, 79) * 1400);
    }
    return glyphs;
}

function createScene(width: number, height: number): SceneCache {
    // Square cells stay square, with at most approximately 18,000 dot samples.
    const pitch = Math.max(width < 650 ? 7.5 : 8.5, Math.sqrt(width * height / 17500));
    const columns = Math.ceil(width / pitch) + 1;
    const rows = Math.ceil(height / pitch) + 1;
    const count = columns * rows;
    const fontSize = width < 650 ? 8 : clamp(width / 144, 8.5, 11);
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
        glyphs: makeGlyphs(width, height, fontSize),
        fontSize,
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

function drawCity(context: CanvasRenderingContext2D, cache: SceneCache, elapsed: number) {
    const collapse = smoothstep(4100, 4800, elapsed);
    const contraction = (1 - collapse) ** 2;
    const centerX = cache.width * 0.5;
    const centerY = cache.height * 0.46;
    const font = cache.fontSize * (1 - collapse * 0.55);
    context.font = `500 ${font}px ui-monospace, "SFMono-Regular", Consolas, monospace`;
    context.textAlign = "center";
    context.textBaseline = "middle";

    for (let color = 0; color < CITY_COLORS.length; color++) {
        context.fillStyle = CITY_COLORS[color];
        context.shadowColor = "#1679ff";
        context.shadowBlur = color >= 4 ? 9 * (1 - collapse) : 0;
        for (let index = 0; index < cache.glyphs.length; index++) {
            const glyph = cache.glyphs[index];
            if (glyph.color !== color || elapsed < glyph.appears) continue;
            const built = smoothstep(glyph.appears, glyph.appears + 260, elapsed);
            const pulse = glyph.infrastructure ? 0.68 + Math.sin(elapsed * 0.005 - glyph.seed * 14) * 0.32 : 1;
            context.globalAlpha = built * pulse * (1 - smoothstep(0.83, 1, collapse));
            const swirl = collapse * (1 - collapse) * 32;
            const x = centerX + (glyph.x - centerX) * contraction + Math.sin(glyph.seed * TAU + collapse * 7) * swirl;
            const y = centerY + (glyph.y - centerY) * contraction + (1 - built) * 16
                + Math.cos(glyph.seed * TAU + collapse * 7) * swirl;
            context.fillText(glyph.character, x, y);
        }
    }
    context.shadowBlur = 0;

    if (elapsed >= 2600 && elapsed < 4100) {
        context.fillStyle = "#c7f6ff";
        for (let index = 0; index < cache.glyphs.length; index++) {
            const glyph = cache.glyphs[index];
            if (glyph.character !== "#" || glyph.color < 2) continue;
            const activation = smoothstep(2600 + glyph.seed * 600, 2900 + glyph.seed * 600, elapsed);
            context.globalAlpha = activation * (0.52 + Math.sin(elapsed * 0.004 - glyph.seed * 17) * 0.3);
            context.fillText(glyph.character, glyph.x, glyph.y);
        }
    }

    // The construction front glints as it climbs, without a full-screen flash.
    if (elapsed > 550 && elapsed < 2600) {
        context.fillStyle = "#b8f1ff";
        const scanY = cache.height * (0.79 - smoothstep(550, 2600, elapsed) * 0.57);
        context.globalAlpha = Math.sin(clamp((elapsed - 550) / 2050) * Math.PI) * 0.36;
        for (let index = 0; index < cache.glyphs.length; index++) {
            const glyph = cache.glyphs[index];
            if (Math.abs(glyph.y - scanY) < cache.fontSize * 0.8 && elapsed >= glyph.appears) {
                context.fillText(glyph.character, glyph.x, glyph.y);
            }
        }
    }
    context.globalAlpha = 1;
}

function drawDots(context: CanvasRenderingContext2D, cache: SceneCache, elapsed: number, pointer: HeroPointer, still: boolean) {
    const reveal = still ? 1 : smoothstep(4750, 6500, elapsed);
    const expansion = 1 - (1 - reveal) ** 4;
    const time = still ? 0 : Math.max(0, elapsed - 6500) * 0.00012;
    const centerX = cache.width * 0.505;
    const centerY = cache.height * 0.46;
    const pointerRadius = Math.min(cache.width, cache.height) * 0.19;
    const pointerRadiusSquared = pointerRadius * pointerRadius;
    const baseRadius = cache.pitch * 0.445;
    cache.heads.fill(-1);

    for (let index = 0; index < cache.count; index++) {
        const wave = Math.sin(cache.phase[index] + time) * 0.5 + Math.sin(cache.phase[index] * 1.71 - time * 0.69) * 0.5;
        const mask = smoothstep(0.78, 1.36, cache.mask[index] + wave * 0.035);
        // A hard inner pocket protects the real text while the outer edge breathes.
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
        context.beginPath();
        for (let index = cache.heads[color]; index !== -1; index = cache.next[index]) {
            const x = cache.currentX[index];
            const y = cache.currentY[index];
            const radius = cache.radius[index];
            context.moveTo(x + radius, y);
            context.arc(x, y, radius, 0, TAU);
        }
        context.fillStyle = PALETTE[color];
        context.fill();
    }
    context.globalAlpha = 1;
}

/**
 * Render one reproducible frame. Dimensions and pointer coordinates are CSS pixels;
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
        cache = createScene(width, height);
        caches.set(context, cache);
    }
    const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 6500;
    context.save();
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);

    if (!reducedMotion && elapsed < 4800) drawCity(context, cache, elapsed);
    if (reducedMotion || elapsed >= 4750) drawDots(context, cache, elapsed, pointer, reducedMotion);

    context.restore();
}
