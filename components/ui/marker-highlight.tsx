"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import styles from "./marker-highlight.module.css";

type MarkerHighlightProps = {
    children: ReactNode;
    className?: string;
};

export function MarkerHighlight({ children, className }: MarkerHighlightProps) {
    const marker = useRef<HTMLElement>(null);
    const background = useRef<HTMLSpanElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        if (reduced || !marker.current || !background.current) return;
        const context = gsap.context(() => {
            gsap.fromTo(background.current, { scaleX: 0 }, {
                scaleX: 1,
                duration: 0.6,
                ease: "power3.out",
            });
            gsap.fromTo(marker.current, { color: "#f5f5f5" }, {
                color: "#111111",
                duration: 0.3,
                delay: 0.15,
            });
        }, marker);
        return () => context.revert();
    }, [reduced]);

    return (
        <mark
            ref={marker}
            className={[styles["marker-highlight"], className].filter(Boolean).join(" ")}
        >
            <span ref={background} className={styles["marker-background"]} aria-hidden="true" />
            {children}
        </mark>
    );
}
