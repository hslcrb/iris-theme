"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, ArrowDown } from "lucide-react";
import type { PortfolioLocale } from "./locale";
import type { createSeasonsScene } from "./seasons-scene";
import { approachJourney, JOURNEY_COPY, journeyCopyFrame, journeyProgress } from "./seasons-journey";
import styles from "./SeasonsJourney.module.css";

type Scene = ReturnType<typeof createSeasonsScene>;

export default function SeasonsJourney({ locale }: { locale: PortfolioLocale }) {
    const track = useRef<HTMLElement>(null);
    const frame = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const cards = useRef<(HTMLDivElement | null)[]>([]);
    const playback = useRef({ paused: false, refresh: () => {} });
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const root = track.current;
        const viewport = frame.current;
        const surface = canvas.current;
        if (!root || !viewport || !surface) return;
        const state = playback.current;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        const appearance = matchMedia("(prefers-color-scheme: dark)");
        let reduced = motion.matches;
        let disposed = false;
        let scene: Scene | null = null;
        let generation = 0;
        let raf = 0;
        let lastTime = 0;
        let target = 0;
        let progress = 0;
        let visible = true;

        const dark = () => appearance.matches || document.documentElement.dataset.colorMode === "deep";
        const suspended = () => state.paused || document.hidden || !visible;

        function paintCopy() {
            cards.current.forEach((card, index) => {
                if (!card) return;
                const result = journeyCopyFrame(progress, index, reduced);
                card.style.opacity = String(result.opacity);
                card.style.transform = `translate3d(0, ${result.y}px, 0)`;
                card.style.visibility = result.active ? "visible" : "hidden";
            });
            viewport!.style.setProperty("--journey-progress", String(progress));
            viewport!.dataset.progress = progress.toFixed(3);
            viewport!.dataset.reducedMotion = String(reduced);
        }

        function tick(time: number) {
            raf = 0;
            if (disposed || suspended()) return;
            progress = approachJourney(progress, target, lastTime ? time - lastTime : 16, reduced);
            lastTime = time;
            paintCopy();
            scene?.setProgress(progress);
            if (Math.abs(progress - target) > .00005) raf = requestAnimationFrame(tick);
        }

        function refresh() {
            cancelAnimationFrame(raf);
            raf = 0;
            lastTime = 0;
            viewport!.dataset.paused = String(state.paused);
            scene?.setPaused(suspended());
            if (!suspended() && !disposed) raf = requestAnimationFrame(tick);
        }

        function readScroll() {
            const bounds = root!.getBoundingClientRect();
            target = journeyProgress(bounds.top, bounds.height, viewport!.clientHeight);
            refresh();
        }

        function resize() {
            const bounds = viewport!.getBoundingClientRect();
            scene?.resize(bounds.width, bounds.height, Math.min(devicePixelRatio || 1, bounds.width < 700 ? 1.25 : 1.5));
            readScroll();
        }

        function theme() {
            viewport!.dataset.appearance = dark() ? "night" : "day";
            scene?.setTheme(dark());
        }

        async function load() {
            const token = ++generation;
            scene?.dispose();
            scene = null;
            viewport!.dataset.scene = "loading";
            try {
                const { createSeasonsScene } = await import("./seasons-scene");
                if (disposed || token !== generation) return;
                scene = createSeasonsScene({
                    canvas: surface!, reducedMotion: reduced, darkMode: dark(),
                    onReady: () => { if (!disposed && token === generation) viewport!.dataset.scene = "ready"; },
                    onError: () => { if (!disposed && token === generation) viewport!.dataset.scene = "fallback"; },
                });
                resize();
                scene.setProgress(progress);
                scene.setPaused(suspended());
            } catch {
                if (!disposed && token === generation) viewport!.dataset.scene = "fallback";
            }
        }

        function onMotion() { reduced = motion.matches; refresh(); void load(); }
        function pointer(event: PointerEvent) {
            if (reduced || state.paused || event.pointerType === "touch") return;
            const bounds = viewport!.getBoundingClientRect();
            scene?.setPointer((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
        }
        function leave() { scene?.setPointer(0, 0); }

        const intersection = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? false; refresh(); });
        const sizes = new ResizeObserver(resize);
        const colors = new MutationObserver(theme);
        intersection.observe(root);
        sizes.observe(viewport);
        colors.observe(document.documentElement, { attributes: true, attributeFilter: ["data-color-mode"] });
        appearance.addEventListener("change", theme);
        motion.addEventListener("change", onMotion);
        document.addEventListener("visibilitychange", refresh);
        window.addEventListener("scroll", readScroll, { passive: true });
        viewport.addEventListener("pointermove", pointer, { passive: true });
        viewport.addEventListener("pointerleave", leave);
        state.refresh = refresh;
        theme();
        readScroll();
        progress = target;
        paintCopy();
        void load();
        return () => {
            disposed = true;
            generation++;
            cancelAnimationFrame(raf);
            intersection.disconnect();
            sizes.disconnect();
            colors.disconnect();
            appearance.removeEventListener("change", theme);
            motion.removeEventListener("change", onMotion);
            document.removeEventListener("visibilitychange", refresh);
            window.removeEventListener("scroll", readScroll);
            viewport.removeEventListener("pointermove", pointer);
            viewport.removeEventListener("pointerleave", leave);
            scene?.dispose();
            state.refresh = () => {};
        };
    }, []);

    function toggle() {
        playback.current.paused = !playback.current.paused;
        setPaused(playback.current.paused);
        playback.current.refresh();
    }

    return (
        <section id="seasons-world" ref={track} className={styles.track} aria-label={locale === "ko" ? "사계절을 지나는 3D 풍경" : "A journey through four seasons"}>
            <div ref={frame} className={styles.frame} data-scene="loading" data-appearance="day">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.poster} src="/third-portfolio/seasons/winter-poster.webp" width={1920} height={1080} alt="" fetchPriority="high" />
                <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
                <div className={styles.shade} aria-hidden="true" />
                <a className={styles.skipWork} href="#selected-work">{locale === "ko" ? "작업 바로 보기" : "Skip to selected work"}</a>
                <div className={styles.copyLayer}>
                    {JOURNEY_COPY.map((copy, index) => (
                        <div key={index} ref={el => { cards.current[index] = el; }} className={`${styles.copy} ${index === 0 || index === 4 ? styles.center : styles.side}`} style={{ opacity: index === 0 ? 1 : 0, visibility: index === 0 ? "visible" : "hidden" }}>
                            {index === 0 ? <h1>{copy.title}</h1> : <h2>{copy.title}</h2>}
                            <p>{copy.body}</p>
                        </div>
                    ))}
                </div>
                <div className={styles.bottom}>
                    <span className={styles.scrollMark} aria-hidden="true"><ArrowDown size={16} strokeWidth={1} /></span>
                    <div className={styles.progress} aria-hidden="true"><span /></div>
                    <button className={styles.pause} onClick={toggle} aria-pressed={paused} aria-label={locale === "ko" ? paused ? "움직임 재생" : "움직임 멈추기" : paused ? "Resume animation" : "Pause animation"}>
                        {paused ? <Play size={14} strokeWidth={1.4} /> : <Pause size={14} strokeWidth={1.4} />}
                    </button>
                </div>
            </div>
        </section>
    );
}
