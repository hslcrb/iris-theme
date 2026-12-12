import { createRandom } from "./field-motion";

const palette = [
    [0.98, 0.34, 0.20], [1.0, 0.54, 0.31], [0.98, 0.25, 0.53],
    [0.61, 0.32, 0.92], [0.79, 0.58, 1.0], [1.0, 0.83, 0.23],
    [1.0, 0.94, 0.65], [0.29, 0.48, 0.12], [0.16, 0.28, 0.09],
] as const;

export const STRIDE = 10;
export const FIELD_POINTS = 62000;

// A single continuous, seeded 3D meadow, not a frame sequence or a texture plane.
// Depth is sorted far to near for translucent sprites moving along the valley.
export function makeField(count: number, seed = 42617) {
    const rand = createRandom(seed);
    const out = new Float32Array(count * STRIDE);
    for (let i = 0; i < count; i++) {
        const z = -52 + 57 * (i + rand()) / count;
        const side = rand() < 0.5 ? -1 : 1;
        const bend = Math.sin(z * 0.25) * 0.72 + Math.sin(z * 0.63) * 0.24;
        const shoulder = Math.pow(rand(), 1.6) * 8.4;
        const x = bend + side * (0.50 + shoulder);
        const slope = 0.17 * shoulder + 0.018 * shoulder * shoulder;
        const ground = slope + Math.sin(z * 0.32 + x * 0.65) * 0.32 + Math.sin(x * 1.3 - z * 0.27) * 0.21;
        const patch = Math.sin(x * 1.6 + z * 0.52) + Math.cos(z * 0.81 - x * 1.1) + Math.sin(z * 0.23 + x * 0.32);
        const flower = rand() < 0.30 + Math.max(0, patch) * 0.11;
        const group = Math.floor((Math.sin(z * 0.34 + x * 0.78) + Math.cos(x * 1.1 - z * 0.41) + 2) * 1.7);
        const choice = flower ? Math.min(6, Math.max(0, group + (rand() < 0.16 ? 1 : 0))) : 7 + Math.floor(rand() * 2);
        const rgb = palette[choice];
        const h = (flower ? 0.16 + rand() * 0.85 : rand() * 0.76);
        const scale = (flower ? 0.105 + Math.pow(rand(), 2) * 0.30 : 0.13 + rand() * 0.39);
        const light = 0.37 + rand() * 0.63;
        const k = i * STRIDE;
        out.set([x, ground + h, z, scale, rgb[0] * light, rgb[1] * light, rgb[2] * light,
            flower ? 1 : 0, rand(), rand()], k);
    }
    return out;
}
