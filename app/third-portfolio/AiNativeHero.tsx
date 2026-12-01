"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { memo, useEffect, useRef, useState, type RefObject } from "react";
import { drawHeroScene, type HeroPointer } from "./hero-scene";
import { drawHeroHeadline, measureHeroHeadline, type HeroHeadlineLayout } from "./hero-headline";
import { LanguageLinks } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import { portfolioCopy } from "./portfolio-content";
import {
    advanceHeroTime, chooseHeroCanvasPaint, finishHeroCanvasPaint, heroFrame, HERO_ROLES, INTRO_DURATION, ROLE_START,
    type HeroCanvasSchedule, type HeroFrame,
} from "./hero-timeline";
import styles from "./AiNativeHero.module.css";

const phaseLabels = {
    en: {
        build: "Every possibility begins somewhere.",
        restore: "The past finds a future.",
        connect: "A city builds what comes next.",
        ascend: "A different point of view.",
        celebrate: "Possibility, in every direction.",
        reveal: "And then, a new perspective.",
        live: "Move a little. Leave a ripple.",
    },
    ko: {
        build: "가능성은 한곳에서 시작됩니다",
        restore: "오래된 시간이 다시 이어집니다",
        connect: "도시는 다음 장면을 짓습니다",
        ascend: "시선을 바꾸면 보이는 것들",
        celebrate: "가능성이 사방으로 번집니다",
        reveal: "그리고 새로운 시선으로",
        live: "움직여 보세요, 파동이 남습니다",
    },
};

const heroCopy = {
    en: {
        navigation: "Portfolio navigation",
        home: "IRIS home",
        process: "The process",
        skipWork: "Skip to selected work",
        viewWork: "Explore selected work",
        skipIntro: "Skip intro",
        replayIntro: "Replay intro",
        resumeAnimation: "Resume animation",
        pauseAnimation: "Pause animation",
        pausedHint: "Animation paused",
        reducedHint: "Selected work below",
    },
    ko: {
        navigation: "포트폴리오 탐색",
        home: "IRIS 홈",
        process: "개발기",
        skipWork: "주요 작업으로 바로 가기",
        viewWork: "주요 작업 보기",
        skipIntro: "인트로 건너뛰기",
        replayIntro: "인트로 다시 보기",
        resumeAnimation: "애니메이션 재생",
        pauseAnimation: "애니메이션 멈추기",
        pausedHint: "애니메이션이 멈춰 있습니다",
        reducedHint: "아래에서 주요 작업을 살펴보세요",
    },
};

const koreanRoleDescriptions = {
    publisher: "아이디어를 눈에 보이게",
    developer: "가능성을 현실로",
    partner: "함께 더 나은 것을 만듭니다",
    talent: "사람의 판단에 AI를 더합니다",
};

const phaseIndexes = {
    build: "01 / ORIGIN",
    restore: "02 / RESTORE",
    connect: "03 / BUILD",
    ascend: "04 / ASCEND",
    celebrate: "05 / IMAGINE",
    reveal: "06 / BECOME",
    live: "",
};

function sameUiFrame(previous: HeroFrame, next: HeroFrame) {
    return previous.phase === next.phase && previous.progress === next.progress
        && previous.headline === next.headline && previous.pretitle === next.pretitle
        && previous.title === next.title && previous.roleIndex === next.roleIndex
        && previous.roleLayers.every((layer, index) => {
            const other = next.roleLayers[index];
            return layer.text === other.text && layer.opacity === other.opacity
                && layer.y === other.y && layer.captionOpacity === other.captionOpacity
                && layer.caretVisible === other.caretVisible;
        });
}

