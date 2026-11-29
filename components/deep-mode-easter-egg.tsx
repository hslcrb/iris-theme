"use client";

import { useEffect } from "react";
import { applyDeepMode, deepModeStorageKey } from "@/lib/color-mode";

const sequence = ["KeyD", "KeyE", "KeyE", "KeyP"];
const maximumKeyGap = 3000;
const requiredLogoTaps = 5;
const initialTapGap = 300;
const continuationTapGap = 700;
const compatibilityClickGrace = 1000;
const maximumTapDuration = 500;
const maximumTapMovement = 12;
const logoFeedbackDuration = 240;

type LogoTouch = {
    id: number;
    x: number;
    y: number;
    startedAt: number;
    logo: HTMLAnchorElement;
};

export function DeepModeEasterEgg() {
    useEffect(() => {
        const root = document.documentElement;
        let position = 0;
        let lastKeyAt = 0;
        let logoTaps = 0;
        let lastTapAt = 0;
        let logoTouch: LogoTouch | null = null;
        let tapTimer: number | null = null;
        let allowSingleTapNavigation = true;
        let touchClick: { logo: HTMLAnchorElement; expiresAt: number } | null = null;
        let replayingLogoClick = false;
        let feedbackLogo: HTMLAnchorElement | null = null;
        let feedbackTimer: number | null = null;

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

        const clearTapTimer = () => {
            if (tapTimer !== null) window.clearTimeout(tapTimer);
            tapTimer = null;
        };

        const clearLogoFeedback = () => {
            if (feedbackTimer !== null) window.clearTimeout(feedbackTimer);
            feedbackLogo?.removeAttribute("data-logo-feedback");
            feedbackLogo = null;
            feedbackTimer = null;
        };

        const acknowledgeLogoGesture = (logo: HTMLAnchorElement) => {
            clearLogoFeedback();
            feedbackLogo = logo;
            logo.dataset.logoFeedback = "armed";
            feedbackTimer = window.setTimeout(clearLogoFeedback, logoFeedbackDuration);
        };

        const resetLogoTaps = () => {
            clearTapTimer();
            clearLogoFeedback();
            logoTaps = 0;
            lastTapAt = 0;
            logoTouch = null;
            allowSingleTapNavigation = true;
        };

        const resetInputs = () => {
            resetSequence();
            resetLogoTaps();
        };

        const currentTapGap = () => allowSingleTapNavigation ? initialTapGap : continuationTapGap;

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
            touchClick = null;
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
            ? target.closest<HTMLAnchorElement>('a[data-deep-mode-trigger="logo"]')
            : null;

        const handlePointerDown = (event: PointerEvent) => {
            const logo = findLogo(event.target);
            if (event.pointerType !== "touch" || !event.isPrimary || !logo || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
                touchClick = null;
                resetLogoTaps();
                return;
            }
            resetSequence();
            const now = performance.now();
            // A new contact cancels navigation before its eventual pointerup.
            if (now - lastTapAt > currentTapGap()) resetLogoTaps();
            else clearTapTimer();
            touchClick = { logo, expiresAt: now + maximumTapDuration + compatibilityClickGrace };
            logoTouch = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
                startedAt: now,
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
            touchClick = { logo: touch.logo, expiresAt: now + compatibilityClickGrace };
            const endedOnLogo = findLogo(document.elementFromPoint(event.clientX, event.clientY)) === touch.logo;
            if (!endedOnLogo || movedTooFar(event, touch) || now - touch.startedAt > maximumTapDuration) {
                resetLogoTaps();
                return;
            }

            lastTapAt = now;
            logoTaps += 1;
            if (allowSingleTapNavigation && logoTaps === 2) acknowledgeLogoGesture(touch.logo);
            if (logoTaps > 1) allowSingleTapNavigation = false;
            if (logoTaps === requiredLogoTaps) {
                toggleTheme();
                resetSequence();
                logoTaps = 0;
            }

            // Only an isolated tap navigates. Incomplete or extra burst taps stay put.
            tapTimer = window.setTimeout(() => {
                const shouldNavigate = allowSingleTapNavigation && logoTaps === 1;
                resetLogoTaps();
                if (shouldNavigate && touch.logo.isConnected) {
                    replayingLogoClick = true;
                    try {
                        touch.logo.click();
                    } finally {
                        replayingLogoClick = false;
                    }
                }
            }, currentTapGap());
        };

        const handleLogoClick = (event: MouseEvent) => {
            const logo = findLogo(event.target);
            if (!logo || replayingLogoClick || event.detail === 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

            const pointerType = event instanceof PointerEvent ? event.pointerType : "";
            const fromTouch = pointerType === "touch" || (
                !pointerType && touchClick?.logo === logo && performance.now() <= touchClick.expiresAt
            );
            if (fromTouch) {
                // pointerup.preventDefault alone cannot suppress the ensuing anchor click.
                event.preventDefault();
                // Retain the marker for browsers that deliver compatibility clicks in a batch.
            }
        };

        window.addEventListener("keydown", handleKeyDown, true);
        window.addEventListener("keyup", handleKeyUp, true);
        window.addEventListener("pointerdown", handlePointerDown, { capture: true, passive: true });
        window.addEventListener("pointermove", handlePointerMove, { capture: true, passive: true });
        window.addEventListener("pointerup", handlePointerUp, { capture: true, passive: true });
        window.addEventListener("pointercancel", resetLogoTaps, true);
        window.addEventListener("click", handleLogoClick, true);
        window.addEventListener("wheel", resetInputs, { passive: true });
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
            window.removeEventListener("click", handleLogoClick, true);
            window.removeEventListener("wheel", resetInputs);
            window.removeEventListener("blur", resetInputs);
            window.removeEventListener("storage", syncStoredTheme);
            document.removeEventListener("visibilitychange", resetInputs);
            clearTapTimer();
            clearLogoFeedback();
        };
    }, []);

    return null;
}
