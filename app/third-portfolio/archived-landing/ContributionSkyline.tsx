"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Contribution } from "./github-activity-data";
import type { PortfolioLocale } from "./locale";
import {
    DAY_MS, YAW_3D, YAW_RANGE, barHeight, buildSkylineModel, camera, depthOf,
    easeInOutCubic, lerp, navigateSkylineDay, pointInQuad, project, riseAt,
    type SkylineCell, type SkylineModel,
} from "./contribution-skyline-model";
import styles from "./ContributionSkyline.module.css";

/*
 * Adapted from kedhareswer's Contribution Skyline, supplied by the owner and archived in
 * docs/references/contribution-skyline.component.txt. The single canvas, projected face hit
 * testing and wave morph are retained; real GitHub records replace demo data.
 */

type View = "2d" | "3d";
type RGB = readonly [number, number, number];
const COLORS = ["#171c1a", "#193d30", "#2c6d50", "#58aa7b", "#a6e3bd"];
const RGB_COLORS: readonly RGB[] = COLORS.map((color) => [
    Number.parseInt(color.slice(1, 3), 16),
    Number.parseInt(color.slice(3, 5), 16),
    Number.parseInt(color.slice(5, 7), 16),
]);

type Scene = {
    setView: (view: View) => void;
    setLevel: (level: number | null) => void;
    measureTooltip: () => void;
    clear: () => void;
    resetOrbit: () => void;
    destroy: () => void;
};

function quadPath(context: CanvasRenderingContext2D, points: Float32Array, offset: number, radius: number) {
    if (radius < 0.3) {
        context.moveTo(points[offset], points[offset + 1]);
        for (let corner = 1; corner < 4; corner += 1) context.lineTo(points[offset + corner * 2], points[offset + corner * 2 + 1]);
        context.closePath();
        return;
    }
    context.moveTo((points[offset + 6] + points[offset]) / 2, (points[offset + 7] + points[offset + 1]) / 2);
    for (let corner = 0; corner < 4; corner += 1) {
        const next = (corner + 1) % 4;
        context.arcTo(points[offset + corner * 2], points[offset + corner * 2 + 1], points[offset + next * 2], points[offset + next * 2 + 1], radius);
    }
    context.closePath();
}

