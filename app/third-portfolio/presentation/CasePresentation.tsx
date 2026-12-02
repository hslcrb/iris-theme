"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Expand, Minus, Plus, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PresentationData, PresentationImage, PresentationSlide } from "./types";
import styles from "./CasePresentation.module.css";

const spring = { type: "spring" as const, stiffness: 320, damping: 32 };

function EvidenceCanvas({ image }: { image: PresentationImage }) {
    const [zoom, setZoom] = useState(1);
    const viewport = useRef<HTMLDivElement>(null);
    const origin = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

    function start(event: PointerEvent<HTMLDivElement>) {
        if (zoom <= 1 || event.button !== 0) return;
        origin.current = { x: event.clientX, y: event.clientY, left: event.currentTarget.scrollLeft, top: event.currentTarget.scrollTop };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function move(event: PointerEvent<HTMLDivElement>) {
        if (!origin.current) return;
        event.currentTarget.scrollLeft = origin.current.left - event.clientX + origin.current.x;
        event.currentTarget.scrollTop = origin.current.top - event.clientY + origin.current.y;
    }

    return (
        <div className={styles["evidence-canvas"]} data-native-keys data-no-swipe>
            <div className={styles["canvas-toolbar"]}>
                <span>확대하고 움직이며 원본 읽기</span>
                <div>
                    <button type="button" aria-label="도식 축소" disabled={zoom <= 1} onClick={() => setZoom(Math.max(1, zoom - 0.5))}><Minus size={16} /></button>
                    <output aria-live="polite">{Math.round(zoom * 100)}%</output>
                    <button type="button" aria-label="도식 확대" disabled={zoom >= 3} onClick={() => setZoom(Math.min(3, zoom + 0.5))}><Plus size={16} /></button>
                    <button type="button" aria-label="원본 보기 초기화" onClick={() => { setZoom(1); viewport.current?.scrollTo({ left: 0, top: 0 }); }}><RotateCcw size={15} /></button>
                </div>
            </div>
            <div
                ref={viewport}
                className={styles["canvas-viewport"]}
                tabIndex={0}
                role="region"
                aria-label={`${image.label} 확대 보기`}
                onPointerDown={start}
                onPointerMove={move}
                onPointerUp={() => { origin.current = null; }}
                onPointerCancel={() => { origin.current = null; }}
                onLostPointerCapture={() => { origin.current = null; }}
                style={{ touchAction: zoom > 1 ? "none" : "pan-y", cursor: zoom > 1 ? "grab" : "auto" }}
            >
                <div style={{ width: `${zoom * 100}%` }}>
                    <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized draggable={false} />
                </div>
            </div>
            <a className={styles["source-link"]} href={image.source}>{image.label} 원본<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
    );
}

function Artwork({ image, eager = false, cover = false }: { image: PresentationImage; eager?: boolean; cover?: boolean }) {
    const dialog = useRef<HTMLDialogElement>(null);
    return (
        <figure className={`${styles.artwork} ${cover ? styles["cover-artwork"] : ""} ${image.width / image.height > 6 ? styles["wide-artwork"] : ""}`}>
            <button type="button" className={styles["artwork-trigger"]} onClick={() => dialog.current?.showModal()} aria-label={`${image.label} 확대해서 보기`}>
                <Image src={image.src} width={image.width} height={image.height} alt={image.alt} loading={eager ? "eager" : "lazy"} unoptimized style={{ objectPosition: image.position ?? "top center" }} />
                <span className={styles["inspect-label"]}><Expand size={14} aria-hidden="true" />확대해서 보기</span>
            </button>
            <figcaption>{image.label}<span>실제 작업 화면</span></figcaption>
            <dialog ref={dialog} className={styles["image-dialog"]} aria-label={`${image.label} 원본 확대`}>
                <div className={styles["dialog-header"]}><strong>{image.label}</strong><button type="button" onClick={() => dialog.current?.close()} aria-label="확대 화면 닫기"><X size={22} /></button></div>
                <EvidenceCanvas image={image} />
            </dialog>
        </figure>
    );
}

function FloatingArtwork({ image }: { image: PresentationImage }) {
    const reduced = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rx = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), spring);
    const ry = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), spring);
    function follow(event: PointerEvent<HTMLDivElement>) {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width - 0.5);
        y.set((event.clientY - rect.top) / rect.height - 0.5);
    }
    return (
        <div className={styles["floating-stage"]} onPointerMove={follow} onPointerLeave={() => { x.set(0); y.set(0); }}>
            <motion.div style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry }}>
                <Artwork image={image} eager cover />
            </motion.div>
        </div>
    );
}

