"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { loadFullPage } from "../../lib/load-fullpage";
import ScanlineBloom from "./ScanlineBloom";
import type { PortfolioLocale } from "./locale";
import styles from "./FullpagePrelude.module.css";

export function BloomStatement({ locale }: { locale: PortfolioLocale }) {
    const root = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = root.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    const lines = locale === "ko" ? ["새로운 AI 네이티브", "이전까지 경험하지 못했던", "보다 올라운더의 인재"] : ["A new AI native", "Unlike anything before", "A more versatile all-rounder"];
    return <div ref={root} className={styles.statement} data-visible={visible}>
        {visible && <div className={styles.print} aria-hidden="true"><ScanlineBloom height="100%" interactive={false} frame={false} ink="#a52b43" highlight="#f48b8b" background="#090609" lensRadius={0} glitch={0.05} /></div>}
        <div className={styles.scrim} aria-hidden="true" />
        <h2 className={styles.copy}>{lines.map(line => <span key={line}>{line}</span>)}</h2>
    </div>;
}

// Use fullPage in native-scroll mode: the long seasonal track must never be
// converted into a viewport-height slide or a transformed sticky ancestor.
export default function FullpagePrelude({ opening, statement }: { opening: ReactNode; statement: ReactNode }) {
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = root.current;
        if (!el) return;
        let disposed = false;
        let instance: InstanceType<NonNullable<Window["fullpage"]>> | undefined;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        // fullPage native-scroll mode is restricted to the opening pair.
        // Never install its global wheel capture over the rest of the document.
        // The library is used for its section registration, not scroll locking.
        void loadFullPage().then(FullPage => {
            if (disposed || motion.matches) return;
            instance = new FullPage(el, {
                licenseKey: "gplv3-license", anchors: [], sectionSelector: "[data-prelude-slide]",
                autoScrolling: false, fitToSection: false, keyboardScrolling: false,
                scrollBar: true, scrollOverflow: false, verticalCentered: false,
                navigation: false, controlArrows: false, recordHistory: false,
                scrollingSpeed: 850, observer: false, credits: { enabled: false, label: "", position: "right" },
                afterLoad: () => {}, onLeave: () => {},
            });
        }).catch(() => {});
        let last = 0;
        let lockUntil = 0;
        function onWheel(e: WheelEvent) {
            if (motion.matches || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            if (Math.abs(e.deltaY) < 3) return;
            const slides = Array.from(el!.querySelectorAll<HTMLElement>("[data-prelude-slide]"));
            const offset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--iris-announcement-height")) || 0;
            const y = window.scrollY;
            const positions = slides.map(s => s.getBoundingClientRect().top + y - offset);
            const next = el!.getBoundingClientRect().bottom + y - offset;
            if (y < positions[0] - 8 || y > next + 8) return;
            const now = performance.now();
            if (now < lockUntil) { e.preventDefault(); return; }
            if (Math.abs(y - next) < 8 && e.deltaY > 0) return;
            if (Math.abs(y - positions[0]) < 8 && e.deltaY < 0) return;
            if (now - last > 160) last = now;
            const stops = [...positions, next];
            const target = e.deltaY > 0 ? stops.find(v => v > y + 8) : stops.slice().reverse().find(v => v < y - 8);
            if (target === undefined) return;
            e.preventDefault();
            lockUntil = now + 950;
            window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
        }
        window.addEventListener("wheel", onWheel, { passive: false });
        return () => { disposed = true; window.removeEventListener("wheel", onWheel); instance?.destroy("all"); };
    }, []);
    return <div ref={root} className={styles.prelude}>
        <div data-prelude-slide>{opening}</div>
        <div data-prelude-slide id="ai-native-statement">{statement}</div>
    </div>;
}
