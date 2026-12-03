export const WORLD_COPY = {
    ko: ["마음속에 머물던 장면을,", "누군가의 일상이 될 경험으로.", "안녕하세요. 세상을 만드는 이호세입니다."],
    en: ["A world that once lived in my mind.", "An experience that becomes part of yours.", "I'm Hose. I bring imagined worlds to life."],
} as const;

export const WORLD_LINE_DURATION = 6200;
export const WORLD_RISE_DURATION = 850;
export function graphemes(text: string): string[] {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), item => item.segment);
}
const lineCharacters = new Map(Object.values(WORLD_COPY).flat().map(text => [text, graphemes(text)]));
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => 1 - (1 - clamp(n)) ** 3;

export function worldIntroductionFrame(elapsed: number, lines: readonly string[], reduced = false) {
    if (!lines.length) return { index: 0, text: "", previous: "", y: 0, previousY: -100, opacity: 1, previousOpacity: 0, typing: false };
    if (reduced) return { index: lines.length - 1, text: lines.at(-1)!, previous: "", y: 0, previousY: -100, opacity: 1, previousOpacity: 0, typing: false };
    const time = Math.max(0, Number.isFinite(elapsed) ? elapsed : 0);
    const cycle = Math.floor(time / WORLD_LINE_DURATION);
    const local = time % WORLD_LINE_DURATION;
    const index = cycle % lines.length;
    const chars = lineCharacters.get(lines[index] as (typeof WORLD_COPY)[keyof typeof WORLD_COPY][number]) ?? graphemes(lines[index]);
    const typed = Math.min(chars.length, Math.max(0, Math.floor((local - 350) / 55)));
    const rise = ease(local / WORLD_RISE_DURATION);
    return {
        index, text: chars.slice(0, typed).join(""),
        previous: cycle > 0 ? lines[(index + lines.length - 1) % lines.length] : "",
        y: (1 - rise) * 100, previousY: -rise * 100,
        opacity: rise, previousOpacity: cycle > 0 ? 1 - rise : 0,
        typing: typed < chars.length,
    };
}

export function advanceWorldTime(elapsed: number, delta: number, suspended: boolean) {
    return suspended ? elapsed : elapsed + Math.max(0, Math.min(64, Number.isFinite(delta) ? delta : 0));
}
