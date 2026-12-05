"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { places, photoBackground } from "./gallery-data";
import { placeAt, placeProgress, scrollProgress } from "./gallery-motion";
import type { GalleryRenderer } from "./gallery-webgl";
import styles from "./CoastalGallery.module.css";

type Mode = "loading" | "webgl" | "static";

export default function CoastalGallery() {
    const track = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const bar = useRef<HTMLSpanElement>(null);
    const engine = useRef<GalleryRenderer | null>(null);
    const current = useRef(-1);
    const [index, setIndex] = useState(-1);
    const [mode, setMode] = useState<Mode>("loading");

    function jump(next: number) {
        const outer = track.current, viewport = stage.current;
        if (!outer || !viewport) return;
        const inset = parseFloat(getComputedStyle(viewport).top) || 0;
        const progress = next < 0 ? 0 : placeProgress(next);
        const top = outer.getBoundingClientRect().top + window.scrollY - inset
            + progress * Math.max(0, outer.offsetHeight - viewport.offsetHeight);
        window.scrollTo({ top, behavior: "instant" });
    }

    useEffect(() => {
        const outer = track.current, viewport = stage.current, surface = canvas.current;
        if (!outer || !viewport || !surface) return;
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        let alive = true, frame = 0, generation = 0, lost = false;
        let px = 0, py = 0;
        function paint() {
            frame = 0;
            if (!alive || document.hidden || media.matches || lost) return;
            const inset = parseFloat(getComputedStyle(viewport!).top) || 0;
            const progress = scrollProgress(inset - outer!.getBoundingClientRect().top, outer!.offsetHeight, viewport!.offsetHeight);
            const next = placeAt(progress);
            if (next !== current.current) { current.current = next; setIndex(next); }
            if (bar.current) bar.current.style.transform = "scaleX(" + progress + ")";
            engine.current?.draw(progress, viewport!.clientWidth, viewport!.clientHeight, px, py);
        }
        function schedule() {
            if (alive && !frame) frame = requestAnimationFrame(paint);
        }
        async function configure() {
            const token = ++generation;
            engine.current?.dispose();
            engine.current = null;
            lost = false;
            if (media.matches) { setMode("static"); return; }
            try {
                const { createGalleryRenderer } = await import("./gallery-webgl");
                if (!alive || token !== generation) return;
                engine.current = createGalleryRenderer(surface!, schedule);
                setMode("webgl");
                schedule();
            } catch {
                if (alive && token === generation) setMode("static");
            }
        }
        function pointerMove(event: PointerEvent) {
            if (event.pointerType !== "mouse" || media.matches) return;
            const rect = surface!.getBoundingClientRect();
            px = (event.clientX - rect.left) / Math.max(1, rect.width) * 2 - 1;
            py = 1 - (event.clientY - rect.top) / Math.max(1, rect.height) * 2;
            schedule();
        }
        function pointerLeave() { px = 0; py = 0; schedule(); }
        function contextLost(event: Event) {
            event.preventDefault();
            lost = true;
            setMode("static");
        }
        function contextRestored() {
            if (media.matches || !engine.current) return;
            lost = false;
            setMode("webgl");
            schedule();
        }
        function reconfigure() { void configure(); }
        const observer = new ResizeObserver(schedule);
        observer.observe(viewport);
        observer.observe(outer);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        document.addEventListener("visibilitychange", schedule);
        surface.addEventListener("pointermove", pointerMove, { passive: true });
        surface.addEventListener("pointerleave", pointerLeave);
        surface.addEventListener("webglcontextlost", contextLost);
        surface.addEventListener("webglcontextrestored", contextRestored);
        media.addEventListener("change", reconfigure);
        // Defer initialization until after mount; no time-driven scene playback.
        const initial = requestAnimationFrame(reconfigure);
        return () => {
            alive = false; generation++;
            cancelAnimationFrame(initial); cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            document.removeEventListener("visibilitychange", schedule);
            surface.removeEventListener("pointermove", pointerMove);
            surface.removeEventListener("pointerleave", pointerLeave);
            surface.removeEventListener("webglcontextlost", contextLost);
            surface.removeEventListener("webglcontextrestored", contextRestored);
            media.removeEventListener("change", reconfigure);
            engine.current?.dispose(); engine.current = null;
        };
    }, []);

    const place = places[Math.max(0, index)];
    return (
        <main ref={track} className={styles.track} data-mode={mode} aria-label="IRIS coastal photographic gallery">
            <div ref={stage} className={styles.stage}>
                <div className={styles.poster} style={{ backgroundImage: photoBackground(place, true) }} aria-hidden="true" />
                <canvas ref={canvas} className={styles.canvas} aria-hidden="true"
                    onClick={event => {
                        const rect = event.currentTarget.getBoundingClientRect();
                        const next = engine.current?.pick((event.clientX - rect.left) / Math.max(1, rect.width) * 2 - 1, 1 - (event.clientY - rect.top) / Math.max(1, rect.height) * 2);
                        if (next != null) jump(next);
                    }} />
                <div className={styles.shade} aria-hidden="true" />
                <header className={styles.header}>
                    <Link href="/third-portfolio/ko/" prefetch={false}>IRIS &amp; Coast</Link>
                    <span>Spatial archive / 01—05</span>
                </header>
                <div className={styles.editorial}>
                    <p className={styles.eyebrow}>{index < 0 ? "A gallery in motion" : "0" + (index + 1) + " / 0" + places.length}</p>
                    <h1>{index < 0 ? "Across the coast." : place.title}</h1>
                    <p className={styles.country}>{index < 0 ? "Five places. One continuous space." : place.country}</p>
                    <p className={styles.caption}>{index < 0 ? "Scroll to move through the gallery. Stop anywhere, or choose a place." : place.line}</p>
                    {index >= 0 && <a className={styles.credit} href={place.source} target="_blank" rel="noreferrer">Photo by {place.artist} ↗</a>}
                </div>
                <nav className={styles.navigation} aria-label="Gallery destinations">
                    <button type="button" onClick={() => jump(-1)} aria-label="Overview" aria-current={index < 0 ? "step" : undefined}>00 <span>Overview</span></button>
                    {places.map((p, i) => <button key={p.title} type="button" onClick={() => jump(i)} aria-label={p.title} aria-current={index === i ? "step" : undefined}>0{i + 1} <span>{p.title}</span></button>)}
                </nav>
                <div className={styles.scrollHint} aria-hidden="true"><span>SCROLL TO EXPLORE</span><div className={styles.progress}><span ref={bar} /></div><span>↓</span></div>
            </div>
            <section className={styles.staticGallery} aria-label="Coastal photographs">
                {places.map(p => <article key={p.title}>
                    <div className={styles.staticPhoto} style={{ backgroundImage: photoBackground(p, true) }} role="img" aria-label={p.title + ", " + p.country} />
                    <h2>{p.title}</h2><p>{p.country} · {p.line}</p>
                    <a href={p.source} target="_blank" rel="noreferrer">Photo by {p.artist} ↗</a>
                </article>)}
            </section>
            <noscript><p className={styles.noScript}>JavaScript is disabled. The destinations and photo credits are available in the <a href="#coast-photo-sources">source list</a>.</p><div id="coast-photo-sources" className={styles.noScript}>{places.map(p => <p key={p.title}><a href={p.source}>{p.title} · {p.artist}</a></p>)}</div></noscript>
        </main>
    );
}
