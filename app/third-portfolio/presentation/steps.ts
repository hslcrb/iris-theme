import type { PresentationBeat, PresentationSlide } from "./types";

export type PresentationPosition = { slide: number; beat: number };

export function slideBeats(slide: PresentationSlide): PresentationBeat[] {
    if (slide.beats?.length) return slide.beats;
    if (slide.choices?.length) {
        return slide.choices.flatMap((choice, index) => choice.backImage
            ? [{ choice: index, flipped: false }, { choice: index, flipped: true }]
            : [{ choice: index, flipped: false }]);
    }
    if (slide.kind === "compare") return [{ comparison: 0 }, { comparison: 50 }, { comparison: 100 }];
    if (slide.facts?.length) return slide.facts.map((_, fact) => ({ fact }));
    return [{}];
}

export function movePresentation(slides: PresentationSlide[], position: PresentationPosition, direction: -1 | 1): PresentationPosition {
    const lastBeat = slideBeats(slides[position.slide]).length - 1;
    if (direction > 0) {
        if (position.beat < lastBeat) return { slide: position.slide, beat: position.beat + 1 };
        if (position.slide < slides.length - 1) return { slide: position.slide + 1, beat: 0 };
    } else {
        if (position.beat > 0) return { slide: position.slide, beat: position.beat - 1 };
        if (position.slide > 0) return { slide: position.slide - 1, beat: slideBeats(slides[position.slide - 1]).length - 1 };
    }
    return position;
}

export function beatForChoice(slide: PresentationSlide, choice: number, flipped = false) {
    const index = slideBeats(slide).findIndex(beat => beat.choice === choice && Boolean(beat.flipped) === flipped);
    return Math.max(0, index);
}
