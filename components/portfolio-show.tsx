"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { portfolioScenes, portfolioTimings, type ProjectScene } from "@/lib/portfolio-show-data";
import { formatPresentationTime } from "@/lib/presentation-timeline";
import { usePortfolioShow } from "@/components/use-portfolio-show";

function ProjectFrame({ scene, cue, ready }: { scene: ProjectScene; cue: number; ready: boolean }) {
    return (
        <div className={`show-frame show-project-frame show-project-${scene.project}`}>
            <div className="show-copy">
                <div className="show-project-label"><span>{scene.projectName}</span><span>{scene.label.split(" / ")[0]}</span></div>
                <p className="show-phase">{scene.phase}<span aria-hidden="true">.</span></p>
                <h2 id={`title-${scene.id}`} className="show-title">{scene.title}</h2>
                <p className="show-subtitle">{scene.subtitle}</p>
                <ol className="show-claims">
                    {scene.claims.map((claim, index) => (
                        <li key={claim.title} data-show-cue={index + 1} aria-hidden={ready && cue < index + 1}>
                            <span className="show-claim-number" aria-hidden="true">0{index + 1}</span>
                            <div><h3>{claim.title}</h3><p>{claim.detail}</p></div>
                        </li>
                    ))}
                </ol>
            </div>
            <div className="show-proof">
                <figure className={`show-evidence ${scene.imageMode === "portrait" ? "show-evidence-portrait" : ""} ${scene.imageMode === "wide" ? "show-evidence-contained" : ""} ${scene.secondaryImage ? "show-evidence-pair" : ""}`}>
                    <div className="show-evidence-window">
                        <Image
                            className="show-evidence-image"
                            src={scene.image}
                            alt={scene.imageAlt}
                            width={scene.imageWidth ?? 1600}
                            height={scene.imageHeight ?? 1000}
                            sizes="(max-width: 760px) 90vw, 61vw"
                            style={{ objectPosition: scene.imagePosition ?? "top center" }}
                            priority
                        />
                    </div>
                    {scene.secondaryImage && (
                        <Image className="show-mobile-evidence" src={scene.secondaryImage} alt={scene.secondaryAlt ?? ""} width={390} height={844} sizes="18vw" priority />
                    )}
                    <figcaption><span>{scene.imageCaption}</span><a href={scene.href} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={14} aria-hidden="true" /></a></figcaption>
                </figure>
                <ol className="show-diagram" aria-label="The decision sequence">
                    {scene.diagram.map((label, index) => (
                        <li key={label} data-show-cue={index + 1} aria-hidden={ready && cue < index + 1}>
                            <span className="show-diagram-index">0{index + 1}</span><span>{label}</span>
                            {index < 2 && <ArrowRight size={19} aria-hidden="true" />}
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

export function PortfolioShow() {
    const { view: show, stageRef, durationMs, step, play, restart } = usePortfolioShow(portfolioTimings);
    const current = portfolioScenes[show.position.scene];
    const last = show.position.scene === portfolioScenes.length - 1 && show.position.cue === current.cueTimesMs.length - 1;
    const first = show.position.scene === 0 && show.position.cue === 0;

    return (
        <main className="portfolio-show" data-ready={show.ready} data-current-scene={current.id} data-current-cue={show.position.cue}>
            <header className="show-header">
                <Link href="/" className="show-wordmark wordmark" aria-label="IRIS home" data-deep-mode-trigger="logo"><span className="wordmark-glyph">iris<span className="wordmark-dot">.</span></span></Link>
                <p>PORTFOLIO SHOWS <span>/ 2026</span></p>
                <Link href="/portfolio-shows/transcript/" className="show-transcript-link">Read the presentation <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </header>

            <div ref={stageRef} className="show-stage">
                {portfolioScenes.map((scene, index) => (
                    <section
                        key={scene.id}
                        id={`scene-${scene.id}`}
                        className={`show-section ${index % 2 === 0 ? "show-alternate" : ""} ${scene.kind === "project" ? "" : "show-bookend"}`}
                        aria-labelledby={`title-${scene.id}`}
                        aria-hidden={show.ready && index !== show.position.scene}
                        inert={show.ready && index !== show.position.scene}
                    >
                        {scene.kind === "intro" ? (
                            <div className="show-frame show-opening">
                                <div className="show-intro-copy">
                                    <p className="show-kicker">{scene.label}</p>
                                    <h1 id={`title-${scene.id}`} className="show-iris-name">IRIS<span>.</span></h1>
                                    <div data-show-cue="1" aria-hidden={show.ready && show.position.cue < 1}>
                                        <p className="show-intro-lead">A performance to find.<br />A scent to choose.</p>
                                        <p className="show-intro-byline">Design, code, and the decisions between.<br />Rhee, also known as IRIS.</p>
                                    </div>
                                    <div className="show-opening-bottom" data-show-cue="2" aria-hidden={show.ready && show.position.cue < 2}>
                                        <span>Two projects. Three minutes.</span>
                                        <ArrowDownRight size={40} strokeWidth={1} aria-hidden="true" />
                                    </div>
                                </div>
                                <figure className="show-iris-figure">
                                    <Image src="/images/iris-color.webp" alt="A violet iris opening against a dark background." fill sizes="(max-width: 760px) 42vw, 45vw" priority />
                                    <figcaption>IRIS / A NAME IN BLOOM</figcaption>
                                </figure>
                            </div>
                        ) : scene.kind === "closing" ? (
                            <div className="show-frame show-closing">
                                <p className="show-kicker">{scene.label}</p>
                                <h2 id={`title-${scene.id}`}>See the work.<br /><em>Ask me why.</em></h2>
                                <p className="show-closing-line" data-show-cue="1" aria-hidden={show.ready && show.position.cue < 1}>Find the difficult choice.<br />Give it a clear place.<br />Build the route.</p>
                                <div className="show-closing-links" data-show-cue="2" aria-hidden={show.ready && show.position.cue < 2}>
                                    <a href="https://renewsejongpac.rhee.life/" target="_blank" rel="noreferrer">Sejong Center <ArrowUpRight aria-hidden="true" /></a>
                                    <a href="https://first.sangse.rhee.life/detail" target="_blank" rel="noreferrer">Hetras <ArrowUpRight aria-hidden="true" /></a>
                                    <a href="https://github.com/hslcrb" target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>
                                </div>
                            </div>
                        ) : <ProjectFrame scene={scene} cue={show.position.scene === index ? show.position.cue : 0} ready={show.ready} />}
                    </section>
                ))}
            </div>

            <footer className="show-controls" aria-label="Presentation controls">
                <div className="show-time-track" aria-hidden="true"><span style={{ transform: `scaleX(${show.elapsedMs / durationMs})` }} /></div>
                <div className="show-location"><span>{String(show.position.scene + 1).padStart(2, "0")}</span><span>/ {String(portfolioScenes.length).padStart(2, "0")}</span><span className="show-current-label">{current.kind === "project" ? `${current.projectName} / ${current.phase}` : current.kind === "intro" ? "Introduction" : "The next step"}</span></div>
                <div className="show-playback">
                    <button type="button" onClick={play} disabled={!show.ready} aria-label={show.playing ? "Pause the timed presentation" : "Play the timed presentation"}>{show.playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}<span>{show.playing ? "Pause" : show.elapsedMs === 0 ? "Play 3:00" : "Resume"}</span></button>
                    <span className="show-clock" aria-label={`${formatPresentationTime(durationMs - show.elapsedMs)} remaining`}>{formatPresentationTime(durationMs - show.elapsedMs)}</span>
                    <button type="button" onClick={restart} disabled={!show.ready} aria-label="Restart the presentation"><RotateCcw size={16} aria-hidden="true" /></button>
                </div>
                <div className="show-navigation">
                    <span className="show-key-hint">ARROWS REVEAL / SPACE PLAYS</span>
                    <button type="button" onClick={() => step(-1)} disabled={!show.ready || first} aria-label="Previous reveal"><ArrowLeft size={22} aria-hidden="true" /></button>
                    <button type="button" onClick={() => step(1)} disabled={!show.ready || last} aria-label="Next reveal"><ArrowRight size={22} aria-hidden="true" /></button>
                </div>
            </footer>
            <p className="show-announcement" aria-live="polite" aria-atomic="true">{current.kind === "project" ? `${current.projectName}. ${current.phase}. ${show.position.cue} of 3 arguments revealed.` : current.title}</p>
            {show.failed && <p className="show-fallback-message">The presentation could not start. <Link href="/portfolio-shows/transcript/">Read the complete presentation.</Link></p>}
        </main>
    );
}
