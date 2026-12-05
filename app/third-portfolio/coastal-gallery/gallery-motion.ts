/** Screen-space camera model. All positions are normalized to the gallery viewport. */
export type Point = readonly [number, number];
export type Quad = readonly [Point, Point, Point, Point];

export const DURATION = 7;
export const FPS = 30;
export const ROWS = 6;
export const COLS = 27;
export const CARD_WIDTH = 240;
export const CARD_HEIGHT = 144;
export const SELECTED = { col: 13, row: 3 };
export const REVEALS = [4.03, 4.73, 5.27, 5.83, 6.37] as const;
export const SLICE_COUNT = 10;
export const SLICE_DURATION = .36;

export const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, t: number) => {
    const x = clamp((t - a) / (b - a));
    return x * x * (3 - 2 * x);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

export function interpolateQuad(a: Quad, b: Quad, t: number): Quad {
    const point = (i: number): Point => [mix(a[i][0], b[i][0], t), mix(a[i][1], b[i][1], t)];
    return [point(0), point(1), point(2), point(3)];
}

/** Continuous warp from the compressed left-hand perspective into a curved wall. */
function project(col: number, row: number, t: number): Point {
    const v = (row - 3) / 3;
    const advance = 3.2 * smooth(0, 1.93, t);
    const u = col - advance;
    const tx = 1.31 - 1.52 * Math.exp(-.108 * u);
    const envelope = .079 + .83 * Math.exp(-5.7 * Math.max(-.12, tx));
    const tunnel: Point = [
        tx + .115 * v * v * Math.exp(-2.9 * Math.max(0, tx)),
        .49 + v * envelope + .035 * (tx - .5),
    ];
    const x = .52 + (col - 14.2) * .142;
    const curve = Math.min(1.6, Math.abs(x - .59));
    const overhead = smooth(1.96, 2.72, t) * (1 - smooth(2.78, 3.47, t));
    const wallTop = -.16 - .50 * overhead - .09 * curve * curve;
    const wallBottom = .79 - .48 * overhead + (.34 + .70 * overhead) * curve * curve;
    const wall: Point = [
        x + .045 * (row / ROWS - .5) * (x - .58),
        mix(wallTop, wallBottom, row / ROWS),
    ];
    const turn = smooth(1.42, 2.42, t);
    return [mix(tunnel[0], wall[0], turn), mix(tunnel[1], wall[1], turn)];
}

export function tileQuad(col: number, row: number, t: number): Quad {
    const gap = .045;
    return [
        project(col + gap, row + gap, t),
        project(col + 1 - gap, row + gap, t),
        project(col + 1 - gap, row + 1 - gap, t),
        project(col + gap, row + 1 - gap, t),
    ];
}

export function detailQuad(t: number, narrow = false): Quad {
    const target: Quad = narrow
        ? [[.065,.16],[.935,.19],[.935,.56],[.065,.59]]
        : [[.055,.125],[.565,.18],[.578,.69],[.055,.765]];
    const pull = easeOut((t - 3.78) / .40);
    return interpolateQuad(tileQuad(SELECTED.col, SELECTED.row, t), target, pull);
}

/** Exact four-corner projective transform, not an affine approximation.
 * CSS uses column-major homogeneous matrices; the last row holds perspective.
 */
export function quadMatrix(quad: Quad, width: number, height: number): string {
    const p = quad.map(([x,y]) => [x * width, y * height]);
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = p;
    const dx1=x1-x2, dx2=x3-x2, dx3=x0-x1+x2-x3;
    const dy1=y1-y2, dy2=y3-y2, dy3=y0-y1+y2-y3;
    const det=dx1*dy2-dx2*dy1;
    const g=Math.abs(det)<1e-8?0:(dx3*dy2-dx2*dy3)/det;
    const h=Math.abs(det)<1e-8?0:(dx1*dy3-dx3*dy1)/det;
    const a=x1-x0+g*x1, b=x3-x0+h*x3;
    const d=y1-y0+g*y1, e=y3-y0+h*y3;
    const values=[a/CARD_WIDTH,d/CARD_WIDTH,0,g/CARD_WIDTH,b/CARD_HEIGHT,e/CARD_HEIGHT,0,h/CARD_HEIGHT,0,0,1,0,x0,y0,0,1];
    return "matrix3d(" + values.map(n => Number(n.toFixed(8))).join(",") + ")";
}

export function isVisible(q: Quad) {
    return Math.max(...q.map(p=>p[0])) > -.04 && Math.min(...q.map(p=>p[0])) < 1.04
        && Math.max(...q.map(p=>p[1])) > -.04 && Math.min(...q.map(p=>p[1])) < 1.04;
}

export function selectionAt(t: number) {
    let index = 0;
    for (let i=1; i<REVEALS.length; i++) if (t >= REVEALS[i]) index = i;
    return index;
}

export function sliceProgress(t: number, index: number, strip: number) {
    if (index === 0) return 1;
    return smooth(REVEALS[index] + strip * .012, REVEALS[index] + strip * .012 + .21, t);
}

export function sceneAt(t: number) {
    const time = clamp(t, 0, DURATION);
    const overhead = smooth(1.96,2.72,time) * (1-smooth(2.78,3.47,time));
    const reveal = smooth(1.45,2.35,time);
    const figure = smooth(1.6,2.3,time);
    const close = smooth(2.78,3.45,time);
    return {
        time, index: selectionAt(time), pull: smooth(3.78,4.18,time),
        floor: reveal, floorY: mix(.93,.64,overhead),
        figure, figureX: mix(.83,.57,smooth(1.6,2.65,time)),
        figureY: mix(.58,.99,close) + .09*overhead,
        figureHeight: mix(.04,.45,close)+.10*overhead,
        figureAngle: -24*overhead,
        wallShade: mix(1,.66,smooth(3.15,3.75,time)),
        captionOne: smooth(.94,1.19,time)*(1-smooth(2.05,2.30,time)),
        captionTwo: smooth(1.5,1.72,time)*(1-smooth(2.13,2.42,time)),
        captionThree: smooth(2.10,2.37,time)*(1-smooth(3.14,3.5,time)),
        details: smooth(4.22,4.52,time),
    };
}
