/**
 * A small city remembers its walls, builds upward, and follows a balloon into light.
 * Geometry is authored in CSS pixels; the hero owns the clock, DPR, and lifecycle.
 * These are interpretive ASCII silhouettes, not a measured reconstruction of Suwon.
 */
type Glyph = {
    x: number;
    y: number;
    text: string;
    shade: number;
    at: number;
    duration: number;
    old: boolean;
};

type Crane = {
    x: number;
    floor: number;
    height: number;
    reach: number;
    start: number;
    finish: number;
    direction: number;
};

type SuwonScene = {
    width: number;
    height: number;
    font: number;
    cell: number;
    line: number;
    rasterRatio: number;
    town: Glyph[];
    skyline: Glyph[];
    fortress: Glyph[];
    station: Glyph[];
    layers: Map<Glyph[], RasterLayer>;
    cranes: Crane[];
    balloonX: number;
    balloonY: number;
    balloonRadius: number;
};

type RasterLayer = {
    surface: OffscreenCanvas;
    context: OffscreenCanvasRenderingContext2D;
    glyphs: Glyph[];
    cursor: number;
    time: number;
    ratio: number;
};

const scenes = new WeakMap<CanvasRenderingContext2D, SuwonScene>();
const TAU = Math.PI * 2;
const INK = ["#24518c", "#3d83cf", "#61adf3", "#8ed8ff", "#c1efff", "#f1fcff"];
const BURST_INK = ["#9aefff", "#ffda8d", "#d3bbff"];
const BURST_START = [9220, 9580, 9930];
const SPARKS_PER_BURST = 200;
const LAYER_PIXEL_BUDGET = 2_000_000;

function clamp(value: number, minimum = 0, maximum = 1) {
    return Math.min(maximum, Math.max(minimum, value));
}

function ease(start: number, end: number, time: number) {
    const p = clamp((time - start) / (end - start));
    return p * p * (3 - 2 * p);
}

