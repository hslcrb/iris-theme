export const BURST_DURATION = 4.2;
export const PARTICLE_COUNT = 144;

const TAU = Math.PI * 2;
type Point = [x: number, y: number, z: number];

const seeds = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const group = Math.floor(index / 48);
    const i = index % 48;
    const turn = i * 2.399963229728653 + group * TAU / 7;
    const radius = 2.6 + ((i * 19 + 7) % 31) / 12;
    const [x, y, z, delay] = [
        [-19, 12.8, -52, .17],
        [.7, 18.2, -64, .62],
        [19, 12, -57, 1.01],
    ][group];
    return { x, y, z, delay, vx: Math.cos(turn) * radius, vy: Math.sin(turn) * radius, vz: ((i * 17) % 25 - 12) * .32 };
});

function ease(t: number): number {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
}

export function coastalFrame(seconds: number) {
    const t = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
    return {
        done: t >= BURST_DURATION,
        opacity: .60 * ease(t / .74) * (1 - ease((t - 1.96) / (BURST_DURATION - 1.96))),
    };
}

export function mayAnimate(visible: boolean, documentVisible: boolean, reduced: boolean, stopped: boolean): boolean {
    return visible && documentVisible && !reduced && !stopped;
}

export function paintParticleSample(index: number, seconds: number, output: Point): Point {
    const seed = seeds[index % PARTICLE_COUNT];
    const t = Math.max(0, seconds - seed.delay);
    const spread = (1 - Math.exp(-t * 1.25)) * 1.13;
    output[0] = seed.x + seed.vx * spread;
    output[1] = seed.y + seed.vy * spread - t * t * .34;
    output[2] = seed.z + seed.vz * spread;
    return output;
}

export function particleSample(index: number, seconds: number): Point {
    return paintParticleSample(index, seconds, [0, 0, 0]);
}
