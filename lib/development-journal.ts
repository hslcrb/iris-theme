import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, Renderer, TextRenderer } from "marked";
import { journalSourceHash, splitBilingualJournal, translateJournalTokens } from "./development-journal-translations.mjs";
import { readJournalAnnouncements } from "./journal-announcements.mjs";

type JournalLocale = "en" | "ko";
type RecordAnnouncement = { heading: string; depth: number; en: string; ko: string };
type JournalCatalog = { schemaVersion: number; locale: string; sourceSha256: string; entries: Record<string, string> };
type JournalImageMetadata = { schemaVersion: number; images: Record<string, { width: number; height: number }> };

export type JournalHeading = { id: string; text: string; depth: number };

const sourceBase = "https://journal-source.invalid/docs/";
const repositoryBase = "https://github.com/hslcrb/iris-theme/blob/main";
const historicalRepositoryBase = "https://github.com/hslcrb/iris-theme/blob/b346d8b2dd27405d4935f70c194716965811bbee";

function repositoryDestination(pathname: string, suffix = "") {
    // Removed portfolio source remains inspectable at the last pre-blog tree.
    const local = join(process.cwd(), decodeURIComponent(pathname));
    const base = existsSync(local) ? repositoryBase : historicalRepositoryBase;
    return `${base}${pathname}${suffix}`;
}
const anchorPattern = /^<a id="([a-z0-9-]+)">$/;

function escapeAttribute(value: string) {
    return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function journalDestination(href: string, image = false) {
    if (href.startsWith("#")) return href;
    const resolved = new URL(href, sourceBase);
    if (resolved.origin !== new URL(sourceBase).origin) {
        if (!["https:", "http:", "mailto:"].includes(resolved.protocol)) {
            throw new Error(`Unsupported journal URL: ${href}`);
        }
        if (!image && resolved.href.startsWith(repositoryBase + "/")) {
            return repositoryDestination(resolved.pathname.slice("/hslcrb/iris-theme/blob/main".length), resolved.search + resolved.hash);
        }
        return resolved.href;
    }
    if (image) {
        if (!resolved.pathname.startsWith("/docs/images/development/")) {
            throw new Error(`Journal image must have a published source: ${href}`);
        }
        return resolved.pathname.replace("/docs/", "/");
    }
    return repositoryDestination(resolved.pathname, resolved.search + resolved.hash);
}

type JournalTask = { id: string; title: string; time: string | null };
type JournalTaskGroup = { date: string | null; tasks: JournalTask[] };
export type DevelopmentJournal = { html: string; headings: JournalHeading[]; taskGroups: JournalTaskGroup[]; sourceLanguageFragments: number };
export type CompiledDevelopmentJournal = { schemaVersion: 1; sourceSha256: string; catalogSha256: string; editions: Record<JournalLocale, DevelopmentJournal> };

const taskDatePattern = /^(\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4})(?:, (.+?))?(?: [-—] |: )(.+)$/;

function groupJournalTasks(headings: JournalHeading[], sourceHeadings = headings, locale: JournalLocale = "en") {
    const groups = new Map<string | null, JournalTaskGroup>();
    let currentDate: string | null = null;

    for (const [index, heading] of headings.entries()) {
        if (heading.depth !== 3) continue;
        const dated = taskDatePattern.exec(sourceHeadings[index].text);
        if (dated) currentDate = dated[1];
        const group = groups.get(currentDate) ?? { date: currentDate, tasks: [] };
        const title = locale === "ko" && heading.text !== sourceHeadings[index].text
            ? heading.text.replace(/^\d{4}년 \d{1,2}월 \d{1,2}일(?:, .+?)?(?: [-] |: )/, "")
            : dated?.[3] ?? heading.text;
        group.tasks.push({ id: heading.id, title, time: dated?.[2]?.trim() ?? null });
        groups.set(currentDate, group);
    }

    return [...groups.values()];
}