function hash(index: number, salt: number) {
    let value = Math.imul(index + 1, 374761393) + Math.imul(salt + 1, 668265263);
    value = Math.imul(value ^ (value >>> 13), 1274126177);
    return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function burstOrigin(burst: number, width: number, height: number) {
    const compact = width < 650;
    const positions = compact ? [[0.24, 0.37], [0.75, 0.31], [0.48, 0.20]]
        : [[0.27, 0.37], [0.74, 0.30], [0.49, 0.19]];
    return { x: positions[burst][0] * width, y: positions[burst][1] * height };
}

/** The 600 shared ember positions are also the incoming dot field's origins. */
export function getSuwonSpark(index: number, width: number, height: number): { x: number; y: number } {
    const id = ((Math.floor(index) % 600) + 600) % 600;
    const burst = Math.floor(id / SPARKS_PER_BURST);
    const spoke = id % SPARKS_PER_BURST;
    const center = burstOrigin(burst, width, height);
    const ray = Math.floor(spoke / 5);
    const bead = spoke % 5;
    const angle = ray / 40 * TAU + burst * 0.7 + (hash(ray, burst + 53) - 0.5) * 0.035;
    const distance = (0.47 + bead * 0.1325) * Math.min(width * 0.275, height * 0.255)
        * (0.68 + hash(ray, burst + 91) * 0.32);
    return {
        x: center.x + Math.cos(angle) * distance,
        y: center.y + Math.sin(angle) * distance * 0.82 + distance * 0.16,
    };
}

function makeScene(width: number, height: number, rasterRatio: number): SuwonScene {
    const compact = width < 650;
    const font = compact ? clamp(width / 59, 5.6, 8) : clamp(width / 168, 7.6, 10);
    const cell = font * 0.64;
    const lineHeight = font * 1.12;
    const town: Glyph[] = [];
    const skyline: Glyph[] = [];
    const fortress: Glyph[] = [];
    const station: Glyph[] = [];
    let destination = town;

    function add(x: number, y: number, text: string, shade: number, at = 0, old = false, duration = 360) {
        destination.push({ x, y, text, shade, at, old, duration });
    }

    function line(x1: number, y1: number, x2: number, y2: number, shade: number, at: number,
        old = false, stagger = 160, glyph?: string) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx) / cell, Math.abs(dy) / lineHeight)));
        const character = glyph ?? (Math.abs(dy) < lineHeight * 0.5 ? "=" : Math.abs(dx) < cell * 0.5 ? "|"
            : dx * dy > 0 ? "\\" : "/");
        for (let i = 0; i <= steps; i++) {
            const p = i / steps;
            add(x1 + dx * p, y1 + dy * p, i === 0 || i === steps ? "+" : character,
                shade, at + p * stagger, old);
        }
    }

    function text(x: number, y: number, content: string, shade: number, at: number) {
        for (let i = 0; i < content.length; i++) {
            if (content[i] !== " ") add(x + (i - (content.length - 1) / 2) * cell, y, content[i], shade, at + i * 15);
        }
    }

    // Low roofs and a quiet street are already here; the city does not start as an empty grid.
    const ground = height * (compact ? 0.67 : 0.76);
    const houses = compact ? 9 : 18;
    for (let i = 0; i < houses; i++) {
        const step = width / houses;
        const x = i * step + step * 0.09;
        const w = step * (0.6 + hash(i, 4) * 0.22);
        const h = height * (0.038 + hash(i, 12) * 0.055);
        const floor = ground - height * (0.018 + hash(i, 9) * 0.04);
        const roof = floor - h;
        line(x, floor, x, roof, 1, -400, true, 0);
        line(x + w, floor, x + w, roof, 1, -400, true, 0);
        line(x - cell, roof, x + w * 0.48, roof - h * 0.28, 2, -400, true, 0);
        line(x + w * 0.48, roof - h * 0.28, x + w + cell, roof, 2, -400, true, 0);
        line(x - cell, roof, x + w + cell, roof, 1, -400, true, 0);
        for (let row = 1; row < h / lineHeight; row++) {
            for (let column = 1; column < w / cell - 1; column += 2) {
                add(x + column * cell, floor - row * lineHeight,
                    row % 3 === 0 ? "_" : column % 4 === 1 ? ":" : "+", 0, -400, true);
            }
        }
    }
    for (let row = 0; row < 5; row++) {
        const y = ground + height * (0.01 + row * row * 0.008);
        for (let x = 0; x <= width; x += cell * 3) {
            add(x, y, row % 2 ? "_" : ".", 0, -350 + row * 80, true);
        }
    }
    // Distant ridge: sparse characters provide depth without competing with the landmarks.
    for (let x = 0; x < width; x += cell * 2) {
        const p = x / width;
        const ridge = height * (0.48 + Math.sin(p * 8) * 0.026 + Math.sin(p * 17) * 0.012);
        add(x, ridge, ".", 0, -400, true);
    }

    destination = skyline;
    // Towers are staggered individually, rising floor by floor behind the restored walls.
    const towerCount = compact ? 8 : 14;
    const towerFloor = height * (compact ? 0.64 : 0.71);
    for (let i = 0; i < towerCount; i++) {
        const step = width / towerCount;
        const x = step * (i + 0.14);
        const columns = Math.max(4, Math.floor(step * (0.55 + hash(i, 33) * 0.26) / cell));
        const rows = Math.floor(height * (0.12 + hash(i, 17) * 0.22) / lineHeight);
        const start = 4300 + i / towerCount * 750;
        const floor = towerFloor - (i % 3) * height * 0.015;
        for (let row = 0; row <= rows; row++) {
            const top = row === rows;
            const at = start + row / rows * (1250 + hash(i, 87) * 300);
            for (let column = 0; column < columns; column++) {
                const edge = column === 0 || column === columns - 1;
                if (!edge && !top && row % 3 === 0 && column % 3 !== 0) continue;
                const glyph = top ? (edge ? "+" : "=") : edge ? "|"
                    : row % 5 === 0 ? "-" : (column + i + row) % 4 === 0 ? "+" : ":";
                add(x + column * cell, floor - row * lineHeight, glyph, edge || top ? 2 : 1, at);
            }
        }
        const right = x + (columns - 1) * cell;
        const top = floor - rows * lineHeight;
        line(right, top, right + cell * 2, top - lineHeight, 3, start + 1500);
        line(right + cell * 2, top - lineHeight, right + cell * 2, floor - lineHeight, 1, start + 1540);
        if (i % 3 === 1) {
            const tip = top - lineHeight * 3;
            line(x + cell * columns * 0.5, top, x + cell * columns * 0.5, tip, 3, start + 1510);
            add(x + cell * columns * 0.5, tip - lineHeight, "*", 4, start + 1630);
        }
    }

    destination = fortress;
    // Hwaseong's stone arch, staggered masonry, ramparts, and double pavilion roof.
    const fortressX = width * (compact ? 0.46 : 0.37);
    const fortressWidth = width * (compact ? 0.82 : 0.49);
    const fortressFloor = height * (compact ? 0.77 : 0.85);
    const wallHeight = height * (compact ? 0.09 : 0.105);
    const pavilionWidth = fortressWidth * 0.39;
    const archWidth = pavilionWidth * 0.34;
    const archHeight = wallHeight * 0.82;
    const wallTop = fortressFloor - wallHeight;
    const rows = Math.floor(wallHeight / lineHeight);
    for (let row = 0; row <= rows; row++) {
        const y = fortressFloor - row * lineHeight;
        for (let x = fortressX - fortressWidth / 2; x <= fortressX + fortressWidth / 2; x += cell) {
            const archX = Math.abs(x - fortressX) / (archWidth / 2);
            const archY = (fortressFloor - y) / archHeight;
            if (archX < 1 && archY < 0.58 + Math.sqrt(Math.max(0, 1 - archX * archX)) * 0.42) continue;
            const column = Math.floor((x - fortressX + fortressWidth / 2) / cell);
            const existing = row < rows * 0.5 || hash(column, row + 80) > 0.69;
            const at = existing ? -400 : 1750 + row / rows * 1020 + (x / width) * 300;
            add(x, y, row % 2 === 0 ? "_" : (column + Math.floor(row / 2)) % 4 === 0 ? "|" : "_",
                existing ? 1 : 3, at, existing);
        }
    }
    // The gate opening is traced by keystones rather than a rectangular void.
    for (let i = 0; i <= 22; i++) {
        const a = Math.PI + i / 22 * Math.PI;
        add(fortressX + Math.cos(a) * archWidth / 2,
            fortressFloor - archHeight * 0.58 + Math.sin(a) * archHeight * 0.42,
            i % 2 ? "#" : "+", 4, 2450 + i * 12);
    }
    line(fortressX - archWidth / 2, fortressFloor, fortressX - archWidth / 2,
        fortressFloor - archHeight * 0.58, 3, 2230);
    line(fortressX + archWidth / 2, fortressFloor, fortressX + archWidth / 2,
        fortressFloor - archHeight * 0.58, 3, 2300);

    const battlementStep = cell * 5;
    for (let x = fortressX - fortressWidth / 2; x < fortressX + fortressWidth / 2; x += battlementStep) {
        if (Math.abs(x - fortressX) < pavilionWidth * 0.56) continue;
        const at = 2400 + (x - fortressX + fortressWidth / 2) / fortressWidth * 900;
        line(x, wallTop, x, wallTop - lineHeight * 1.7, 3, at, false, 30);
        line(x, wallTop - lineHeight * 1.7, x + cell * 2, wallTop - lineHeight * 1.7, 4, at + 45, false, 30);
        line(x + cell * 2, wallTop - lineHeight * 1.7, x + cell * 2, wallTop, 3, at + 90, false, 30);
        add(x + cell, wallTop - lineHeight * 0.3, ":", 2, at + 110);
    }
    line(fortressX - fortressWidth * 0.5, wallTop, fortressX + fortressWidth * 0.5, wallTop, 4, 2790);

    function pavilionRoof(center: number, y: number, halfWidth: number, rise: number, at: number) {
        const points = [
            [center - halfWidth, y - rise * 0.13], [center - halfWidth * 0.78, y],
            [center - halfWidth * 0.34, y - rise * 0.5], [center, y - rise],
            [center + halfWidth * 0.34, y - rise * 0.5], [center + halfWidth * 0.78, y],
            [center + halfWidth, y - rise * 0.13],
        ];
        for (let i = 0; i < points.length - 1; i++) {
            line(points[i][0], points[i][1], points[i + 1][0], points[i + 1][1], 4, at + i * 38);
        }
        line(center - halfWidth, y + lineHeight, center + halfWidth, y + lineHeight, 3, at + 150);
        for (let x = center - halfWidth * 0.82; x <= center + halfWidth * 0.82; x += cell * 1.8) {
            const relative = Math.abs(x - center) / halfWidth;
            add(x, y - (1 - relative) * rise * 0.72, ":", 2, at + 170 + relative * 180);
        }
        add(center - halfWidth - cell * 0.3, y - rise * 0.18, "'", 5, at + 340);
        add(center + halfWidth + cell * 0.3, y - rise * 0.18, "'", 5, at + 340);
    }
    const lowerEave = wallTop - height * 0.052;
    const upperEave = lowerEave - height * 0.043;
    for (let i = -2; i <= 2; i++) {
        const x = fortressX + i * pavilionWidth * 0.145;
        line(x, wallTop - lineHeight, x, lowerEave + lineHeight, 3, 2820 + (i + 2) * 95);
        line(fortressX + i * pavilionWidth * 0.10, lowerEave - lineHeight,
            fortressX + i * pavilionWidth * 0.10, upperEave + lineHeight, 3, 3250 + (i + 2) * 75);
    }
    line(fortressX - pavilionWidth * 0.34, wallTop - lineHeight * 1.4,
        fortressX + pavilionWidth * 0.34, wallTop - lineHeight * 1.4, 4, 3000);
    pavilionRoof(fortressX, lowerEave, pavilionWidth * 0.57, height * 0.034, 3150);
    pavilionRoof(fortressX, upperEave, pavilionWidth * 0.43, height * 0.027, 3590);
    add(fortressX, upperEave - height * 0.027 - lineHeight, "+", 5, 4030);

    destination = station;
    // Glass facade and a long folded canopy make the station distinct from the towers.
    const stationX = width * (compact ? 0.58 : 0.78);
    const stationWidth = width * (compact ? 0.77 : 0.35);
    const stationFloor = height * (compact ? 0.89 : 0.84);
    const stationHeight = height * (compact ? 0.061 : 0.084);
    const stationRoof = stationFloor - stationHeight;
    const stationLeft = stationX - stationWidth / 2;
    const stationRight = stationX + stationWidth / 2;
    for (let row = 0; row <= Math.floor(stationHeight / lineHeight); row++) {
        for (let column = 0; column <= Math.floor(stationWidth / cell); column++) {
            if (row > 0 && row % 3 !== 0 && column % 4 !== 0) continue;
            add(stationLeft + column * cell, stationFloor - row * lineHeight,
                row % 3 === 0 ? "=" : "|", row % 3 === 0 ? 2 : 3,
                4720 + row * 110 + column * 4);
        }
    }
    // Folded roof segments lift into place one span at a time.
    const segments = 5;
    for (let i = 0; i < segments; i++) {
        const left = stationLeft + stationWidth * i / segments;
        const right = stationLeft + stationWidth * (i + 1) / segments;
        const ridge = stationRoof - height * (i % 2 ? 0.013 : 0.021);
        const at = 5380 + i * 160;
        line(left - cell, stationRoof, (left + right) / 2, ridge, 4, at);
        line((left + right) / 2, ridge, right + cell, stationRoof, 3, at + 70);
        line(left, stationRoof + lineHeight, right, stationRoof + lineHeight, 4, at + 150);
    }
    line(stationLeft, stationFloor + lineHeight, stationRight, stationFloor + lineHeight, 3, 6000);
    text(stationX, stationRoof - height * 0.037, "SUWON STATION", 5, 6030);
    // Rails converge toward the station; short sleepers give them a readable scale.
    for (let rail = 0; rail < 3; rail++) {
        const startX = stationLeft + stationWidth * (0.18 + rail * 0.27);
        const endX = startX + width * 0.07;
        line(startX, stationFloor + lineHeight * 2.4, endX, height * 0.98, 1, 6100 + rail * 80, false, 230, "/");
        line(startX + cell * 2, stationFloor + lineHeight * 2.4, endX + cell * 6, height * 0.98, 1, 6140 + rail * 80, false, 230, "/");
        for (let row = 0; row < 7; row++) {
            const p = row / 7;
            add(startX + (endX - startX) * p + cell * (1 + p * 2),
                stationFloor + lineHeight * 2.4 + (height * 0.98 - stationFloor - lineHeight * 2.4) * p,
                "=", 2, 6220 + row * 30 + rail * 30);
        }
    }

    destination = skyline;
    // Fine dotted data routes connect the new skyline, after the physical city exists.
    for (let i = 0; i < 3; i++) {
        const x1 = width * (0.15 + i * 0.24);
        const x2 = x1 + width * 0.21;
        const y = height * (0.44 - i % 2 * 0.06);
        line(x1, y + height * 0.08, x1, y, 2, 6360 + i * 100, false, 70, ":");
        line(x1, y, x2, y, 3, 6420 + i * 100, false, 160, ".");
        line(x2, y, x2, y + height * 0.05, 2, 6570 + i * 100, false, 70, ":");
        add(x1, y, "+", 5, 6450 + i * 110);
    }

    return {
        width, height, font, cell, line: lineHeight, rasterRatio, town, skyline, fortress, station, layers: new Map(),
        cranes: [
            { x: fortressX - fortressWidth * 0.35, floor: fortressFloor, height: height * 0.285,
                reach: fortressWidth * 0.49, start: 450, finish: 4450, direction: 1 },
            { x: width * 0.70, floor: towerFloor, height: height * 0.41,
                reach: width * 0.19, start: 3630, finish: 7140, direction: -1 },
            { x: stationRight - stationWidth * 0.08, floor: stationFloor, height: height * 0.24,
                reach: stationWidth * 0.66, start: 4140, finish: 7220, direction: -1 },
        ],
        balloonX: width * (compact ? 0.78 : 0.57),
        balloonY: height * 0.57,
        balloonRadius: compact ? Math.min(width * 0.079, 42) : Math.min(width * 0.041, 58),
    };
}

