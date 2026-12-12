import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { portfolioScenes } from "@/lib/portfolio-show-data";
import { createPresentationTimeline, formatPresentationTime } from "@/lib/presentation-timeline";
import "./transcript.css";

export const metadata: Metadata = {
    title: "Portfolio Shows — Script & Evidence / IRIS",
    description: "The complete English three-minute portfolio script, screenshots, and source notes for IRIS's Sejong Center and Hetras projects.",
    alternates: { canonical: "/portfolio-shows/transcript/" },
};

export default function PortfolioTranscriptPage() {
    const timeline = createPresentationTimeline(portfolioScenes);

    return (
        <main className="show-transcript">
            <header className="transcript-header">
                <Link href="/">iris.</Link>
                <Link href="/portfolio-shows/">Open the presentation</Link>
            </header>
            <div className="transcript-intro">
                <p>PORTFOLIO SHOWS / 2026 / 3:00</p>
                <h1>The words.<br /><em>The evidence.</em></h1>
                <p>Two projects by IRIS, also known as Rhee. The timed presentation runs for 180 seconds. This reading edition contains the complete English rehearsal script and the nine arguments behind each project.</p>
                <p className="transcript-note">Design rationale describes the author’s observations and decisions. It does not imply measured booking or purchase improvements. Original interface screenshots retain their source language.</p>
            </div>
            {portfolioScenes.map((scene, index) => {
                const start = timeline.starts[index];
                const end = start + scene.durationMs;
                return (
                    <section className="transcript-scene" id={scene.id} key={scene.id}>
                        <div className="transcript-meta"><span>{formatPresentationTime(start)}–{formatPresentationTime(end)}</span><span>{scene.kind === "project" ? `${scene.projectName} / ${scene.phase}` : scene.label}</span></div>
                        <h2>{scene.title}</h2>
                        <p className="transcript-narration">{scene.narration}</p>
                        {scene.kind === "project" && (
                            <>
                                <figure>
                                    <Image src={scene.image} alt={scene.imageAlt} width={scene.imageWidth ?? 1600} height={scene.imageHeight ?? 1000} sizes="(max-width: 760px) 90vw, 900px" />
                                    <figcaption>{scene.imageCaption}</figcaption>
                                </figure>
                                <ol className="transcript-claims">
                                    {scene.claims.map((claim) => (
                                        <li key={claim.title}>
                                            <h3>{claim.title}</h3><p>{claim.detail}</p>
                                            <p className="transcript-source">Evidence: {claim.source.startsWith("https://") ? <a href={claim.source} target="_blank" rel="noreferrer">View the source</a> : claim.source}</p>
                                        </li>
                                    ))}
                                </ol>
                                <a className="transcript-project-link" href={scene.href} target="_blank" rel="noreferrer">Open {scene.projectName}</a>
                            </>
                        )}
                    </section>
                );
            })}
            <footer className="transcript-footer">
                <p>Project selection follows the <a href="https://github.com/stars/hslcrb/lists/%EC%B1%84%EC%9A%A9%EC%97%B0%EA%B3%84-2026" target="_blank" rel="noreferrer">2026 portfolio star list</a>. Course exercises inform the process; the presentation focuses on Sejong Center and Hetras.</p>
                <p><a href="https://github.com/hslcrb/iris-theme" target="_blank" rel="noreferrer">Source, research record, and development log</a></p>
                <p>The presentation uses <a href="https://alvarotrigo.com/fullPage/" target="_blank" rel="noreferrer">fullPage.js</a> under GPLv3. Project screenshots remain subject to their original rights.</p>
            </footer>
        </main>
    );
}
