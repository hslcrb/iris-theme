"use client";

import Image from "next/image";
import {
    AnimatePresence,
    motion,
    useAnimationFrame,
    useInView,
    useReducedMotion,
} from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Expand, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { PortfolioLocale } from "./locale";
import { capabilityGroups, credentials, iaGroups, rentalSteps, textFor, visitorSteps } from "./portfolio-data";
import styles from "./PortfolioExperience.module.css";

export type ViewerItem =
    | { kind: "site"; title: string; href: string }
    | { kind: "image"; title: string; src: string; alt: string; width: number; height: number };

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
    const reduced = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={false}
            whileInView={reduced ? {} : { y: [18, 0] }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

const railItems = [
    { id: "sejong-home", href: "#sejong", name: { en: "Sejong Center", ko: "세종문화회관" }, image: "/images/portfolio/sejong-home-ilmu.webp", en: "A clearer way into culture", ko: "문화로 들어가는 더 선명한 길", shape: "wide" },
    { id: "hetras-product", href: "#hetras", name: { en: "hetras", ko: "hetras" }, image: "/images/portfolio/figma-hetras-hero.webp", en: "A product story, from the first frame", ko: "첫 화면에서 시작되는 제품 이야기", shape: "portrait" },
    { id: "sejong-programs", href: "#sejong-structure", name: { en: "Find your way", ko: "목적에 맞는 길" }, image: "/images/portfolio/sejong-programs.webp", en: "Explore the information architecture", ko: "정보구조를 직접 살펴보기", shape: "wide" },
    { id: "hetras-notes", href: "#hetras-artwork", name: { en: "The scent unfolds", ko: "향이 펼쳐지는 순서" }, image: "/images/portfolio/figma-hetras-scents-full.webp", en: "Follow the detail-page sequence", ko: "상세 페이지의 전개 따라가기", shape: "portrait" },
] as const;

export function ProjectRail({ locale }: { locale: PortfolioLocale }) {
    const viewport = useRef<HTMLUListElement>(null);
    const visible = useInView(viewport, { margin: "80px" });
    const reduced = useReducedMotion();
    const direction = useRef(1);
    const position = useRef(0);
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focusWithin, setFocusWithin] = useState(false);
    const [coarse, setCoarse] = useState(false);
    const l = (en: string, ko: string) => locale === "en" ? en : ko;

    useEffect(() => {
        const query = window.matchMedia("(pointer: coarse)");
        const update = () => setCoarse(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    useAnimationFrame((_, delta) => {
        const list = viewport.current;
        if (!list) return;
        if (paused || hovered || focusWithin || coarse || reduced || !visible || document.hidden) {
            position.current = list.scrollLeft;
            return;
        }
        const end = list.scrollWidth - list.clientWidth;
        if (end <= 1) return;
        if (list.scrollLeft >= end - 1) direction.current = -1;
        if (list.scrollLeft <= 1) direction.current = 1;
        position.current = Math.max(0, Math.min(end, position.current + direction.current * Math.min(delta, 40) * 0.028));
        list.scrollLeft = position.current;
    });

    function step(direction: number) {
        setPaused(true);
        viewport.current?.scrollBy({ left: direction * viewport.current.clientWidth * 0.6, behavior: reduced ? "instant" : "smooth" });
    }

    return (
        <div className={styles["project-rail"]}>
            <ul
                ref={viewport}
                className={styles["rail-track"]}
                aria-label={l("Explore the 2026 projects", "2026 프로젝트 둘러보기")}
                onPointerEnter={() => setHovered(true)}
                onPointerLeave={() => setHovered(false)}
                onPointerDown={() => setPaused(true)}
                onFocusCapture={() => setFocusWithin(true)}
                onBlurCapture={event => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
                }}
            >
                {railItems.map(item => (
                    <motion.li key={item.id} className={styles["rail-card"]} data-shape={item.shape} whileHover={reduced ? {} : { y: -7 }}>
                        <a href={item.href}>
                            <Image src={item.image} alt="" fill sizes="(max-width: 680px) 78vw, 480px" />
                            <div className={styles["rail-caption"]}>
                                <div><h3>{textFor(item.name, locale)}</h3><p>{item[locale]}</p></div>
                                <ArrowUpRight aria-hidden="true" />
                            </div>
                        </a>
                    </motion.li>
                ))}
            </ul>
            <div className={styles["rail-controls"]}>
                <p>{l("A first look. The thinking is just below.", "먼저 결과를 보고, 아래에서 판단의 과정을 살펴보세요.")}</p>
                <div>
                    {!reduced && !coarse && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>
                        {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
                        {paused ? l("Play", "재생") : l("Pause", "멈춤")}
                    </button>}
                    <button type="button" onClick={() => step(-1)} aria-label={l("Previous projects", "이전 프로젝트")}><ArrowLeft aria-hidden="true" size={20} /></button>
                    <button type="button" onClick={() => step(1)} aria-label={l("Next projects", "다음 프로젝트")}><ArrowRight aria-hidden="true" size={20} /></button>
                </div>
            </div>
        </div>
    );
}

export function ProjectViewer({ item, locale, onClose }: { item: ViewerItem | null; locale: PortfolioLocale; onClose: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const opener = useRef<HTMLElement | null>(null);
    const [zoomed, setZoomed] = useState(false);
    const l = (en: string, ko: string) => locale === "en" ? en : ko;

    useEffect(() => {
        if (!item || !dialog.current) return;
        opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        dialog.current.showModal();
        closeButton.current?.focus({ preventScroll: true });
    }, [item]);

    if (!item) return null;

    return (
        <dialog
            ref={dialog}
            className={styles["project-dialog"]}
            aria-labelledby="project-viewer-title"
            onClose={() => {
                setZoomed(false);
                onClose();
                opener.current?.focus({ preventScroll: true });
            }}
            onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        >
            <div className={styles["dialog-content"]}>
                <header className={styles["dialog-header"]}>
                    <h2 id="project-viewer-title">{item.title}</h2>
                    <div>
                        {item.kind === "site" ? <a href={item.href}>{l("Open full site", "전체 사이트 열기")} <ArrowUpRight aria-hidden="true" size={17} /></a>
                            : <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}><Expand aria-hidden="true" size={17} />{zoomed ? l("Fit", "화면에 맞추기") : l("Zoom", "확대")}</button>}
                        <button ref={closeButton} type="button" className={styles["close-button"]} onClick={() => dialog.current?.close()} aria-label={l("Close preview", "미리보기 닫기")}><X aria-hidden="true" size={22} /></button>
                    </div>
                </header>
                {item.kind === "site" ? <>
                    <p className={styles["embed-note"]}>{l("This is the live project. If it cannot display here, open the full site above.", "실제 운영 중인 프로젝트입니다. 이 화면에서 열리지 않으면 위의 전체 사이트 링크를 이용해 주세요.")}</p>
                    <iframe title={item.title} src={item.href} className={styles["live-frame"]} referrerPolicy="strict-origin-when-cross-origin" allow="fullscreen" />
                </> : <div className={styles["image-viewport"]} data-zoomed={zoomed} tabIndex={0} role="region" aria-label={l("Scrollable project artwork", "스크롤할 수 있는 프로젝트 이미지")}>
                    <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={zoomed ? `${item.width}px` : "90vw"} />
                </div>}
            </div>
        </dialog>
    );
}

export function JourneyExplorer({ locale }: { locale: PortfolioLocale }) {
    const [audience, setAudience] = useState<"visitor" | "hirer">("visitor");
    const [selected, setSelected] = useState(0);
    const [group, setGroup] = useState(0);
    const reduced = useReducedMotion();
    const l = (en: string, ko: string) => locale === "en" ? en : ko;
    const steps = audience === "visitor" ? visitorSteps : rentalSteps;

    return (
        <div className={styles["journey-explorer"]}>
            <div className={styles["segmented-control"]} aria-label={l("Choose a user journey", "이용자 여정 선택")} role="group">
                <button type="button" aria-pressed={audience === "visitor"} onClick={() => { setAudience("visitor"); setSelected(0); }}>{l("I'm visiting", "공연을 보러 왔어요")}</button>
                <button type="button" aria-pressed={audience === "hirer"} onClick={() => { setAudience("hirer"); setSelected(0); }}>{l("I'm hiring a venue", "공간을 빌리고 싶어요")}</button>
            </div>
            <ol className={styles["journey-steps"]}>
                {steps.map((step, index) => <li key={`${audience}-${index}`}>
                    <button type="button" onClick={() => setSelected(index)} aria-pressed={selected === index} aria-controls="journey-detail">
                        <span className={styles["step-mark"]}>{index < selected ? <Check aria-hidden="true" size={18} /> : index + 1}</span>
                        <span>{textFor(step.title, locale)}</span>
                    </button>
                </li>)}
            </ol>
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={`${audience}-${selected}`}
                    id="journey-detail"
                    className={styles["journey-detail"]}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? {} : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    aria-live="polite"
                >
                    <ArrowDown aria-hidden="true" size={24} />
                    <h4>{textFor(steps[selected].title, locale)}</h4>
                    <p>{textFor(steps[selected].detail, locale)}</p>
                </motion.div>
            </AnimatePresence>
            <div className={styles["ia-explorer"]}>
                <h4>{l("Five clear entry points", "다섯 개의 명확한 출발점")}</h4>
                <p>{l("Explore the planned navigation", "설계한 메뉴를 하나씩 살펴보세요")}</p>
                <div className={styles["ia-buttons"]} role="group" aria-label={l("Information architecture groups", "정보구조 메뉴 그룹")}>
                    {iaGroups.map((item, index) => <button type="button" key={item.title.en} aria-pressed={group === index} aria-controls="ia-children" onClick={() => setGroup(index)}>{textFor(item.title, locale)}</button>)}
                </div>
                <motion.ul id="ia-children" key={group} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} className={styles["ia-children"]} aria-live="polite">
                    {iaGroups[group].items.map(item => <li key={item.en}>{textFor(item, locale)}</li>)}
                </motion.ul>
            </div>
        </div>
    );
}

export function CapabilityList({ locale }: { locale: PortfolioLocale }) {
    const [open, setOpen] = useState<string | null>("structure-and-design");
    const reduced = useReducedMotion();
    return (
        <div className={styles["capability-list"]}>
            {capabilityGroups.map(item => <div key={item.id} className={styles["capability-item"]}>
                <h3><button type="button" aria-expanded={open === item.id} aria-controls={`capability-${item.id}`} onClick={() => setOpen(value => value === item.id ? null : item.id)}>
                    {textFor(item.title, locale)}<ChevronDown aria-hidden="true" size={24} />
                </button></h3>
                <AnimatePresence initial={false}>
                    {open === item.id && <motion.div id={`capability-${item.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.25 }} className={styles["capability-content"]}>
                        <p>{textFor(item.description, locale)}</p>
                        <ul aria-label={locale === "en" ? "Tools and technologies" : "활용 도구와 기술"}>{item.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                    </motion.div>}
                </AnimatePresence>
            </div>)}
        </div>
    );
}

export function CredentialCards({ locale }: { locale: PortfolioLocale }) {
    const reduced = useReducedMotion();
    return (
        <ol className={styles["credential-grid"]}>
            {credentials.map((item, index) => <motion.li
                key={item.id}
                className={styles["credential-card"]}
                initial={false}
                whileInView={reduced ? {} : { y: [35 + index * 10, 0], rotate: [index % 2 ? 3 : -3, 0] }}
                viewport={{ once: true, amount: 0.35 }}
                whileHover={reduced ? {} : { y: -8, rotate: index % 2 ? 1 : -1 }}
                transition={{ type: "spring", stiffness: 130, damping: 20 }}
            >
                <div className={styles["credential-top"]}><span className={styles["credential-symbol"]} aria-hidden="true">{index === 0 ? "↗" : ["", "P", "X", "H"][index]}</span><time dateTime={item.date.replace(".", "-")}>{item.date}</time></div>
                <h3>{textFor(item.name, locale)}</h3>
                <p>{textFor(item.detail, locale)}</p>
                <div className={styles["credential-bottom"]}>
                    <span>{textFor(item.issuer, locale)}</span>
                    {item.grade && <strong>{locale === "en" ? `Grade ${item.grade}` : `${item.grade}등급`}</strong>}
                </div>
            </motion.li>)}
        </ol>
    );
}
