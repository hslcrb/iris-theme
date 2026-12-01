"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { motion, useMotionValue, type MotionValue } from "framer-motion";
import { memo, useEffect, useRef, useState } from "react";
import { drawHeroScene, type HeroPointer } from "./hero-scene";
import {
    advanceHeroTime, chooseHeroCanvasPaint, finishHeroCanvasPaint, heroFrame, HERO_ROLES, INTRO_DURATION, ROLE_START,
    type HeroCanvasSchedule, type HeroFrame,
} from "./hero-timeline";
import type { PortfolioLocale } from "./locale";
import styles from "./AiNativeHero.module.css";

const heroCopy = {
    en: {
        pretitle: "A new-generation",
        title: "AI native",
        identity: "Hose Rhee — a new-generation AI native",
        skipLink: "Skip to introduction",
        skip: "Skip intro",
        replay: "Replay intro",
        pause: "Pause",
        resume: "Resume",
        pauseLabel: "Pause animation",
        resumeLabel: "Resume animation",
        controls: "Introduction animation",
        work: "Explore selected work",
        phases: {
            build: "A small town, before the skyline",
            restore: "Restoring Hwaseong",
            connect: "Building Suwon Station",
            ascend: "Following Flying Suwon",
            celebrate: "A city in celebration",
            reveal: "A field of possibility",
            live: "",
        },
        roles: {
            publisher: { text: "Publisher", description: "Ideas, made visible" },
            developer: { text: "Developer", description: "Systems, built with intention" },
            partner: { text: "(your) Partner", description: "Better things, made together" },
            talent: { text: "A-HumanResource", description: "Human at heart. AI at hand" },
        },
    },
    ko: {
        pretitle: "새로운 세대의",
        title: "AI 네이티브",
        identity: "호세 — 새로운 세대의 AI 네이티브",
        skipLink: "소개로 건너뛰기",
        skip: "인트로 건너뛰기",
        replay: "인트로 다시 보기",
        pause: "일시정지",
        resume: "계속 재생",
        pauseLabel: "애니메이션 일시정지",
        resumeLabel: "애니메이션 계속 재생",
        controls: "소개 애니메이션",
        work: "대표 프로젝트 보기",
        phases: {
            build: "도시가 자라기 전, 작은 마을",
            restore: "수원화성을 다시 잇다",
            connect: "수원역과 새로운 도시",
            ascend: "플라잉수원을 따라 위로",
            celebrate: "도시를 밝히는 축제",
            reveal: "가능성이 펼쳐지는 순간",
            live: "",
        },
        roles: {
            publisher: { text: "퍼블리셔", description: "아이디어를 읽히는 화면으로" },
            developer: { text: "개발자", description: "의도를 담아 작동하는 시스템으로" },
            partner: { text: "함께하는 파트너", description: "함께 생각하고 더 나은 결과로" },
            talent: { text: "AI와 일하는 인재", description: "중심에는 사람, 손에는 AI" },
        },
    },
} as const;

function typedTranslation(source: string, fullSource: string, translated: string) {
    const characters = Array.from(translated);
    const progress = Math.min(1, source.length / fullSource.length);
    return characters.slice(0, Math.ceil(progress * characters.length)).join("");
}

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

// Identity motion follows the same paused, offscreen-aware clock as the surrounding field.
const HeroHeadline = memo(function HeroHeadline({ locale, pretitle, title, opacity, y }: {
    locale: PortfolioLocale;
    pretitle: string;
    title: string;
    opacity: number;
    y: MotionValue<number>;
}) {
    const copy = heroCopy[locale];
    const complete = pretitle === "A new-generation" && title === "AI native." && opacity === 1;
    return (
        <motion.h1
            id="hero-introduction"
            className={styles.headline}
            tabIndex={-1}
            style={{ opacity, y }}
            initial={false}
        >
            <span className={styles["sr-only"]}>{copy.identity}</span>
            <span className={styles["pretitle-line"]} aria-hidden="true">
                {complete ? copy.pretitle : typedTranslation(pretitle, "A new-generation", copy.pretitle)}
            </span>
            <span className={styles["title-line"]} aria-hidden="true">
                {complete ? copy.title : typedTranslation(title, "AI native.", copy.title)}
            </span>
        </motion.h1>
    );
});

