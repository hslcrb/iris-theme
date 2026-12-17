"use client";

import { useEffect, useRef } from "react";
import type { Subject } from "./atlas-rig";
import type { Studio } from "./atlas-studio";
import "./atlas-object.css";

type ObjectProps = { subject: Subject; active: boolean; pose: number; flavour?: number };

// The original drawing stays in place while loading and on unsupported hardware.
// Only the live chapter pays for the WebGL context or a model request.
export function AtlasObject({ subject, active, pose, flavour }: ObjectProps) {
    const host = useRef<HTMLSpanElement>(null);
    const studio = useRef<Studio | null>(null);
    const position = useRef(pose);

    useEffect(() => {
        position.current = pose;
        studio.current?.draw(pose);
    }, [pose]);

    useEffect(() => {
        const slot = host.current;
        if (!slot || !active || !window.WebGL2RenderingContext) return;
        const controller = new AbortController();
        const canvas = document.createElement("canvas");
        slot.append(canvas);

        const redraw = () => studio.current?.draw(position.current);
        const observer = new ResizeObserver(redraw);
        observer.observe(slot);
        const start = async () => {
            try {
                const { buildStudio } = await import("./atlas-studio");
                if (controller.signal.aborted) return;
                const view = await buildStudio(canvas, subject, flavour, controller.signal);
                if (controller.signal.aborted) { view.dispose(); return; }
                studio.current = view;
                redraw();
            } catch {
                // A failed download or shader must never hide the original SVG/poster.
                canvas.removeAttribute("data-drawn");
            }
        };
        void start();
        return () => {
            controller.abort();
            observer.disconnect();
            studio.current?.dispose();
            studio.current = null;
            canvas.remove();
        };
    }, [active, subject, flavour]);

    return <span aria-hidden="true" className="atlas-object" data-subject={subject} ref={host} />;
}
