"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { drawHeroScene, type HeroPointer } from "./hero-scene";
import { advanceHeroTime, heroFrame, HERO_ROLES, INTRO_DURATION, ROLE_START } from "./hero-timeline";
import styles from "./AiNativeHero.module.css";

const phaseLabels = {
    build: "A world takes shape.",
    connect: "Intelligence comes alive.",
    collapse: "Everything becomes possibility.",
    reveal: "And then, a new perspective.",
    live: "Move a little. Make a difference.",
};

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
        for (const role of HERO_ROLES) {
            const image = new window.Image();
            image.src = `/images/third-portfolio/${role.image}.webp`;
        }
        const state = playback.current;
        state.reduced = motion.matches;
        let animation = 0;
        let width = 1;
        let height = 1;
        let lastTime: number | null = null;
        let lastPaint = 0;
        let disposed = false;

        function paint(now: number, force = false) {
            if (disposed || !context) return;
            if (lastTime !== null) {
                state.elapsed = advanceHeroTime(state.elapsed, now - lastTime, state.paused || state.reduced);
            }
            lastTime = now;
            const interval = width < 600 ? 1000 / 24 : 1000 / 30;
            if (force || now - lastPaint >= interval) {
                drawHeroScene(context, width, height, state.elapsed, pointer.current, state.reduced);
                setFrame(heroFrame(state.elapsed, state.reduced));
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
            setReduced(state.reduced);
            refresh();
        }

        function visibilityChanged() {
            cancelAnimationFrame(animation);
            lastTime = null;
            if (!document.hidden) refresh();
        }

        function pointerMoved(event: PointerEvent) {
            if (!stage || event.pointerType === "touch") return;
            const bounds = stage.getBoundingClientRect();
            pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true };
        }

        function pointerLeft() {
            pointer.current.active = false;
        }

        state.refresh = refresh;
        const observer = new ResizeObserver(resize);
        observer.observe(stage);
        motion.addEventListener("change", preferenceChanged);
        document.addEventListener("visibilitychange", visibilityChanged);
        stage.addEventListener("pointermove", pointerMoved, { passive: true });
        stage.addEventListener("pointerleave", pointerLeft);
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
        setPaused(false);
        playback.current.refresh();
    }

    function skipIntro() {
        playback.current.elapsed = ROLE_START + 1400;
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
                    <span className={styles["intro-index"]}>{frame.phase === "build" ? "01 / CONSTRUCT" : frame.phase === "connect" ? "02 / CONNECT" : "03 / REIMAGINE"}</span>
                    <span>{phaseLabels[frame.phase]}</span>
                </div>

                <div className={styles.center} style={{ opacity: frame.headline, transform: `translateY(${(1 - frame.headline) * 24}px)` }}>
                    <h1 id="hero-introduction" className={styles.headline} tabIndex={-1}>
                        <span className={styles["sr-only"]}>Hose Rhee. A new-generation AI native. Publisher, Developer, your Partner, A-HumanResource.</span>
                        <span className={styles["pretitle-line"]} aria-hidden="true">
                            <span className={styles["text-reserve"]}>A new-generation</span>
                            <span className={styles["typed-line"]}>{frame.pretitle}</span>
                        </span>
                        <span className={styles["title-line"]} aria-hidden="true">
                            <span className={styles["text-reserve"]}>AI native.</span>
                            <span className={styles["typed-line"]}>{frame.title}</span>
                        </span>
                    </h1>

                    <div className={styles["role-window"]} aria-hidden="true">
                        <div
                            className={styles["role-line"]}
                            data-role={frame.role.image}
                            style={{ opacity: frame.roleOpacity, transform: `translateY(${frame.roleY}px)` }}
                        >
                            <span className={styles["role-word"]}>
                                <span className={styles["text-reserve"]}>{frame.role.text}</span>
                                <span className={styles["typed-role"]}>{frame.text}<span className={styles.caret} style={{ opacity: frame.caretVisible ? 1 : 0 }} /></span>
                            </span>
                            <Image
                                className={styles["role-icon"]}
                                src={`/images/third-portfolio/${frame.role.image}.webp`}
                                alt=""
                                width={frame.role.width}
                                height={160}
                                unoptimized
                            />
                        </div>
                    </div>

                    <p className={styles.description} style={{ opacity: frame.captionOpacity }}>{frame.role.description}</p>
                    <div className={styles["role-indicators"]} aria-hidden="true">
                        {[0, 1, 2, 3].map(index => <span key={index} data-active={frame.roleIndex === index} />)}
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
