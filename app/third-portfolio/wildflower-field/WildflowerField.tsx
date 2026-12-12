"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clamp, damping, scrollProgress } from "./field-motion";
import { createFieldRenderer } from "./field-webgl";
import styles from "./WildflowerField.module.css";

const portfolio = "/third-portfolio/ko/";
const photo = "https://unsplash.com/photos/wildflowers-in-soft-focus-meadow-qCn8X_2Lwt0";

export default function WildflowerField() {
    const trackRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const pauseRef = useRef(false);
    const wakeRef = useRef<() => void>(() => {});
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const track = trackRef.current, stage = stageRef.current, canvas = canvasRef.current, trigger = triggerRef.current;
        if (!track || !stage || !canvas || !trigger) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (reduced.matches) {
            track.dataset.mode = "static";
            return;
        }
        let renderer: ReturnType<typeof createFieldRenderer>;
        try {
            renderer = createFieldRenderer(canvas, stage.clientWidth < 760);
        } catch {
            track.dataset.mode = "static";
            return;
        }
        let raf = 0, last = 0, time = 0, visible = true, stopped = false;
        let target = 0, progress = 0, x = 0, y = 0, strength = 0, tx = 0, ty = 0, ts = 0;
        let initialized = false, dirtySize = true;
        const stickyTop = () => Number.parseFloat(getComputedStyle(stage).top) || 0;
        function readScroll() {
            target = scrollProgress(track!.getBoundingClientRect().top, track!.offsetHeight, stage!.offsetHeight, stickyTop());
            wake();
        }
        function frame(now: number) {
            raf = 0;
            if (stopped || !visible || document.hidden) return;
            const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
            last = now;
            if (dirtySize) {
                renderer.resize(stage!.clientWidth, stage!.clientHeight);
                dirtySize = false;
            }
            if (!initialized) progress = target;
            progress = damping(progress, target, dt, 8.5);
            x = damping(x, tx, dt, 10);
            y = damping(y, ty, dt, 10);
            strength = damping(strength, ts, dt, 7);
            if (!pauseRef.current) time += dt;
            renderer.draw({ progress, pointerX: x, pointerY: y, pointerStrength: strength, time });
            if (!initialized) {
                track!.dataset.mode = "webgl";
                initialized = true;
            }
            stage!.style.setProperty("--field-progress", String(progress));
            const isLight = target >= 0.83;
            trigger!.dataset.light = String(isLight);
            trigger!.setAttribute("aria-label", isLight ? "Return to the flowers" : "Transform flowers into light");
            const moving = Math.abs(progress - target) + Math.abs(x - tx) + Math.abs(y - ty) + Math.abs(strength - ts) > 0.001;
            if (!pauseRef.current || moving) wake();
        }
        function wake() {
            if (!raf && !stopped && visible && !document.hidden) raf = requestAnimationFrame(frame);
        }
        function onPointer(event: PointerEvent) {
            if (event.pointerType === "touch") return;
            const rect = stage!.getBoundingClientRect();
            tx = clamp((event.clientX - rect.left) / Math.max(1, rect.width) * 2 - 1, -1, 1);
            ty = clamp(1 - (event.clientY - rect.top) / Math.max(1, rect.height) * 2, -1, 1);
            ts = 1;
            wake();
        }
        function onLeave() { ts = 0; tx = 0; ty = 0; wake(); }
        function onSize() { dirtySize = true; readScroll(); }
        function onVisibility() {
            if (document.hidden || !visible) {
                cancelAnimationFrame(raf);
                raf = 0;
                last = 0;
            } else {
                readScroll();
            }
        }
        function stop() {
            if (stopped) return;
            stopped = true;
            cancelAnimationFrame(raf);
            renderer.dispose();
        }
        function onLost(event: Event) {
            event.preventDefault();
            stop();
            track!.dataset.mode = "static";
        }
        function onMotionChange() {
            if (reduced.matches) {
                stop();
                track!.dataset.mode = "static";
            }
        }
        const size = new ResizeObserver(onSize);
        size.observe(stage);
        const observer = new IntersectionObserver(entries => {
            visible = entries[0]?.isIntersecting ?? false;
            onVisibility();
        });
        observer.observe(track);
        window.addEventListener("scroll", readScroll, { passive: true });
        window.addEventListener("resize", onSize, { passive: true });
        stage.addEventListener("pointermove", onPointer, { passive: true });
        stage.addEventListener("pointerleave", onLeave);
        document.addEventListener("visibilitychange", onVisibility);
        canvas.addEventListener("webglcontextlost", onLost);
        reduced.addEventListener("change", onMotionChange);
        wakeRef.current = wake;
        readScroll();
        return () => {
            stop();
            size.disconnect();
            observer.disconnect();
            window.removeEventListener("scroll", readScroll);
            window.removeEventListener("resize", onSize);
            stage.removeEventListener("pointermove", onPointer);
            stage.removeEventListener("pointerleave", onLeave);
            document.removeEventListener("visibilitychange", onVisibility);
            canvas.removeEventListener("webglcontextlost", onLost);
            reduced.removeEventListener("change", onMotionChange);
            wakeRef.current = () => {};
        };
    }, []);

    function toggleField() {
        const track = trackRef.current, stage = stageRef.current;
        if (!track || !stage) return;
        const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0;
        const rect = track.getBoundingClientRect();
        const p = scrollProgress(rect.top, track.offsetHeight, stage.offsetHeight, stickyTop);
        const start = window.scrollY + rect.top - stickyTop;
        const destination = p >= 0.83 ? 0 : 1;
        window.scrollTo({ top: start + (track.offsetHeight - stage.offsetHeight) * destination, behavior: "smooth" });
    }

    function toggleAmbient() {
        pauseRef.current = !pauseRef.current;
        setPaused(pauseRef.current);
        wakeRef.current();
    }

    return (
        <main ref={trackRef} className={styles.track} data-mode="loading" aria-label="Interactive wildflower field">
            <div className={styles.stage} ref={stageRef}>
                <div className={styles.poster} aria-hidden="true" />
                <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
                <div className={styles.shade} aria-hidden="true" />
                <header className={styles.header}>
                    <Link className={styles.brand} href={portfolio} prefetch={false}>IRIS</Link>
                    <nav className={styles.nav} aria-label="Portfolio">
                        <Link href={portfolio + "#work"} prefetch={false}>Work</Link>
                        <Link href={portfolio + "#about"} prefetch={false}>About</Link>
                        <Link href="/development/" prefetch={false}>Journal</Link>
                        <Link className={styles.contact} href={portfolio + "#contact"} prefetch={false}>Let&apos;s talk</Link>
                    </nav>
                </header>
                <div className={styles.copy}>
                    <h1>Grown, not built.</h1>
                    <p>Rooted in nature.<br />Built for what&apos;s next.</p>
                    <button ref={triggerRef} className={styles.seed} type="button" aria-label="Transform flowers into light" onClick={toggleField}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                    </button>
                </div>
                <div className={styles.bottom}>
                    <a className={styles.credit} href={photo} target="_blank" rel="noreferrer">Photo: Kate Laine / Unsplash</a>
                    <div className={styles.controls}>
                        <span className={styles.hint}>Scroll to wander</span>
                        <span className={styles.divider} aria-hidden="true" />
                        <button className={styles.ambient} type="button" onClick={toggleAmbient} aria-pressed={paused} aria-label={paused ? "Resume ambient motion" : "Pause ambient motion"}>
                            <svg viewBox="0 0 24 24" aria-hidden="true">{paused ? <path d="m9 5 10 7-10 7Z" /> : <path d="M9 5v14M15 5v14" />}</svg>
                        </button>
                    </div>
                </div>
                <div className={styles.progress} aria-hidden="true" />
            </div>
        </main>
    );
}