export function renderDevelopmentJournal(markdown: string, locale: JournalLocale = "en", catalog?: JournalCatalog, options: { allowSourceFallback?: boolean; announcements?: RecordAnnouncement[] } = {}): DevelopmentJournal {
    const sourceHeadings: JournalHeading[] | null = locale === "ko" ? renderDevelopmentJournal(markdown).headings : null;
    if (locale === "ko" && !catalog) throw new Error("The Korean journal requires its complete translation catalog");
    const headings: JournalHeading[] = [];
    const sourceLanguageFragments = new Set<string>();
    const ids = new Set([...markdown.matchAll(/<a id="([a-z0-9-]+)"><\/a>/g)].map((match) => match[1]));
    const fallbackRenderer = new Renderer();
    const marked = new Marked({ gfm: true });
    let imageMetadata: JournalImageMetadata | undefined;
    let noticeIndex = 0;
    let pastLedger = false;

    marked.use({
        renderer: {
            heading({ tokens, depth }) {
                const text = this.parser.parseInline(tokens, new TextRenderer());
                const base = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";
                let id = sourceHeadings?.[headings.length]?.id ?? base;
                let suffix = 2;
                if (!sourceHeadings) while (ids.has(id)) id = `${base}-${suffix++}`;
                ids.add(id);
                headings.push({ id, text, depth });
                const sourceTitle = sourceHeadings?.[headings.length - 1]?.text ?? text;
                if (sourceTitle === "Recorded commit sequence") pastLedger = true;
                let announcement = "";
                if (options.announcements && !pastLedger && (depth === 2 || depth === 3)) {
                    const record = options.announcements[noticeIndex++];
                    if (!record || record.depth !== depth || record.heading.replaceAll("\u2014", "-") !== sourceTitle.replaceAll("\u2014", "-")) throw new Error("[ANNOUNCEMENT REQUIRED] Record heading mismatch: " + sourceTitle);
                    announcement = `<p class="journal-record-announcement" data-journal-announcement="${escapeAttribute(id)}"><span aria-hidden="true">[[ </span>“${escapeAttribute(record[locale])}”<span aria-hidden="true"> ]]</span></p>\n`;
                }
                return `<h${depth} id="${id}" tabindex="-1">${this.parser.parseInline(tokens)}</h${depth}>\n${announcement}`;
            },
            html({ text }) {
                // The checked-in source only needs its published fragment anchors.
                // Fail the build if future Markdown introduces arbitrary raw HTML.
                const anchor = anchorPattern.exec(text);
                if (anchor) return `<a id="${anchor[1]}" tabindex="-1" class="journal-anchor">`;
                if (text === "</a>") return text;
                throw new Error("Unsupported raw HTML in development journal");
            },
            image({ href, text, title }) {
                imageMetadata ??= JSON.parse(readFileSync(join(process.cwd(), "public", "images", "development", "dimensions.json"), "utf8"));
                const dimensions = imageMetadata?.schemaVersion === 1 ? imageMetadata.images[href] : undefined;
                if (!dimensions || !Number.isInteger(dimensions.width) || dimensions.width <= 0 || !Number.isInteger(dimensions.height) || dimensions.height <= 0) {
                    throw new Error(`Missing or invalid journal image dimensions: ${href}`);
                }
                return `<img src="${escapeAttribute(href)}" alt="${escapeAttribute(text)}"${title ? ` title="${escapeAttribute(title)}"` : ""} width="${dimensions.width}" height="${dimensions.height}" loading="lazy" decoding="async">`;
            },
            table(token) {
                fallbackRenderer.parser = this.parser;
                const label = locale === "ko" ? "개발 기록 표" : "Development record table";
                return `<div class="journal-table-scroll" role="region" aria-label="${label}" tabindex="0">${fallbackRenderer.table(token)}</div>\n`;
            },
        },
    });

    const tokens = marked.lexer(markdown);
    if (catalog && locale === "ko") translateJournalTokens(tokens, catalog, {
        allowSourceFallback: options.allowSourceFallback === true,
        onSourceFallback: (id: string) => { sourceLanguageFragments.add(id); },
    });
    marked.walkTokens(tokens, (token) => {
        if (token.type === "link" || token.type === "image") token.href = journalDestination(token.href, token.type === "image");
    });
    const html = marked.parser(tokens);
    if (options.announcements && noticeIndex !== options.announcements.length) throw new Error("[ANNOUNCEMENT REQUIRED] Unmatched record notices");
    return { html, headings, taskGroups: groupJournalTasks(headings, sourceHeadings ?? headings, locale), sourceLanguageFragments: sourceLanguageFragments.size };
}

function readJournalInputs() {
    const rawSource = readFileSync(join(process.cwd(), "docs", "portfolio-development-log.md"), "utf8");
    const { records } = readJournalAnnouncements(rawSource);
    const { markdown, entries } = splitBilingualJournal(rawSource);
    const catalogSource = readFileSync(join(process.cwd(), "docs", "translations", "development-journal.ko.json"), "utf8");
    const catalog: JournalCatalog = JSON.parse(catalogSource);
    if (catalog.schemaVersion !== 1 || catalog.locale !== "ko" || typeof catalog.entries !== "object" || catalog.entries === null) {
        throw new Error("Invalid historical Korean journal translation catalog");
    }
    return { rawSource, markdown, records, catalog: { ...catalog, entries: { ...catalog.entries, ...entries } }, catalogSource };
}

// Historical translations and the authored Korean blocks share exact source-fragment keys.
// The Markdown owns new bilingual content; the historical catalog remains untouched.
export function getDevelopmentJournal(locale: JournalLocale = "en") {
    const { markdown, catalog, records } = readJournalInputs();
    return locale === "en"
        ? renderDevelopmentJournal(markdown, "en", undefined, { announcements: records })
        : renderDevelopmentJournal(markdown, "ko", catalog, { announcements: records });
}

export function compileDevelopmentJournal(): CompiledDevelopmentJournal {
    const { rawSource, markdown, catalog, catalogSource, records } = readJournalInputs();
    return {
        schemaVersion: 1,
        sourceSha256: journalSourceHash(rawSource),
        catalogSha256: journalSourceHash(catalogSource),
        editions: {
            en: renderDevelopmentJournal(markdown, "en", undefined, { announcements: records }),
            ko: renderDevelopmentJournal(markdown, "ko", catalog, { announcements: records }),
        },
    };
}

export function getCompiledDevelopmentJournal(locale: JournalLocale): DevelopmentJournal {
    // During development the Markdown is read directly, so a restart of the build
    // compiler is not required to edit text. Images are prepared by the predev hook.
    if (process.env.NODE_ENV !== "production") return getDevelopmentJournal(locale);
    const artifact: CompiledDevelopmentJournal = JSON.parse(readFileSync(join(process.cwd(), "artifacts", "development-journal.json"), "utf8"));
    const { rawSource, catalogSource } = readJournalInputs();
    if (artifact.schemaVersion !== 1 || artifact.sourceSha256 !== journalSourceHash(rawSource) || artifact.catalogSha256 !== journalSourceHash(catalogSource)) {
        throw new Error("Development journal build artifact is stale. Run npm run prepare:journal before next build.");
    }
    return artifact.editions[locale];
}
