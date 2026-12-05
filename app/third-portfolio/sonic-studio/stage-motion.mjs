export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export function pointerTarget(x, y, rect) {
    return [clamp((x-rect.left)/Math.max(1,rect.width)*2-1,-1,1),clamp((y-rect.top)/Math.max(1,rect.height)*2-1,-1,1)];
}
export function damp(current, target, seconds, speed=7.5) {
    return current + (target-current)*(1-Math.exp(-speed*clamp(seconds,0,.05)));
}
export function revealProgress(top, height) {
    return clamp((height*.94-top)/(height*.27),0,1);
}