function paintGlyphs(context: CanvasRenderingContext2D, scene: SuwonScene, glyphs: Glyph[], time: number, alpha: number) {
    let layer = scene.layers.get(glyphs);
    if (!layer && typeof OffscreenCanvas !== "undefined") {
        const ratio = scene.rasterRatio;
        const surface = new OffscreenCanvas(Math.max(1, Math.floor(scene.width * ratio)), Math.max(1, Math.floor(scene.height * ratio)));
        const buffer = surface.getContext("2d");
        if (buffer) {
            buffer.scale(ratio, ratio);
            buffer.textAlign = "center";
            buffer.textBaseline = "middle";
            buffer.font = context.font;
            layer = { surface, context: buffer, glyphs: [...glyphs].sort((a, b) =>
                (a.old ? -1 : a.at + a.duration) - (b.old ? -1 : b.at + b.duration)),
            cursor: 0, time: -1, ratio };
            scene.layers.set(glyphs, layer);
        }
    }
    if (layer) {
        if (time < layer.time) {
            layer.context.clearRect(0, 0, scene.width, scene.height);
            layer.cursor = 0;
        }
        layer.time = time;
        while (layer.cursor < layer.glyphs.length) {
            const glyph = layer.glyphs[layer.cursor];
            if (!glyph.old && glyph.at + glyph.duration > time) break;
            layer.context.fillStyle = INK[glyph.shade];
            layer.context.fillText(glyph.text, glyph.x, glyph.y);
            layer.cursor++;
        }
        context.globalAlpha = alpha;
        context.drawImage(layer.surface, 0, 0, scene.width, scene.height);
    }
    // Completed characters are rasterized once. Only the moving construction front
    // is redrawn; replay clears each accumulated layer before rebuilding it.
    const pending = layer?.glyphs ?? glyphs;
    for (let i = layer?.cursor ?? 0; i < pending.length; i++) {
        const glyph = pending[i];
        if (time < glyph.at) continue;
        const built = glyph.old ? 1 : ease(glyph.at, glyph.at + glyph.duration, time);
        context.fillStyle = INK[glyph.shade];
        context.globalAlpha = alpha * built;
        context.fillText(glyph.text, glyph.x, glyph.y + (glyph.old ? 0 : (1 - built) * 7));
    }
}

