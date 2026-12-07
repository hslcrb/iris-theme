export function chapterProgress(trackTop: number, inset: number, trackHeight: number, stageHeight: number) {
    const travel = Math.max(1, trackHeight - stageHeight);
    return Math.max(0, Math.min(1, (inset - trackTop) / travel));
}

export function chapterOffset(fraction: number, trackTop: number, inset: number, trackHeight: number, stageHeight: number) {
    const travel = Math.max(0, trackHeight - stageHeight);
    return trackTop - inset + Math.max(0, Math.min(1, fraction)) * travel;
}
