"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { previewInteractionMessage } from "@/components/twentyfirst/isolation";

const outlineFragments = new Set([
    "#about", "#projects", "#presentation", "#credentials", "#work", "#skills", "#portrait",
]);

/** Keep a requested section in place while earlier original demos finish sizing. */
export default function PortfolioOutlineArrival() {
    const pathname = usePathname();

    useEffect(() => {
        let endArrival: (() => void) | undefined;

        const arrive = () => {
            endArrival?.();
            endArrival = undefined;
            const hash = window.location.hash;
            if (!outlineFragments.has(hash)) return;
            const target = document.getElementById(hash.slice(1));
            const composition = document.getElementById("portfolio-before-glass")?.parentElement;
            if (!target || !composition) return;

            let active = true;
            let raf = 0;
            const align = () => {
                raf = 0;
                if (!active) return;
                if (window.location.hash !== hash) return stop();
                const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
                if (Math.abs(target.getBoundingClientRect().top - margin) > 1) {
                    target.scrollIntoView({ block: "start", behavior: "instant" });
                }
            };
            const schedule = () => {
                if (active && !raf) raf = requestAnimationFrame(align);
            };
            const observer = new ResizeObserver(schedule);
            const onKey = (event: KeyboardEvent) => {
                if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) stop();
            };
            const stop = () => {
                active = false;
                cancelAnimationFrame(raf);
                observer.disconnect();
                window.removeEventListener("wheel", stop, true);
                window.removeEventListener("touchstart", stop, true);
                window.removeEventListener("pointerdown", stop, true);
                window.removeEventListener("keydown", onKey, true);
                window.removeEventListener(previewInteractionMessage, stop);
                document.removeEventListener("load", schedule, true);
            };

            observer.observe(composition);
            observer.observe(target);
            window.addEventListener("wheel", stop, { passive: true, capture: true });
            window.addEventListener("touchstart", stop, { passive: true, capture: true });
            window.addEventListener("pointerdown", stop, { passive: true, capture: true });
            window.addEventListener("keydown", onKey, true);
            window.addEventListener(previewInteractionMessage, stop);
            document.addEventListener("load", schedule, true);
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

    return null;
}
