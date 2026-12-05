// Scroll positions map the private observation to a reversible, normalized scene.
export const clamp = (value) => Math.max(0, Math.min(1, value));
export const smooth = (start, end, value) => {
    const t = clamp((value - start) / (end - start));
    return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

export function ecosystemPose(progress) {
    const p = clamp(progress);
    const approach = smooth(.34, .51, p);
    const settle = smooth(.46, .58, p);
    const end = smooth(.91, 1, p);
    return {
        hero: 1 - smooth(.20, .30, p),
        transition: smooth(.30, .36, p) * (1 - smooth(.40, .48, p)),
        ground: smooth(.47, .54, p) * (1 - smooth(.66, .71, p)),
        data: smooth(.68, .77, p),
        approach,
        end,
        camera: [mix(0, -.32, approach), mix(2.55, 2.5, approach) + .22 * Math.sin(approach * Math.PI), mix(10.4, 3.35, approach)],
        target: [mix(0, .2, settle), mix(.65, 1.65, approach), mix(0, -1.8, approach)],
        fov: mix(43, 53, approach),
        satellites: 1 - .32 * approach,
        blur: 3.4 * Math.sin(approach * Math.PI),
    };
}