function paintLandmarkBacking(context: CanvasRenderingContext2D, scene: SuwonScene, time: number,
    alpha: number, landmark: "fortress" | "station") {
    const compact = scene.width < 650;
    const w = scene.width;
    const h = scene.height;
    context.fillStyle = "#000";
    if (landmark === "fortress") {
        const x = w * (compact ? 0.46 : 0.37);
        const width = w * (compact ? 0.82 : 0.49);
        const floor = h * (compact ? 0.77 : 0.85);
        const wallHeight = h * (compact ? 0.09 : 0.105);
        const wallTop = floor - wallHeight;
        const built = 0.46 + ease(1600, 2700, time) * 0.54;
        context.globalAlpha = alpha;
        context.fillRect(x - width / 2 - scene.cell, floor - wallHeight * built,
            width + scene.cell * 2, wallHeight * built + scene.line);
        const lowerY = wallTop - h * 0.052;
        const upperY = lowerY - h * 0.043;
        const pavilion = width * 0.39;
        context.globalAlpha = alpha * ease(2700, 3400, time);
        context.beginPath();
        context.moveTo(x - pavilion * 0.37, wallTop);
        context.lineTo(x - pavilion * 0.37, lowerY + scene.line * 2);
        context.lineTo(x - pavilion * 0.59, lowerY + scene.line);
        context.lineTo(x - pavilion * 0.36, lowerY - h * 0.008);
        context.lineTo(x - pavilion * 0.25, upperY + scene.line);
        context.lineTo(x - pavilion * 0.45, upperY + scene.line);
        context.lineTo(x, upperY - h * 0.029);
        context.lineTo(x + pavilion * 0.45, upperY + scene.line);
        context.lineTo(x + pavilion * 0.25, upperY + scene.line);
        context.lineTo(x + pavilion * 0.36, lowerY - h * 0.008);
        context.lineTo(x + pavilion * 0.59, lowerY + scene.line);
        context.lineTo(x + pavilion * 0.37, lowerY + scene.line * 2);
        context.lineTo(x + pavilion * 0.37, wallTop);
        context.closePath();
        context.fill();
    } else {
        const x = w * (compact ? 0.58 : 0.78);
        const width = w * (compact ? 0.77 : 0.35);
        const floor = h * (compact ? 0.89 : 0.84);
        const roof = floor - h * (compact ? 0.061 : 0.084);
        context.globalAlpha = alpha * ease(4700, 5350, time);
        context.fillRect(x - width / 2 - scene.cell, roof - h * 0.023,
            width + scene.cell * 2, floor - roof + h * 0.023 + scene.line * 1.5);
        context.globalAlpha = alpha * ease(5950, 6350, time);
        context.fillRect(x - scene.cell * 7, roof - h * 0.037 - scene.line * 0.7,
            scene.cell * 14, scene.line * 1.4);
    }
}

