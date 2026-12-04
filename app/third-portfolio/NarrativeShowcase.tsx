"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { PortfolioLocale } from "./locale";
import { chapters, nextChapterIndex, showcaseCopy } from "./narrative-showcase";
import styles from "./NarrativeShowcase.module.css";

function innerMotion(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX - bounds.x) / bounds.width - 0.5;
    const y = (event.clientY - bounds.y) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--scene-x", `${x * 9}px`);
    event.currentTarget.style.setProperty("--scene-y", `${y * 7}px`);
    event.currentTarget.style.setProperty("--scene-turn", `${x * 1.25}deg`);
}

function resetMotion(event: PointerEvent<HTMLElement>) {
    for (const name of ["--scene-x", "--scene-y", "--scene-turn"]) event.currentTarget.style.removeProperty(name);
}

export default function NarrativeShowcase({ locale, hasFinale = false }: { locale: PortfolioLocale; hasFinale?: boolean }) {
    const t = showcaseCopy[locale];
    const [selected, setSelected] = useState(0);
    const [hovered, setHovered] = useState<number | null>(null);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const projectNotes = useRef<HTMLDetailsElement>(null);
    function onTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        const next = nextChapterIndex(event.key, index, chapters.length);
        if (next === null) return;
        event.preventDefault();
        setSelected(next);
        tabs.current[next]?.focus();
    }

    return (
        <div className={styles.story}>
            <nav aria-label={t.index} className={styles.index}>
                <a href="#seasons-world">{t.world}</a>
                <a href="#selected-work">{t.work}</a>
                <a href="#making-process">{t.process}</a>
                {hasFinale && <a href="#coastal-finale">{t.finale}</a>}
                <a href="#portfolio-contact">{t.contact}</a>
            </nav>
            <section className={styles.intro} aria-labelledby="portfolio-intro-heading">
                <div className={styles.measure}>
                    <p className={styles.byline}>{t.intro}</p>
                    <h2 className={styles.reveal} id="portfolio-intro-heading">{t.title}</h2>
                    <p className={styles.introNote}>{t.description}</p>
                </div>
            </section>
            <section className={styles.work} id="selected-work" tabIndex={-1} aria-labelledby="selected-work-heading">
                <header className={styles.workHeader}>
                    <h2 id="selected-work-heading">{t.selected}</h2>
                    <a href="#project-notes" onClick={() => { if (projectNotes.current) projectNotes.current.open = true; }}>{t.readAll}</a>
                </header>
                <div className={styles.shelf}>
                    <div role="tablist" aria-label={t.pick} className={styles.tabs}>
                        {chapters.map((chapter, index) => (
                            <button type="button" role="tab" key={chapter.id}
                                ref={node => { tabs.current[index] = node; }}
                                id={`chapter-tab-${chapter.id}`} aria-selected={index === selected}
                                aria-controls={`chapter-panel-${chapter.id}`} tabIndex={index === selected ? 0 : -1}
                                onClick={() => { setHovered(null); setSelected(index); }}
                                onPointerEnter={event => {
                                    if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches) setHovered(index);
                                }}
                                onPointerLeave={() => setHovered(null)} onPointerCancel={() => setHovered(null)}
                                onKeyDown={event => { setHovered(null); onTabKeys(event, index); }}>
                                <span className={styles.indexNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                                <span>{chapter.copy[locale].title}</span>
                                {hovered === index && selected !== index && (
                                    <span className={styles.hoverStill} aria-hidden="true">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={chapter.image} width={116} height={66} loading="lazy" decoding="async" alt="" />
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                    {chapters.map((chapter, index) => {
                        const copy = chapter.copy[locale];
                        const active = index === selected;
                        const kind = chapter.art === "capture" ? t.capture : t.diagram;
                        return (
                            <section className={styles.panel} role="tabpanel" key={chapter.id}
                                id={`chapter-panel-${chapter.id}`} aria-labelledby={`chapter-tab-${chapter.id}`}
                                tabIndex={0} hidden={!active} data-chapter={chapter.id}>
                                {active && (
                                    <>
                                        <figure className={styles.picture}>
                                            <div className={styles.plate} data-art={chapter.art}
                                                onPointerMove={innerMotion} onPointerLeave={resetMotion} onPointerCancel={resetMotion}>
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={chapter.image} alt={copy.evidence} loading="lazy" decoding="async" />
                                            </div>
                                            <figcaption><span>{kind}</span>{copy.evidence}</figcaption>
                                        </figure>
                                        <div className={styles.caption}>
                                            <p className={styles.stage}>{copy.stage}</p>
                                            <h3>{copy.title}</h3>
                                            <p className={styles.question}>{copy.purpose}</p>
                                            <p>{copy.decision}</p>
                                            {chapter.destination
                                                ? <a className={styles.action} href={chapter.destination}>{t.open}<span className={styles.sr}>: {copy.title}</span><span aria-hidden="true">↗</span></a>
                                                : <p className={styles.private}>{t.private}</p>}
                                        </div>
                                    </>
                                )}
                            </section>
                        );
                    })}
                </div>
                <details ref={projectNotes} id="project-notes" className={styles.notes}>
                    <summary>{t.readAll}</summary>
                    <ol>
                        {chapters.map(chapter => {
                            const copy = chapter.copy[locale];
                            return <li key={chapter.id}>
                                <h3>{copy.title}</h3>
                                <p className={styles.stage}>{copy.stage}</p>
                                <p>{copy.purpose} {copy.decision}</p>
                                {chapter.destination && <a href={chapter.destination}>{t.open}: {copy.title}</a>}
                            </li>;
                        })}
                    </ol>
                </details>
            </section>
            <section className={styles.process} id="making-process" aria-labelledby="making-heading">
                <div className={styles.measure}>
                    <p className={styles.byline}>{t.process}</p>
                    <h2 className={styles.reveal} id="making-heading">{t.processTitle}</h2>
                    <ol className={styles.processStrip}>
                        {t.processList.map(([title, copy], index) => (
                            <li key={title}>
                                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                                <h3>{title}</h3><p>{copy}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </div>
    );
}

export function NarrativeContact({ locale }: { locale: PortfolioLocale }) {
    const t = showcaseCopy[locale];
    return (
        <footer className={`${styles.story} ${styles.contact}`} id="portfolio-contact">
            <h2>{t.contact}</h2>
            <ul>
                <li><a href="https://www.rheehose.com/">{t.website}</a></li>
                <li><a href="https://github.com/hslcrb">{t.github}</a></li>
                <li><a href={`/development/${locale}/`}>{t.journal}</a></li>
            </ul>
            <a href="#seasons-world">{t.world} ↑</a>
        </footer>
    );
}