function Cover({ slide, data }: { slide: PresentationSlide; data: PresentationData }) {
    return (
        <div className={styles["cover-grid"]}>
            <div className={styles["cover-copy"]}>
                <p className={styles.eyebrow}>{data.subtitle}</p>
                <h2>{slide.title}</h2>
                <p className={styles.lede}>{slide.body}</p>
                <div className={styles["cover-facts"]}>
                    {(slide.facts ?? [{ label: "기획·디자인·구현", value: "이호세" }, { label: "프로젝트", value: data.name }]).map(fact => <div key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}
                </div>
                <p className={styles["cover-invitation"]}>화면을 직접 움직이며, 디자인의 이유를 따라가 보세요.<ArrowRight size={17} aria-hidden="true" /></p>
            </div>
            {slide.images?.[0] && <FloatingArtwork image={slide.images[0]} />}
        </div>
    );
}

function Comparison({ slide }: { slide: PresentationSlide }) {
    const [reveal, setReveal] = useState(50);
    const dragging = useRef(false);
    const before = slide.images?.[0];
    const after = slide.images?.[1];
    if (!before || !after) return null;
    function update(event: PointerEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        setReveal(Math.round(100 - Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * 100));
    }
    return (
        <div data-no-swipe>
            <div className={styles["compare-labels"]}><span>기존 화면</span><span>리디자인</span></div>
            <div
                className={styles["compare-canvas"]}
                onPointerDown={event => { if (event.button !== 0) return; dragging.current = true; event.currentTarget.setPointerCapture(event.pointerId); update(event); }}
                onPointerMove={event => { if (dragging.current) update(event); }}
                onPointerUp={() => { dragging.current = false; }}
                onPointerCancel={() => { dragging.current = false; }}
                onLostPointerCapture={() => { dragging.current = false; }}
            >
                <Image src={before.src} fill alt={before.alt} unoptimized draggable={false} style={{ objectPosition: before.position ?? "center 30%" }} />
                <div className={styles["compare-after"]} style={{ clipPath: `inset(0 0 0 ${100 - reveal}%)` }}><Image src={after.src} fill alt={after.alt} unoptimized draggable={false} style={{ objectPosition: after.position ?? "top center" }} /></div>
                <span className={styles["compare-divider"]} style={{ left: `${100 - reveal}%` }} aria-hidden="true"><span><ArrowLeft size={15} /><ArrowRight size={15} /></span></span>
            </div>
            <label className={styles["range-label"]} htmlFor="presentation-compare"><span>직접 끌어서 비교하기</span><output>리디자인 {reveal}%</output></label>
            <input id="presentation-compare" className={styles.range} type="range" min="0" max="100" value={reveal} aria-label="리디자인 표시 비율" aria-valuetext={`리디자인 ${reveal}퍼센트`} onChange={event => setReveal(Number(event.target.value))} />
            <p className={styles.hint}>같은 프레임으로 비교하기 위해 원본 일부를 잘라 보여 줍니다. 전체 화면은 아래에서 확인할 수 있습니다.</p>
            <div className={styles["source-row"]}><a href={before.source}>기존 원본<ArrowUpRight size={14} /></a><a href={after.source}>리디자인 원본<ArrowUpRight size={14} /></a></div>
        </div>
    );
}

function Explorer({ slide, deckId }: { slide: PresentationSlide; deckId: string }) {
    const [selected, setSelected] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const reduced = useReducedMotion();
    const items = slide.choices ?? [];
    const item = items[selected];
    if (!item) return slide.images?.[0] ? <Artwork image={slide.images[0]} /> : null;
    const shownImage = item.image;
    return (
        <div className={styles["explorer-grid"]}>
            <div className={styles["choice-list"]} role="group" aria-label={`${slide.label} 선택`}>
                {items.map((choice, i) => (
                    <button type="button" key={choice.id} aria-pressed={selected === i} onClick={() => { setSelected(i); setFlipped(false); }}>
                        {selected === i && <motion.span className={styles["choice-active"]} layoutId={`${deckId}-${slide.id}-choice`} transition={reduced ? { duration: 0 } : spring} />}
                        <span className={styles["choice-number"]}>{String(i + 1).padStart(2, "0")}</span>
                        <span>{choice.label}</span><ArrowUpRight size={18} aria-hidden="true" />
                    </button>
                ))}
                <p className={styles.hint}>항목을 누르면 실제 작업과 판단이 함께 바뀝니다.</p>
            </div>
            <AnimatePresence initial={false} mode="wait">
                <motion.div className={styles["choice-panel"]} key={item.id} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0 : 0.2 }}>
                    <div aria-live="polite" aria-atomic="true"><p className={styles.eyebrow}>{item.label}</p><h3>{item.title}</h3><p className={styles["choice-body"]}>{item.body}</p></div>
                    {item.facts && <ul className={styles["fact-list"]}>{item.facts.map(fact => <li key={fact}><Check size={15} aria-hidden="true" />{fact}</li>)}</ul>}
                    {shownImage && (
                        slide.kind === "map" ? <EvidenceCanvas key={item.id} image={shownImage} /> : item.backImage ?
                            <div className={styles["flip-scene"]}>
                                <motion.div className={styles["flip-card"]} animate={{ rotateY: flipped ? 180 : 0 }} transition={reduced ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
                                    <div className={styles["flip-front"]} inert={flipped} aria-hidden={flipped}><Artwork image={shownImage} /></div>
                                    <div className={styles["flip-back"]} inert={!flipped} aria-hidden={!flipped}><Artwork image={item.backImage} /></div>
                                </motion.div>
                            </div> : <div className={styles["choice-art"]}><Artwork image={shownImage} /></div>
                    )}
                    {item.backImage && <button className={styles["flip-button"]} type="button" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}><RotateCcw size={17} aria-hidden="true" />{flipped ? "앞면으로 돌리기" : "뒷면으로 뒤집기"}</button>}
                    {item.href && <a className={styles["source-link"]} href={item.href}>해당 원본 보기<ArrowUpRight size={15} aria-hidden="true" /></a>}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

function Finish({ slide, data }: { slide: PresentationSlide; data: PresentationData }) {
    const [showLive, setShowLive] = useState(false);
    return (
        <div>
            <div className={styles["finish-art"]}>{slide.images?.map(image => <Artwork key={image.src} image={image} />)}</div>
            <div className={styles["finish-actions"]}>
                <a href={data.liveHref}>실제 작업 사이트 열기<ArrowUpRight size={16} /></a>
                <button type="button" aria-expanded={showLive} aria-controls="live-project-preview" onClick={() => setShowLive(!showLive)}>이 화면에서 직접 시연<ChevronDown size={16} /></button>
            </div>
            {showLive && <div id="live-project-preview" className={styles["live-preview"]}><p>제작한 사이트를 직접 조작할 수 있습니다. 표시되지 않으면 실제 작업 사이트 열기를 이용하세요.</p><iframe src={data.liveHref} title={`${data.name} 실제 작업 사이트`} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" /></div>}
            <Link className={styles["next-project"]} href={data.next.href}>
                <span><small>{data.next.label}</small><strong>{data.next.title}</strong><span>현재 탭에서 이어 보기</span></span>
                <ArrowRight size={42} aria-hidden="true" />
            </Link>
        </div>
    );
}

function SlideBody({ slide, data }: { slide: PresentationSlide; data: PresentationData }) {
    if (slide.kind === "cover") return <Cover slide={slide} data={data} />;
    if (slide.kind === "compare") return <Comparison slide={slide} />;
    if (slide.kind === "outro") return <Finish slide={slide} data={data} />;
    if (slide.choices?.length) return <Explorer slide={slide} deckId={data.id} />;
    if (slide.kind === "map" && slide.images?.[0]) return <EvidenceCanvas image={slide.images[0]} />;
    return <div className={styles["image-grid"]}>{slide.images?.map(image => <Artwork key={image.src} image={image} />)}</div>;
}

export function CasePresentation({ data }: { data: PresentationData }) {
    const [[index, direction], setPosition] = useState<[number, number]>([0, 1]);
    const [notes, setNotes] = useState(false);
    const main = useRef<HTMLElement>(null);
    const rail = useRef<HTMLElement>(null);
    const touch = useRef<{ x: number; y: number } | null>(null);
    const reduced = useReducedMotion();
    const slide = data.slides[index];
    useEffect(() => {
        if (!document.activeElement || document.activeElement === document.body) {
            main.current?.focus({ preventScroll: true });
        }
    }, []);
    function go(next: number) {
        const bounded = Math.min(data.slides.length - 1, Math.max(0, next));
        if (bounded === index) return;
        if (document.activeElement?.closest("[data-slide]")) main.current?.focus({ preventScroll: true });
        setPosition([bounded, bounded > index ? 1 : -1]);
        const tab = rail.current?.querySelectorAll("button")[bounded];
        tab?.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "instant" : "smooth" });
    }
    function keys(event: KeyboardEvent<HTMLElement>) {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (event.target as HTMLElement).closest("input, textarea, select, dialog, summary, [contenteditable], [data-native-keys]")) return;
        const next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : event.key === "Home" ? 0 : event.key === "End" ? data.slides.length - 1 : null;
        if (next !== null) { event.preventDefault(); go(next); }
    }
    return (
        <MotionConfig reducedMotion="user"><LayoutGroup id={`case-${data.id}`}>
            <main ref={main} className={styles.presentation} lang="ko" tabIndex={-1} onKeyDown={keys} aria-label={`${data.name} 프로젝트 발표`}>
                <h1 className={styles["sr-only"]}>{data.name} 리디자인 발표</h1>
                <header className={styles.header}>
                    <Link href="/third-portfolio/ko/" className={styles["back-link"]}><ArrowLeft size={16} aria-hidden="true" />포트폴리오</Link>
                    <nav className={styles["project-switch"]} aria-label="발표 프로젝트">
                        <Link href="/third-portfolio/pres/" aria-current={data.id === "hetras" ? "page" : undefined}>헤트라스</Link>
                        <Link href="/pres-2/" aria-current={data.id === "sejong" ? "page" : undefined}>세종문화회관</Link>
                    </nav>
                    <a className={styles["script-link"]} href={data.sourceHref}>발표 원고<ArrowUpRight size={14} aria-hidden="true" /></a>
                </header>
                <div className={styles["deck-meta"]}><span>채용연계 2026 · 이호세</span><span>{data.name} <b>{String(index + 1).padStart(2, "0")}</b> / {String(data.slides.length).padStart(2, "0")}</span></div>
                <nav ref={rail} className={styles["chapter-rail"]} aria-label="발표 목차"><ol>
                    {data.slides.map((chapter, i) => <li key={chapter.id}><button type="button" aria-current={index === i ? "step" : undefined} onClick={() => go(i)}>{index === i && <motion.span className={styles["active-chapter"]} layoutId="chapter-indicator" transition={reduced ? { duration: 0 } : spring} />}<span>{String(i + 1).padStart(2, "0")}</span><span>{chapter.label}</span></button></li>)}
                </ol></nav>
                <div
                    className={styles.stage}
                    onTouchStart={event => { touch.current = null; if (event.touches.length !== 1 || (event.target as HTMLElement).closest("button,a,input,select,dialog,iframe,[data-no-swipe]")) return; touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
                    onTouchEnd={event => { const start = touch.current; touch.current = null; if (!start || !event.changedTouches[0]) return; const dx = event.changedTouches[0].clientX - start.x; const dy = event.changedTouches[0].clientY - start.y; if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 2) go(index + (dx < 0 ? 1 : -1)); }}
                    onTouchCancel={() => { touch.current = null; }}
                >
                    <AnimatePresence initial={false} mode="wait" custom={direction}>
                        <motion.section key={slide.id} data-slide id={`chapter-${slide.id}`} aria-label={`${slide.label}: ${slide.title}`} className={styles.slide} custom={direction}
                            variants={{ enter: (d: number) => ({ opacity: 0, x: reduced ? 0 : d * 38, filter: reduced ? "blur(0px)" : "blur(4px)" }), visible: { opacity: 1, x: 0, filter: "blur(0px)" }, exit: (d: number) => ({ opacity: 0, x: reduced ? 0 : d * -22, filter: "blur(0px)" }) }}
                            initial="enter" animate="visible" exit="exit" transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}>
                            {slide.kind !== "cover" && <div className={styles["slide-heading"]}><p className={styles.eyebrow}>{slide.label}</p><h2>{slide.title}</h2><p>{slide.body}</p></div>}
                            <SlideBody slide={slide} data={data} />
                            {slide.kind !== "cover" && slide.facts?.length ? <dl className={styles["facts-row"]}>{slide.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl> : null}
                            {slide.links?.length ? <div className={styles["source-row"]}>{slide.links.map(link => <a key={link.href} href={link.href}>{link.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div> : null}
                        </motion.section>
                    </AnimatePresence>
                </div>
                <footer className={styles["deck-footer"]}>
                    <button className={styles["notes-toggle"]} type="button" aria-expanded={notes} aria-controls="presentation-notes" onClick={() => setNotes(!notes)}>발표 노트<ChevronDown size={16} aria-hidden="true" /></button>
                    <div className={styles["deck-controls"]}><button type="button" aria-label="이전 장" disabled={index === 0} onClick={() => go(index - 1)}><ArrowLeft size={19} /></button><span>{index + 1} <i>/</i> {data.slides.length}</span><button className={styles["next-button"]} type="button" aria-label="다음 장" disabled={index === data.slides.length - 1} onClick={() => go(index + 1)}><ArrowRight size={19} /></button></div>
                    <span className={styles["keyboard-hint"]}>방향키로 장 넘기기</span>
                </footer>
                <div id="presentation-notes" className={styles["presenter-notes"]} hidden={!notes}><p>{slide.notes}</p><a href={data.sourceHref}>발표 원고 전체 보기<ArrowUpRight size={14} /></a></div>
                <p className={styles["sr-only"]} aria-live="polite" aria-atomic="true">{data.slides.length}장 중 {index + 1}장. {slide.label}.</p>
            </main>
        </LayoutGroup></MotionConfig>
    );
}
