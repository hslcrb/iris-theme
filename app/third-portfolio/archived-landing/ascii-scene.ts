export const BIG_BANG_DURATION = 4400;
export const BIG_BANG_PHASES = [
    { time: 0, name: 'Singularity' },
    { time: 1700, name: 'Shockwave' },
    { time: BIG_BANG_DURATION, name: 'First light' },
] as const;

const ramp = ' .,:-+*=#%@';
const tau = Math.PI * 2;

function random(seed: number) {
    let value = Math.imul(seed + 731, 0x9e3779b1);
    value = Math.imul(value ^ (value >>> 16), 0x21f0aaad);
    value = Math.imul(value ^ (value >>> 15), 0x735a2d97);
    return ((value ^ (value >>> 15)) >>> 0) / 4294967296;
}

const particles = Array.from({ length: 550 }, (_, i) => ({
    angle: tau * random(i * 7),
    speed: 0.15 + 0.97 * random(i * 7 + 1),
    bend: (random(i * 7 + 2) - 0.5) * 1.1,
    brightness: 0.24 + 0.75 * random(i * 7 + 3),
    arm: i % 5,
}));

export function bigBangGrid(width: number) {
    if (width < 486) return { columns: 60, rows: 23 };
    if (width < 850) return { columns: 82, rows: 29 };
    return { columns: 108, rows: 36 };
}

export function renderBigBang(ms: number, columns: number, rows: number): string {
    const t = Math.max(0, Math.min(1, (Number.isFinite(ms) ? ms : 0) / BIG_BANG_DURATION));
    const expansion = t ** 0.83;
    const radius = 0.018 + expansion * 0.91;
    const buffer = new Float32Array(columns * rows);
    const halfX = (columns - 1) / 2;
    const halfY = (rows - 1) / 2;
    const aspect = 1.68;

    function put(x: number, y: number, power: number) {
        const col = Math.round(halfX + x * halfX);
        const row = Math.round(halfY + y * halfX / aspect);
        if (col < 0 || col >= columns || row < 0 || row >= rows) return;
        const cell = row * columns + col;
        buffer[cell] = Math.max(buffer[cell], power);
    }

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const x = (column - halfX) / halfX;
            const y = (row - halfY) * aspect / halfX;
            const distance = Math.hypot(x, y);
            const angle = Math.atan2(y, x);
            const seed = row * columns + column;
            const speckle = random(seed);
            const wave = radius * (1 + 0.065 * Math.sin(angle * 5 + t * 3) + 0.032 * Math.cos(angle * 11));
            const shell = Math.exp(-1 * ((distance - wave) / (0.021 + 0.019 * t)) ** 2);
            const hotCore = Math.exp(-distance * (t < 0.2 ? 48 - 100 * t : 28 + 30 * t));
            const corona = t > 0.06 ? Math.exp(-distance * (16 - 7 * t)) * speckle * 0.45 : 0;
            const echo = t > 0.22
                ? 0.22 * Math.exp(-1 * ((distance - wave * 0.71) / 0.026) ** 2) * speckle
                : 0;
            const outside = distance > radius && t > 0.68 && speckle > 0.985 ? 0.11 + speckle * 0.10 : 0;
            buffer[seed] = Math.max(hotCore * (1.3 - 0.45 * t), corona, outside, echo,
                shell * Math.sin(Math.PI * t * 0.85) * (0.36 + speckle * 0.73));
        }
    }

    if (t > 0.04) {
        for (const star of particles) {
            if (star.brightness + t < 0.78) continue;
            const reach = (0.024 + expansion * 1.08 * star.speed);
            const angularShift = t * star.bend;
            const arm = star.arm * tau / 5 + reach * 2.5;
            const angle = star.angle + angularShift;
            const spiral = t ** 1.7 * 0.42;
            const x = reach * ((1 - spiral) * Math.cos(angle) + spiral * Math.cos(arm));
            const y = reach * ((1 - spiral) * Math.sin(angle) + spiral * Math.sin(arm));
            const glow = star.brightness * (0.26 + 0.82 * Math.sin(t * 2.55)) * (0.72 + star.speed * 0.22);
            put(x, y, glow);
            if (star.brightness > 0.77 && t > 0.28) put(x * 0.946, y * 0.946, glow * 0.5);
        }
    }

    const lines: string[] = [];
    for (let row = 0; row < rows; row++) {
        let line = '';
        for (let col = 0; col < columns; col++) {
            const light = buffer[row * columns + col];
            line += ramp[Math.min(ramp.length - 1, Math.floor(light * ramp.length))];
        }
        lines.push(line);
    }
    return lines.join('\n');
}
