'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { BIG_BANG_DURATION, BIG_BANG_PHASES, bigBangGrid, renderBigBang } from './ascii-scene';
import { enCopy, type PortfolioCopy } from './copy-en';
import { canStartPortfolioAutoplay, portfolioAnimationFrame, PORTFOLIO_AUTOPLAY_THRESHOLD } from './scene-playback';
import styles from './ThirdPortfolio.module.css';

const initialGrid = bigBangGrid(1000);
const staticFrame = renderBigBang(BIG_BANG_DURATION, initialGrid.columns, initialGrid.rows);
const queryText = '(prefers-reduced-motion: reduce)';
const reducedSnapshot = () => window.matchMedia?.(queryText)?.matches ?? false;
const serverSnapshot = () => false;
const hydratedSnapshot = () => true;
const subscribeToHydration = () => () => {};
const introSessionKey = 'iris:big-bang-seen:v1';

function introSeenInTab() {
    try {
        return window.sessionStorage.getItem(introSessionKey) === '1';
    } catch {
        return false;
    }
}

function markIntroSeenInTab() {
    try {
        window.sessionStorage.setItem(introSessionKey, '1');
    } catch {
        // Private or restricted storage must not block motion controls.
    }
}

function subscribeToMotion(change: () => void) {
    const query = window.matchMedia?.(queryText);
    if (!query) return () => {};
    query.addEventListener?.('change', change);
    return () => query.removeEventListener?.('change', change);
}