function paintCrane(context: CanvasRenderingContext2D, scene: SuwonScene, crane: Crane, time: number, sceneAlpha: number) {
    const assembled = ease(crane.start, crane.start + 800, time);
    const retirement = 1 - ease(crane.finish - 400, crane.finish + 420, time);
    const alpha = sceneAlpha * assembled * retirement;
    if (alpha < 0.005) return;
    const top = crane.floor - crane.height;
    const cell = scene.cell;
    const rise = scene.line;
    context.globalAlpha = alpha;
    context.fillStyle = "#659bc9";
    for (let y = crane.floor; y >= crane.floor - crane.height * assembled; y -= rise) {
        context.fillText("|", crane.x - cell, y);
        context.fillText("|", crane.x + cell, y);
        context.fillText(Math.floor(y / rise) % 2 ? "/" : "\\", crane.x, y);
    }
    if (assembled < 0.96) return;
    const startX = crane.x - crane.reach * 0.23 * crane.direction;
    const endX = crane.x + crane.reach * crane.direction;
    const span = Math.abs(endX - startX);
    for (let i = 0; i <= span / cell; i++) {
        const p = i / (span / cell);
        const x = startX + (endX - startX) * p;
        context.fillText(i % 2 ? "=" : "+", x, top);
        context.fillText(i % 2 ? "/" : "\\", x, top - rise);
    }
    const work = ease(crane.start + 900, crane.finish - 450, time);
    const trolley = crane.x + crane.reach * crane.direction * (0.25 + work * 0.52);
    const cableLength = crane.height * (0.3 + Math.sin(work * Math.PI) * 0.29);
    context.fillStyle = "#a2d6ef";
    for (let y = top + rise; y <= top + cableLength; y += rise) context.fillText(":", trolley, y);
    context.fillText("J", trolley, top + cableLength + rise);
    context.fillStyle = "#a5eeff";
    context.fillText("[===]", trolley, top + cableLength + rise * 2.4);
    // Counterweight and the slim suspension line remain attached as the trolley moves.
    context.fillStyle = "#477ea6";
    context.fillText("[##]", startX + cell * crane.direction, top + rise * 1.3);
    const tipY = top - crane.height * 0.12;
    for (let i = 0; i <= 12; i++) {
        const p = i / 12;
        context.fillText(".", crane.x + (endX - crane.x) * p, tipY + (top - tipY) * p);
    }
}

