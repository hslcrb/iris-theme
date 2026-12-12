"use client";

import { useEffect, useRef, useState } from "react";
import OriginalDemo from "./OriginalDemo";
import { previewInteractionMessage, previewResizeMessage, type IsolatedOriginalId } from "./isolation";

export default function OriginalPreviewDocument({ id }: { id: IsolatedOriginalId }) {
    const host = useRef<HTMLDivElement>(null);
    const [theme, setTheme] = useState<"light" | "dark" | null>(null);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            setTheme(new URLSearchParams(window.location.search).get("theme") === "dark" ? "dark" : "light");
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        const element = host.current;
        if (!element || !theme) return;
        let scheduled = 0;
        let lastHeight = 0;
        const reportHeight = () => {
            scheduled = 0;
            const height = Math.ceil(element.getBoundingClientRect().height);
            if (height === lastHeight || height <= 0) return;
            lastHeight = height;
            window.parent.postMessage({ type: previewResizeMessage, id, height }, window.location.origin);
        };
        const schedule = () => {
            if (!scheduled) scheduled = requestAnimationFrame(reportHeight);
        };
        const observer = new ResizeObserver(schedule);
        observer.observe(element);
        schedule();
        return () => {
            cancelAnimationFrame(scheduled);
            observer.disconnect();
        };
    }, [id, theme]);

    useEffect(() => {
        const interact = () => {
            window.parent.postMessage({ type: previewInteractionMessage, id }, window.location.origin);
        };
        const onKey = (event: KeyboardEvent) => {
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) interact();
        };
        window.addEventListener("wheel", interact, { passive: true, capture: true });
        window.addEventListener("touchstart", interact, { passive: true, capture: true });
        window.addEventListener("pointerdown", interact, { passive: true, capture: true });
        window.addEventListener("keydown", onKey, true);
        return () => {
            window.removeEventListener("wheel", interact, true);
            window.removeEventListener("touchstart", interact, true);
            window.removeEventListener("pointerdown", interact, true);
            window.removeEventListener("keydown", onKey, true);
        };
    }, [id]);

    return (
        <div
            ref={host}
            style={{ minHeight: "100vh", display: "flow-root", background: theme === "dark" ? "#0a0a0a" : "#fff" }}
        >
            {theme && <OriginalDemo id={id} theme={theme} isolate={false} minHeight={0} />}
        </div>
    );
}
