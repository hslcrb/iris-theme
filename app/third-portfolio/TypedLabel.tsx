"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./TypedLabel.module.css";

export default function TypedLabel({ text }: { text: string }) {
    const label = useRef<HTMLSpanElement>(null);
    const visibleText = useRef<HTMLSpanElement>(null);
    const inView = useInView(label, { once: true, amount: 1 });
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const element = visibleText.current;
        if (!element || !inView || reduceMotion) return;
        const characters = Array.from(text);
        element.textContent = "";
        let previous = -1;
        const animation = animate(0, characters.length, {
            duration: Math.min(1.4, characters.length * 0.055),
            ease: "linear",
            onUpdate(value) {
                const count = Math.floor(value);
                if (count === previous) return;
                previous = count;
                element.textContent = characters.slice(0, count).join("");
            },
            onComplete() {
                element.textContent = text;
            },
        });
        return () => {
            animation.stop();
            element.textContent = text;
        };
    }, [inView, reduceMotion, text]);

    return (
        <span ref={label} className={styles.label}>
            <span className={styles["screen-reader-text"]}>{text}</span>
            <span className={styles.reserve} aria-hidden="true">{text}</span>
            <span ref={visibleText} className={styles.text} aria-hidden="true">{text}</span>
        </span>
    );
}
