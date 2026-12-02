"use client";

import Image from "next/image";
import { ArrowDown, Pause, Play } from "lucide-react";
import { motion, useMotionValue, type MotionValue } from "framer-motion";
import { memo, useEffect, useRef, useState } from "react";
import { drawHeroScene, type HeroPointer } from "./hero-scene";
import {
    advanceHeroTime, chooseHeroCanvasPaint, finishHeroCanvasPaint, heroFrame, HERO_ROLES, INTRO_DURATION, ROLE_START,
    type HeroCanvasSchedule, type HeroFrame,
} from "./hero-timeline";
import type { PortfolioLocale } from "./locale";
import styles from "./AiNativeHero.module.css";

const LIVE_START = Math.max(INTRO_DURATION, ROLE_START + 1000);

const heroCopy = {
    en: {
        pretitle: "A new-generation",
        title: "AI native",
        identity: "Hose Rhee — a new-generation AI native",
        skipLink: "Skip to introduction",
        pause: "Pause",
        resume: "Resume",
        pauseLabel: "Pause role animation",
        resumeLabel: "Resume role animation",
        controls: "Role animation",
        work: "Scroll to explore",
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
        pause: "일시정지",
        resume: "계속 재생",
        pauseLabel: "애니메이션 일시정지",
        resumeLabel: "애니메이션 계속 재생",
        controls: "역할 애니메이션",
        work: "스크롤로 둘러보기",
        roles: {
            publisher: { text: "퍼블리셔", description: "반응형 웹 화면 구현" },
            developer: { text: "개발자", description: "웹 애플리케이션과 개발 도구 제작" },
            partner: { text: "함께하는 파트너", description: "기획부터 구현과 검증까지 협업" },
            talent: { text: "AI와 일하는 인재", description: "초안 작성과 코드 검토에 인공지능 활용" },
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

export default function AiNativeHero({ locale = "en" }: { locale?: PortfolioLocale }) {
    const copy = heroCopy[locale];
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const identityY = useMotionValue(0);
    const playback = useRef({ elapsed: LIVE_START, paused: false, reduced: false, refresh: () => {} });
    const pointer = useRef<HeroPointer>({ x: 0, y: 0, active: false });
    const [frame, setFrame] = useState(() => heroFrame(LIVE_START));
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
        if (state.reduced) state.elapsed = LIVE_START;
        let animation = 0;
        let width = 1;
        let height = 1;
        let lastTime: number | null = null;
        let canvasSchedule: HeroCanvasSchedule = { lastPaint: 0, readyAt: 0, yieldFrame: false };
        let disposed = false;
        let lastUiFrame = heroFrame(LIVE_START);
        let canvasDirty = true;
        const initialBounds = stage.getBoundingClientRect();
        let stageVisible = initialBounds.bottom > 0 && initialBounds.top < window.innerHeight;
        let contextLost = false;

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
            if (force || !sameUiFrame(lastUiFrame, nextFrame)) {
                setFrame(nextFrame);
                lastUiFrame = nextFrame;
            }
            const interval = width < 600 ? 1000 / 30 : 1000 / 60;
            const turn = chooseHeroCanvasPaint(canvasSchedule, now, performance.now(), interval, force);
            canvasSchedule = turn.schedule;
            if (turn.paint && (force || canvasDirty)) {
                const startedAt = performance.now();
                drawHeroScene(context, width, height, state.elapsed, pointer.current, state.reduced);
                canvasSchedule = finishHeroCanvasPaint(now, startedAt, performance.now(), interval);
                canvasDirty = false;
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
            if (state.reduced) state.elapsed = LIVE_START;
            pointer.current = { x: 0, y: 0, active: false };
            setReduced(state.reduced);
            refresh();
        }

        function visibilityChanged() {
            cancelAnimationFrame(animation);
            lastTime = null;
            if (!document.hidden) refresh();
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
            if (!visible) pointer.current.active = false;
            else refresh();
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
            // Restore the original direct contact response; touch keeps native scrolling.
            if (!stage || state.reduced || event.pointerType === "touch") return;
            const bounds = stage.getBoundingClientRect();
            pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true };
            canvasDirty = true;
            if (state.paused) refresh();
        }

        function pointerLeft() {
            pointer.current.active = false;
            canvasDirty = true;
            if (state.paused) refresh();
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
            stage.removeEventListener("pointercancel", pointerLeft);
            state.refresh = () => {};
        };
    }, [identityY]);

    function togglePlayback() {
        const next = !playback.current.paused;
        playback.current.paused = next;
        setPaused(next);
        playback.current.refresh();
    }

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
            <a className={styles["skip-link"]} href="#hero-introduction">{copy.skipLink}</a>
            <div ref={stageRef} className={styles.stage}>
                <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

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
                    <a className={styles["work-link"]} href="#about">
                        {copy.work}<ArrowDown size={17} aria-hidden="true" />
                    </a>
                    {initialized && !reduced && (
                        <div className={styles.controls} role="group" aria-label={copy.controls}>
                            <button type="button" onClick={togglePlayback} aria-label={paused ? copy.resumeLabel : copy.pauseLabel} aria-pressed={paused}>
                                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                                {paused ? copy.resume : copy.pause}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