export default function AiNativeHero({ locale = "en", headerY }: {
    locale?: PortfolioLocale;
    /** Parent-owned value driven by this hero's clock; reset offscreen, hidden, and on cleanup. */
    headerY?: MotionValue<number>;
}) {
    const copy = heroCopy[locale];
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const identityY = useMotionValue(0);
    const playback = useRef({ elapsed: 0, paused: false, reduced: false, refresh: () => {} });
    const pointer = useRef<HeroPointer>({ x: 0, y: 0, active: false });
    const [frame, setFrame] = useState(() => heroFrame(0, true));
    const [initialized, setInitialized] = useState(false);
    const [paused, setPaused] = useState(false);
    const [reduced, setReduced] = useState(false);
    const [inView, setInView] = useState(true);

    useEffect(() => {
        const canvas = canvasRef.current;
        const stage = stageRef.current;
        if (!canvas || !stage) return;
        const availableContext = canvas.getContext("2d", { alpha: false });
        if (!availableContext) return;
        const context: CanvasRenderingContext2D = availableContext;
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
        const initialBounds = stage.getBoundingClientRect();
        let stageVisible = initialBounds.bottom > 0 && initialBounds.top < window.innerHeight;
        let contextLost = false;
        let touch: { id: number; x: number; y: number; started: number } | null = null;

        function paint(now: number, force = false) {
            if (disposed || contextLost || document.hidden || !stageVisible) return;
            if (lastTime !== null) {
                state.elapsed = advanceHeroTime(state.elapsed, now - lastTime, state.paused || state.reduced);
            }
            lastTime = now;
            // Text movement follows RAF even when a compact canvas uses a lower draw budget.
            const nextFrame = heroFrame(state.elapsed, state.reduced);
            identityY.set(nextFrame.phase === "live" && !state.reduced
                ? Math.sin((state.elapsed - INTRO_DURATION) / 6000 * Math.PI * 2) * 2
                : (1 - nextFrame.headline) * 24);
            headerY?.set(state.reduced ? 0 : Math.sin(state.elapsed / 6000 * Math.PI * 2) * 0.5);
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
                canvasSchedule = finishHeroCanvasPaint(now, startedAt, performance.now(), interval);
            }
        }

        function tick(now: number) {
            if (disposed || contextLost || document.hidden || !stageVisible || state.paused || state.reduced) return;
            paint(now);
            animation = requestAnimationFrame(tick);
        }

        function refresh() {
            cancelAnimationFrame(animation);
            lastTime = null;
            if (disposed || contextLost || document.hidden || !stageVisible) return;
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
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            refresh();
        }

        function preferenceChanged() {
            state.reduced = motion.matches;
            if (state.reduced) {
                state.elapsed = INTRO_DURATION;
                headerY?.set(0);
            }
            pointer.current = { x: 0, y: 0, active: false };
            touch = null;
            setReduced(state.reduced);
            refresh();
        }

        function visibilityChanged() {
            cancelAnimationFrame(animation);
            lastTime = null;
            touch = null;
            if (document.hidden) headerY?.set(0);
            else refresh();
        }

        function intersectionChanged(entries: IntersectionObserverEntry[]) {
            const entry = entries.find(item => item.target === stage);
            if (!entry || disposed) return;
            const visible = entry.isIntersecting && entry.intersectionRect.height > 0;
            if (visible === stageVisible) return;
            stageVisible = visible;
            setInView(visible);
            cancelAnimationFrame(animation);
            lastTime = null;
            touch = null;
            if (!visible) {
                pointer.current.active = false;
                headerY?.set(0);
            } else refresh();
        }

        function contextUnavailable() {
            contextLost = true;
            cancelAnimationFrame(animation);
            lastTime = null;
        }

        function contextRestored() {
            contextLost = false;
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
        const intersection = new IntersectionObserver(intersectionChanged, { threshold: 0 });
        intersection.observe(stage);
        canvas.addEventListener("contextlost", contextUnavailable);
        canvas.addEventListener("contextrestored", contextRestored);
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
            setInView(stageVisible);
            resize();
        });

        return () => {
            disposed = true;
            cancelAnimationFrame(animation);
            cancelAnimationFrame(initialFrame);
            observer.disconnect();
            intersection.disconnect();
            canvas.removeEventListener("contextlost", contextUnavailable);
            canvas.removeEventListener("contextrestored", contextRestored);
            motion.removeEventListener("change", preferenceChanged);
            document.removeEventListener("visibilitychange", visibilityChanged);
            stage.removeEventListener("pointermove", pointerMoved);
            stage.removeEventListener("pointerleave", pointerLeft);
            stage.removeEventListener("pointerdown", pointerPressed);
            stage.removeEventListener("pointerup", pointerReleased);
            stage.removeEventListener("pointercancel", pointerLeft);
            state.refresh = () => {};
            headerY?.set(0);
        };
    }, [headerY, identityY]);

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
        <section
            id="introduction"
            className={styles.hero}
            lang={locale}
            aria-labelledby="hero-introduction"
            data-phase={frame.phase}
            data-paused={paused}
            data-reduced={reduced}
            data-in-view={inView}
        >
            <a className={styles["skip-link"]} href="#hero-introduction" onClick={skipIntro}>{copy.skipLink}</a>
            <div ref={stageRef} className={styles.stage}>
                <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

                {intro && frame.phase !== "reveal" && (
                    <p className={styles["intro-caption"]} aria-hidden="true">{copy.phases[frame.phase]}</p>
                )}

                <div className={styles.center}>
                    <HeroHeadline locale={locale} pretitle={frame.pretitle} title={frame.title} opacity={frame.headline} y={identityY} />

                    <div className={styles["role-sequence"]}>
                        <div className={styles["role-window"]} aria-hidden="true">
                            {frame.roleLayers.map(layer => (
                                <div
                                    key={layer.role.image}
                                    className={styles["role-line"]}
                                    data-role={layer.role.image}
                                    style={{ opacity: layer.opacity, transform: `translateY(${layer.y}%)` }}
                                >
                                    <span className={styles["role-word"]}>
                                        <span className={styles["text-reserve"]}>{copy.roles[layer.role.image].text}</span>
                                        <span className={styles["typed-role"]}>
                                            {typedTranslation(layer.text, layer.role.text, copy.roles[layer.role.image].text)}
                                            <span className={styles.caret} style={{ opacity: layer.caretVisible ? 1 : 0 }} />
                                        </span>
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
                                    {copy.roles[layer.role.image].description}
                                </p>
                            ))}
                        </div>
                        <p className={styles["sr-only"]}>{HERO_ROLES.map(role => `${copy.roles[role.image].text}. ${copy.roles[role.image].description}.`).join(" ")}</p>
                    </div>
                </div>

                <div className={styles["stage-footer"]}>
                    <a className={styles["work-link"]} href="#work" onClick={skipIntro}>
                        {copy.work}<ArrowDown size={17} aria-hidden="true" />
                    </a>
                    {initialized && !reduced && (
                        <div className={styles.controls} role="group" aria-label={copy.controls}>
                            {intro ? (
                                <button type="button" onClick={skipIntro}>{copy.skip}<ArrowRight size={15} aria-hidden="true" /></button>
                            ) : (
                                <button type="button" onClick={replay}><RotateCcw size={15} aria-hidden="true" />{copy.replay}</button>
                            )}
                            <button type="button" onClick={togglePlayback} aria-label={paused ? copy.resumeLabel : copy.pauseLabel} aria-pressed={paused}>
                                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                                {paused ? copy.resume : copy.pause}
                            </button>
                        </div>
                    )}
                </div>
                <div className={styles["intro-progress"]} aria-hidden="true" style={{ transform: `scaleX(${frame.progress})`, opacity: intro ? 1 : 0 }} />
            </div>
        </section>
    );
}
