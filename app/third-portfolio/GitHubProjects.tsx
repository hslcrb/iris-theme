"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, LockKeyhole, Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { githubProjects } from "./github-projects";
import type { PortfolioLocale } from "./locale";
import styles from "./GitHubProjects.module.css";

const TURN_SPEED = Math.PI / 28;
const TWO_PI = Math.PI * 2;

/**
 * Reference inspected through 21st.dev: kedhareswer / halo-ring-hero, demo 47133.
 * Its default demo has 24 portrait cards in one continuously rotating ring.
 * This DOM adaptation keeps every project operable and adds shared deceleration.
 */
export default function GitHubProjects({ locale = "ko" }: { locale?: PortfolioLocale }) {
    const stage = useRef<HTMLDivElement>(null);
    const cards = useRef<Array<HTMLButtonElement | null>>([]);
    const phase = useRef(0);
    const halted = useRef(false);
    const centered = useRef<number | null>(null);
    const highlighted = useRef<number | null>(null);
    const wake = useRef<(() => void) | null>(null);
    const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [selected, setSelected] = useState(0);
    const [hovered, setHovered] = useState<number | null>(null);
    const [focused, setFocused] = useState<number | null>(null);
    const [pinned, setPinned] = useState<number | null>(null);
    const [manualPause, setManualPause] = useState(false);
    const reducedMotion = useReducedMotion();
    const pickerId = useId();
    const panelId = useId();
    const paused = manualPause || hovered !== null || focused !== null || pinned !== null;
    const current = githubProjects[selected];
    const t = (en: string, ko: string) => locale === "en" ? en : ko;

    useEffect(() => {
        halted.current = paused;
        centered.current = pinned;
        highlighted.current = hovered ?? focused ?? pinned;
        wake.current?.();
    }, [paused, hovered, focused, pinned]);

    useEffect(() => {
        const element = stage.current;
        if (!element) return;

        let frame = 0;
        let previous = 0;
        let velocity = 0;
        let intersecting = true;
        let width = 1;
        let radiusX = 1;
        let radiusY = 1;

        function paint() {
            cards.current.forEach((card, index) => {
                if (!card) return;
                const angle = index / githubProjects.length * TWO_PI + phase.current;
                const depth = (Math.cos(angle) + 1) / 2;
                const active = centered.current === index;
                const x = active ? 0 : Math.sin(angle) * radiusX;
                const y = active ? 0 : Math.cos(angle) * radiusY;
                const scale = active ? 1.12 : 0.72 + depth * 0.28;
                const yaw = active ? 0 : -Math.sin(angle) * 26;
                const tilt = active ? 0 : -Math.sin(angle) * 12;
                card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) perspective(900px) rotateY(${yaw.toFixed(2)}deg) rotateZ(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
                card.style.zIndex = highlighted.current === index || active ? "60" : String(Math.round(depth * 40));
            });
        }

        function draw(time: number) {
            frame = 0;
            const elapsed = Math.min(0.05, Math.max(0, (time - previous) / 1000));
            previous = time;
            const target = halted.current || reducedMotion ? 0 : TURN_SPEED;
            velocity += (target - velocity) * (1 - Math.exp(-elapsed / 0.13));
            if (Math.abs(velocity) < 0.0001) velocity = 0;
            phase.current = (phase.current + velocity * elapsed) % TWO_PI;
            paint();
            if (intersecting && !document.hidden && (velocity !== 0 || target !== 0)) {
                frame = requestAnimationFrame(draw);
            }
        }

        function kick() {
            if (frame || !intersecting || document.hidden) return;
            previous = performance.now();
            frame = requestAnimationFrame(draw);
        }

        function measure() {
            if (!element) return;
            width = element.clientWidth;
            radiusX = Math.max(width * 0.38, width < 600 ? 250 : 360);
            radiusY = Math.min(130, element.clientHeight * 0.215);
            paint();
            kick();
        }

        function visibility() {
            if (document.hidden) {
                cancelAnimationFrame(frame);
                frame = 0;
            } else {
                kick();
            }
        }

        wake.current = kick;
        measure();
        const resize = new ResizeObserver(measure);
        resize.observe(element);
        const observer = new IntersectionObserver(entries => {
            intersecting = entries.some(entry => entry.isIntersecting);
            if (intersecting) kick();
            else {
                cancelAnimationFrame(frame);
                frame = 0;
            }
        }, { rootMargin: "80px" });
        observer.observe(element);
        document.addEventListener("visibilitychange", visibility);

        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            observer.disconnect();
            document.removeEventListener("visibilitychange", visibility);
            wake.current = null;
        };
    }, [reducedMotion]);

    useEffect(() => () => {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
    }, []);

    function enter(index: number) {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        setHovered(index);
        setSelected(index);
    }

    function leave() {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        leaveTimer.current = setTimeout(() => setHovered(null), 180);
    }

    function choose(index: number) {
        setSelected(index);
        setPinned(index);
    }

    function toggleMotion() {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        setHovered(null);
        setPinned(null);
        setManualPause(!paused);
    }

    return (
        <div className={styles.gallery} lang={locale} data-reduced-motion={reducedMotion ? "true" : "false"}>
            <div className={styles["gallery-toolbar"]}>
                <label className={styles["project-picker"]} htmlFor={pickerId}>
                    <span>{t("Choose a project", "프로젝트 선택")}</span>
                    <select id={pickerId} aria-label={t("Select project", "프로젝트 선택")} value={selected} onChange={event => choose(Number(event.target.value))}>
                        {githubProjects.map((project, index) => <option key={project.id} value={index}>{project.name}</option>)}
                    </select>
                </label>
                <button type="button" className={styles["motion-toggle"]} onClick={toggleMotion} aria-pressed={paused} disabled={Boolean(reducedMotion)}>
                    {paused || reducedMotion ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                    {reducedMotion ? t("Static view", "고정 보기") : paused ? t("Resume motion", "움직임 재생") : t("Pause motion", "움직임 멈추기")}
                </button>
            </div>

            <div ref={stage} className={styles["halo-stage"]} data-halo-count={githubProjects.length}>
                <div className={styles["halo-track"]} aria-hidden="true" />
                <ol className={styles["halo-ring"]} aria-label={t("GitHub projects", "깃허브 프로젝트")}>
                    {githubProjects.map((project, index) => {
                        const angle = index / githubProjects.length * TWO_PI;
                        const revealed = hovered === index || focused === index || pinned === index;
                        return (
                            <li key={project.id} className={styles["project-slot"]}>
                                <button
                                    ref={element => { cards.current[index] = element; }}
                                    type="button"
                                    className={styles["project-card"]}
                                    data-project-id={project.id}
                                    data-revealed={revealed ? "true" : "false"}
                                    aria-label={t(`Inspect ${project.name}`, `${project.name} 프로젝트 살펴보기`)}
                                    aria-pressed={selected === index}
                                    aria-controls={panelId}
                                    onPointerEnter={event => { if (event.pointerType === "mouse") enter(index); }}
                                    onPointerLeave={event => { if (event.pointerType === "mouse") leave(); }}
                                    onFocus={event => {
                                        setFocused(index);
                                        setSelected(index);
                                        if (event.currentTarget.matches(":focus-visible")) setPinned(index);
                                    }}
                                    onBlur={() => setFocused(null)}
                                    onClick={() => choose(index)}
                                    style={{
                                        "--initial-x": Math.sin(angle),
                                        "--initial-y": Math.cos(angle),
                                        "--initial-scale": 0.72 + (Math.cos(angle) + 1) * 0.14,
                                        "--initial-tilt": `${-Math.sin(angle) * 12}deg`,
                                        zIndex: Math.round((Math.cos(angle) + 1) * 20),
                                    } as CSSProperties}
                                >
                                    <Image src={project.image} alt="" width={432} height={768} unoptimized draggable={false} className={styles["card-image"]} />
                                    <span className={styles["card-shade"]} aria-hidden="true" />
                                    {project.visibility === "private" && <span className={styles["private-mark"]}><LockKeyhole size={12} aria-hidden="true" />{t("Private", "비공개")}</span>}
                                    <span className={styles["project-name"]}>{project.name}</span>
                                </button>
                            </li>
                        );
                    })}
                </ol>
            </div>

            <div id={panelId} className={styles["project-detail"]}>
                <div className={styles["project-description"]} aria-live="polite" aria-atomic="true">
                    <h3>{current.name}</h3>
                    <p>{current.summary[locale]}</p>
                </div>
                <div className={styles["project-actions"]}>
                    {current.href ? <a href={current.href}>{t("Open repository", "저장소 열기")}<ArrowUpRight size={17} aria-hidden="true" /></a> : <span className={styles["private-description"]}><LockKeyhole size={15} aria-hidden="true" />{t("Private project", "비공개 프로젝트")}</span>}
                    <span className={styles["image-status"]}>{t("Temporary artwork", "임시 이미지")}</span>
                </div>
            </div>
        </div>
    );
}