function createScene({ canvas, stage, tooltip, model, locale, initialDate, onActive, onPinned, onAnnounce }: {
    canvas: HTMLCanvasElement;
    stage: HTMLDivElement;
    tooltip: HTMLDivElement;
    model: SkylineModel;
    locale: PortfolioLocale;
    initialDate: string | null;
    onActive: (cell: SkylineCell | null) => void;
    onPinned: (date: string | null) => void;
    onAnnounce: (cell: SkylineCell | null) => void;
}): Scene | null {
    const context = canvas.getContext("2d");
    if (!context || !model.cells.length) return null;
    const cells = model.cells;
    const count = cells.length;
    const points = new Float32Array(count * 24);
    const faces = new Uint8Array(count);
    const heights = new Float32Array(cells.map((cell) => barHeight(cell.count, model.max)));
    const raised = new Float32Array(count);
    const highlights = new Float32Array(count);
    const dimmed = new Float32Array(count);
    const order = cells.map((_, index) => index);
    const depths = new Float64Array(count);
    let previousDepthCs = NaN;
    let previousDepthSn = NaN;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const monthFormat = new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-GB", { month: "short", timeZone: "UTC" });
    const weekdayFormat = new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-GB", { weekday: "short", timeZone: "UTC" });
    const origin = cells[0].time - cells[0].day * DAY_MS;
    const monthLabels = model.months.map(month => ({ week: month.week, label: monthFormat.format(new Date(`${month.date}T00:00:00Z`)) }));
    const weekdayLabels = [1, 3, 5].map(day => ({ day, label: weekdayFormat.format(new Date(origin + day * DAY_MS)) }));
    let reduced = motionQuery.matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let phase = 0;
    let target = 0;
    let yaw = 0;
    let yawGoal = 0;
    let level: number | null = null;
    let hovered = -1;
    let pinned = cells.findIndex((cell) => cell.date === initialDate);
    let active = pinned;
    let persistent = pinned >= 0;
    let tooltipWidth = 0;
    let tooltipHeight = 0;
    let frame = 0;
    let lastTime = 0;
    let visible = true;
    let destroyed = false;
    let drag: { id: number; x: number; y: number; yaw: number; moved: boolean; orbit: boolean; touch: boolean } | null = null;

    function draw() {
        if (!context || !width || !height || destroyed) return;
        const eased = easeInOutCubic(phase);
        const view = camera(eased, yaw);
        const cellWidth = lerp(0.78, 0.9, eased);
        const inset = (1 - cellWidth) / 2;
        const gutter = width >= 520 ? 34 * (1 - eased) : 0;
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        const extend = (x: number, y: number, z: number) => {
            const [projectedX, projectedY] = project(view, x, y, z);
            minX = Math.min(minX, projectedX);
            maxX = Math.max(maxX, projectedX);
            minY = Math.min(minY, projectedY);
            maxY = Math.max(maxY, projectedY);
        };
        for (let index = 0; index < count; index += 1) {
            const cell = cells[index];
            const x = cell.week + inset;
            const y = cell.day + inset;
            raised[index] = riseAt(phase, cell.week, model.weeks, cell.day) * heights[index];
            extend(x, y, raised[index]);
            extend(x + cellWidth, y, raised[index]);
            extend(x, y + cellWidth, raised[index]);
            extend(x + cellWidth, y + cellWidth, 0);
            extend(x, y + cellWidth, 0);
        }
        // A consistent seven-row footprint includes only space, not invented days.
        extend(0, 0, 0);
        extend(model.weeks, 7 + eased, 0);
        const padding = lerp(8, 22, eased);
        const availableWidth = width - gutter - padding * 2;
        const availableHeight = height - 64;
        const scale = Math.min(availableWidth / Math.max(1, maxX - minX), availableHeight / Math.max(1, maxY - minY));
        const offsetX = padding + gutter + (availableWidth - (maxX - minX) * scale) / 2 - minX * scale;
        const offsetY = 30 + (availableHeight - (maxY - minY) * scale) / 2 - minY * scale;
        const px = (x: number, y: number) => offsetX + (x * view.cs - y * view.sn) * scale;
        const py = (x: number, y: number, z: number) => offsetY + ((x * view.sn + y * view.cs) * view.se - z * view.ce) * scale;
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.clearRect(0, 0, width, height);
        // Depth depends only on yaw, not height, highlighting or canvas size.
        // Preserve the stable painter order and reuse it while yaw is unchanged.
        if (view.cs !== previousDepthCs || view.sn !== previousDepthSn) {
            for (let index = 0; index < count; index += 1) {
                depths[index] = depthOf(view, cells[index].week + 0.5, cells[index].day + 0.5);
            }
            order.sort((left, right) => depths[left] - depths[right]);
            previousDepthCs = view.cs;
            previousDepthSn = view.sn;
        }

        for (const index of order) {
            const cell = cells[index];
            const x0 = cell.week + inset;
            const y0 = cell.day + inset;
            const x1 = x0 + cellWidth;
            const y1 = y0 + cellWidth;
            const z = raised[index] + highlights[index] * 0.7 * eased;
            const offset = index * 24;
            points[offset] = px(x0, y0); points[offset + 1] = py(x0, y0, z);
            points[offset + 2] = px(x1, y0); points[offset + 3] = py(x1, y0, z);
            points[offset + 4] = px(x1, y1); points[offset + 5] = py(x1, y1, z);
            points[offset + 6] = px(x0, y1); points[offset + 7] = py(x0, y1, z);
            points[offset + 8] = px(x0, y1); points[offset + 9] = py(x0, y1, 0);
            points[offset + 10] = px(x1, y1); points[offset + 11] = py(x1, y1, 0);
            points[offset + 12] = points[offset + 4]; points[offset + 13] = points[offset + 5];
            points[offset + 14] = points[offset + 6]; points[offset + 15] = points[offset + 7];
            points[offset + 16] = px(x1, y0); points[offset + 17] = py(x1, y0, 0);
            points[offset + 18] = points[offset + 10]; points[offset + 19] = points[offset + 11];
            points[offset + 20] = points[offset + 4]; points[offset + 21] = points[offset + 5];
            points[offset + 22] = points[offset + 2]; points[offset + 23] = points[offset + 3];
            const tall = z * view.ce * scale;
            faces[index] = (tall > 0.35 && cellWidth * view.cs * scale > 0.35 ? 1 : 0) | (tall > 0.35 && cellWidth * view.sn * scale > 0.35 ? 2 : 0);
            const base = RGB_COLORS[cell.level];
            const color = base.map((channel, channelIndex) => {
                const muted = lerp(channel, RGB_COLORS[0][channelIndex], dimmed[index] * 0.75);
                return lerp(muted, 244, highlights[index] * 0.16);
            });
            const fill = (brightness: number) => `rgb(${color.map((channel) => Math.round(channel * brightness)).join(",")})`;
            if (faces[index] & 1) {
                context.beginPath();
                quadPath(context, points, offset + 8, 0);
                context.fillStyle = fill(0.84);
                context.fill();
            }
            if (faces[index] & 2) {
                context.beginPath();
                quadPath(context, points, offset + 16, 0);
                context.fillStyle = fill(0.68);
                context.fill();
            }
            context.beginPath();
            quadPath(context, points, offset, lerp(0.15, 0.025, eased) * scale);
            context.fillStyle = fill(1);
            context.fill();
            if (highlights[index] > 0.01) {
                context.strokeStyle = `rgb(239 255 242 / ${highlights[index] * 85}%)`;
                context.lineWidth = 1.4;
                context.stroke();
            }
        }

        context.font = `${width < 520 ? 10 : 11}px ${getComputedStyle(canvas).fontFamily}`;
        context.textAlign = "left";
        let edge = -Infinity;
        for (const month of monthLabels) {
            const label = month.label;
            const x = px(month.week + 0.1, eased * 7.3);
            const y = py(month.week + 0.1, eased * 7.3, 0) + lerp(-10, 10, eased);
            const labelWidth = context.measureText(label).width;
            if (x < edge || x + labelWidth > width - 2) continue;
            context.fillStyle = "#858c87";
            context.textBaseline = eased < 0.5 ? "bottom" : "top";
            context.fillText(label, x, y);
            edge = x + labelWidth + 9;
        }
        if (gutter > 0 && eased < 0.4) {
            context.fillStyle = `rgb(133 140 135 / ${(1 - eased / 0.4) * 100}%)`;
            context.textAlign = "right";
            context.textBaseline = "middle";
            for (const { day, label } of weekdayLabels) {
                context.fillText(label, px(0, day + 0.5) - 6, py(0, day + 0.5, 0));
            }
        }
        if (active >= 0) {
            const cell = cells[active];
            const x = px(cell.week + 0.5, cell.day + 0.5);
            const top = Math.min(points[active * 24 + 1], points[active * 24 + 3], points[active * 24 + 7]);
            const left = Math.min(Math.max(4, width - tooltipWidth - 4), Math.max(4, x - tooltipWidth / 2));
            const below = top - tooltipHeight - 10 < 0;
            const y = below ? Math.min(height - tooltipHeight - 4, py(cell.week + 0.5, cell.day + 1, 0) + 12) : top - tooltipHeight - 10;
            tooltip.style.transform = `translate(${left.toFixed(1)}px, ${Math.max(4, y).toFixed(1)}px)`;
            tooltip.style.setProperty("--arrow", `${Math.max(8, Math.min(tooltipWidth - 8, x - left))}px`);
            tooltip.dataset.side = below ? "below" : "above";
        }
        canvas.dataset.ready = "true";
        canvas.dataset.phase = phase.toFixed(3);
    }

    function tick(now: number) {
        frame = 0;
        const elapsed = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;
        let moving = false;
        if (phase !== target) {
            const step = reduced ? 1 : elapsed / 1.1;
            phase = target > phase ? Math.min(target, phase + step) : Math.max(target, phase - step);
            moving = true;
        }
        if (Math.abs(yawGoal - yaw) > 0.0001) {
            yaw += (yawGoal - yaw) * (reduced ? 1 : 1 - Math.exp(-elapsed * 12));
            moving = true;
        } else yaw = yawGoal;
        for (let index = 0; index < count; index += 1) {
            const hoverGoal = index === active ? 1 : 0;
            const dimGoal = level !== null && cells[index].level !== level ? 1 : 0;
            if (highlights[index] !== hoverGoal) {
                highlights[index] = reduced || Math.abs(hoverGoal - highlights[index]) < 0.003 ? hoverGoal : lerp(highlights[index], hoverGoal, 1 - Math.exp(-elapsed * 16));
                moving = true;
            }
            if (dimmed[index] !== dimGoal) {
                dimmed[index] = reduced || Math.abs(dimGoal - dimmed[index]) < 0.003 ? dimGoal : lerp(dimmed[index], dimGoal, 1 - Math.exp(-elapsed * 10));
                moving = true;
            }
        }
        draw();
        if (moving && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function kick() {
        if (frame || destroyed || !visible || document.hidden) return;
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
    }

    function resize() {
        const bounds = stage.getBoundingClientRect();
        const nextWidth = Math.round(bounds.width);
        const nextHeight = Math.round(bounds.height);
        if (!nextWidth || !nextHeight) return;
        width = nextWidth;
        height = nextHeight;
        pixelRatio = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        draw();
    }

    function refreshActive(announce = false) {
        const next = hovered >= 0 ? hovered : pinned;
        if (next !== active) {
            active = next;
            onActive(active >= 0 ? cells[active] : null);
            kick();
        }
        if (announce) onAnnounce(active >= 0 ? cells[active] : null);
    }

    function hit(clientX: number, clientY: number) {
        const bounds = canvas.getBoundingClientRect();
        const x = (clientX - bounds.left) * width / bounds.width;
        const y = (clientY - bounds.top) * height / bounds.height;
        for (let position = count - 1; position >= 0; position -= 1) {
            const index = order[position];
            const offset = index * 24;
            if (pointInQuad(points, offset, x, y)
                || ((faces[index] & 1) && pointInQuad(points, offset + 8, x, y))
                || ((faces[index] & 2) && pointInQuad(points, offset + 16, x, y))) return index;
        }
        return -1;
    }

    function pointerDown(event: PointerEvent) {
        if (event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: yawGoal, moved: false, orbit: target === 1, touch: event.pointerType === "touch" };
        try { canvas.setPointerCapture(event.pointerId); } catch { /* A detached pointer needs no capture. */ }
        if (event.pointerType === "mouse") canvas.focus({ preventScroll: true });
    }

    function pointerMove(event: PointerEvent) {
        if (drag && drag.id === event.pointerId) {
            const dx = event.clientX - drag.x;
            const dy = event.clientY - drag.y;
            if (Math.hypot(dx, dy) > 4) drag.moved = true;
            if (drag.moved && drag.orbit && (!drag.touch || Math.abs(dx) >= Math.abs(dy))) {
                yawGoal = Math.min(YAW_RANGE[1] - YAW_3D, Math.max(YAW_RANGE[0] - YAW_3D, drag.yaw + dx * 0.006));
                canvas.style.cursor = "grabbing";
                hovered = -1;
                refreshActive();
                kick();
                return;
            }
        }
        if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
        hovered = hit(event.clientX, event.clientY);
        refreshActive();
        canvas.style.cursor = target === 1 ? "grab" : hovered >= 0 ? "pointer" : "default";
    }

    function pointerUp(event: PointerEvent) {
        if (!drag || drag.id !== event.pointerId) return;
        const moved = drag.moved;
        drag = null;
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
        canvas.style.cursor = target === 1 ? "grab" : "default";
        if (moved) return;
        const index = hit(event.clientX, event.clientY);
        pinned = persistent && index === pinned ? -1 : index;
        persistent = pinned >= 0;
        onPinned(persistent ? cells[pinned].date : null);
        if (event.pointerType !== "mouse") hovered = -1;
        refreshActive(true);
    }

    function pointerCancel() {
        drag = null;
        hovered = -1;
        canvas.style.cursor = target === 1 ? "grab" : "default";
        refreshActive();
    }

    function pointerLeave() {
        hovered = -1;
        refreshActive();
    }

    function resetOrbit() {
        yawGoal = 0;
        kick();
    }

    function clear() {
        pinned = -1;
        hovered = -1;
        persistent = false;
        onPinned(null);
        refreshActive(true);
    }

    function keyDown(event: KeyboardEvent) {
        if (event.key === "Escape") {
            event.preventDefault();
            clear();
            return;
        }
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            const next = active >= 0 ? active : count - 1;
            pinned = persistent && pinned === next ? -1 : next;
            persistent = pinned >= 0;
            onPinned(persistent ? cells[pinned].date : null);
            hovered = -1;
            refreshActive(true);
            return;
        }
        const next = navigateSkylineDay(cells, active, event.key);
        if (next === null) return;
        event.preventDefault();
        pinned = next;
        hovered = -1;
        persistent = false;
        onPinned(null);
        refreshActive(true);
    }

    function focus() {
        if (active >= 0) return;
        pinned = count - 1;
        persistent = false;
        onPinned(null);
        refreshActive(true);
    }

    function blur() {
        hovered = -1;
        if (!persistent) pinned = -1;
        refreshActive();
    }

    function motionChange() {
        reduced = motionQuery.matches;
        kick();
    }

    function visibilityChange() {
        if (document.hidden && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } else kick();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    const intersectionObserver = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (!visible && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } else kick();
    });
    intersectionObserver.observe(stage);
    motionQuery.addEventListener("change", motionChange);
    document.addEventListener("visibilitychange", visibilityChange);
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);
    canvas.addEventListener("pointercancel", pointerCancel);
    canvas.addEventListener("lostpointercapture", pointerCancel);
    canvas.addEventListener("pointerleave", pointerLeave);
    canvas.addEventListener("dblclick", resetOrbit);
    canvas.addEventListener("keydown", keyDown);
    canvas.addEventListener("focus", focus);
    canvas.addEventListener("blur", blur);
    resize();
    // A refreshed model reconnects the renderer to only a deliberately pinned date.
    onPinned(persistent ? cells[pinned].date : null);
    queueMicrotask(() => { if (!destroyed) onActive(active >= 0 ? cells[active] : null); });
    void document.fonts.ready.then(() => { if (!destroyed) draw(); });

    return {
        setView(view) {
            target = view === "3d" ? 1 : 0;
            if (!target) yawGoal = 0;
            canvas.style.cursor = target ? "grab" : "default";
            kick();
        },
        setLevel(nextLevel) {
            level = nextLevel;
            kick();
        },
        measureTooltip() {
            tooltipWidth = tooltip.offsetWidth;
            tooltipHeight = tooltip.offsetHeight;
            draw();
        },
        clear,
        resetOrbit,
        destroy() {
            destroyed = true;
            if (frame) cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            motionQuery.removeEventListener("change", motionChange);
            document.removeEventListener("visibilitychange", visibilityChange);
            canvas.removeEventListener("pointerdown", pointerDown);
            canvas.removeEventListener("pointermove", pointerMove);
            canvas.removeEventListener("pointerup", pointerUp);
            canvas.removeEventListener("pointercancel", pointerCancel);
            canvas.removeEventListener("lostpointercapture", pointerCancel);
            canvas.removeEventListener("pointerleave", pointerLeave);
            canvas.removeEventListener("dblclick", resetOrbit);
            canvas.removeEventListener("keydown", keyDown);
            canvas.removeEventListener("focus", focus);
            canvas.removeEventListener("blur", blur);
        },
    };
}

