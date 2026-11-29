"use client";

import { useEffect } from "react";
import { applyDeepMode, deepModeStorageKey } from "@/lib/color-mode";

const sequence = ["KeyD", "KeyE", "KeyE", "KeyP"];
const maximumKeyGap = 3000;

export function DeepModeEasterEgg() {
    useEffect(() => {
        const root = document.documentElement;
        let position = 0;
        let lastKeyAt = 0;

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
                    resetSequence();
                }
            } catch {
                // Storage permissions can change while the page is open.
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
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

        window.addEventListener("keydown", handleKeyDown, true);
        window.addEventListener("keyup", handleKeyUp, true);
        window.addEventListener("blur", resetSequence);
        window.addEventListener("storage", syncStoredTheme);
        document.addEventListener("visibilitychange", resetSequence);

        return () => {
            window.removeEventListener("keydown", handleKeyDown, true);
            window.removeEventListener("keyup", handleKeyUp, true);
            window.removeEventListener("blur", resetSequence);
            window.removeEventListener("storage", syncStoredTheme);
            document.removeEventListener("visibilitychange", resetSequence);
        };
    }, []);

    return null;
}
