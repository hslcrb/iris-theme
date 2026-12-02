"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type TouchEvent } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Minus, Plus, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { MarkerHighlight } from "@/components/ui/marker-highlight";
import DeeperenceAnalysis from "./DeeperenceAnalysis";
import type { PresentationBeat, PresentationData, PresentationImage, PresentationSlide } from "./types";
import { beatForChoice, movePresentation, slideBeats, type PresentationPosition } from "./steps";
import { createPresentationWheelGesture, readPresentationWheelGesture } from "./wheel-gesture";
import styles from "./CasePresentation.module.css";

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

function EmphasizedTitle({ text, highlight, id, large = false, level = 2, alternatives = [] }: {
    text: string;
    highlight?: string;
    id?: string;
    large?: boolean;
    level?: 2 | 3;
    alternatives?: { text: string; highlight?: string }[];
}) {
    const heading = useRef<HTMLHeadingElement>(null);
    const reduced = useReducedMotion();
    const split = highlight ? text.indexOf(highlight) : -1;
    const Heading = level === 3 ? "h3" : "h2";

    useEffect(() => {
        if (!heading.current) return;
        const context = gsap.context(() => {
            if (!reduced) {
                gsap.fromTo("[data-heading-line]", { opacity: 0 }, {
                    opacity: 1,
                    duration: 0.35,
                    stagger: 0.04,
                    ease: "power2.out",
                });
            }
        }, heading);
        return () => context.revert();
    }, [text, highlight, reduced]);

    return (
        <Heading
            ref={heading}
            id={id}
            className={`${styles["steady-heading"]}${large ? ` ${styles["question-title"]}` : ""}`}
        >
            <span className={styles["heading-content"]}>
                {split >= 0 && highlight ? (
                    <span data-heading-line>
                        {text.slice(0, split)}
                        <MarkerHighlight key={`${text}-${highlight}`}>{highlight}</MarkerHighlight>
                        {text.slice(split + highlight.length)}
                    </span>
                ) : text.split("\n").map((line, index) => (
                    <span className={styles["heading-line"]} data-heading-line key={`${line}-${index}`}>{line}</span>
                ))}
            </span>
            {alternatives.map((alternative, index) => {
                const start = alternative.highlight ? alternative.text.indexOf(alternative.highlight) : -1;
                return (
                    <span className={styles["heading-measure"]} aria-hidden="true" key={`${alternative.text}-${index}`}>
                        {start >= 0 && alternative.highlight ? (
                            <>
                                {alternative.text.slice(0, start)}
                                <span className={styles["heading-highlight-space"]}>{alternative.highlight}</span>
                                {alternative.text.slice(start + alternative.highlight.length)}
                            </>
                        ) : alternative.text}
                    </span>
                );
            })}
        </Heading>
    );
}

function FadingParagraphs({ texts, activeText, className }: { texts: string[]; activeText: string; className?: string }) {
    const reduced = useReducedMotion();
    return (
        <div className={styles["text-crossfade"]} aria-live="polite" aria-atomic="true">
            {[...new Set([...texts, activeText])].map(text => (
                <motion.p
                    key={text}
                    className={className}
                    aria-hidden={text !== activeText}
                    inert={text !== activeText}
                    initial={false}
                    animate={{ opacity: text === activeText ? 1 : 0 }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                >
                    {text}
                </motion.p>
            ))}
        </div>
    );
}

function SlideHeading({ slide, beat, projectName }: { slide: PresentationSlide; beat: PresentationBeat; projectName?: string }) {
    return (
        <div className={styles["slide-heading"]}>
            {projectName && <p className={styles["project-name"]}>{projectName}</p>}
            <EmphasizedTitle
                id={`heading-${slide.id}`}
                text={beat.title ?? slide.title}
                highlight={beat.highlight}
                alternatives={slideBeats(slide).map(item => ({ text: item.title ?? slide.title, highlight: item.highlight }))}
            />
            <FadingParagraphs
                texts={slideBeats(slide).map(item => item.body ?? slide.body)}
                activeText={beat.body ?? slide.body}
                className={styles.lede}
            />
        </div>
    );
}

function SlideFacts({ slide, beat }: { slide: PresentationSlide; beat: PresentationBeat }) {
    const reduced = useReducedMotion();
    if (!slide.facts?.length) return null;
    return (
        <dl className={styles["facts-row"]}>
            {slide.facts.map((fact, index) => (
                <motion.div
                    key={`${fact.label}-${fact.value}`}
                    data-active={beat.fact === index}
                    animate={{ opacity: beat.fact === undefined || index <= beat.fact ? 1 : 0.7 }}
                    transition={{ duration: reduced ? 0 : 0.3 }}
                >
                    <dt>{fact.label}</dt><dd>{fact.value}</dd>
                </motion.div>
            ))}
        </dl>
    );
}

function Comparison({ slide, initialReveal }: { slide: PresentationSlide; initialReveal: number }) {
    const [reveal, setReveal] = useState(initialReveal);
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
            </div>
        </div>
    );
}