export default function AsciiBigBang({ copy = enCopy }: { copy?: PortfolioCopy }) {
    const screen = useRef<HTMLPreElement>(null);
    const viewer = useRef<HTMLDivElement>(null);
    const clock = useRef<number>(BIG_BANG_DURATION);
    const grid = useRef(initialGrid);
    const reduced = useRef(false);
    const interacted = useRef(false);
    const autoplayStarted = useRef(false);
    const frameId = useRef<number | null>(null);
    const autoStart = useRef<number | null>(null);
    const hydrated = useSyncExternalStore(subscribeToHydration, hydratedSnapshot, serverSnapshot);
    const motionReduced = useSyncExternalStore(subscribeToMotion, reducedSnapshot, serverSnapshot);
    const [playing, setPlaying] = useState(false);
    const [hasPlayed, setHasPlayed] = useState(false);
    const [phase, setPhase] = useState<number | null>(2);

    function halt() {
        if (frameId.current !== null) cancelAnimationFrame(frameId.current);
        if (autoStart.current !== null) clearTimeout(autoStart.current);
        frameId.current = null;
        autoStart.current = null;
    }

    function draw(time: number) {
        if (!screen.current) return;
        clock.current = time;
        const { columns, rows } = grid.current;
        screen.current.textContent = renderBigBang(time, columns, rows);
        screen.current.dataset.time = String(Math.round(time));
    }

    function resizeFrame(width: number) {
        const next = bigBangGrid(width);
        if (next.columns === grid.current.columns) return;
        grid.current = next;
        screen.current?.style.setProperty('--ascii-columns', String(next.columns));
        draw(clock.current);
    }

    function selectPhase(index: number) {
        halt();
        draw(BIG_BANG_PHASES[index].time);
        setPhase(index);
        setPlaying(false);
    }

    function stopAtCurrentFrame() {
        halt();
        setPhase(null);
        setPlaying(false);
    }

    function beginExplicitInteraction() {
        interacted.current = true;
        markIntroSeenInTab();
    }

    function playMotion() {
        halt();
        draw(0);
        setPhase(0);
        setHasPlayed(true);
        setPlaying(true);
        let start: number | null = null;
        let previousFrame = 0;
        let milestone = 0;

        function tick(now: number) {
            start ??= now;
            // Sample the absolute 24 fps timeline, rather than accumulating display-refresh rounding.
            const frame = portfolioAnimationFrame(now - start, BIG_BANG_DURATION);
            if (frame.index !== previousFrame) {
                previousFrame = frame.index;
                draw(frame.time);
                if (frame.time === BIG_BANG_DURATION) {
                    frameId.current = null;
                    setPhase(2);
                    setPlaying(false);
                    return;
                }
                if (frame.time >= BIG_BANG_PHASES[1].time && milestone === 0) {
                    milestone = 1;
                    setPhase(1);
                }
            }
            frameId.current = requestAnimationFrame(tick);
        }

        frameId.current = requestAnimationFrame(tick);
    }

    useEffect(() => {
        const query = window.matchMedia?.(queryText);
        reduced.current = query?.matches ?? false;
        autoplayStarted.current ||= introSeenInTab();
        const element = viewer.current;
        if (!element) return;
        resizeFrame(element.clientWidth);
        const resizeFallback = () => resizeFrame(element.clientWidth);
        const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(([entry]) => {
            if (entry) resizeFrame(entry.contentRect.width);
        });
        if (resize) resize.observe(element);
        else window.addEventListener('resize', resizeFallback);
        const preferenceChange = () => {
            reduced.current = query?.matches ?? false;
            if (reduced.current) selectPhase(2);
        };
        query?.addEventListener?.('change', preferenceChange);
        let intersection = 0;
        const maybeAutoplay = () => {
            const eligible = () => canStartPortfolioAutoplay({
                intersection,
                documentVisible: !document.hidden,
                reducedMotion: reduced.current,
                interacted: interacted.current,
                alreadyPlayed: autoplayStarted.current,
            });
            if (!eligible() || autoStart.current !== null) return;
            autoStart.current = window.setTimeout(() => {
                autoStart.current = null;
                if (!eligible()) return;
                autoplayStarted.current = true;
                markIntroSeenInTab();
                playMotion();
            }, 580);
        };
        // Keep observing after startup: scrolling away cancels pending or active work.
        const visibility = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
            intersection = entry?.isIntersecting ? entry.intersectionRatio : 0;
            if (intersection === 0) {
                if (frameId.current !== null) stopAtCurrentFrame();
                else halt();
            } else maybeAutoplay();
        }, { threshold: [0, PORTFOLIO_AUTOPLAY_THRESHOLD] });
        visibility?.observe(element);
        const documentVisibility = () => {
            if (!document.hidden) {
                maybeAutoplay();
                return;
            }
            if (frameId.current !== null) stopAtCurrentFrame();
            else halt();
        };
        document.addEventListener('visibilitychange', documentVisibility);
        return () => {
            halt();
            resize?.disconnect();
            visibility?.disconnect();
            window.removeEventListener('resize', resizeFallback);
            document.removeEventListener('visibilitychange', documentVisibility);
            query?.removeEventListener?.('change', preferenceChange);
        };
        // All event handlers here operate on refs; the autoplay always begins with no reduction.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section className={styles['ascii-panel']} aria-labelledby="ascii-title" aria-describedby="ascii-description"
            data-ascii-state={playing ? 'playing' : phase === null ? 'paused' : 'still'}>
            <div className={styles['ascii-caption']}>
                <h2 id="ascii-title">{copy.asciiTitle}</h2>
                <span>{copy.asciiSpecs}</span>
            </div>
            <p id="ascii-description" className={styles['sr-only']}>{copy.asciiDescription}</p>
            <div className={styles['ascii-viewport']} ref={viewer}>
                <pre
                    ref={screen}
                    aria-hidden="true"
                    data-testid="ascii-field"
                    data-time={BIG_BANG_DURATION}
                    style={{ '--ascii-columns': initialGrid.columns } as CSSProperties}
                >{staticFrame}</pre>
            </div>
            <div className={styles['ascii-controls']} inert={!hydrated}>
                <button
                    type="button"
                    className={styles['play-button']}
                    onClick={() => {
                        beginExplicitInteraction();
                        if (playing) stopAtCurrentFrame();
                        else if (motionReduced) selectPhase(((phase ?? 2) + 1) % BIG_BANG_PHASES.length);
                        else playMotion();
                    }}
                >
                    {playing ? copy.asciiStop : motionReduced ? copy.asciiStill : hasPlayed ? copy.asciiReplay : copy.asciiPlay}
                </button>
                <div className={styles['ascii-phases']} role="group" aria-label={copy.asciiGroup}>
                    {BIG_BANG_PHASES.map(({ time }, index) => (
                        <button
                            type="button"
                            key={time}
                            aria-pressed={!playing && phase === index}
                            onClick={() => {
                                beginExplicitInteraction();
                                selectPhase(index);
                            }}
                        >
                            {copy.asciiPhases[index]}
                        </button>
                    ))}
                </div>
            </div>
            <p role="status" className={styles['sr-only']}>
                {playing ? copy.asciiPlaying : phase === null ? copy.asciiStopped : copy.asciiStillPrefix + copy.asciiPhases[phase] + '.'}
            </p>
        </section>
    );
}
