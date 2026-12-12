// All six coordinate streams use the same particle order. Scrubbing backwards
// therefore puts every grain back on the same edge, wing, or orbit.
type Point = [number, number, number];
const turn = Math.PI * 2;

function noiseSource() {
  let state = 740729;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function between(a: Point, b: Point, t: number): Point {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function crownPoint(index: number, radius: number, y: number, offset: number): Point {
  const angle = (index + offset) * turn / 8 + 0.13;
  return [radius * Math.cos(angle), y, radius * Math.sin(angle)];
}

function makeDiamond(sample: () => number): Point {
  const face = Math.floor(sample() * 8);
  const top = crownPoint(face, 0.424, 0.43, 0.5);
  const nextTop = crownPoint(face + 1, 0.424, 0.43, 0.5);
  const girdle = crownPoint(face, 0.63, 0.16, 0);
  const next = crownPoint(face + 1, 0.63, 0.16, 0);
  const tip: Point = [0, -0.52, 0];
  const parts = sample();
  if (parts < 0.16) return between(top, nextTop, sample());
  if (parts < 0.29) return between(girdle, next, sample());
  if (parts < 0.46) return between(top, sample() < 0.5 ? girdle : next, sample());
  if (parts < 0.72) return between(tip, girdle, sample());
  const onEdge = between(girdle, next, sample());
  return between(parts > 0.81 ? tip : top, onEdge, Math.sqrt(sample()));
}

function makeWing(sample: () => number): Point {
  const side = sample() < 0.5 ? -1 : 1;
  const choice = sample();
  if (choice < 0.11) {
    const y = sample() * 0.69 - 0.25;
    const width = (0.015 + 0.022 * Math.sin((y + 0.25) * 4)) * Math.sqrt(sample());
    const a = sample() * turn;
    return [width * Math.cos(a), y, width * Math.sin(a) + 0.08];
  }
  if (choice < 0.143) {
    const t = sample();
    return [side * (0.025 + 0.11 * t * t), 0.32 + 0.2 * t, 0.08 - 0.07 * t];
  }
  const upper = choice > 0.41;
  const t = sample();
  // Rounded outer lobes return to a shared joint. Curved interior veins
  // keep the silhouette visible while each wing banks toward the viewer.
  const angle = t * turn;
  const outer = 0.5 - 0.5 * Math.cos(angle);
  const arc = Math.sin(angle);
  const centerX = upper ? 0.36 : 0.31;
  const centerY = upper ? 0.64 : -0.43;
  const x = centerX * outer + (upper ? 0.142 : 0.074) * arc * (0.5 + 0.5 * outer);
  const y = centerY * outer + (upper ? -0.12 : 0.10) * arc;
  const radial = sample() < 0.15 ? 0.96 + sample() * 0.04 : Math.sqrt(sample());
  const vein = 0.019 * Math.sin(Math.round(t * 7) * 0.91) * Math.sin(radial * Math.PI);
  const depth = (0.60 * x * x + (upper ? 0.21 : -0.07) * Math.sin(radial * Math.PI)) * radial;
  return [side * (x * radial + vein) + 0.08 * y, y * radial - 0.035, depth];
}

function petal(sample: () => number, rayCount: number, length: number): Point {
  const arm = Math.floor(sample() * rayCount);
  const radius = Math.pow(sample(), 1.35) * length;
  const cross = Math.sin(Math.PI * radius / length);
  const breadth = sample() < 0.38 ? 0.13 : 0.31 + 0.69 * cross;
  const angle = arm * turn / rayCount + Math.PI / 7 + Math.sin(radius * 3.3) * 0.16
    + (sample() - 0.5) * breadth;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius, (sample() - 0.5) * (0.11 + 0.42 * cross)];
}

export function createSculptures(count: number) {
  const sample = noiseSource();
  const shapes = Array.from({ length: 5 }, () => new Float32Array(count * 3));
  const scatter = new Float32Array(count * 3);
  const grains = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const offset = i * 3;
    const a = sample() * turn;
    const b = sample() * turn;
    const height = sample() * 2 - 1;
    const latitude = Math.sqrt(1 - height * height);
    const dispersion = 0.54 + Math.pow(sample(), 0.7) * 1.18;
    scatter.set([Math.cos(a) * latitude * dispersion, height * dispersion, Math.sin(a) * latitude * dispersion], offset);
    grains.set([sample(), sample(), sample()], offset);
    const flower = petal(sample, 6, 0.66);
    if (sample() < 0.25) {
      flower[0] += (sample() - 0.5) * 0.12;
      flower[1] += (sample() - 0.5) * 0.12;
    }
    shapes[0].set(flower, offset);

    const orbit = 0.8 + 0.18 * Math.cos(b) + (sample() - 0.5) * (sample() < 0.12 ? 0.25 : 0.085);
    shapes[1].set([orbit * Math.cos(a), orbit * Math.sin(a) * 0.259 + Math.sin(b) * 0.062,
      orbit * Math.sin(a) * 0.65], offset);

    shapes[2].set(makeWing(sample), offset);
    const diamond = makeDiamond(sample);
    shapes[3].set(diamond.map(n => n + (sample() - 0.5) * 0.021), offset);

    if (sample() < 0.43) {
      // Shell grains concentrate at the silhouette while some remain on its face.
      const depth = Math.pow(sample(), 2.5) * (sample() < 0.5 ? -1 : 1);
      const projected = Math.sqrt(1 - depth * depth) * (0.77 + (sample() - 0.5) * 0.02);
      shapes[4].set([Math.cos(a) * projected, Math.sin(a) * projected, depth * 0.77], offset);
    } else {
      const ray = petal(sample, 5, 0.64);
      shapes[4].set([ray[0] - 0.024, ray[1] + 0.016, ray[2] + 0.07], offset);
    }
  }
  return { shapes, scatter, grains };
}