// Static semantic identity and no-canvas fallback; these spans also define the ink geometry.
const HeroHeadline = memo(function HeroHeadline({ pretitleRef, titleRef }: {
    pretitleRef: RefObject<HTMLSpanElement | null>;
    titleRef: RefObject<HTMLSpanElement | null>;
}) {
    return (
        <h1 id="hero-introduction" className={styles.headline} tabIndex={-1} lang="en">
            <span className={styles["sr-only"]}>Hose Rhee. A new-generation AI native. Publisher, Developer, your Partner, A-HumanResource.</span>
            <span ref={pretitleRef} className={styles["pretitle-line"]} aria-hidden="true">A new-generation</span>
            <span ref={titleRef} className={styles["title-line"]} aria-hidden="true">AI native.</span>
        </h1>
    );
});

export default function AiNativeHero({ locale = "en" }: { locale?: PortfolioLocale }) {
    const copy = heroCopy[locale];
    const portfolio = portfolioCopy[locale];
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const centerRef = useRef<HTMLDivElement>(null);
    const pretitleRef = useRef<HTMLSpanElement>(null);
    const titleRef = useRef<HTMLSpanElement>(null);
    const playback = useRef({ elapsed: 0, paused: false, reduced: false, refresh: () => {} });
    const pointer = useRef<HeroPointer>({ x: 0, y: 0, active: false });
    const [frame, setFrame] = useState(() => heroFrame(0, true));
    const [initialized, setInitialized] = useState(false);
    const [paused, setPaused] = useState(false);
    const [reduced, setReduced] = useState(false);
    const [canvasHeadline, setCanvasHeadline] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const stage = stageRef.current;
        if (!canvas || !stage) return;
        const display = canvas.getContext("2d", { alpha: false });
        if (!display) return;
        const frameBuffer = document.createElement("canvas");
        const drawing = frameBuffer.getContext("2d", { alpha: false });
        if (!drawing) return;
        // Capture checked contexts so every nested callback has non-null bindings.
        const visibleContext: CanvasRenderingContext2D = display;
        const context: CanvasRenderingContext2D = drawing;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const state = playback.current;
        state.reduced = motion.matches;
        if (state.reduced) state.elapsed = INTRO_DURATION;
        let animation = 0;
        let width = 1;
        let height = 1;
        let lastTime: number | null = null;
        let canvasSchedule: HeroCanvasSchedule = { lastPaint: 0, readyAt: 0, yieldFrame: false };
        let disposed = false;
        let lastUiFrame = heroFrame(0, true);
        let headlineLayout: HeroHeadlineLayout | null = null;
        let lastCanvasHeadline = false;
        let touch: { id: number; x: number; y: number; started: number } | null = null;
        const initialBounds = stage.getBoundingClientRect();
        let inViewport = initialBounds.bottom > 0 && initialBounds.top < window.innerHeight;
        const lostSurfaces = new Set<EventTarget | null>();
        let contextLost = false;

        function paint(now: number, force = false) {
            if (disposed || contextLost || !context) return;
            if (lastTime !== null) {
                state.elapsed = advanceHeroTime(state.elapsed, now - lastTime, state.paused || state.reduced);
            }
            lastTime = now;
            // Text movement follows RAF even when a compact canvas uses a lower draw budget.
            const nextFrame = heroFrame(state.elapsed, state.reduced);
            if (force || !sameUiFrame(lastUiFrame, nextFrame)) {
                setFrame(nextFrame);
                lastUiFrame = nextFrame;
            }
            const interval = width < 600 ? 1000 / 30 : 1000 / 60;
            const turn = chooseHeroCanvasPaint(canvasSchedule, now, performance.now(), interval, force);
            canvasSchedule = turn.schedule;
            if (turn.paint) {
                const startedAt = performance.now();
                drawHeroScene(context, width, height, state.elapsed, pointer.current, state.reduced);
                const headlinePainted = drawHeroHeadline(context, headlineLayout, nextFrame);
                // Present only the completed artwork and headline, in backing-store pixels.
                visibleContext.drawImage(frameBuffer, 0, 0);
                if (headlinePainted !== lastCanvasHeadline) {
                    setCanvasHeadline(headlinePainted);
                    lastCanvasHeadline = headlinePainted;
                }
                canvasSchedule = finishHeroCanvasPaint(now, startedAt, performance.now(), interval);
            }
        }

        function tick(now: number) {
            if (disposed || contextLost || !inViewport || document.hidden || state.paused || state.reduced) return;
            paint(now);
            animation = requestAnimationFrame(tick);
        }

        function refresh() {
            cancelAnimationFrame(animation);
            lastTime = null;
            if (disposed || contextLost || !inViewport || document.hidden) return;
            paint(performance.now(), true);
            if (!state.paused && !state.reduced) animation = requestAnimationFrame(tick);
        }

        function resize() {
            if (!canvas || !stage || !context) return;
            const bounds = stage.getBoundingClientRect();
            width = Math.max(1, bounds.width);
            height = Math.max(1, bounds.height);
            const ratio = Math.min(window.devicePixelRatio || 1, width < 600 ? 1.5 : 1.75);
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            frameBuffer.width = canvas.width;
            frameBuffer.height = canvas.height;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            visibleContext.setTransform(1, 0, 0, 1, 0, 0);
            const center = centerRef.current;
            const pretitle = pretitleRef.current;
            const title = titleRef.current;
            headlineLayout = center && pretitle && title
                ? measureHeroHeadline(context, stage, center, pretitle, title) : null;
            refresh();
        }

        function preferenceChanged() {
            state.reduced = motion.matches;
            if (state.reduced) state.elapsed = INTRO_DURATION;
            pointer.current = { x: 0, y: 0, active: false };
            touch = null;
            setReduced(state.reduced);
            refresh();
        }

        function visibilityChanged() {
            cancelAnimationFrame(animation);
            lastTime = null;
            touch = null;
            if (!document.hidden) refresh();
        }

        function viewportChanged(entries: IntersectionObserverEntry[]) {
            const entry = entries.find(item => item.target === stage);
            if (!entry || disposed || inViewport === entry.isIntersecting) return;
            inViewport = entry.isIntersecting;
            // Suspend the clock without changing the visitor's explicit playback choice.
            cancelAnimationFrame(animation);
            lastTime = null;
            touch = null;
            if (inViewport) refresh();
            else pointer.current.active = false;
        }

        function contextUnavailable(event: Event) {
            lostSurfaces.add(event.currentTarget);
            contextLost = true;
            cancelAnimationFrame(animation);
            lastTime = null;
            lastCanvasHeadline = false;
            setCanvasHeadline(false);
        }

        function contextRestored(event: Event) {
            lostSurfaces.delete(event.currentTarget);
            contextLost = lostSurfaces.size > 0;
            if (contextLost) return;
            canvasSchedule = { lastPaint: 0, readyAt: 0, yieldFrame: false };
            resize();
        }

        function pointerMoved(event: PointerEvent) {
            if (event.pointerType === "touch") {
                if (touch && Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > 12) touch = null;
                return;
            }
            // Track the latest target while paused; the frozen clock prevents drawing movement.
            if (!stage || state.reduced) return;
            const bounds = stage.getBoundingClientRect();
            pointer.current = { ...pointer.current, x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true };
        }

        function pointerLeft() {
            pointer.current.active = false;
            touch = null;
        }

        function rippleAt(event: PointerEvent) {
            if (!stage || state.paused || state.reduced) return;
            const bounds = stage.getBoundingClientRect();
            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;
            pointer.current = { ...pointer.current, ripple: { x, y, time: state.elapsed } };
        }

        function pointerPressed(event: PointerEvent) {
            if (!event.isPrimary) {
                touch = null;
                return;
            }
            if (state.paused || state.reduced
                || (event.target instanceof Element && event.target.closest("a, button"))) return;
            if (event.pointerType === "touch") {
                touch = { id: event.pointerId, x: event.clientX, y: event.clientY, started: event.timeStamp };
            } else if (event.button === 0) {
                rippleAt(event);
            }
        }

        function pointerReleased(event: PointerEvent) {
            if (touch && touch.id === event.pointerId && event.timeStamp - touch.started <= 500
                && Math.hypot(event.clientX - touch.x, event.clientY - touch.y) <= 12) rippleAt(event);
            touch = null;
        }

        state.refresh = refresh;
        const observer = new ResizeObserver(resize);
        observer.observe(stage);
        const viewportObserver = new IntersectionObserver(viewportChanged);
        viewportObserver.observe(stage);
        canvas.addEventListener("contextlost", contextUnavailable);
        canvas.addEventListener("contextrestored", contextRestored);
        frameBuffer.addEventListener("contextlost", contextUnavailable);
        frameBuffer.addEventListener("contextrestored", contextRestored);
        motion.addEventListener("change", preferenceChanged);
        document.addEventListener("visibilitychange", visibilityChanged);
        stage.addEventListener("pointermove", pointerMoved, { passive: true });
        stage.addEventListener("pointerleave", pointerLeft);
        stage.addEventListener("pointerdown", pointerPressed, { passive: true });
        stage.addEventListener("pointerup", pointerReleased, { passive: true });
        stage.addEventListener("pointercancel", pointerLeft);
        const initialFrame = requestAnimationFrame(() => {
            setInitialized(true);
            setReduced(state.reduced);
            resize();
        });
        void document.fonts.ready.then(() => {
            if (!disposed) resize();
        });

        return () => {
            disposed = true;
            cancelAnimationFrame(animation);
            cancelAnimationFrame(initialFrame);
            observer.disconnect();
            viewportObserver.disconnect();
            canvas.removeEventListener("contextlost", contextUnavailable);
            canvas.removeEventListener("contextrestored", contextRestored);
            frameBuffer.removeEventListener("contextlost", contextUnavailable);
            frameBuffer.removeEventListener("contextrestored", contextRestored);
            frameBuffer.width = frameBuffer.height = 0;
            motion.removeEventListener("change", preferenceChanged);
            document.removeEventListener("visibilitychange", visibilityChanged);
            stage.removeEventListener("pointermove", pointerMoved);
            stage.removeEventListener("pointerleave", pointerLeft);
            stage.removeEventListener("pointerdown", pointerPressed);
            stage.removeEventListener("pointerup", pointerReleased);
            stage.removeEventListener("pointercancel", pointerLeft);
            state.refresh = () => {};
        };
    }, []);

    function togglePlayback() {
        const next = !playback.current.paused;
        playback.current.paused = next;
        setPaused(next);
        playback.current.refresh();
    }

    function replay() {
        playback.current.elapsed = 0;
        playback.current.paused = false;
        pointer.current = { x: 0, y: 0, active: false };
        setPaused(false);
        playback.current.refresh();
    }

    function skipIntro() {
        playback.current.elapsed = Math.max(INTRO_DURATION, ROLE_START + 1000);
        pointer.current = { x: 0, y: 0, active: false };
        playback.current.refresh();
    }

    const intro = initialized && frame.phase !== "live";

    return (
        <section className={styles.hero} lang={locale} aria-labelledby="hero-introduction" data-phase={frame.phase} data-paused={paused} data-reduced={reduced}>
            <a className={styles["skip-link"]} href="#work">{copy.skipWork}</a>
            <header className={styles.header}>
                <Link className={styles.wordmark} href="/" aria-label={copy.home} data-deep-mode-trigger="logo" lang="en">
                    iris<span className={styles["wordmark-dot"]}>.</span>
                </Link>
                <span className={styles["edition-label"]} lang="en">Hose Rhee <span>/</span> Portfolio 03</span>
                <nav className={styles.navigation} aria-label={copy.navigation}>
                    <a href="#work">{portfolio.work}</a>
                    <a href="#about">{portfolio.about}</a>
                    <a href="#contact">{portfolio.contact}</a>
                    <Link href="/development/">{copy.process}</Link>
                </nav>
                <nav className={styles.languages} aria-label={portfolio.language}>
                    <LanguageLinks locale={locale} />
                </nav>
            </header>

            <div ref={stageRef} className={`${styles.stage}${canvasHeadline ? ` ${styles["canvas-headline"]}` : ""}`}>
                <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

                <div className={styles["intro-caption"]} aria-hidden="true" style={{ opacity: intro && frame.phase !== "reveal" ? 1 : 0 }}>
                    <span className={styles["intro-index"]} lang="en">{phaseIndexes[frame.phase]}</span>
                    <span>{phaseLabels[locale][frame.phase]}</span>
                </div>

                <div ref={centerRef} className={styles.center} style={frame.headline < 1
                    ? { opacity: frame.headline, transform: `translateY(${(1 - frame.headline) * 24}px)` }
                    : undefined}>
                    <HeroHeadline pretitleRef={pretitleRef} titleRef={titleRef} />

                    <div className={styles["role-sequence"]}>
                        <div className={styles["role-window"]} aria-hidden="true" lang="en">
                            {frame.roleLayers.map(layer => (
                                <div
                                    key={layer.role.image}
                                    className={styles["role-line"]}
                                    data-role={layer.role.image}
                                    style={{ opacity: layer.opacity, transform: `translateY(${layer.y}%)` }}
                                >
                                    <span className={styles["role-word"]}>
                                        <span className={styles["text-reserve"]}>{layer.role.text}</span>
                                        <span className={styles["typed-role"]}>{layer.text}<span className={styles.caret} style={{ opacity: layer.caretVisible ? 1 : 0 }} /></span>
                                    </span>
                                    <Image
                                        className={styles["role-icon"]}
                                        src={`/images/third-portfolio/${layer.role.image}.webp`}
                                        alt=""
                                        width={layer.role.width}
                                        height={160}
                                        loading="eager"
                                        unoptimized
                                    />
                                </div>
                            ))}
                        </div>

                        <div className={styles["caption-window"]} aria-hidden="true">
                            {frame.roleLayers.map(layer => (
                                <p
                                    key={layer.role.image}
                                    className={styles.description}
                                    style={{ opacity: layer.captionOpacity, transform: `translateY(${layer.y}%)` }}
                                >
                                    {locale === "ko" ? koreanRoleDescriptions[layer.role.image] : layer.role.description}
                                </p>
                            ))}
                        </div>
                        <p className={styles["sr-only"]}>{HERO_ROLES.map(role => locale === "ko" ? koreanRoleDescriptions[role.image] : role.description).join(" ")}</p>
                        <div className={styles["role-indicators"]} aria-hidden="true">
                            {HERO_ROLES.map((role, index) => <span key={role.image} data-active={frame.roleIndex === index} />)}
                        </div>
                    </div>
                </div>

                <div className={styles["stage-footer"]}>
                    <a className={styles["work-link"]} href="#work">{copy.viewWork}<ArrowDown size={18} aria-hidden="true" /></a>
                    <span className={styles["interaction-hint"]}>{paused ? copy.pausedHint : reduced ? copy.reducedHint : phaseLabels[locale][frame.phase]}</span>
                    {initialized && !reduced && (
                        <div className={styles.controls}>
                            {intro ? (
                                <button type="button" onClick={skipIntro} className={styles["skip-button"]}>{copy.skipIntro} <ArrowUpRight size={14} aria-hidden="true" /></button>
                            ) : (
                                <button type="button" onClick={replay} aria-label={copy.replayIntro} title={copy.replayIntro}><RotateCcw size={15} aria-hidden="true" /></button>
                            )}
                            <button type="button" onClick={togglePlayback} aria-label={paused ? copy.resumeAnimation : copy.pauseAnimation} title={paused ? copy.resumeAnimation : copy.pauseAnimation} aria-pressed={paused}>
                                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                            </button>
                        </div>
                    )}
                </div>
                <div className={styles["intro-progress"]} aria-hidden="true" style={{ transform: `scaleX(${frame.progress})`, opacity: intro ? 1 : 0 }} />
            </div>
        </section>
    );
}
