"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { drawHeroScene, type HeroPointer } from "./hero-scene";
import { advanceHeroTime, heroFrame, HERO_ROLES, INTRO_DURATION, ROLE_START, type HeroFrame } from "./hero-timeline";
import styles from "./AiNativeHero.module.css";

const phaseLabels = {
    build: "Every possibility begins somewhere.",
    restore: "The past finds a future.",
    connect: "A city builds what comes next.",
    ascend: "A different point of view.",
    celebrate: "Possibility, in every direction.",
    reveal: "And then, a new perspective.",
    live: "Move a little. Leave a ripple.",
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

export default function AiNativeHero() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stageRef = useRef<HTMLElement>(null);
    const playback = useRef({ elapsed: 0, paused: false, reduced: false, refresh: () => {} });
    const pointer = useRef<HeroPointer>({ x: 0, y: 0, active: false });
    const [frame, setFrame] = useState(() => heroFrame(0, true));
    const [initialized, setInitialized] = useState(false);
    const [paused, setPaused] = useState(false);
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const stage = stageRef.current;
        if (!canvas || !stage) return;
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const state = playback.current;
        state.reduced = motion.matches;
        if (state.reduced) state.elapsed = INTRO_DURATION;
        let animation = 0;
        let width = 1;
        let height = 1;
        let lastTime: number | null = null;
        let lastPaint = 0;
        let disposed = false;
        let lastUiFrame = heroFrame(0, true);
        let touch: { id: number; x: number; y: number; started: number } | null = null;

        function paint(now: number, force = false) {
            if (disposed || !context) return;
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
            if (force || now - lastPaint >= interval - 0.5) {
                drawHeroScene(context, width, height, state.elapsed, pointer.current, state.reduced);
                lastPaint = now;
            }
        }

        function tick(now: number) {
            if (disposed || document.hidden || state.paused || state.reduced) return;
            paint(now);
            animation = requestAnimationFrame(tick);
        }

        function refresh() {
            cancelAnimationFrame(animation);
            lastTime = null;
            if (disposed || document.hidden) return;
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

        return () => {
            disposed = true;
            cancelAnimationFrame(animation);
            cancelAnimationFrame(initialFrame);
            observer.disconnect();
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
        <main className={styles.hero} lang="en" data-phase={frame.phase} data-paused={paused} data-reduced={reduced}>
            <a className={styles["skip-link"]} href="#hero-introduction" onClick={skipIntro}>Skip to introduction</a>
            <header className={styles.header}>
                <Link className={styles.wordmark} href="/" aria-label="IRIS home" data-deep-mode-trigger="logo">
                    iris<span className={styles["wordmark-dot"]}>.</span>
                </Link>
                <span className={styles["edition-label"]}>Hose Rhee <span>/</span> Portfolio 03</span>
                <nav className={styles.navigation} aria-label="Portfolio navigation">
                    <Link href="/development/" className={styles["journal-link"]}>The process</Link>
                    <a href="https://www.rheehose.com/" className={styles["contact-link"]}>
                        Let’s connect <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                </nav>
            </header>

            <section ref={stageRef} className={styles.stage} aria-labelledby="hero-introduction">
                <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

                <div className={styles["intro-caption"]} aria-hidden="true" style={{ opacity: intro && frame.phase !== "reveal" ? 1 : 0 }}>
                    <span className={styles["intro-index"]}>{phaseIndexes[frame.phase]}</span>
                    <span>{phaseLabels[frame.phase]}</span>
                </div>

                <div className={styles.center} style={frame.headline < 1
                    ? { opacity: frame.headline, transform: `translateY(${(1 - frame.headline) * 24}px)` }
                    : undefined}>
                    <h1 id="hero-introduction" className={styles.headline} tabIndex={-1}>
                        <span className={styles["sr-only"]}>Hose Rhee. A new-generation AI native. Publisher, Developer, your Partner, A-HumanResource.</span>
                        <span className={styles["pretitle-line"]} aria-hidden="true">
                            {frame.pretitle !== "A new-generation" && <span className={styles["text-reserve"]}>A new-generation</span>}
                            <span className={styles["typed-line"]}>{frame.pretitle}</span>
                        </span>
                        <span className={styles["title-line"]} aria-hidden="true">
                            {frame.title !== "AI native." && <span className={styles["text-reserve"]}>AI native.</span>}
                            <span className={styles["typed-line"]}>{frame.title}</span>
                        </span>
                    </h1>

                    <div className={styles["role-window"]} aria-hidden="true">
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
                                {layer.role.description}
                            </p>
                        ))}
                    </div>
                    <p className={styles["sr-only"]}>{HERO_ROLES.map(role => role.description).join(" ")}</p>
                    <div className={styles["role-indicators"]} aria-hidden="true">
                        {HERO_ROLES.map((role, index) => <span key={role.image} data-active={frame.roleIndex === index} />)}
                    </div>
                </div>

                <div className={styles["stage-footer"]}>
                    <p className={styles.signature}>Independent mind.<br />Infinite possibility.</p>
                    <span className={styles["interaction-hint"]}>{reduced ? "A world of possibility." : phaseLabels[frame.phase]}</span>
                    {initialized && !reduced && (
                        <div className={styles.controls}>
                            {intro ? (
                                <button type="button" onClick={skipIntro} className={styles["skip-button"]}>Skip intro <ArrowUpRight size={14} aria-hidden="true" /></button>
                            ) : (
                                <button type="button" onClick={replay} aria-label="Replay intro" title="Replay intro"><RotateCcw size={15} aria-hidden="true" /></button>
                            )}
                            <button type="button" onClick={togglePlayback} aria-label={paused ? "Resume animation" : "Pause animation"} title={paused ? "Resume animation" : "Pause animation"} aria-pressed={paused}>
                                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                            </button>
                        </div>
                    )}
                </div>
                <div className={styles["intro-progress"]} aria-hidden="true" style={{ transform: `scaleX(${frame.progress})`, opacity: intro ? 1 : 0 }} />
            </section>
        </main>
    );
}
