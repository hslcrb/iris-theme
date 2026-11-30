import type { Metadata } from "next";
import Link from "next/link";
import { getDevelopmentJournal } from "@/lib/development-journal";
import "./development.css";

export const metadata: Metadata = {
    title: "Development Journal / IRIS",
    description: "The complete development journal of IRIS: the original portal, automatic themes, hidden gestures, Portfolio Shows, source research, and release records.",
    alternates: { canonical: "/development/" },
};

export default function DevelopmentPage() {
    const journal = getDevelopmentJournal();
    const parts = journal.headings.filter((heading) => heading.depth === 2);

    return (
        <div className="journal-page">
            <a className="journal-skip" href="#journal-text">Skip to the journal</a>
            <header className="journal-header" id="journal-navigation">
                <Link href="/" className="wordmark" aria-label="IRIS, return home" data-deep-mode-trigger="logo">
                    <span className="wordmark-glyph">iris<span className="wordmark-dot">.</span></span>
                </Link>
                <nav aria-label="Journal navigation">
                    <Link href="/portfolio-shows/">Portfolio Shows</Link>
                    <a href="#journal-text">Back to top</a>
                </nav>
            </header>
            <main className="journal-layout" id="development-journal">
                <aside className="journal-sidebar" aria-label="Journal contents">
                    <p className="journal-eyebrow">FIELD NOTES / 2026</p>
                    <details className="journal-contents" open>
                        <summary>Contents</summary>
                        <nav aria-label="Development journal parts">
                            <ol>
                                {parts.map((part) => (
                                    <li key={part.id}><a href={`#${part.id}`}>{part.text}</a></li>
                                ))}
                            </ol>
                        </nav>
                    </details>
                    <a className="journal-source" href="https://github.com/hslcrb/iris-theme/blob/main/docs/portfolio-development-log.md">Read the source file</a>
                </aside>
                <article
                    className="journal-prose"
                    id="journal-text"
                    aria-labelledby="iris-development-journal"
                    tabIndex={-1}
                    dangerouslySetInnerHTML={{ __html: journal.html }}
                />
            </main>
            <footer className="journal-footer" id="journal-onward">
                <p>The record continues.</p>
                <nav aria-label="Continue from the journal">
                    <Link href="/">Return to IRIS</Link>
                    <Link href="/portfolio-shows/">Portfolio Shows</Link>
                    <a href="#journal-text">Back to top</a>
                </nav>
            </footer>
        </div>
    );
}