function paintScaffolding(context: CanvasRenderingContext2D, scene: SuwonScene, time: number, alpha: number) {
    const visible = ease(900, 1600, time) * (1 - ease(3700, 4550, time)) * alpha;
    if (visible < 0.005) return;
    const compact = scene.width < 650;
    const cx = scene.width * (compact ? 0.46 : 0.37);
    const w = scene.width * (compact ? 0.44 : 0.25);
    const bottom = scene.height * (compact ? 0.77 : 0.85);
    const top = bottom - scene.height * 0.25;
    context.fillStyle = "#6a85a3";
    context.globalAlpha = visible * 0.75;
    for (let column = 0; column < 6; column++) {
        const x = cx - w / 2 + column * w / 5;
        for (let y = bottom; y >= top; y -= scene.line) context.fillText(":", x, y);
    }
    for (let y = bottom; y >= top; y -= scene.line * 4) {
        for (let x = cx - w / 2; x <= cx + w / 2; x += scene.cell) context.fillText("-", x, y);
        for (let column = 0; column < 5; column++) {
            context.fillText("/", cx - w / 2 + (column + 0.5) * w / 5, y - scene.line * 1.7);
        }
    }
}

function paintBalloon(context: CanvasRenderingContext2D, scene: SuwonScene, time: number, alpha: number) {
    const inflate = ease(5850, 6780, time);
    if (inflate < 0.005) return;
    const lift = ease(7000, 9320, time);
    const x = scene.balloonX + Math.sin(lift * Math.PI) * scene.width * 0.018;
    const y = scene.balloonY - scene.height * 0.38 * lift;
    const radius = scene.balloonRadius * (0.62 + inflate * 0.38);
    const verticalRadius = radius * 1.10;
    const cell = scene.cell;
    const line = scene.line;
    context.globalAlpha = alpha * inflate;
    // Only the balloon's own silhouette occludes the wireframe architecture behind it.
    context.fillStyle = "#000";
    context.beginPath();
    context.ellipse(x, y, radius + cell * 0.5, verticalRadius + line * 0.3, 0, 0, TAU);
    context.fill();
    context.fillStyle = "#5ebdff";
    for (let py = -verticalRadius; py <= verticalRadius; py += line * 0.82) {
        const extent = Math.sqrt(Math.max(0, 1 - (py / verticalRadius) ** 2)) * radius;
        for (let px = -extent; px <= extent; px += cell) {
            const edge = extent - Math.abs(px) < cell * 1.1;
            const rib = Math.abs(px) < cell * 0.6 || Math.abs(Math.abs(px) - extent * 0.52) < cell * 0.7;
            const equator = Math.abs(py) < line * 0.42;
            if (!edge && !rib && !equator) continue;
            const bright = edge || equator;
            context.fillStyle = bright ? "#c7f4ff" : "#4e97de";
            context.fillText(edge ? py < -verticalRadius * 0.7 ? "_" : Math.abs(px) < cell ? "+" : px < 0 ? "(" : ")"
                : equator ? "=" : ":", x + px, y + py);
        }
    }
    const basketTop = y + verticalRadius + line * 2.7;
    context.fillStyle = "#85bcd9";
    for (let i = 0; i < 3; i++) {
        context.fillText("\\", x - radius * 0.28 + i * cell * 0.3, y + verticalRadius + i * line);
        context.fillText("/", x + radius * 0.28 - i * cell * 0.3, y + verticalRadius + i * line);
    }
    context.fillStyle = "#d8f8ff";
    context.fillText("SUWON", x, y + line * 1.15);
    context.fillText("[===]", x, basketTop);
    context.fillText("[___]", x, basketTop + line);
    // A tethered ascent keeps the balloon visibly connected to the city below.
    const tetherBottom = scene.height * 0.87;
    context.fillStyle = "#3e80ad";
    for (let py = basketTop + line * 2; py < tetherBottom; py += line * 1.25) {
        const p = (py - basketTop) / Math.max(1, tetherBottom - basketTop);
        context.fillText(".", x - Math.sin(p * Math.PI) * radius * 0.35, py);
    }
}

