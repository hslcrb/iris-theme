"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import type { PortfolioLocale } from "./locale";
import type { createMagicHourScene } from "./magic-hour-scene";
import { advanceWorldTime, WORLD_COPY, worldIntroductionFrame } from "./world-introduction";
import styles from "./IntoTheWorldHero.module.css";

type Scene = ReturnType<typeof createMagicHourScene>;

export default function IntoTheWorldHero({ locale }: { locale: PortfolioLocale }) {
    const stage = useRef<HTMLElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const activeLine = useRef<HTMLSpanElement>(null);
    const oldLine = useRef<HTMLSpanElement>(null);
    const lineNumber = useRef<HTMLSpanElement>(null);
    const controller = useRef<Scene | null>(null);
    const playback = useRef({ paused: false, refresh: () => {} });
    const [paused, setPaused] = useState(false);
    const l = (en: string, ko: string) => locale === "ko" ? ko : en;

    useEffect(() => {
        const el = stage.current;
        const surface = canvas.current;
        if (!el || !surface) return;
        const state = playback.current;
        const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
        let disposed = false;
        let scene: Scene | null = null;
        let sceneGeneration = 0;
        let frameId = 0;
        let elapsed = 0;
        let previousTime: number | null = null;
        let visible = el.getBoundingClientRect().bottom > 0;
        let reduced = preference.matches;
        const lines = WORLD_COPY[locale];
        const suspended = () => state.paused || reduced || !visible || document.hidden;

        function updateText() {
            const f = worldIntroductionFrame(elapsed, lines, reduced);
            if (activeLine.current) {
                activeLine.current.textContent = f.text;
                activeLine.current.style.transform = `translateY(${f.y}%)`;
                activeLine.current.style.opacity = String(f.opacity);
                activeLine.current.dataset.typing = String(f.typing);
            }
            if (oldLine.current) {
                oldLine.current.textContent = f.previous;
                oldLine.current.style.transform = `translateY(${f.previousY}%)`;
                oldLine.current.style.opacity = String(f.previousOpacity);
            }
            if (lineNumber.current) lineNumber.current.textContent = `0${f.index + 1}`;
            el!.dataset.reducedMotion = String(reduced);
        }

        function tick(time: number) {
            if (disposed || suspended()) return;
            elapsed = advanceWorldTime(elapsed, previousTime === null ? 0 : time - previousTime, false);
            previousTime = time;
            updateText();
            frameId = requestAnimationFrame(tick);
        }

        function refresh() {
            cancelAnimationFrame(frameId);
            previousTime = null;
            el!.dataset.paused = String(state.paused);
            scene?.setPaused(suspended());
            updateText();
            if (!disposed && !suspended()) frameId = requestAnimationFrame(tick);
        }

        function resize() {
            const bounds = el!.getBoundingClientRect();
            scene?.resize(bounds.width, bounds.height, Math.min(window.devicePixelRatio || 1, bounds.width < 700 ? 1.25 : 1.65));
        }

        function onScroll() {
            const bounds = el!.getBoundingClientRect();
            scene?.setProgress(reduced ? 0 : Math.min(1, Math.max(0, -bounds.top / bounds.height)));
        }

        async function startScene() {
            const generation = ++sceneGeneration;
            scene?.dispose();
            scene = null;
            controller.current = null;
            el!.dataset.scene = "loading";
            try {
                const { createMagicHourScene } = await import("./magic-hour-scene");
                if (disposed || generation !== sceneGeneration) return;
                scene = createMagicHourScene({
                    canvas: surface!, reducedMotion: reduced,
                    onReady: () => { if (!disposed && generation === sceneGeneration) el!.dataset.scene = "ready"; },
                    onError: () => { if (!disposed && generation === sceneGeneration) el!.dataset.scene = "fallback"; },
                });
                controller.current = scene;
                resize();
                onScroll();
                scene.setPaused(suspended());
            } catch {
                if (!disposed && generation === sceneGeneration) el!.dataset.scene = "fallback";
            }
        }

        function onPreference() {
            reduced = preference.matches;
            refresh();
            void startScene();
        }
        function onPointer(event: PointerEvent) {
            if (reduced || state.paused || event.pointerType === "touch") return;
            const bounds = el!.getBoundingClientRect();
            scene?.setPointer((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
        }
        function onLeave() { scene?.setPointer(0, 0); }

        const observer = new IntersectionObserver(entries => {
            visible = entries[0]?.isIntersecting ?? false;
            refresh();
        }, { threshold: 0 });
        observer.observe(el);
        const sizes = new ResizeObserver(resize);
        sizes.observe(el);
        preference.addEventListener("change", onPreference);
        document.addEventListener("visibilitychange", refresh);
        window.addEventListener("scroll", onScroll, { passive: true });
        el.addEventListener("pointermove", onPointer, { passive: true });
        el.addEventListener("pointerleave", onLeave);
        state.refresh = refresh;
        refresh();
        void startScene();
        return () => {
            disposed = true;
            sceneGeneration++;
            cancelAnimationFrame(frameId);
            observer.disconnect();
            sizes.disconnect();
            preference.removeEventListener("change", onPreference);
            document.removeEventListener("visibilitychange", refresh);
            window.removeEventListener("scroll", onScroll);
            el.removeEventListener("pointermove", onPointer);
            el.removeEventListener("pointerleave", onLeave);
            scene?.dispose();
            controller.current = null;
            state.refresh = () => {};
        };
    }, [locale]);

    function togglePlayback() {
        const next = !playback.current.paused;
        playback.current.paused = next;
        setPaused(next);
        playback.current.refresh();
    }

    return (
        <section ref={stage} className={styles.hero} aria-labelledby="world-title" data-scene="loading">
            {/* A render of the same Blender scene is the first paint and the graphics fallback. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.poster} src="/third-portfolio/world/magic-hour-poster.webp" alt="" width={1920} height={1080} fetchPriority="high" />
            <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
            <div className={styles.shade} aria-hidden="true" />

            <div className={styles.caption}>
                <span>HOSE RHEE</span><span>{l("AN ARTIST WHO BUILDS", "상상을 현실로 만드는 사람")}</span>
            </div>
            <div className={styles.content}>
                <p className={styles.eyebrow}>{l("Somewhere between imagination and reality", "상상과 현실이 만나는 곳에서")}</p>
                <h1 id="world-title" className={styles.title}>into the <em>world</em><span className={styles.period}>.</span></h1>
                <div className={styles.introduction}>
                    <p className={styles.srOnly}>{WORLD_COPY[locale].join(" ")}</p>
                    <div className={styles.lineWindow} aria-hidden="true">
                        <span ref={oldLine} className={styles.line} />
                        <span ref={activeLine} className={styles.line}>{WORLD_COPY[locale][0]}</span>
                    </div>
                </div>
                <a className={styles.explore} href="#portfolio-entry-title">
                    {l("Explore my work", "나의 세계 들여다보기")}<ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
            </div>

            <div className={styles.bottom}>
                <div className={styles.note}><span className={styles.light} aria-hidden="true" />{l("A little wonder, made real.", "작은 경이로움이, 현실이 되도록.")}</div>
                <span className={styles.chapter} aria-hidden="true"><span ref={lineNumber}>01</span><span className={styles.rule} />03</span>
                <button className={styles.pause} type="button" onClick={togglePlayback} aria-pressed={paused} aria-label={l(paused ? "Resume animation" : "Pause animation", paused ? "움직임 재생" : "움직임 멈추기")}>
                    {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
                    <span>{l(paused ? "Play" : "Pause", paused ? "재생" : "멈춤")}</span>
                </button>
            </div>
        </section>
    );
}
