import type { HeroFrame } from "./hero-timeline";

type HeadlineLine = {
    key: "pretitle" | "title";
    x: number;
    baseline: number;
    font: string;
    color: string;
    kerning: CanvasFontKerning;
    letterSpacing: string;
    glyphOffsets: number[] | null;
};

export type HeroHeadlineLayout = readonly [HeadlineLine, HeadlineLine];

/** Read layout only when its dimensions or fonts change, never during the drawing loop. */
export function measureHeroHeadline(
    context: CanvasRenderingContext2D,
    stage: HTMLElement,
    center: HTMLElement,
    pretitle: HTMLElement,
    title: HTMLElement,
): HeroHeadlineLayout | null {
    const stageBounds = stage.getBoundingClientRect();
    const centerTransform = getComputedStyle(center).transform;
    const translation = centerTransform === "none" ? null : new DOMMatrixReadOnly(centerTransform);
    const shiftX = translation?.m41 ?? 0;
    const shiftY = translation?.m42 ?? 0;
    const nativeSpacing = Reflect.has(context, "letterSpacing");

    context.save();
    try {
        context.textAlign = "left";
        context.textBaseline = "alphabetic";
        const lines = ([pretitle, title] as const).map((element, index): HeadlineLine | null => {
            const bounds = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            const lineHeight = Number.parseFloat(style.lineHeight);
            const spacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
            const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
            const text = element.textContent ?? "";
            context.font = font;
            context.fontKerning = style.fontKerning as CanvasFontKerning;
            if (nativeSpacing) context.letterSpacing = spacing;
            const metrics = context.measureText(text);
            const ascent = metrics.fontBoundingBoxAscent;
            const descent = metrics.fontBoundingBoxDescent;
            const x = bounds.left - stageBounds.left - shiftX;
            const baseline = bounds.top - stageBounds.top - shiftY
                + (lineHeight - ascent - descent) / 2 + ascent;
            if (!text || bounds.width <= 0 || bounds.height <= 0
                || ![x, baseline, lineHeight, ascent, descent].every(Number.isFinite)
                || lineHeight <= 0 || ascent + descent <= 0) return null;

            // Older contexts can retain the same tracking without measuring on each frame.
            const glyphOffsets = nativeSpacing ? null : Array.from(text, (character, position) => (
                context.measureText(text.slice(0, position + 1)).width - context.measureText(character).width
                + position * Number.parseFloat(spacing)
            ));
            return {
                key: index === 0 ? "pretitle" : "title",
                x, baseline, font, color: style.color, kerning: style.fontKerning as CanvasFontKerning,
                letterSpacing: spacing, glyphOffsets,
            };
        });
        return lines[0] && lines[1] ? [lines[0], lines[1]] : null;
    } finally {
        context.restore();
    }
}

/** The visible headline is the final pass in the artwork's own backing store. */
export function drawHeroHeadline(context: CanvasRenderingContext2D, layout: HeroHeadlineLayout | null, frame: HeroFrame) {
    if (!layout || context.isContextLost?.()) return false;
    context.save();
    try {
        context.globalAlpha = frame.headline;
        context.globalCompositeOperation = "source-over";
        context.filter = "none";
        context.shadowColor = "transparent";
        context.shadowBlur = 0;
        context.textAlign = "left";
        context.textBaseline = "alphabetic";
        context.direction = "ltr";
        const shift = (1 - frame.headline) * 24;
        for (const line of layout) {
            const text = frame[line.key];
            if (!text) continue;
            context.font = line.font;
            context.fontKerning = line.kerning;
            context.fillStyle = line.color;
            if (line.glyphOffsets) {
                const offsets = line.glyphOffsets;
                Array.from(text).forEach((character, index) => {
                    context.fillText(character, line.x + offsets[index], line.baseline + shift);
                });
            } else {
                context.letterSpacing = line.letterSpacing;
                context.fillText(text, line.x, line.baseline + shift);
            }
        }
        return true;
    } finally {
        context.restore();
    }
}