function paintFireworks(context: CanvasRenderingContext2D, width: number, height: number, time: number) {
    const dissolve = 1 - ease(10800, 11300, time);
    if (dissolve <= 0 || time < 9020) return;
    context.font = `${width < 650 ? 7 : 9}px ui-monospace, "SFMono-Regular", Consolas, monospace`;
    for (let burst = 0; burst < 3; burst++) {
        const start = BURST_START[burst];
        const center = burstOrigin(burst, width, height);
        const launch = ease(start - 230, start, time);
        if (launch > 0 && time < start) {
            context.globalAlpha = Math.sin(launch * Math.PI) * 0.8;
            context.fillStyle = BURST_INK[burst];
            context.fillText("*", center.x, center.y + height * 0.16 * (1 - launch));
        }
        if (time < start) continue;
        const p = ease(start, 10800, time);
        const expansion = 1 - (1 - p) ** 3;
        context.fillStyle = BURST_INK[burst];
        for (let local = 0; local < SPARKS_PER_BURST; local++) {
            const id = burst * SPARKS_PER_BURST + local;
            const target = getSuwonSpark(id, width, height);
            const x = center.x + (target.x - center.x) * expansion;
            const y = center.y + (target.y - center.y) * expansion;
            const brightness = 0.55 + hash(id, 16) * 0.45;
            context.globalAlpha = dissolve * brightness * Math.min(1, p * 12);
            if (local % 13 === 0 && p < 0.85) {
                context.fillText("+", x, y);
            } else {
                const radius = (width < 650 ? 0.85 : 1.15) * (0.65 + hash(id, 4) * 0.65);
                context.beginPath();
                context.arc(x, y, radius, 0, TAU);
                context.fill();
            }
            if (local % 4 === 0 && p < 0.82) {
                context.globalAlpha *= 0.3;
                context.fillText(".", center.x + (target.x - center.x) * expansion * 0.87,
                    center.y + (target.y - center.y) * expansion * 0.87);
            }
        }
    }
    context.globalAlpha = 1;
}

