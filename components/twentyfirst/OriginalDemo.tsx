"use client";

import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { demoLoaders, demoMinimumHeights, type OriginalDemoId } from "./generated/registry";
import { isIsolatedOriginal, previewInteractionMessage, previewResizeMessage } from "./isolation";
import "./generated/styles.css";

const demos = Object.fromEntries(
    Object.entries(demoLoaders).map(([id, load]) => [id, lazy(load)]),
) as Record<OriginalDemoId, ReturnType<typeof lazy>>;

type Props = {
    id: OriginalDemoId;
    theme?: "light" | "dark";
    className?: string;
    minHeight?: CSSProperties["minHeight"];
    isolate?: boolean;
};

/** Integration boundary only; each child is the original, unchanged demo. */
export default function OriginalDemo({ id, theme = "light", className = "", minHeight, isolate = isIsolatedOriginal(id) }: Props) {
    const host = useRef<HTMLDivElement>(null);
    const frame = useRef<HTMLIFrameElement>(null);
    const [mounted, setMounted] = useState(false);
    const [frameHeight, setFrameHeight] = useState(0);
    const Demo = demos[id];
    const reservedHeight = minHeight ?? demoMinimumHeights[id];

    useEffect(() => {
        const element = host.current;
        if (!element) return;
        if (!("IntersectionObserver" in window)) {
            const frame = requestAnimationFrame(() => setMounted(true));
            return () => cancelAnimationFrame(frame);
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setMounted(true);
                observer.disconnect();
            }
        }, { rootMargin: "600px 0px" });
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isolate) return;
        const onMessage = (event: MessageEvent) => {
            if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
            const data = event.data;
            if (!data || data.id !== id) return;
            if (data.type === previewInteractionMessage) {
                window.dispatchEvent(new Event(previewInteractionMessage));
                return;
            }
            if (data.type !== previewResizeMessage ||
                typeof data.height !== "number" || !Number.isFinite(data.height) || data.height <= 0) return;
            const height = Math.ceil(data.height);
            setFrameHeight((previous) => Math.abs(previous - height) > 1 ? height : previous);
        };
        // Reset to the responsive reserve when the outer viewport changes. This
        // breaks the iframe min-h-screen feedback loop before measuring again.
        const onResize = () => setFrameHeight(0);
        window.addEventListener("message", onMessage);
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("message", onMessage);
            window.removeEventListener("resize", onResize);
        };
    }, [id, isolate]);

    return (
        <div
            ref={host}
            className={`twentyfirst-original ${theme === "dark" ? "dark" : ""} ${className}`}
            data-original-id={id}
            style={{ minHeight: reservedHeight }}
            lang="en"
        >
            {mounted && isolate ? (
                <iframe
                    ref={frame}
                    src={`/third-portfolio/originals/${id}/?theme=${theme}`}
                    title={`${id.split("-").join(" ")} original component demo`}
                    loading="lazy"
                    style={{ width: "100%", height: frameHeight || reservedHeight, minHeight: reservedHeight, border: 0, display: "block" }}
                />
            ) : mounted ? (
                <Suspense fallback={<div style={{ minHeight: reservedHeight }} aria-hidden="true" />}>
                    <Demo />
                </Suspense>
            ) : <div style={{ minHeight: reservedHeight }} aria-hidden="true" />}
        </div>
    );
}

export type { OriginalDemoId };
