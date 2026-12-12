"use client";

import { useEffect, useRef, useState } from "react";
import { createParticleScene } from "@/components/third-portfolio/quasar/particles";
import { captionOpacity, chapterAt, chapters, lastFrame, settleScroll } from "./score";

export function useQuasarStage() {
    const track = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const captions = useRef<(HTMLDivElement | null)[]>([]);
    const [chapter, setChapter] = useState(0);
    const [fallback, setFallback] = useState(false);
    const [reduced, setReduced] = useState(false);
    const [override, setOverride] = useState<boolean | null>(null);
    const staticMotion = override ?? reduced;
    const mode = useRef(staticMotion);
    const refresh = useRef<() => void>(() => {});

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setReduced(query.matches);
        sync();
        query.addEventListener("change", sync);
        return () => query.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        mode.current = staticMotion;
        refresh.current();
    }, [staticMotion]);

    useEffect(() => {
        const section = track.current;
        const panel = stage.current;
        const surface = canvas.current;
        if (!section || !panel || !surface) return;
        let renderer: ReturnType<typeof createParticleScene> | undefined;
        let tick = 0;
        let lastTime = 0;
        let phase = 0;
        let displayed = -1;
        let target = 0;
        let appliedFrame = -1;
        let drawnChapter = -1;
        let visible = true;
        let alive = true;
        const free = () => {
            renderer?.dispose();
            renderer = undefined;
        };
        const setup = () => {
            try {
                renderer = createParticleScene(surface);
                setFallback(false);
            } catch {
                setFallback(true);
            }
        };
        function schedule() {
            if (alive && visible && !document.hidden && !tick) tick = requestAnimationFrame(draw);
        }
        function draw(now: number) {
            tick = 0;
            const dt = lastTime ? Math.min(48, now - lastTime) : 16;
            lastTime = now;
            const still = mode.current;
            displayed = displayed < 0 || still ? target : settleScroll(displayed, target, dt);
            const frame = displayed * lastFrame;
            const current = chapterAt(frame);
            if (current !== drawnChapter) {
                setChapter(current);
                drawnChapter = current;
            }
            const scoredFrame = still ? chapters[current].settle : frame;
            if (scoredFrame !== appliedFrame) {
                captions.current.forEach((element, index) => {
                    if (!element) return;
                    const intensity = still ? Number(index === current) : captionOpacity(index, frame);
                    element.style.setProperty("--clarity", String(intensity));
                });
                panel!.style.setProperty("--journey", displayed.toFixed(5));
                appliedFrame = scoredFrame;
            }
            if (!still) phase += dt / 1000;
            if (renderer) {
                try {
                    renderer.draw(scoredFrame / lastFrame, still ? 0 : phase);
                } catch {
                    free();
                    setFallback(true);
                }
            }
            if ((renderer && !still) || displayed !== target) schedule();
        }
        function measure() {
            if (!section || !panel) return;
            const top = Number.parseFloat(getComputedStyle(panel).top) || 0;
            const available = Math.max(1, section.offsetHeight - panel.offsetHeight);
            target = Math.min(1, Math.max(0, (top - section.getBoundingClientRect().top) / available));
            schedule();
        }
        function syncVisibility() {
            if (document.hidden || !visible) {
                cancelAnimationFrame(tick);
                tick = 0;
                lastTime = 0;
            } else measure();
        }
        const lost = (event: Event) => {
            event.preventDefault();
            free();
            setFallback(true);
            schedule();
        };
        const restored = () => { setup(); measure(); };
        surface.addEventListener("webglcontextlost", lost);
        surface.addEventListener("webglcontextrestored", restored);
        setup();
        refresh.current = () => { appliedFrame = -1; measure(); };
        const resize = new ResizeObserver(measure);
        resize.observe(panel);
        resize.observe(section);
        const intersection = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncVisibility();
        });
        intersection.observe(panel);
        window.addEventListener("scroll", measure, { passive: true });
        window.addEventListener("resize", measure);
        document.addEventListener("visibilitychange", syncVisibility);
        measure();
        return () => {
            alive = false;
            refresh.current = () => {};
            intersection.disconnect();
            resize.disconnect();
            window.removeEventListener("scroll", measure);
            window.removeEventListener("resize", measure);
            document.removeEventListener("visibilitychange", syncVisibility);
            surface.removeEventListener("webglcontextlost", lost);
            surface.removeEventListener("webglcontextrestored", restored);
            cancelAnimationFrame(tick);
            free();
        };
    }, []);

    function goTo(index: number) {
        const section = track.current;
        const panel = stage.current;
        if (!section || !panel || !chapters[index]) return;
        const top = Number.parseFloat(getComputedStyle(panel).top) || 0;
        const start = window.scrollY + section.getBoundingClientRect().top - top;
        const distance = section.offsetHeight - panel.offsetHeight;
        window.scrollTo({ top: Math.max(0, start + distance * chapters[index].settle / lastFrame), behavior: staticMotion ? "instant" : "smooth" });
    }

    return { track, stage, canvas, captions, chapter, fallback, staticMotion, goTo, toggle: () => setOverride(!staticMotion) };
}
