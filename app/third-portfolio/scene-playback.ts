export const PORTFOLIO_AUTOPLAY_THRESHOLD = 0.28;
export const PORTFOLIO_ASCII_FPS = 24;

export function portfolioAnimationFrame(elapsed: number, duration: number) {
    const time = Math.min(duration, Math.max(0, elapsed));
    if (time === duration) {
        return { index: Math.ceil(duration * PORTFOLIO_ASCII_FPS / 1000), time };
    }
    const index = Math.floor(time * PORTFOLIO_ASCII_FPS / 1000);
    return { index, time: index * 1000 / PORTFOLIO_ASCII_FPS };
}

export function canStartPortfolioAutoplay(state: {
    intersection: number;
    documentVisible: boolean;
    reducedMotion: boolean;
    interacted: boolean;
    alreadyPlayed: boolean;
}): boolean {
    return state.intersection >= PORTFOLIO_AUTOPLAY_THRESHOLD &&
        state.documentVisible && !state.reducedMotion && !state.interacted && !state.alreadyPlayed;
}
