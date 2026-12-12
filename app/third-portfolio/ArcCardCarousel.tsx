"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { MarkerHighlight } from "@/components/ui/marker-highlight";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { geometry, offsetOf, place, ringSize, scrollFor, wrapIndex } from "./arc-card-geometry";
import type { PortfolioLocale } from "./locale";
import styles from "./GitHubProjects.module.css";

gsap.registerPlugin(ScrollTrigger);

type ArcCardItem = {
    id: string;
    src: string;
    title: string;
    meta: string;
    href?: string;
};

/**
 * Adapted from the complete Arc Card Carousel supplied by the owner.
 * The long portfolio uses the source's finite, non-looping scroll mode.
 */
export default function ArcCardCarousel({ items, locale }: { items: ArcCardItem[]; locale: PortfolioLocale }) {
    const count = items.length;
    const total = ringSize(count);
    const steps = Math.max(0, count - 1);
    const cards = useMemo(() => Array.from({ length: total }, (_, index) => items[index % count]), [items, total, count]);
    const trackRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const captionRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const position = useRef(0);
    const selectedRef = useRef(0);
    const triggerRef = useRef<ScrollTrigger | null>(null);
    const layoutRef = useRef(geometry(1, 1));
    const [selected, setSelected] = useState(0);
    const reducedMotion = useReducedMotion();
    const current = items[selected];
    const t = (english: string, korean: string) => locale === "en" ? english : korean;

    const paint = useCallback(() => {
        const layout = layoutRef.current;
        cardRefs.current.forEach((card, index) => {
            if (!card) return;
            const offset = offsetOf(index, position.current, total);
            const point = place(offset, 14, layout);
            card.style.transform = `translate3d(${(point.x - layout.cardWidth / 2).toFixed(2)}px, ${(point.y - layout.cardHeight / 2).toFixed(2)}px, 0) rotate(${point.rotation.toFixed(3)}deg)`;
            card.style.zIndex = String(Math.round((total - offset) * 10));
        });
        const next = wrapIndex(position.current, count);
        if (next !== selectedRef.current) {
            selectedRef.current = next;
            setSelected(next);
        }
    }, [count, total]);

    useEffect(() => {
        const stage = stageRef.current;
        const caption = captionRef.current;
        if (!stage || !caption || reducedMotion) return;

        function measure() {
            if (!stage || !caption) return;
            const layout = geometry(stage.clientWidth, stage.clientHeight);
            layoutRef.current = layout;
            cardRefs.current.forEach(card => {
                if (!card) return;
                card.style.width = `${layout.cardWidth}px`;
                card.style.height = `${layout.cardHeight}px`;
            });
            caption.style.setProperty("--caption-top", `${layout.hubY}px`);
            caption.style.setProperty("--caption-left", `${layout.hubX + layout.radius + layout.cardWidth / 2 + Math.max(24, 0.06 * stage.clientHeight)}px`);
            stage.dataset.narrow = String(stage.clientWidth < 0.9 * stage.clientHeight || stage.clientWidth < 640);
            paint();
        }

        measure();
        const resize = new ResizeObserver(measure);
        resize.observe(stage);
        return () => resize.disconnect();
    }, [paint, reducedMotion]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track || count < 2 || reducedMotion) return;
        let target = 0;
        const trigger = ScrollTrigger.create({
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            snap: {
                snapTo: 1 / steps,
                duration: { min: 0.5, max: 1.4 },
                delay: 0.12,
                ease: "power2.inOut",
            },
            onUpdate: self => {
                target = self.progress * steps;
            },
        });
        target = trigger.progress * steps;
        position.current = target;
        triggerRef.current = trigger;

        function tick(_time: number, delta: number) {
            if (document.hidden) return;
            const previous = position.current;
            const next = previous + (target - previous) * (1 - Math.exp(-delta / 110));
            if (previous === target) return;
            position.current = Math.abs(target - next) < 0.0001 ? target : next;
            paint();
        }

        paint();
        gsap.ticker.add(tick);
        return () => {
            gsap.ticker.remove(tick);
            trigger.kill();
            triggerRef.current = null;
        };
    }, [count, paint, reducedMotion, steps]);

    useEffect(() => {
        const caption = captionRef.current;
        if (!caption || reducedMotion) return;
        const tween = gsap.fromTo(
            caption.querySelectorAll("[data-caption-part]"),
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.05 },
        );
        return () => { tween.kill(); };
    }, [selected, reducedMotion]);

    function bringFlat(index: number, focus = false) {
        const next = Math.max(0, Math.min(count - 1, index));
        const trigger = triggerRef.current;
        if (trigger) {
            window.scrollTo({
                top: scrollFor(next, steps, trigger.start, trigger.end),
                behavior: "smooth",
            });
        }
        if (focus) cardRefs.current[next]?.focus({ preventScroll: true });
    }

    function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const direction = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0;
        if (!direction && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : index + direction;
        bringFlat(next, true);
    }

    if (!count || !current) return null;

    return (
        <div
            ref={trackRef}
            className={styles["arc-track"]}
            style={{ "--arc-scroll-span": 1 + steps * 0.6 } as CSSProperties}
            lang={locale}
            data-arc-count={count}
            data-reduced-motion={reducedMotion ? "true" : "false"}
            role="region"
            aria-roledescription={t("carousel", "캐러셀")}
            aria-label={t("GitHub projects", "깃허브 프로젝트")}
        >
            <div ref={stageRef} className={styles["arc-stage"]}>
                <div className={styles["arc-wheel"]}>
                    {cards.map((item, index) => (
                        <button
                            key={`${item.id}-${index}`}
                            ref={element => { cardRefs.current[index] = element; }}
                            type="button"
                            className={styles["arc-card"]}
                            data-project-id={item.id}
                            aria-label={t(`Inspect ${item.title}`, `${item.title} 프로젝트 살펴보기`)}
                            aria-pressed={selected === index}
                            tabIndex={selected === index ? 0 : -1}
                            onClick={() => bringFlat(index)}
                            onKeyDown={event => handleKeys(event, index)}
                        >
                            <Image src={item.src} width={560} height={340} alt="" unoptimized draggable={false} />
                        </button>
                    ))}
                </div>
                <div ref={captionRef} className={styles["arc-caption"]}>
                    <h3 data-caption-part>
                        <MarkerHighlight key={current.id}>{current.title}</MarkerHighlight>
                    </h3>
                    <p data-caption-part>{current.meta}</p>
                    {current.href ? (
                        <a data-caption-part href={current.href}>{t("Open repository", "저장소 열기")}</a>
                    ) : (
                        <span className={styles["private-state"]} data-caption-part>{t("Private project", "비공개 프로젝트")}</span>
                    )}
                </div>
                <p className={styles["arc-sr"]} aria-live="polite" aria-atomic="true">{current.title}</p>
            </div>
            <div className={styles["arc-still"]}>
                {items.map(item => (
                    <article key={item.id}>
                        <Image src={item.src} width={560} height={340} alt="" unoptimized draggable={false} />
                        <h3>{item.title}</h3>
                        <p>{item.meta}</p>
                        {item.href ? <a href={item.href}>{t("Open repository", "저장소 열기")}</a> : <span>{t("Private project", "비공개 프로젝트")}</span>}
                    </article>
                ))}
            </div>
        </div>
    );
}
