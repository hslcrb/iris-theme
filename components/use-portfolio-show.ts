"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import type FullPage from "fullpage.js";
import { loadFullPage } from "@/lib/load-fullpage";
import { createPresentationTimeline, type CuePosition, type SceneTiming } from "@/lib/presentation-timeline";

type ShowView = {
    ready: boolean;
    failed: boolean;
    position: CuePosition;
    elapsedMs: number;
    playing: boolean;
};

type ShowControls = {
    step: (direction: -1 | 1) => void;
    play: () => void;
    pause: () => void;
    restart: () => void;
    go: (scene: number) => void;
};

export function usePortfolioShow(scenes: readonly SceneTiming[]) {
    const timeline = useMemo(() => createPresentationTimeline(scenes), [scenes]);
    const stageRef = useRef<HTMLDivElement>(null);
    const controlsRef = useRef<ShowControls | null>(null);
    const [view, setView] = useState<ShowView>({
        ready: false,
        failed: false,
        position: { scene: 0, cue: 0 },
        elapsedMs: 0,
        playing: false,
    });

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        let disposed = false;
        let api: FullPage | null = null;
        let frame = 0;
        let elapsedMs = 0;
        let playOrigin = 0;
        let playing = false;
        let moving = false;
        let restartPending = false;
        let position: CuePosition = { scene: 0, cue: 0 };
        let lastPaint = 0;
        let lastWheel = 0;
        let wheelAmount = 0;
        let wheelConsumed = false;
        let touch: { x: number; y: number } | null = null;
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sections = [...stage.querySelectorAll<HTMLElement>(".show-section")];
        const context = gsap.context(() => {}, stage);

        function publish() {
            if (!disposed) setView({ ready: Boolean(api), failed: false, position: { ...position }, elapsedMs, playing });
        }

        function paint(immediate = false) {
            const section = sections[position.scene];
            if (!section) return;
            const copy = section.querySelector<HTMLElement>(".show-copy");
            const revealed = copy?.querySelector<HTMLElement>(`[data-show-cue="${position.cue}"]`);
            if (copy && revealed && copy.scrollHeight > copy.clientHeight + 2) {
                const paneBox = copy.getBoundingClientRect();
                const cueBox = revealed.getBoundingClientRect();
                const offset = cueBox.bottom > paneBox.bottom ? cueBox.bottom - paneBox.bottom + 12
                    : cueBox.top < paneBox.top ? cueBox.top - paneBox.top - 12 : 0;
                if (offset) copy.scrollTo({ top: copy.scrollTop + offset, behavior: immediate || media.matches ? "instant" : "smooth" });
            }
            const cues = [...section.querySelectorAll<HTMLElement>("[data-show-cue]")];
            context.add(() => {
                gsap.killTweensOf(cues);
                for (const cue of cues) {
                    const visible = Number(cue.dataset.showCue) <= position.cue;
                    const properties = { autoAlpha: visible ? 1 : 0, y: visible ? 0 : 22, clipPath: visible ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" };
                    if (immediate || media.matches) gsap.set(cue, { ...properties, y: 0 });
                    else gsap.to(cue, { ...properties, duration: 0.58, ease: "power3.out", overwrite: true });
                }
                const image = section.querySelector(".show-evidence-image");
                if (image) {
                    gsap.to(image, { scale: media.matches ? 1 : 1 + position.cue * 0.008, duration: immediate || media.matches ? 0 : 0.8, ease: "power2.out", overwrite: true });
                }
            });
        }

        function pause() {
            if (playing) elapsedMs = Math.min(timeline.durationMs, performance.now() - playOrigin);
            playing = false;
            cancelAnimationFrame(frame);
            publish();
        }

        function move(next: CuePosition, immediate = false) {
            const changedSection = next.scene !== position.scene;
            position = next;
            if (changedSection || next.cue === 0) {
                const copy = sections[next.scene]?.querySelector<HTMLElement>(".show-copy");
                if (copy) copy.scrollTop = 0;
            }
            paint(immediate || changedSection);
            if (changedSection && api) {
                moving = true;
                if (immediate) api.silentMoveTo(next.scene + 1);
                else api.moveTo(next.scene + 1);
            }
            publish();
        }

        function step(direction: -1 | 1) {
            if (!api) return;
            pause();
            if (moving) return;
            const next = timeline.step(position, direction);
            elapsedMs = timeline.timeFor(next);
            move(next);
        }

        function tick(now: number) {
            if (!playing || disposed) return;
            elapsedMs = Math.min(timeline.durationMs, now - playOrigin);
            const next = timeline.at(elapsedMs);
            if (next.scene !== position.scene || next.cue !== position.cue) move(next);
            if (now - lastPaint > 80) {
                publish();
                lastPaint = now;
            }
            if (elapsedMs >= timeline.durationMs) {
                playing = false;
                publish();
                return;
            }
            frame = requestAnimationFrame(tick);
        }

        function play() {
            if (!api) return;
            if (playing) return pause();
            if (elapsedMs >= timeline.durationMs) {
                elapsedMs = 0;
                move({ scene: 0, cue: 0 }, true);
            }
            playing = true;
            playOrigin = performance.now() - elapsedMs;
            publish();
            frame = requestAnimationFrame(tick);
        }

        function restart() {
            pause();
            if (moving) {
                restartPending = true;
                return;
            }
            elapsedMs = 0;
            move({ scene: 0, cue: 0 }, true);
        }

        function go(scene: number) {
            if (!api || moving || scene < 0 || scene >= scenes.length) return;
            pause();
            elapsedMs = timeline.starts[scene];
            move({ scene, cue: 0 });
        }

        function isControl(target: EventTarget | null) {
            return target instanceof Element && Boolean(target.closest("a, button, input, textarea, select, summary, [contenteditable='true'], dialog"));
        }

        function onKey(event: KeyboardEvent) {
            const editing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable='true'], dialog");
            if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing || editing) return;
            const forward = ["ArrowRight", "ArrowDown", "PageDown"].includes(event.key);
            const backward = ["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key);
            if (forward || backward) {
                event.preventDefault();
                if (!event.repeat) step(forward ? 1 : -1);
            } else if (event.code === "Space") {
                if (isControl(event.target)) return;
                event.preventDefault();
                if (!event.repeat) play();
            } else if (event.key === "Home") {
                event.preventDefault();
                restart();
            } else if (event.key === "End") {
                event.preventDefault();
                go(scenes.length - 1);
            }
        }

        function scrollable(target: EventTarget | null, delta: number) {
            const pane = target instanceof Element ? target.closest<HTMLElement>(".show-copy") : null;
            return pane && pane.scrollHeight > pane.clientHeight + 2 && (delta > 0 ? pane.scrollTop + pane.clientHeight < pane.scrollHeight - 2 : pane.scrollTop > 1);
        }

        function onWheel(event: WheelEvent) {
            if (event.ctrlKey || scrollable(event.target, event.deltaY)) return;
            event.preventDefault();
            const now = performance.now();
            if (now - lastWheel > 200) {
                wheelAmount = 0;
                wheelConsumed = false;
            }
            lastWheel = now;
            if (wheelConsumed || moving) return;
            const factor = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
            const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
            if (wheelAmount && Math.sign(delta) !== Math.sign(wheelAmount)) wheelAmount = 0;
            wheelAmount += delta * factor;
            if (Math.abs(wheelAmount) >= 35) {
                wheelConsumed = true;
                step(wheelAmount > 0 ? 1 : -1);
            }
        }

        function onTouchStart(event: TouchEvent) {
            if (event.touches.length !== 1 || isControl(event.target)) {
                touch = null;
                return;
            }
            const point = event.touches[0];
            touch = { x: point.clientX, y: point.clientY };
        }

        function onTouchMove(event: TouchEvent) {
            if (!touch || event.touches.length !== 1) {
                touch = null;
                return;
            }
            const delta = touch.y - event.touches[0].clientY;
            if (scrollable(event.target, delta)) {
                touch = null;
                return;
            }
            if (event.cancelable) event.preventDefault();
        }

        function onTouchEnd(event: TouchEvent) {
            if (!touch || event.changedTouches.length !== 1) return;
            const point = event.changedTouches[0];
            const dx = touch.x - point.clientX;
            const dy = touch.y - point.clientY;
            touch = null;
            const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
            if (Math.abs(delta) >= 45) step(delta > 0 ? 1 : -1);
        }

        function onVisibility() {
            touch = null;
            if (document.hidden) pause();
        }

        function onMotionPreference() {
            api?.setScrollingSpeed(media.matches ? 0 : 760);
            paint(true);
        }

        controlsRef.current = { step, play, pause, restart, go };

        void loadFullPage().then((FullPageConstructor) => {
            if (disposed) return;
            api = new FullPageConstructor(stage, {
                licenseKey: "gplv3-license",
                anchors: scenes.map((scene) => scene.id),
                sectionSelector: ".show-section",
                autoScrolling: true,
                fitToSection: true,
                keyboardScrolling: false,
                scrollBar: false,
                scrollOverflow: false,
                verticalCentered: false,
                navigation: false,
                controlArrows: false,
                recordHistory: false,
                scrollingSpeed: media.matches ? 0 : 760,
                observer: false,
                credits: { enabled: true, label: "Made with fullPage.js", position: "right" },
                onLeave: () => { moving = true; },
                afterLoad: (_origin, destination) => {
                    moving = false;
                    if (restartPending) {
                        restartPending = false;
                        restart();
                        return;
                    }
                    if (position.scene !== destination.index) {
                        pause();
                        position = { scene: destination.index, cue: 0 };
                        elapsedMs = timeline.timeFor(position);
                        paint(true);
                        publish();
                    }
                },
            });
            api.setAllowScrolling(false);
            api.setKeyboardScrolling(false);
            paint(true);
            publish();
            document.addEventListener("keydown", onKey);
            document.addEventListener("visibilitychange", onVisibility);
            stage.addEventListener("wheel", onWheel, { passive: false });
            stage.addEventListener("touchstart", onTouchStart, { passive: true });
            stage.addEventListener("touchmove", onTouchMove, { passive: false });
            stage.addEventListener("touchend", onTouchEnd);
            media.addEventListener("change", onMotionPreference);
        }).catch(() => {
            if (!disposed) setView((current) => ({ ...current, failed: true }));
        });

        return () => {
            disposed = true;
            playing = false;
            cancelAnimationFrame(frame);
            controlsRef.current = null;
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("visibilitychange", onVisibility);
            stage.removeEventListener("wheel", onWheel);
            stage.removeEventListener("touchstart", onTouchStart);
            stage.removeEventListener("touchmove", onTouchMove);
            stage.removeEventListener("touchend", onTouchEnd);
            media.removeEventListener("change", onMotionPreference);
            context.revert();
            api?.destroy("all");
        };
    }, [scenes, timeline]);

    return {
        view,
        stageRef,
        durationMs: timeline.durationMs,
        step: (direction: -1 | 1) => controlsRef.current?.step(direction),
        play: () => controlsRef.current?.play(),
        pause: () => controlsRef.current?.pause(),
        restart: () => controlsRef.current?.restart(),
        go: (scene: number) => controlsRef.current?.go(scene),
    };
}
