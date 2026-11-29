"use client";

import { useEffect } from "react";

const sequence = ["KeyD", "KeyE", "KeyE", "KeyP"];
const maximumKeyGap = 3000;

export function DeepModeEasterEgg() {
    useEffect(() => {
        const root = document.documentElement;
        const themeColors = Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'));
        const originalColors = themeColors.map((meta) => meta.content);
        let position = 0;
        let lastKeyAt = 0;

        const resetSequence = () => {
            position = 0;
            lastKeyAt = 0;
        };

        const restoreTheme = () => {
            root.removeAttribute("data-color-mode");
            themeColors.forEach((meta, index) => { meta.content = originalColors[index]; });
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
                if (root.dataset.colorMode === "deep") {
                    restoreTheme();
                } else {
                    root.dataset.colorMode = "deep";
                    themeColors.forEach((meta) => { meta.content = "#000000"; });
                }
                resetSequence();
            }
        };

        const handleKeyUp = (event: KeyboardEvent) => {
            if (!event.altKey || event.key === "Alt") resetSequence();
        };

        window.addEventListener("keydown", handleKeyDown, true);
        window.addEventListener("keyup", handleKeyUp, true);
        window.addEventListener("blur", resetSequence);
        document.addEventListener("visibilitychange", resetSequence);

        return () => {
            window.removeEventListener("keydown", handleKeyDown, true);
            window.removeEventListener("keyup", handleKeyUp, true);
            window.removeEventListener("blur", resetSequence);
            document.removeEventListener("visibilitychange", resetSequence);
            restoreTheme();
        };
    }, []);

    return null;
}