/** Draw one deterministic, transparent frame. Callers skip this entirely for reduced motion. */
export function drawSuwonScene(
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    elapsedMs: number,
): void {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
    const time = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 13200;
    if (time >= 11600) return;
    let scene = scenes.get(context);
    if (!scene || scene.width !== width || scene.height !== height) {
        const ratio = Math.min(clamp(context.getTransform().a, 1, 1.5), Math.sqrt(LAYER_PIXEL_BUDGET / (width * height)));
        releaseSuwonScene(context);
        scene = makeScene(width, height, ratio);
        scenes.set(context, scene);
    }
    const lift = ease(7000, 9320, time);
    const zoom = 1 + lift * (width < 650 ? 1.18 : 1.42);
    const focusX = width * 0.5 + (scene.balloonX - width * 0.5) * lift;
    const focusY = height * (0.5 - lift * 0.27);
    const cityAlpha = 1 - ease(9600, 11250, time);
    context.save();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `500 ${scene.font}px ui-monospace, "SFMono-Regular", Consolas, monospace`;
    context.translate(width / 2, height / 2);
    context.scale(zoom, zoom);
    context.translate(-focusX, -focusY);
    paintGlyphs(context, scene, scene.skyline, time, cityAlpha);
    paintGlyphs(context, scene, scene.town, time, cityAlpha * (1 - lift * 0.22));
    paintLandmarkBacking(context, scene, time, cityAlpha, "fortress");
    paintGlyphs(context, scene, scene.fortress, time, cityAlpha);
    paintLandmarkBacking(context, scene, time, cityAlpha, "station");
    paintGlyphs(context, scene, scene.station, time, cityAlpha);
    paintScaffolding(context, scene, time, cityAlpha);
    for (const crane of scene.cranes) paintCrane(context, scene, crane, time, cityAlpha);
    paintBalloon(context, scene, time, 1 - ease(10150, 11250, time));
    context.restore();
    context.save();
    context.textAlign = "center";
    context.textBaseline = "middle";
    paintFireworks(context, width, height, time);
    context.restore();
}

/** Release construction surfaces as soon as the hero has become its live dot field. */
export function releaseSuwonScene(context: CanvasRenderingContext2D): void {
    const scene = scenes.get(context);
    if (!scene) return;
    for (const layer of scene.layers.values()) {
        layer.surface.width = 0;
        layer.surface.height = 0;
    }
    scene.layers.clear();
    scenes.delete(context);
}
