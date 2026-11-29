"use client";

import { useEffect } from "react";
import { applyDeepMode, deepModeStorageKey } from "@/lib/color-mode";

const sequence = ["KeyD", "KeyE", "KeyE", "KeyP"];
const maximumKeyGap = 3000;
const requiredLogoTaps = 5;
const maximumTapGap = 700;
const maximumTapDuration = 500;
const maximumTapMovement = 12;

type LogoTouch = {
    id: number;
    x: number;
    y: number;
    startedAt: number;
    logo: Element;
};

export function DeepModeEasterEgg() {
    useEffect(() => {
        const root = document.documentElement;
        let position = 0;
        let lastKeyAt = 0;
        let logoTaps = 0;
        let lastTapAt = 0;
        let logoTouch: LogoTouch | null = null;

        let storedDeepMode = root.dataset.colorMode === "deep";
        try {
            storedDeepMode = localStorage.getItem(deepModeStorageKey) === "deep";
        } catch {
            // The shortcut still works for this page when storage is unavailable.
        }
        applyDeepMode(storedDeepMode);

        const resetSequence = () => {
            position = 0;
            lastKeyAt = 0;
        };

        const resetLogoTaps = () => {
            logoTaps = 0;
            lastTapAt = 0;
            logoTouch = null;
        };

        const resetInputs = () => {
            resetSequence();
            resetLogoTaps();
        };

        const toggleTheme = () => {
            const enabled = root.dataset.colorMode !== "deep";
            applyDeepMode(enabled);
            try {
                if (enabled) localStorage.setItem(deepModeStorageKey, "deep");
                else localStorage.removeItem(deepModeStorageKey);
            } catch {
                // Do not prevent an in-page toggle when browser storage is blocked.
            }
        };

        const syncStoredTheme = (event: StorageEvent) => {
            try {
                if (event.storageArea === localStorage && (event.key === deepModeStorageKey || event.key === null)) {
                    applyDeepMode(event.newValue === "deep");
                    resetInputs();
                }
            } catch {
                // Storage permissions can change while the page is open.
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            resetLogoTaps();
            const editing = event.composedPath().some((target) => target instanceof HTMLElement && (
                target.isContentEditable || target.matches('input, textarea, select, [role="textbox"]')
            ));

            if (!event.altKey || event.ctrlKey || event.metaKey || event.getModifierState("AltGraph") || event.isComposing || editing) {
                resetSequence();
                return;
            }

            if (event.key === "Alt") return;

            // Physical keys also work with a Korean keyboard layout and macOS Option.
            const code = event.code || `Key${event.key.toUpperCase()}`;
            if (event.repeat) {
                if (position > 0 && code === sequence[position - 1]) event.preventDefault();
                return;
            }

            const now = performance.now();
            if (now - lastKeyAt > maximumKeyGap) resetSequence();
            if (code !== sequence[position]) resetSequence();
            if (code !== sequence[position]) return;

            // Alt+D would otherwise move focus to the browser address bar.
            event.preventDefault();
            lastKeyAt = now;
            position += 1;

            if (position === sequence.length) {
                toggleTheme();
                resetSequence();
            }
        };

        const handleKeyUp = (event: KeyboardEvent) => {
            if (!event.altKey || event.key === "Alt") resetSequence();
        };

        const findLogo = (target: EventTarget | null) => target instanceof Element
            ? target.closest('[data-deep-mode-trigger="logo"]')
            : null;

        const handlePointerDown = (event: PointerEvent) => {
            const logo = findLogo(event.target);
            if (event.pointerType !== "touch" || !event.isPrimary || !logo) {
                resetLogoTaps();
                return;
            }
            resetSequence();
            logoTouch = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
                startedAt: performance.now(),
                logo,
            };
        };

        const movedTooFar = (event: PointerEvent, touch: LogoTouch) =>
            Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > maximumTapMovement;

        const handlePointerMove = (event: PointerEvent) => {
            if (logoTouch && event.pointerId === logoTouch.id && movedTooFar(event, logoTouch)) resetLogoTaps();
        };

        const handlePointerUp = (event: PointerEvent) => {
            const touch = logoTouch;
            logoTouch = null;
            if (!touch || event.pointerId !== touch.id) return;

            const now = performance.now();
            const endedOnLogo = findLogo(document.elementFromPoint(event.clientX, event.clientY)) === touch.logo;
            if (!endedOnLogo || movedTooFar(event, touch) || now - touch.startedAt > maximumTapDuration) {
                resetLogoTaps();
                return;
            }

            if (now - lastTapAt > maximumTapGap) logoTaps = 0;
            lastTapAt = now;
            logoTaps += 1;
            if (logoTaps === requiredLogoTaps) {
                toggleTheme();
                resetInputs();
            }
            // Keep the existing link's native back-to-beginning action on every tap.
        };

        window.addEventListener("keydown", handleKeyDown, true);
        window.addEventListener("keyup", handleKeyUp, true);
        window.addEventListener("pointerdown", handlePointerDown, { capture: true, passive: true });
        window.addEventListener("pointermove", handlePointerMove, { capture: true, passive: true });
        window.addEventListener("pointerup", handlePointerUp, { capture: true, passive: true });
        window.addEventListener("pointercancel", resetLogoTaps, true);
        window.addEventListener("blur", resetInputs);
        window.addEventListener("storage", syncStoredTheme);
        document.addEventListener("visibilitychange", resetInputs);

        return () => {
            window.removeEventListener("keydown", handleKeyDown, true);
            window.removeEventListener("keyup", handleKeyUp, true);
            window.removeEventListener("pointerdown", handlePointerDown, true);
            window.removeEventListener("pointermove", handlePointerMove, true);
            window.removeEventListener("pointerup", handlePointerUp, true);
            window.removeEventListener("pointercancel", resetLogoTaps, true);
            window.removeEventListener("blur", resetInputs);
            window.removeEventListener("storage", syncStoredTheme);
            document.removeEventListener("visibilitychange", resetInputs);
        };
    }, []);

    return null;
}
