"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type TouchEvent } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Minus, Plus, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PresentationData, PresentationImage, PresentationSlide } from "./types";
import styles from "./CasePresentation.module.css";

const selectionSpring = { type: "spring" as const, stiffness: 360, damping: 36 };
const nativeInteraction = "input, textarea, select, dialog, iframe, [contenteditable]:not([contenteditable='false']), [data-native-deck]";

function hasScrollableParent(target: Element, boundary: HTMLElement, axis: "x" | "y") {
    let element: Element | null = target;
    while (element && element !== boundary) {
        if (element instanceof HTMLElement) {
            const style = getComputedStyle(element);
            const overflow = axis === "y" ? style.overflowY : style.overflowX;
            const distance = axis === "y"
                ? element.scrollHeight - element.clientHeight
                : element.scrollWidth - element.clientWidth;
            if (/(auto|scroll)/.test(overflow) && distance > 2) return true;
        }
        element = element.parentElement;
    }
    return false;
}

function EvidenceCanvas({ image }: { image: PresentationImage }) {
    const [zoom, setZoom] = useState(1);
    const [viewportWidth, setViewportWidth] = useState(image.width);
    const viewport = useRef<HTMLDivElement>(null);
    const origin = useRef<{ pointerId: number; x: number; y: number; left: number; top: number } | null>(null);
    const naturalZoom = Math.max(1, image.width / Math.max(1, viewportWidth));
    const maximumZoom = Math.max(3, naturalZoom * 1.5);

    useEffect(() => {
        const element = viewport.current;
        if (!element) return;
        const observer = new ResizeObserver(() => setViewportWidth(element.clientWidth));
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    function start(event: PointerEvent<HTMLDivElement>) {
        if (zoom <= 1 || event.button !== 0 || !event.isPrimary) return;
        origin.current = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            left: event.currentTarget.scrollLeft,
            top: event.currentTarget.scrollTop,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function move(event: PointerEvent<HTMLDivElement>) {
        if (!origin.current || origin.current.pointerId !== event.pointerId) return;
        event.currentTarget.scrollLeft = origin.current.left - event.clientX + origin.current.x;
        event.currentTarget.scrollTop = origin.current.top - event.clientY + origin.current.y;
    }

    function reset() {
        setZoom(1);
        viewport.current?.scrollTo({ left: 0, top: 0, behavior: "instant" });
    }

    return (
        <div className={styles["evidence-canvas"]} data-native-deck>
            <div className={styles["canvas-toolbar"]}>
                <button type="button" aria-label="자료 축소" disabled={zoom <= 1} onClick={() => setZoom(Math.max(1, zoom - (zoom > 3 ? 1 : 0.5)))}>
                    <Minus size={17} aria-hidden="true" />
                </button>
                <output aria-live="polite">{Math.round(zoom * 100)}%</output>
                <button type="button" aria-label="자료 확대" disabled={zoom >= maximumZoom} onClick={() => setZoom(Math.min(maximumZoom, zoom + (zoom >= 3 ? 1 : 0.5)))}>
                    <Plus size={17} aria-hidden="true" />
                </button>
                <button className={styles["natural-size"]} type="button" onClick={() => setZoom(naturalZoom)}>원본 크기</button>
                <button type="button" aria-label="화면에 맞추기" onClick={reset}>
                    <RotateCcw size={16} aria-hidden="true" />
                </button>
            </div>
            <div
                ref={viewport}
                className={styles["canvas-viewport"]}
                tabIndex={0}
                role="region"
                aria-label={`${image.label} 확대 자료`}
                onPointerDown={start}
                onPointerMove={move}
                onPointerUp={() => { origin.current = null; }}
                onPointerCancel={() => { origin.current = null; }}
                onLostPointerCapture={() => { origin.current = null; }}
                style={{ touchAction: zoom > 1 ? "none" : "pan-x pan-y", cursor: zoom > 1 ? "grab" : "auto" }}
            >
                <div style={{ width: `${zoom * 100}%` }}>
                    <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized draggable={false} />
                </div>
            </div>
            <a className={styles["source-link"]} href={image.source}>{image.label}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
    );
}

function Artwork({ image, eager = false }: { image: PresentationImage; eager?: boolean }) {
    const dialog = useRef<HTMLDialogElement>(null);
    return (
        <figure className={`${styles.artwork} ${image.width / image.height > 6 ? styles["wide-artwork"] : ""}`}>
            <button type="button" className={styles["artwork-trigger"]} style={{ aspectRatio: `${image.width} / ${image.height}` }} onClick={() => dialog.current?.showModal()} aria-label={`${image.label} 확대해서 보기`}>
                <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    loading={eager ? "eager" : "lazy"}
                    unoptimized
                    style={{ objectPosition: image.position ?? "center" }}
                />
                <span className={styles["inspect-label"]}><Expand size={15} aria-hidden="true" />확대</span>
            </button>
            <figcaption>{image.label}</figcaption>
            <dialog ref={dialog} className={styles["image-dialog"]} aria-label={`${image.label} 원본 확대`}>
                <div className={styles["dialog-header"]}>
                    <strong>{image.label}</strong>
                    <button type="button" onClick={() => dialog.current?.close()} aria-label="확대 화면 닫기"><X size={22} aria-hidden="true" /></button>
                </div>
                <EvidenceCanvas image={image} />
            </dialog>
        </figure>
    );
}

function SlideHeading({ slide, projectName }: { slide: PresentationSlide; projectName?: string }) {
    return (
        <div className={styles["slide-heading"]}>
            {projectName && <p className={styles["project-name"]}>{projectName}</p>}
            <h2 id={`heading-${slide.id}`}>{slide.title}</h2>
            <p className={styles.lede}>{slide.body}</p>
        </div>
    );
}

function SlideFacts({ slide }: { slide: PresentationSlide }) {
    if (!slide.facts?.length) return null;
    return (
        <dl className={styles["facts-row"]}>
            {slide.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
    );
}

function SlideLinks({ slide }: { slide: PresentationSlide }) {
    if (!slide.links?.length) return null;
    return (
        <div className={styles["source-row"]}>
            {slide.links.map(link => <a key={link.href} href={link.href}>{link.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}
        </div>
    );
}

function Comparison({ slide }: { slide: PresentationSlide }) {
    const [reveal, setReveal] = useState(50);
    const dragging = useRef<number | null>(null);
    const before = slide.images?.[0];
    const after = slide.images?.[1];
    if (!before || !after) return null;

    function update(event: PointerEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        setReveal(Math.round(100 - Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * 100));
    }

    return (
        <div className={styles.comparison} data-no-swipe>
            <div className={styles["compare-labels"]}><span>기존 화면</span><span>리디자인</span></div>
            <div
                className={styles["compare-canvas"]}
                onPointerDown={event => {
                    if (event.button !== 0 || !event.isPrimary) return;
                    dragging.current = event.pointerId;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    update(event);
                }}
                onPointerMove={event => { if (dragging.current === event.pointerId) update(event); }}
                onPointerUp={() => { dragging.current = null; }}
                onPointerCancel={() => { dragging.current = null; }}
                onLostPointerCapture={() => { dragging.current = null; }}
            >
                <Image src={before.src} fill alt={before.alt} unoptimized draggable={false} style={{ objectPosition: before.position ?? "top center" }} />
                <div className={styles["compare-after"]} style={{ clipPath: `inset(0 0 0 ${100 - reveal}%)` }}>
                    <Image src={after.src} fill alt={after.alt} unoptimized draggable={false} style={{ objectPosition: after.position ?? "top center" }} />
                </div>
                <span className={styles["compare-divider"]} style={{ left: `${100 - reveal}%` }} aria-hidden="true">
                    <span><ArrowLeft size={16} /><ArrowRight size={16} /></span>
                </span>
            </div>
            <div>
                <label className={styles["range-label"]} htmlFor={`compare-${slide.id}`}><span>끌어서 비교</span><output>리디자인 {reveal}%</output></label>
                <input
                    id={`compare-${slide.id}`}
                    className={styles.range}
                    type="range"
                    min="0"
                    max="100"
                    value={reveal}
                    aria-label="리디자인 표시 비율"
                    aria-valuetext={`리디자인 ${reveal}퍼센트`}
                    onChange={event => setReveal(Number(event.target.value))}
                />
                <div className={styles["source-row"]}>
                    <a href={before.source}>기존 전체 화면<ArrowUpRight size={14} aria-hidden="true" /></a>
                    <a href={after.source}>리디자인 전체 화면<ArrowUpRight size={14} aria-hidden="true" /></a>
                </div>
            </div>
        </div>
    );
}

function Explorer({ slide, deckId }: { slide: PresentationSlide; deckId: string }) {
    const [selected, setSelected] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const reduced = useReducedMotion();
    const items = slide.choices ?? [];
    const item = items[selected];
    if (!item) return null;

    return (
        <div className={styles["slide-grid"]}>
            <div className={styles["slide-copy"]} tabIndex={0} aria-label={`${slide.label} 설명`}>
                <SlideHeading slide={slide} />
                <div className={styles["choice-list"]} role="group" aria-label={`${slide.label} 선택`}>
                    {items.map((choice, index) => (
                        <button
                            type="button"
                            key={choice.id}
                            aria-pressed={selected === index}
                            aria-controls={`choice-panel-${slide.id}`}
                            onClick={() => { setSelected(index); setFlipped(false); }}
                        >
                            {selected === index && <motion.span className={styles["choice-active"]} layoutId={`${deckId}-${slide.id}-choice`} transition={reduced ? { duration: 0 } : selectionSpring} />}
                            <span>{choice.label}</span>
                        </button>
                    ))}
                </div>
                <SlideFacts slide={slide} />
                <SlideLinks slide={slide} />
            </div>
            <div id={`choice-panel-${slide.id}`} className={styles["choice-container"]}>
                <AnimatePresence initial={false} mode="wait">
                    <motion.div
                        className={styles["choice-panel"]}
                        key={item.id}
                        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduced ? 0 : -6 }}
                        transition={{ duration: reduced ? 0 : 0.16 }}
                    >
                        {item.image && (
                            <div className={styles["choice-media"]}>
                                {(slide.kind === "map" || item.image.width / item.image.height > 6) ? <EvidenceCanvas image={item.image} /> : item.backImage ? (
                                    <div className={styles["flip-scene"]}>
                                        <motion.div
                                            className={styles["flip-card"]}
                                            animate={{ rotateY: flipped ? 180 : 0 }}
                                            transition={reduced ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <div className={styles["flip-front"]} inert={flipped} aria-hidden={flipped}><Artwork image={item.image} /></div>
                                            <div className={styles["flip-back"]} inert={!flipped} aria-hidden={!flipped}><Artwork image={item.backImage} /></div>
                                        </motion.div>
                                    </div>
                                ) : <Artwork image={item.image} />}
                            </div>
                        )}
                        <div className={styles["choice-description"]} tabIndex={0} aria-label={`${item.label} 자료 설명`}>
                            <div aria-live="polite" aria-atomic="true">
                                <h3>{item.title}</h3>
                                <p>{item.body}</p>
                            </div>
                            {item.facts?.length ? <ul className={styles["fact-list"]}>{item.facts.map(fact => <li key={fact}>{fact}</li>)}</ul> : null}
                            {(item.backImage || item.href) && (
                                <div className={styles["choice-actions"]}>
                                    {item.backImage && (
                                        <button className={styles["flip-button"]} type="button" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
                                            <RotateCcw size={16} aria-hidden="true" />{flipped ? "앞면 보기" : "뒷면 보기"}
                                        </button>
                                    )}
                                    {item.href && <a className={styles["source-link"]} href={item.href}>원본 보기<ArrowUpRight size={14} aria-hidden="true" /></a>}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

function LiveDemo({ data }: { data: PresentationData }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (open) dialog.current?.showModal();
    }, [open]);

    return (
        <>
            <button className={styles["demo-button"]} type="button" onClick={() => setOpen(true)}>사이트 시연</button>
            <dialog ref={dialog} className={`${styles["image-dialog"]} ${styles["live-dialog"]}`} aria-label={`${data.name} 사이트 시연`} onClose={() => setOpen(false)}>
                <div className={styles["dialog-header"]}>
                    <a href={data.liveHref}>실제 사이트 열기<ArrowUpRight size={15} aria-hidden="true" /></a>
                    <button type="button" onClick={() => dialog.current?.close()} aria-label="시연 닫기"><X size={22} aria-hidden="true" /></button>
                </div>
                {open && <iframe src={data.liveHref} title={`${data.name} 실제 작업 사이트`} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />}
            </dialog>
        </>
    );
}

function StandardSlide({ slide, data }: { slide: PresentationSlide; data: PresentationData }) {
    return (
        <div className={`${styles["slide-grid"]} ${slide.kind === "cover" ? styles["cover-slide"] : ""}`}>
            <div className={styles["slide-copy"]} tabIndex={0} aria-label={`${slide.label} 설명`}>
                <SlideHeading slide={slide} projectName={slide.kind === "cover" ? data.subtitle : undefined} />
                <SlideFacts slide={slide} />
                {slide.kind === "outro" ? (
                    <div className={styles["finish-actions"]}>
                        <Link className={styles["next-project"]} href={data.next.href}>
                            {data.id === "hetras" ? "세종문화회관 발표" : "포트폴리오로 돌아가기"}<ArrowRight size={22} aria-hidden="true" />
                        </Link>
                        <div className={styles["source-row"]}>
                            <a href={data.liveHref}>실제 사이트<ArrowUpRight size={15} aria-hidden="true" /></a>
                            <LiveDemo data={data} />
                            <a href={data.sourceHref}>발표 원고<ArrowUpRight size={15} aria-hidden="true" /></a>
                        </div>
                    </div>
                ) : <SlideLinks slide={slide} />}
            </div>
            <div className={styles["slide-visual"]}>
                {slide.kind === "compare" ? <Comparison slide={slide} /> : slide.kind === "map" && slide.images?.[0] ? (
                    <EvidenceCanvas image={slide.images[0]} />
                ) : (
                    <div className={styles["image-grid"]}>
                        {slide.images?.map(image => <Artwork key={image.src} image={image} eager={slide.kind === "cover"} />)}
                    </div>
                )}
            </div>
        </div>
    );
}

export function CasePresentation({ data }: { data: PresentationData }) {
    const [[index, direction], setPosition] = useState<[number, number]>([0, 1]);
    const main = useRef<HTMLElement>(null);
    const currentIndex = useRef(0);
    const transitionUntil = useRef(0);
    const touch = useRef<{ x: number; y: number; scrolls: boolean } | null>(null);
    const reduced = useReducedMotion();
    const slide = data.slides[index];

    const go = useCallback((next: number, direct = false) => {
        const now = performance.now();
        if (!direct && now < transitionUntil.current) return false;
        const previous = currentIndex.current;
        const bounded = Math.min(data.slides.length - 1, Math.max(0, next));
        if (bounded === previous) return false;
        if (document.activeElement?.closest("[data-slide], [data-deck-navigation]")) main.current?.focus({ preventScroll: true });
        currentIndex.current = bounded;
        transitionUntil.current = now + (reduced ? 180 : 420);
        setPosition([bounded, bounded > previous ? 1 : -1]);
        return true;
    }, [data.slides.length, reduced]);

    useEffect(() => {
        if (!document.activeElement || document.activeElement === document.body) {
            main.current?.focus({ preventScroll: true });
        }
    }, []);

    useEffect(() => {
        const element = main.current;
        if (!element) return;
        const wheel = { lastAt: 0, accumulated: 0, sign: 0, used: false, lockedUntil: 0 };

        function onWheel(event: WheelEvent) {
            const target = event.target instanceof Element ? event.target : null;
            if (!target || !element) return;
            const now = performance.now();
            if (now - wheel.lastAt > 180) {
                wheel.accumulated = 0;
                wheel.sign = 0;
                wheel.used = false;
            }
            wheel.lastAt = now;
            if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || target.closest(nativeInteraction) || element.querySelector("dialog[open]") || hasScrollableParent(target, element, "y")) {
                wheel.used = true;
                wheel.accumulated = 0;
                return;
            }
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || Math.abs(event.deltaY) < 0.5) return;
            if (event.cancelable) event.preventDefault();
            if (wheel.used || now < wheel.lockedUntil) return;
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
            const delta = event.deltaY * unit;
            const sign = Math.sign(delta);
            if (wheel.sign && wheel.sign !== sign) wheel.accumulated = 0;
            wheel.sign = sign;
            wheel.accumulated += delta;
            if (Math.abs(wheel.accumulated) < 56) return;
            wheel.used = true;
            wheel.lockedUntil = now + 600;
            go(currentIndex.current + sign);
        }

        element.addEventListener("wheel", onWheel, { passive: false });
        return () => element.removeEventListener("wheel", onWheel);
    }, [go]);

    function keys(event: KeyboardEvent<HTMLElement>) {
        const target = event.target instanceof Element ? event.target : null;
        if (!target || event.defaultPrevented || event.repeat || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || target.closest(nativeInteraction) || main.current?.querySelector("dialog[open]")) return;
        const vertical = event.key === "ArrowUp" || event.key === "ArrowDown";
        if (vertical && main.current && hasScrollableParent(target, main.current, "y")) return;
        const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? currentIndex.current + 1
            : event.key === "ArrowLeft" || event.key === "ArrowUp" ? currentIndex.current - 1
            : event.key === "Home" ? 0
            : event.key === "End" ? data.slides.length - 1
            : null;
        if (next === null) return;
        event.preventDefault();
        go(next, event.key === "Home" || event.key === "End");
    }

    function touchStart(event: TouchEvent<HTMLElement>) {
        touch.current = null;
        const target = event.target instanceof Element ? event.target : null;
        if (!target || event.touches.length !== 1 || target.closest(`${nativeInteraction}, button, a, [data-no-swipe]`) || main.current?.querySelector("dialog[open]")) return;
        touch.current = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY,
            scrolls: main.current ? hasScrollableParent(target, main.current, "y") : false,
        };
    }

    function touchEnd(event: TouchEvent<HTMLElement>) {
        const start = touch.current;
        touch.current = null;
        if (!start || !event.changedTouches[0]) return;
        const dx = event.changedTouches[0].clientX - start.x;
        const dy = event.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            go(currentIndex.current + (dx < 0 ? 1 : -1));
        } else if (!start.scrolls && Math.abs(dy) >= 72 && Math.abs(dy) > Math.abs(dx) * 1.4) {
            go(currentIndex.current + (dy < 0 ? 1 : -1));
        }
    }

    return (
        <MotionConfig reducedMotion="user">
            <LayoutGroup id={`case-${data.id}`}>
                <main
                    ref={main}
                    className={styles.presentation}
                    lang="ko"
                    tabIndex={-1}
                    onKeyDown={keys}
                    onTouchStart={touchStart}
                    onTouchEnd={touchEnd}
                    onTouchCancel={() => { touch.current = null; }}
                    aria-label={`${data.name} 프로젝트 발표`}
                    aria-describedby="presentation-instructions"
                    aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home End"
                >
                    <h1 className={styles["sr-only"]}>{data.name} 리디자인 발표</h1>
                    <p id="presentation-instructions" className={styles["sr-only"]}>방향키와 세로 스크롤, 화면 쓸기로 장을 넘길 수 있습니다. 확대 자료와 입력 도구에서는 원래 조작이 유지됩니다.</p>
                    <div className={styles.stage}>
                        <AnimatePresence initial={false} mode="wait" custom={direction}>
                            <motion.section
                                key={slide.id}
                                data-slide
                                id={`chapter-${slide.id}`}
                                aria-labelledby={`heading-${slide.id}`}
                                aria-roledescription="슬라이드"
                                className={styles.slide}
                                custom={direction}
                                variants={{
                                    enter: (value: number) => ({ opacity: 0, x: reduced ? 0 : value * 22 }),
                                    visible: { opacity: 1, x: 0 },
                                    exit: (value: number) => ({ opacity: 0, x: reduced ? 0 : value * -16 }),
                                }}
                                initial="enter"
                                animate="visible"
                                exit="exit"
                                transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {slide.choices?.length ? <Explorer slide={slide} deckId={data.id} /> : <StandardSlide slide={slide} data={data} />}
                            </motion.section>
                        </AnimatePresence>
                    </div>
                    <nav className={styles["assistive-navigation"]} data-deck-navigation aria-label="발표 장 이동">
                        <button type="button" disabled={index === 0} onClick={() => go(currentIndex.current - 1)}>이전 장</button>
                        <button type="button" disabled={index === data.slides.length - 1} onClick={() => go(currentIndex.current + 1)}>다음 장</button>
                    </nav>
                    <p className={styles["sr-only"]} aria-live="polite" aria-atomic="true">{data.slides.length}장 중 {index + 1}장. {slide.label}.</p>
                </main>
            </LayoutGroup>
        </MotionConfig>
    );
}