function ViewIcon({ view }: { view: View }) {
    return view === "2d" ? (
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" fill="currentColor" />
            <rect x="9" y="1.5" width="5.5" height="5.5" rx="1" fill="currentColor" />
            <rect x="1.5" y="9" width="5.5" height="5.5" rx="1" fill="currentColor" />
            <rect x="9" y="9" width="5.5" height="5.5" rx="1" fill="currentColor" />
        </svg>
    ) : (
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M8 1.2 14.2 4.6v6.8L8 14.8 1.8 11.4V4.6ZM1.8 4.6 8 8l6.2-3.4M8 8v6.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
    );
}

export default function ContributionSkyline({ data, locale }: { data: Contribution[]; locale: PortfolioLocale }) {
    const model = useMemo(() => buildSkylineModel(data), [data]);
    const korean = locale === "ko";
    const numberFormat = useMemo(() => new Intl.NumberFormat(korean ? "ko-KR" : "en-GB"), [korean]);
    const dateFormat = useMemo(() => new Intl.DateTimeFormat(korean ? "ko-KR" : "en-GB", {
        year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
    }), [korean]);
    const [pinnedView, setPinnedView] = useState<View>("2d");
    const [hoveredView, setHoveredView] = useState<View | null>(null);
    const [focusedView, setFocusedView] = useState<View | null>(null);
    const [pinnedLevel, setPinnedLevel] = useState<number | null>(null);
    const [hoveredLevel, setHoveredLevel] = useState<number | null>(null);
    const [focusedLevel, setFocusedLevel] = useState<number | null>(null);
    const [activeDate, setActiveDate] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState("");
    const selectedDate = useRef<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<Scene | null>(null);
    const hintId = useId();
    const tooltipId = useId();
    const viewHintId = useId();
    const view = hoveredView ?? focusedView ?? pinnedView;
    const level = hoveredLevel ?? focusedLevel ?? pinnedLevel;
    const active = model.cells.find((cell) => cell.date === activeDate);
    const activityLabel = (amount: number) => korean ? `${numberFormat.format(amount)}회 기여` : `${numberFormat.format(amount)} ${amount === 1 ? "contribution" : "contributions"}`;
    const formatDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00Z`));
    const levelNames = korean
        ? ["기여 없음", "기여 적음", "기여 보통", "기여 많음", "기여 가장 많음"]
        : ["No contributions", "Low activity", "Medium activity", "High activity", "Highest activity"];

    useEffect(() => {
        const canvas = canvasRef.current;
        const stage = stageRef.current;
        const tooltip = tooltipRef.current;
        if (!canvas || !stage || !tooltip) return;
        const scene = createScene({
            canvas, stage, tooltip, model, locale, initialDate: selectedDate.current,
            onActive(cell) {
                setActiveDate(cell?.date ?? null);
            },
            onPinned(date) {
                selectedDate.current = date;
            },
            onAnnounce(cell) {
                if (!cell) { setAnnouncement(""); return; }
                const unit = locale === "ko" ? "회 기여" : cell.count === 1 ? " contribution" : " contributions";
                setAnnouncement(`${dateFormat.format(new Date(cell.time))}, ${numberFormat.format(cell.count)}${unit}`);
            },
        });
        sceneRef.current = scene;
        scene?.measureTooltip();
        return () => { scene?.destroy(); sceneRef.current = null; };
    }, [model, locale, dateFormat, numberFormat]);

    useEffect(() => { sceneRef.current?.setView(view); }, [view, model, locale]);
    useEffect(() => { sceneRef.current?.setLevel(level); }, [level, model, locale]);
    useLayoutEffect(() => { sceneRef.current?.measureTooltip(); }, [activeDate, model, locale]);

    if (!model.cells.length) return <p className={styles.empty}>{korean ? "표시할 기여 기록이 없습니다." : "No contribution records are available."}</p>;

    return (
        <div
            className={styles.skyline}
            data-contribution-skyline
            data-view={view}
            data-pinned-view={pinnedView}
            data-active-date={active?.date ?? ""}
            data-active-count={active?.count ?? ""}
            data-highlight-level={level ?? ""}
            onKeyDown={(event) => {
                if (event.key !== "Escape") return;
                setHoveredView(null); setFocusedView(null);
                setHoveredLevel(null); setFocusedLevel(null); setPinnedLevel(null);
                sceneRef.current?.clear();
            }}
        >
            <div className={styles.toolbar}>
                <p className={styles.range}>{formatDate(model.first!)}<span aria-hidden="true"> – </span><span className={styles["sr-only"]}>{korean ? "부터 " : " to "}</span>{formatDate(model.last!)}</p>
                <div className={styles.views} role="group" aria-label={korean ? "차트 보기" : "Chart view"} aria-describedby={viewHintId}>
                    {(["2d", "3d"] as const).map((mode) => (
                        <button
                            key={mode}
                            type="button"
                            aria-pressed={pinnedView === mode}
                            data-active={view === mode}
                            data-view-control={mode}
                            onPointerEnter={(event) => { if (event.pointerType !== "touch") setHoveredView(mode); }}
                            onPointerLeave={() => setHoveredView(null)}
                            onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocusedView(mode); }}
                            onBlur={() => setFocusedView(null)}
                            onClick={() => { setPinnedView(mode); setFocusedView(null); }}
                        >
                            <ViewIcon view={mode} />
                            {mode === "2d" ? (korean ? "평면" : "Flat") : (korean ? "스카이라인" : "Skyline")}
                        </button>
                    ))}
                </div>
            </div>
            <p id={viewHintId} className={styles["sr-only"]}>{korean ? "보기 버튼에 마우스를 올리거나 키보드로 초점을 맞추면 미리 봅니다. 누르면 해당 보기를 고정합니다." : "Hover or focus a view button to preview it. Activate the button to keep that view."}</p>

            <div ref={stageRef} className={styles.stage}>
                <canvas
                    ref={canvasRef}
                    className={styles.canvas}
                    tabIndex={0}
                    role="img"
                    aria-label={korean ? `날짜별 GitHub 기여도, 총 ${activityLabel(model.total)}` : `Daily GitHub activity, ${activityLabel(model.total)} in total`}
                    aria-describedby={`${hintId}${active ? ` ${tooltipId}` : ""}`}
                    data-ready="false"
                >
                    {korean ? "아래 날짜별 기록 표에서 모든 기여 기록을 읽을 수 있습니다." : "Every contribution record is available in the daily records table below."}
                </canvas>
                <svg className={styles.fallback} viewBox={`0 0 ${model.weeks + 0.4} 8.6`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    {model.cells.map((cell) => <rect key={cell.date} data-date={cell.date} data-count={cell.count} x={cell.week + 0.1} y={cell.day + 0.7} width="0.78" height="0.78" rx="0.15" fill={COLORS[cell.level]} />)}
                </svg>
                <div ref={tooltipRef} id={tooltipId} role="tooltip" hidden={!active} className={styles.tooltip} data-side="above">
                    {active && <><time dateTime={active.date}>{formatDate(active.date)}</time><strong>{activityLabel(active.count)}</strong></>}
                </div>
                <button
                    type="button"
                    className={styles["reset-orbit"]}
                    hidden={view !== "3d"}
                    onClick={() => sceneRef.current?.resetOrbit()}
                    aria-label={korean ? "입체 차트 각도 초기화" : "Reset skyline angle"}
                    title={korean ? "각도 초기화" : "Reset angle"}
                >
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 7A6 6 0 1 1 4 12M4.5 3.5V7H8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
            </div>

            <div className={styles.footer}>
                <p className={styles.hint} aria-hidden="true">
                    {view === "3d"
                        ? <><span className={styles["fine-hint"]}>{korean ? "끌어서 회전 · 눌러 날짜 고정" : "Drag to orbit · click to pin a day"}</span><span className={styles["coarse-hint"]}>{korean ? "좌우로 끌어 회전 · 눌러 날짜 고정" : "Drag sideways to orbit · tap to pin"}</span></>
                        : <><span className={styles["fine-hint"]}>{korean ? "날짜에 올려 확인 · 눌러 고정" : "Hover a day · click to pin"}</span><span className={styles["coarse-hint"]}>{korean ? "날짜를 눌러 기록 확인" : "Tap a day to read its activity"}</span></>}
                </p>
                <div className={styles.legend} role="group" aria-label={korean ? "기여도 강조" : "Highlight activity level"}>
                    <span>{korean ? "적음" : "Less"}</span>
                    {COLORS.map((color, index) => (
                        <button
                            key={color}
                            type="button"
                            aria-label={korean ? `${levelNames[index]} 날짜 강조` : `Highlight ${levelNames[index].toLowerCase()} days`}
                            aria-pressed={pinnedLevel === index}
                            data-level={index}
                            data-active={level === index}
                            onPointerEnter={(event) => { if (event.pointerType !== "touch") setHoveredLevel(index); }}
                            onPointerLeave={() => setHoveredLevel(null)}
                            onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocusedLevel(index); }}
                            onBlur={() => setFocusedLevel(null)}
                            onClick={() => { setPinnedLevel((current) => current === index ? null : index); setFocusedLevel(null); }}
                            style={{ "--swatch-color": color } as CSSProperties}
                        ><span /></button>
                    ))}
                    <span>{korean ? "많음" : "More"}</span>
                </div>
            </div>
            <p id={hintId} className={styles["sr-only"]}>{korean ? "방향키로 날짜를 탐색합니다. 좌우는 한 주, 위아래는 하루씩 이동합니다. Home은 첫 날짜, End는 마지막 날짜입니다. Enter나 스페이스로 날짜를 고정하고 Escape로 해제합니다. 입체 보기에서 좌우로 끌면 회전하고 두 번 클릭하면 각도가 초기화됩니다. 모든 날짜는 아래 표에서도 읽을 수 있습니다." : "Use arrow keys to explore days: left and right move a week, up and down move a day. Home selects the first date and End selects the last. Enter or Space pins a date; Escape clears it. Drag horizontally in Skyline view to orbit; double-click resets the angle. Every date is also available in the table below."}</p>
            <p className={styles["sr-only"]} aria-live="polite" aria-atomic="true">{announcement}</p>
            <details className={styles.records}>
                <summary>{korean ? "날짜별 기록" : "Daily records"}</summary>
                <div className={styles["table-scroll"]}>
                    <table>
                        <caption className={styles["sr-only"]}>{korean ? "차트에 표시된 모든 실제 기여 기록" : "All actual contribution records shown in the chart"}</caption>
                        <thead><tr><th scope="col">{korean ? "날짜" : "Date"}</th><th scope="col">{korean ? "기여 횟수" : "Contributions"}</th></tr></thead>
                        <tbody>{model.cells.map((cell) => <tr key={cell.date}><th scope="row"><time dateTime={cell.date}>{formatDate(cell.date)}</time></th><td>{numberFormat.format(cell.count)}</td></tr>)}</tbody>
                    </table>
                </div>
            </details>
        </div>
    );
}