function Explorer({ slide, beat, chooseBeat }: { slide: PresentationSlide; beat: PresentationBeat; chooseBeat: (beat: number) => void }) {
    const selected = beat.choice ?? 0;
    const flipped = Boolean(beat.flipped);
    const reduced = useReducedMotion();
    const items = slide.choices ?? [];
    const item = items[selected];
    if (!item) return null;

    return (
        <div className={styles["slide-grid"]} data-kind={slide.kind}>
            <div className={styles["slide-copy"]} tabIndex={0} aria-label={`${slide.label} 설명`}>
                <SlideHeading slide={slide} beat={beat} />
                <div
                    id={`${slide.id}-choices`}
                    className={styles["choice-list"]}
                    data-choice-group
                    role="group"
                    aria-label={`${slide.label} 선택`}
                >
                    {items.map((choice, index) => (
                        <button
                            type="button"
                            key={choice.id}
                            aria-pressed={selected === index}
                            aria-controls={`choice-panel-${slide.id}`}
                            onClick={() => chooseBeat(beatForChoice(slide, index))}
                        >
                            <motion.span
                                className={styles["choice-active"]}
                                aria-hidden="true"
                                initial={false}
                                animate={{ opacity: selected === index ? 1 : 0 }}
                                transition={{ duration: reduced ? 0 : 0.2 }}
                            />
                            <span>{choice.label}</span>
                        </button>
                    ))}
                </div>
                <div className={styles["text-crossfade"]} aria-live="polite" aria-atomic="true">
                    {items.map((choice, index) => (
                        <motion.div
                            key={choice.id}
                            className={styles["choice-description"]}
                            aria-hidden={selected !== index}
                            inert={selected !== index}
                            initial={false}
                            animate={{ opacity: selected === index ? 1 : 0 }}
                            transition={{ duration: reduced ? 0 : 0.2 }}
                        >
                            {slide.id === "review-process" && selected === index ? (
                                <EmphasizedTitle
                                    level={3}
                                    text={choice.title}
                                    highlight={index === 0 ? "관람과 대관" : index === 1 ? "무엇을 먼저" : "갈 곳"}
                                />
                            ) : <h3>{choice.title}</h3>}
                            <p>{choice.body}</p>
                            {choice.facts?.length ? <ul className={styles["fact-list"]}>{choice.facts.map(fact => <li key={fact}>{fact}</li>)}</ul> : null}
                        </motion.div>
                    ))}
                </div>
                {items.some(choice => choice.backImage) && (
                    <button
                        className={styles["flip-button"]}
                        type="button"
                        disabled={!item.backImage}
                        aria-hidden={!item.backImage}
                        aria-pressed={flipped}
                        onClick={() => chooseBeat(beatForChoice(slide, selected, !flipped))}
                    >
                        <RotateCcw size={18} aria-hidden="true" />{flipped ? "앞면 보기" : "뒷면 보기"}
                    </button>
                )}
                <SlideFacts slide={slide} beat={beat} />
            </div>
            <div id={`choice-panel-${slide.id}`} className={styles["choice-container"]}>
                <AnimatePresence initial={false} mode="wait">
                    <motion.div
                        className={styles["choice-panel"]}
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {item.image && (
                            <div className={styles["choice-media"]}>
                                {(slide.kind === "map" || item.image.width / item.image.height > 6) ? <EvidenceCanvas image={item.image} /> : item.backImage ? (
                                    <div className={styles["flip-scene"]}>
                                        <motion.div className={styles["flip-card"]} animate={{ rotateY: flipped ? 180 : 0 }} transition={reduced ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                                            <div className={styles["flip-front"]} inert={flipped} aria-hidden={flipped}><Artwork image={item.image} /></div>
                                            <div className={styles["flip-back"]} inert={!flipped} aria-hidden={!flipped}><Artwork image={item.backImage} /></div>
                                        </motion.div>
                                    </div>
                                ) : <Artwork image={item.image} />}
                            </div>
                        )}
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
                    <a href={data.liveHref}>실제 사이트 열기</a>
                    <button type="button" onClick={() => dialog.current?.close()} aria-label="시연 닫기"><X size={22} aria-hidden="true" /></button>
                </div>
                {open && <iframe src={data.liveHref} title={`${data.name} 실제 작업 사이트`} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />}
            </dialog>
        </>
    );
}

function StandardSlide({ slide, data, beat, beatIndex }: { slide: PresentationSlide; data: PresentationData; beat: PresentationBeat; beatIndex: number }) {
    if (slide.kind === "question") {
        return (
            <div
                id={`${slide.id}-question`}
                className={styles["question-slide"]}
                tabIndex={0}
                role="region"
                aria-label={`${slide.label} 설명`}
            >
                <EmphasizedTitle
                    id={`heading-${slide.id}`}
                    text={beat.title ?? slide.title}
                    highlight={beat.highlight}
                    alternatives={slideBeats(slide).map(item => ({ text: item.title ?? slide.title, highlight: item.highlight }))}
                    large
                />
                <FadingParagraphs
                    texts={slideBeats(slide).map(item => item.body ?? slide.body)}
                    activeText={beat.body ?? slide.body}
                />
            </div>
        );
    }
    return (
        <div className={`${styles["slide-grid"]} ${slide.kind === "cover" ? styles["cover-slide"] : ""}`} data-kind={slide.kind}>
            <div className={styles["slide-copy"]} tabIndex={0} aria-label={`${slide.label} 설명`}>
                <SlideHeading slide={slide} beat={beat} projectName={slide.kind === "cover" ? data.subtitle : undefined} />
                <SlideFacts slide={slide} beat={beat} />
                {slide.kind === "outro" && (
                    <div className={styles["finish-actions"]}>
                        <Link className={styles["next-project"]} href={data.next.href}>
                            {data.id === "hetras" ? "세종문화회관 발표" : "포트폴리오로 돌아가기"}<ArrowRight size={22} aria-hidden="true" />
                        </Link>
                        <div className={styles["source-row"]}>
                            <a href={data.liveHref}>실제 사이트</a>
                            <LiveDemo data={data} />
                        </div>
                    </div>
                )}
            </div>
            <div className={styles["slide-visual"]}>
                {data.id === "hetras" && slide.id === "reference-criteria" ? (
                    <DeeperenceAnalysis />
                ) : slide.kind === "compare" ? (
                    <Comparison key={beatIndex} slide={slide} initialReveal={beat.comparison ?? 50} />
                ) : slide.kind === "map" && slide.images?.[0] ? (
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
    const [position, setPosition] = useState<PresentationPosition>({ slide: 0, beat: 0 });
    const main = useRef<HTMLElement>(null);
    const current = useRef<PresentationPosition>({ slide: 0, beat: 0 });
    const transitionUntil = useRef(0);
    const wheel = useRef(createPresentationWheelGesture());
    const touch = useRef<{ x: number; y: number; scrolls: boolean; scrollsHorizontally: boolean } | null>(null);
    // Temporary, opt-in input observation; removed after the production check.
    const inputTrace = useRef<{ enabled: boolean; lastAt: number | null; entries: unknown[] }>({ enabled: false, lastAt: null, entries: [] });
    const reduced = useReducedMotion();
    const slide = data.slides[position.slide];
    const beats = slideBeats(slide);
    const beat = beats[position.beat];

    const beginInputTrace = useCallback((event: WheelEvent | KeyboardEvent<HTMLElement> | TouchEvent<HTMLElement>) => {
        if (!inputTrace.current.enabled) return null;
        const raw = "nativeEvent" in event ? event.nativeEvent : event;
        const target = raw.target instanceof Element ? raw.target : null;
        const wheelEvent = raw.type === "wheel" ? raw as WheelEvent : null;
        const keyEvent = raw.type === "keydown" ? raw as KeyboardEvent<HTMLElement>["nativeEvent"] : null;
        const touchEvent = raw.type.startsWith("touch") ? raw as TouchEvent<HTMLElement>["nativeEvent"] : null;
        const point = touchEvent?.changedTouches[0];
        const at = performance.now();
        const horizontal = wheelEvent ? Math.abs(wheelEvent.deltaX) > Math.abs(wheelEvent.deltaY) : keyEvent ? /Arrow(Left|Right)/.test(keyEvent.key) : false;
        const native = Boolean(target && (target.closest(touchEvent ? `${nativeInteraction}, button, a, [data-no-swipe]` : nativeInteraction) || main.current?.querySelector("dialog[open]") || (main.current && hasScrollableParent(target, main.current, horizontal ? "x" : "y")))) || Boolean(wheelEvent && horizontal) || Boolean(raw.ctrlKey || raw.metaKey || raw.altKey || raw.shiftKey);
        return {
            type: raw.type,
            at,
            before: { ...current.current },
            target: target?.tagName.toLowerCase() ?? null,
            native,
            trusted: raw.isTrusted,
            key: keyEvent ? (/^(Arrow(Up|Down|Left|Right)|Home|End|PageUp|PageDown| )$/.test(keyEvent.key) ? keyEvent.key === " " ? "Space" : keyEvent.key : "other") : undefined,
            repeat: keyEvent?.repeat,
            composing: keyEvent?.isComposing,
            deltaMode: wheelEvent?.deltaMode,
            deltaX: wheelEvent?.deltaX ?? (point && touch.current ? point.clientX - touch.current.x : undefined),
            deltaY: wheelEvent?.deltaY ?? (point && touch.current ? point.clientY - touch.current.y : undefined),
            touches: touchEvent?.touches.length,
            transitionRemaining: Math.max(0, transitionUntil.current - at),
            wheelGap: wheelEvent && Number.isFinite(wheel.current.lastAt) ? at - wheel.current.lastAt : null,
            wheelBefore: wheelEvent ? { ...wheel.current } : undefined,
        };
    }, []);

    const finishInputTrace = useCallback((event: WheelEvent | KeyboardEvent<HTMLElement> | TouchEvent<HTMLElement>, entry: NonNullable<ReturnType<typeof beginInputTrace>>) => {
        const after = { ...current.current };
        const direction = Math.sign(after.slide !== entry.before.slide ? after.slide - entry.before.slide : after.beat - entry.before.beat);
        const native = entry.native || (entry.type === "wheel" && wheel.current.native);
        inputTrace.current.entries.push({
            ...entry,
            gap: inputTrace.current.lastAt === null ? null : entry.at - inputTrace.current.lastAt,
            native,
            classification: native ? "native" : direction ? "deck" : "held",
            direction,
            after,
            defaultPrevented: event.defaultPrevented,
            wheelAfter: entry.type === "wheel" ? { ...wheel.current } : undefined,
        });
        inputTrace.current.lastAt = entry.at;
        inputTrace.current.entries = inputTrace.current.entries.slice(-32);
        main.current?.setAttribute("data-input-trace", JSON.stringify(inputTrace.current.entries));
    }, []);

    useEffect(() => {
        const element = main.current;
        const trace = inputTrace.current;
        trace.enabled = new URLSearchParams(window.location.search).get("inspect-input") === "1";
        if (trace.enabled) element?.setAttribute("data-input-trace", "[]");
        return () => {
            trace.enabled = false;
            element?.removeAttribute("data-input-trace");
        };
    }, []);

    const commit = useCallback((next: PresentationPosition, direct = false) => {
        const now = performance.now();
        if (!Number.isInteger(next.slide) || !Number.isInteger(next.beat) || next.slide < 0 || next.slide >= data.slides.length || next.beat < 0 || next.beat >= slideBeats(data.slides[next.slide]).length) return false;
        if (!direct && now < transitionUntil.current) return false;
        const previous = current.current;
        if (next.slide === previous.slide && next.beat === previous.beat) return false;
        const changedSlide = next.slide !== previous.slide;
        const active = document.activeElement;
        const group = !changedSlide ? active?.closest("[data-choice-group]") : null;
        const choice = slideBeats(data.slides[next.slide])[next.beat].choice;
        const nextChoice = group && choice !== undefined ? group.querySelectorAll<HTMLButtonElement>("button")[choice] : null;
        if (nextChoice) nextChoice.focus({ preventScroll: true });
        else if (active?.closest("[data-slide], [data-deck-navigation]")) main.current?.focus({ preventScroll: true });
        current.current = next;
        transitionUntil.current = now + (reduced ? 120 : changedSlide ? 450 : data.slides[next.slide].kind === "gift" ? 560 : 320);
        setPosition(next);
        return true;
    }, [data.slides, reduced]);

    const move = useCallback((direction: -1 | 1) => commit(movePresentation(data.slides, current.current, direction)), [commit, data.slides]);

    function chooseBeat(slideId: string, beat: number) {
        if (data.slides[current.current.slide].id !== slideId) return;
        commit({ slide: current.current.slide, beat }, true);
    }

    useEffect(() => {
        if (!document.activeElement || document.activeElement === document.body) main.current?.focus({ preventScroll: true });
    }, []);

    useEffect(() => {
        const element = main.current;
        if (!element) return;
        function onWheel(event: WheelEvent) {
            const inspection = beginInputTrace(event);
            try {
                const target = event.target instanceof Element ? event.target : null;
                if (!target || !element) return;
                const now = performance.now();
                const native = Boolean(event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || target.closest(nativeInteraction) || element.querySelector("dialog[open]") || hasScrollableParent(target, element, "y") || Math.abs(event.deltaX) > Math.abs(event.deltaY));
                const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
                const delta = event.deltaY * unit;
                const direction = readPresentationWheelGesture(wheel.current, {
                    time: now,
                    delta,
                    native,
                    ready: now >= transitionUntil.current,
                });
                if (wheel.current.native || Math.abs(delta) < 0.5) return;
                if (event.cancelable) event.preventDefault();
                if (direction) move(direction);
            } finally {
                if (inspection) finishInputTrace(event, inspection);
            }
        }

        element.addEventListener("wheel", onWheel, { passive: false });
        return () => element.removeEventListener("wheel", onWheel);
    }, [move, beginInputTrace, finishInputTrace]);

    function keys(event: KeyboardEvent<HTMLElement>) {
        const inspection = beginInputTrace(event);
        try {
            const target = event.target instanceof Element ? event.target : null;
            if (!target || event.defaultPrevented || event.repeat || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || target.closest(nativeInteraction) || main.current?.querySelector("dialog[open]")) return;
            const vertical = event.key === "ArrowUp" || event.key === "ArrowDown";
            if (vertical && main.current && hasScrollableParent(target, main.current, "y")) return;
            const horizontal = event.key === "ArrowLeft" || event.key === "ArrowRight";
            if (horizontal && main.current && hasScrollableParent(target, main.current, "x")) return;
            const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : null;
            if (direction !== null) {
                event.preventDefault();
                move(direction);
            } else if (event.key === "Home" || event.key === "End") {
                event.preventDefault();
                const slideIndex = event.key === "Home" ? 0 : data.slides.length - 1;
                commit({ slide: slideIndex, beat: event.key === "Home" ? 0 : slideBeats(data.slides[slideIndex]).length - 1 }, true);
            }
        } finally {
            if (inspection) finishInputTrace(event, inspection);
        }
    }

    function touchStart(event: TouchEvent<HTMLElement>) {
        const inspection = beginInputTrace(event);
        try {
            touch.current = null;
            const target = event.target instanceof Element ? event.target : null;
            if (!target || event.touches.length !== 1 || target.closest(`${nativeInteraction}, button, a, [data-no-swipe]`) || main.current?.querySelector("dialog[open]")) return;
            touch.current = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY,
                scrolls: main.current ? hasScrollableParent(target, main.current, "y") : false,
                scrollsHorizontally: main.current ? hasScrollableParent(target, main.current, "x") : false,
            };
        } finally {
            if (inspection) finishInputTrace(event, inspection);
        }
    }

    function touchEnd(event: TouchEvent<HTMLElement>) {
        const inspection = beginInputTrace(event);
        try {
            const start = touch.current;
            touch.current = null;
            if (!start || !event.changedTouches[0]) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (!start.scrollsHorizontally && Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
            else if (!start.scrolls && Math.abs(dy) >= 72 && Math.abs(dy) > Math.abs(dx) * 1.4) move(dy < 0 ? 1 : -1);
        } finally {
            if (inspection) finishInputTrace(event, inspection);
        }
    }

    function touchCancel(event: TouchEvent<HTMLElement>) {
        const inspection = beginInputTrace(event);
        touch.current = null;
        if (inspection) finishInputTrace(event, inspection);
    }

    const first = position.slide === 0 && position.beat === 0;
    const last = position.slide === data.slides.length - 1 && position.beat === beats.length - 1;

    return (
        <MotionConfig reducedMotion="user">
            <main
                id={`${data.id}-presentation`}
                ref={main}
                className={styles.presentation}
                lang="ko"
                tabIndex={-1}
                onKeyDown={keys}
                onTouchStart={touchStart}
                onTouchEnd={touchEnd}
                onTouchCancel={touchCancel}
                aria-label={`${data.name} 프로젝트 발표`}
                aria-describedby="presentation-instructions"
                aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home End"
                data-current-slide={slide.id}
                data-beat-index={position.beat}
                data-beat-count={beats.length}
            >
                <h1 className={styles["sr-only"]}>{data.name} 리디자인 발표</h1>
                <p id="presentation-instructions" className={styles["sr-only"]}>방향키와 세로 스크롤은 현재 장의 설명과 선택 항목을 차례로 진행한 뒤 다음 장으로 이동합니다. 반대 방향은 이전 단계로 돌아갑니다. 확대 자료와 입력 도구에서는 원래 조작이 유지됩니다.</p>
                <div className={styles.stage}>
                    <AnimatePresence initial={false} mode="wait">
                        <motion.section
                            key={slide.id}
                            data-slide
                            id={`chapter-${slide.id}`}
                            aria-labelledby={`heading-${slide.id}`}
                            aria-roledescription="슬라이드"
                            className={styles.slide}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {slide.choices?.length ? <Explorer slide={slide} beat={beat} chooseBeat={next => chooseBeat(slide.id, next)} /> : <StandardSlide slide={slide} data={data} beat={beat} beatIndex={position.beat} />}
                        </motion.section>
                    </AnimatePresence>
                </div>
                <nav
                    id={`${data.id}-presentation-navigation`}
                    className={styles["assistive-navigation"]}
                    data-deck-navigation
                    aria-label="발표 단계 이동"
                >
                    <button type="button" disabled={first} onClick={() => move(-1)}>이전 단계</button>
                    <button type="button" disabled={last} onClick={() => move(1)}>다음 단계</button>
                </nav>
                <p className={styles["sr-only"]} aria-live="polite" aria-atomic="true">{data.slides.length}장 중 {position.slide + 1}장. {slide.label}. {beats.length}단계 중 {position.beat + 1}단계.</p>
            </main>
        </MotionConfig>
    );
}
