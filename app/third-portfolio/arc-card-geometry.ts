/** Geometry from the user's supplied Arc Card Carousel component. */
export function offsetOf(index: number, position: number, count: number) {
    if (count <= 0) return 0;
    const offset = (((index - position) % count) + count) % count;
    return offset >= count / 2 ? offset - count : offset;
}

export function ringSize(count: number) {
    return count > 0 ? Math.ceil(10 / count) * count : 0;
}

export function wrapIndex(index: number, count: number) {
    return count > 0 ? ((Math.round(index) % count) + count) % count : 0;
}

export function geometry(width: number, height: number) {
    const unit = Math.min(height, width / 0.47);
    const cardWidth = 0.3 * unit;
    return {
        cardWidth,
        cardHeight: cardWidth / 1.65,
        radius: 0.71 * unit,
        hubX: 0.284 * unit - 0.71 * unit,
        hubY: 0.475 * height,
    };
}

export function place(offset: number, step: number, layout: ReturnType<typeof geometry>) {
    const degrees = -offset * step;
    const angle = degrees * Math.PI / 180;
    return {
        x: layout.hubX + layout.radius * Math.cos(angle),
        y: layout.hubY + layout.radius * Math.sin(angle),
        rotation: degrees,
    };
}

export function scrollFor(index: number, steps: number, start: number, end: number) {
    return steps > 0 ? start + index / steps * (end - start) : start;
}
