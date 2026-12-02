"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent } from "react";
import { portfolioTools } from "./tool-catalog";
import type { PortfolioLocale } from "./locale";
import { GlassTiles, type GlassSlidingRows, type GlassTilesPalette } from "@/components/ui/glass-tiles";
import "./glass-tiles-demo.css";

const palettes: Record<string, GlassTilesPalette> = {
    violet: { glow: "#c25cff", deep: "#3a1a8a", ground: "#000000" },
    ice: { glow: "#7fd8ff", deep: "#12406b", ground: "#000000" },
    ember: { glow: "#ff8a3d", deep: "#6b2410", ground: "#000000" },
};

const rowLength = portfolioTools.length / 4;
const toolRows = Array.from({ length: 4 }, (_, row) => portfolioTools.slice(row * rowLength, (row + 1) * rowLength));
const toolRowColors = toolRows.map(tools => tools.map(tool => tool.color));
const rowSpeeds = [22, -26, 20, -24];
const initialOffsets = [0, 1.25, 3.5, 4.75];
const wrap = (value: number) => ((value % rowLength) + rowLength) % rowLength;

type RowGesture = {
    pointer: number;
    x: number;
    y: number;
    offset: number;
    dragging: boolean;
};

export default function Demo({ variant = "violet", locale = "en" }: { variant?: string; locale?: PortfolioLocale }) {
    const section = useRef<HTMLElement>(null);
    const tracks = useRef<(HTMLDivElement | null)[]>([]);
    const offsets = useRef([...initialOffsets]);
    const pitch = useRef(0);
    const focused = useRef([false, false, false, false]);
    const gestures = useRef<(RowGesture | null)[]>([null, null, null, null]);
    const reduced = useRef(false);
    const redraw = useRef<(() => void) | null>(null);
    const pathname = usePathname();

    const paint = useCallback(() => {
        tracks.current.forEach((track, row) => {
            if (!track) return;
            track.style.transform = `translate3d(${-pitch.current * (rowLength + offsets.current[row])}px, 0, 0)`;
        });
    }, []);

    const advance = useCallback((seconds: number) => {
        if (pitch.current === 0) return;
        for (let row = 0; row < 4; row += 1) {
            if (focused.current[row] || gestures.current[row] || reduced.current) continue;
            offsets.current[row] = wrap(offsets.current[row] + rowSpeeds[row] * seconds / pitch.current);
        }
        paint();
    }, [paint]);

    const slidingRows = useMemo<GlassSlidingRows>(() => ({
        offsets,
        paletteRows: toolRowColors,
        advance,
        connect: frame => { redraw.current = frame; },
    }), [advance]);

    useEffect(() => {
        const element = section.current;
        if (!element) return;
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        const resize = () => {
            const width = element.clientWidth;
            pitch.current = width / (width < 640 ? 4 : 8);
            element.style.setProperty("--glass-tile-size", `${pitch.current}px`);
            paint();
            redraw.current?.();
        };
        const changePreference = () => {
            reduced.current = preference.matches;
            resize();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(element);
        preference.addEventListener("change", changePreference);
        changePreference();
        return () => {
            observer.disconnect();
            preference.removeEventListener("change", changePreference);
        };
    }, [paint]);

    function startDrag(event: PointerEvent<HTMLDivElement>, row: number) {
        if (reduced.current || !event.isPrimary || event.button !== 0) return;
        if (event.pointerType === "mouse") event.preventDefault();
        gestures.current[row] = {
            pointer: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            offset: offsets.current[row],
            dragging: false,
        };
    }

    function drag(event: PointerEvent<HTMLDivElement>, row: number) {
        const gesture = gestures.current[row];
        if (!gesture || gesture.pointer !== event.pointerId || pitch.current === 0) return;
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        if (!gesture.dragging) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
            if (Math.abs(dy) > Math.abs(dx)) {
                gestures.current[row] = null;
                return;
            }
            gesture.dragging = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            event.currentTarget.dataset.dragging = "true";
        }
        event.preventDefault();
        offsets.current[row] = wrap(gesture.offset - dx / pitch.current);
        paint();
        redraw.current?.();
    }

    function stopDrag(event: PointerEvent<HTMLDivElement>, row: number) {
        const gesture = gestures.current[row];
        if (!gesture || gesture.pointer !== event.pointerId) return;
        gestures.current[row] = null;
        delete event.currentTarget.dataset.dragging;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    }

    function navigateRow(event: ReactKeyboardEvent<HTMLDivElement>, row: number) {
        if (reduced.current) return;
        const key = event.key;
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) return;
        event.preventDefault();
        offsets.current[row] = key === "Home" ? 0 : key === "End" ? rowLength - 1
            : wrap(offsets.current[row] + (key === "ArrowRight" ? 1 : -1));
        paint();
        redraw.current?.();
    }
    useEffect(() => {
        let endArrival: (() => void) | undefined;
        const arrive = () => {
            endArrival?.();
            endArrival = undefined;
            const target = section.current;
            const preceding = document.getElementById("portfolio-before-glass") ?? document.getElementById("work");
            if (window.location.hash !== "#glass-tiles" || !target || !preceding) return;

            let active = true, raf = 0;
            const stop = () => {
                active = false;
                cancelAnimationFrame(raf);
                observer.disconnect();
                window.removeEventListener("wheel", stop, true);
                window.removeEventListener("touchstart", stop, true);
                window.removeEventListener("pointerdown", stop, true);
                window.removeEventListener("keydown", onKey, true);
            };
            const onKey = (event: KeyboardEvent) => {
                if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) stop();
            };
            const align = () => {
                raf = 0;
                if (!active) return;
                if (window.location.hash !== "#glass-tiles") return stop();
                // Preserve direct fragment arrival after preceding content settles.
                target.scrollIntoView({ block: "end", behavior: "instant" });
            };
            const schedule = () => {
                if (active && !raf) raf = requestAnimationFrame(align);
            };
            // Observe the complete preceding portfolio so layout changes are accounted for.
            const observer = new ResizeObserver(schedule);
            observer.observe(preceding);
            window.addEventListener("wheel", stop, { passive: true, capture: true });
            window.addEventListener("touchstart", stop, { passive: true, capture: true });
            window.addEventListener("pointerdown", stop, { passive: true, capture: true });
            window.addEventListener("keydown", onKey, true);
            endArrival = stop;
            schedule();
        };

        arrive();
        window.addEventListener("hashchange", arrive);
        window.addEventListener("popstate", arrive);
        return () => {
            endArrival?.();
            window.removeEventListener("hashchange", arrive);
            window.removeEventListener("popstate", arrive);
        };
    }, [pathname]);

    return (
        <section ref={section} id="glass-tiles" lang={locale} aria-labelledby="glass-tiles-title" className="glass-tiles-demo">
            <h2 id="glass-tiles-title" className="glass-tools-hidden">{locale === "ko" ? "도구" : "Tools"}</h2>
            <GlassTiles palette={palettes[variant] ?? palettes.violet} className="glass-tools-wall" slidingRows={slidingRows}>
                <div className="glass-rows">
                    {toolRows.map((tools, row) => (
                        <div
                            key={tools[0].id}
                            className="glass-row"
                            tabIndex={0}
                            role="group"
                            aria-label={tools.map(tool => tool.id === "hancom" && locale === "ko" ? "한컴오피스" : tool.name).join(", ")}
                            aria-keyshortcuts="ArrowLeft ArrowRight Home End"
                            data-direction={rowSpeeds[row] > 0 ? "left" : "right"}
                            onFocus={event => { focused.current[row] = event.currentTarget.matches(":focus-visible"); }}
                            onBlur={() => { focused.current[row] = false; }}
                            onPointerDown={event => startDrag(event, row)}
                            onPointerMove={event => drag(event, row)}
                            onPointerLeave={event => { if (!gestures.current[row]?.dragging) stopDrag(event, row); }}
                            onPointerUp={event => stopDrag(event, row)}
                            onPointerCancel={event => stopDrag(event, row)}
                            onLostPointerCapture={event => stopDrag(event, row)}
                            onKeyDown={event => navigateRow(event, row)}
                        >
                            <div
                                className="glass-row-track"
                                ref={element => { tracks.current[row] = element; }}
                                style={{ transform: `translate3d(calc(var(--glass-tile-size) * ${-rowLength - initialOffsets[row]}), 0, 0)` }}
                                aria-hidden="true"
                            >
                                {Array.from({ length: 4 }, (_, copy) => tools.map((tool, column) => (
                                    <div key={`${copy}-${tool.id}`} className="glass-tool-tile gt__tile" data-copy={copy} style={{ "--gt-tile-glow": toolRowColors[row][column] } as CSSProperties}>
                                        <span className="glass-tool" data-tool-id={tool.id}>
                                            <Image
                                                className={`glass-tool-mark${tool.monochrome ? " glass-tool-monochrome" : ""}`}
                                                src={tool.logo}
                                                alt=""
                                                width={96}
                                                height={96}
                                                unoptimized
                                                draggable={false}
                                            />
                                            <span className="glass-tool-name">{tool.id === "hancom" ? (locale === "ko" ? "한컴오피스" : "Hancom Office") : tool.name}</span>
                                        </span>
                                    </div>
                                )))}
                            </div>
                        </div>
                    ))}
                </div>
            </GlassTiles>
        </section>
    );
}
