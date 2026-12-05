import type { Metadata } from "next";
import Link from "next/link";
import { getCompiledDevelopmentJournal } from "@/lib/development-journal";
import { journalDateLabel, journalLocaleHref, type JournalLocale } from "@/lib/development-journal-locale";
import JournalLanguage from "./JournalLanguage";
import "./development.css";

const copy = {
    en: {
        title: "Development Journal / IRIS",
        description: "The complete development journal of IRIS: the original portal, automatic themes, hidden gestures, Portfolio Shows, source research, and release records.",
        skip: "Skip to the journal",
        home: "IRIS, return home",
        navigation: "Journal navigation",
        shows: "Portfolio Shows",
        docs: "All documents",
        contents: "Contents",
        contentsLabel: "Journal contents",
        eyebrow: "2026 development record",
        ledger: "Recorded commit sequence",
        source: "Read the source file",
        onward: "The record continues.",
        onwardNavigation: "Continue from the journal",
        returnHome: "Return to IRIS",
        top: "Back to top",
    },
    ko: {
        title: "개발기 / IRIS",
        description: "첫 포털부터 자동 테마, 숨은 제스처, 포트폴리오 발표, 원본 자료 조사와 배포 기록까지 담은 아이리스 개발기 전문입니다.",
        skip: "개발기 본문으로 바로 가기",
        home: "아이리스 첫 화면으로",
        navigation: "개발기 메뉴",
        shows: "포트폴리오 발표",
        docs: "전체 문서",
        contents: "목차",
        contentsLabel: "개발기 목차",
        eyebrow: "2026 개발 기록",
        ledger: "커밋 기록",
        source: "한·영 개발기 원본 파일 보기",
        onward: "기록은 계속됩니다",
        onwardNavigation: "개발기에서 이동",
        returnHome: "아이리스로 돌아가기",
        top: "본문 처음으로",
    },
} as const;

export function journalPageMetadata(locale: JournalLocale, canonical = journalLocaleHref(locale)): Metadata {
    const text = copy[locale];
    return {
        title: text.title,
        description: text.description,
        alternates: {
            canonical,
            languages: {
                en: "/development/en/",
                ko: "/development/ko/",
                "x-default": "/development/",
            },
        },
        openGraph: {
            title: text.title,
            description: text.description,
            url: canonical,
            locale: locale === "ko" ? "ko_KR" : "en_US",
            alternateLocale: [locale === "ko" ? "en_US" : "ko_KR"],
        },
    };
}

export default function JournalDocument({ locale, automatic = false }: { locale: JournalLocale; automatic?: boolean }) {
    const journal = getCompiledDevelopmentJournal(locale);
    const text = copy[locale];

    return (
        <div className="journal-page" lang={locale}>
            <a className="journal-skip" href="#journal-text">{text.skip}</a>
            <header className="journal-header" id="journal-navigation">
                <Link href="/" className="wordmark" aria-label={text.home} data-deep-mode-trigger="logo">
                    <span className="wordmark-glyph">iris<span className="wordmark-dot">.</span></span>
                </Link>
                <nav aria-label={text.navigation}>
                    <Link href="/portfolio-shows/">{text.shows}</Link>
                    <Link href="/docs/" prefetch={false}>{text.docs}</Link>
                    <a href="#journal-contents">{text.contents}</a>
                </nav>
                <JournalLanguage locale={locale} automatic={automatic} />
            </header>
            <main className="journal-layout" id="development-journal">
                <aside className="journal-sidebar" aria-label={text.contentsLabel}>
                    <p className="journal-eyebrow">{text.eyebrow}</p>
                    <nav
                        className="journal-contents"
                        id="journal-contents"
                        tabIndex={-1}
                        aria-labelledby="journal-contents-title"
                    >
                        <h2 id="journal-contents-title">{text.contents}</h2>
                        {journal.taskGroups.map(({ date, tasks }) => (
                            <details className="journal-date" key={date ?? "undated"}>
                                <summary>
                                    <span>{journalDateLabel(date, locale)}</span>
                                    <span className="journal-task-count">
                                        {locale === "ko" ? `작업 ${tasks.length}개` : `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`}
                                    </span>
                                </summary>
                                <ol>
                                    {tasks.map(({ id, title, time }) => (
                                        <li key={id}>
                                            <a href={`#${id}`}>
                                                {time && <span className="journal-task-time">{time}</span>}
                                                <span>{title}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </details>
                        ))}
                        <a className="journal-ledger-link" href="#recorded-commit-sequence">{text.ledger}</a>
                    </nav>
                    <a className="journal-source" href="https://github.com/hslcrb/iris-theme/blob/main/docs/portfolio-development-log.md">{text.source}</a>
                </aside>
                <div className="journal-article-column">
                    {locale === "ko" && journal.sourceLanguageFragments > 0 && (
                        <p className="journal-source-language-note" role="note">기존 한국어 번역은 유지되며, 새로 작성하거나 수정한 일부 내용은 번역이 준비되기 전까지 작성 언어 그대로 표시됩니다. 기록은 생략하지 않습니다.</p>
                    )}
                <article
                    className="journal-prose"
                    id="journal-text"
                    lang={locale}
                    aria-labelledby="iris-development-journal"
                    tabIndex={-1}
                    dangerouslySetInnerHTML={{ __html: journal.html }}
                />
                </div>
            </main>
            <footer className="journal-footer" id="journal-onward">
                <p>{text.onward}</p>
                <nav aria-label={text.onwardNavigation}>
                    <Link href="/">{text.returnHome}</Link>
                    <Link href="/portfolio-shows/">{text.shows}</Link>
                    <a href="#journal-text">{text.top}</a>
                </nav>
            </footer>
        </div>
    );
}
