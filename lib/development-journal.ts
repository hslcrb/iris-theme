import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, Renderer, TextRenderer } from "marked";

export type JournalHeading = { id: string; text: string; depth: number };

const sourceBase = "https://journal-source.invalid/docs/";
const repositoryBase = "https://github.com/hslcrb/iris-theme/blob/main";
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
        return resolved.href;
    }
    if (image) {
        if (!resolved.pathname.startsWith("/docs/images/development/")) {
            throw new Error(`Journal image must have a published source: ${href}`);
        }
        return resolved.pathname.replace("/docs/", "/");
    }
    return `${repositoryBase}${resolved.pathname}${resolved.search}${resolved.hash}`;
}

type JournalTask = { id: string; title: string; time: string | null };
type JournalTaskGroup = { date: string | null; tasks: JournalTask[] };

const taskDatePattern = /^(\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4})(?:, (.+?))?(?: [-—] |: )(.+)$/;

function groupJournalTasks(headings: JournalHeading[]) {
    const groups = new Map<string | null, JournalTaskGroup>();
    let currentDate: string | null = null;

    for (const heading of headings) {
        if (heading.depth !== 3) continue;
        const dated = taskDatePattern.exec(heading.text);
        if (dated) currentDate = dated[1];
        const group = groups.get(currentDate) ?? { date: currentDate, tasks: [] };
        group.tasks.push({ id: heading.id, title: dated?.[3] ?? heading.text, time: dated?.[2]?.trim() ?? null });
        groups.set(currentDate, group);
    }

    return [...groups.values()];
}

export function renderDevelopmentJournal(markdown: string) {
    const headings: JournalHeading[] = [];
    const ids = new Set([...markdown.matchAll(/<a id="([a-z0-9-]+)"><\/a>/g)].map((match) => match[1]));
    const fallbackRenderer = new Renderer();
    const marked = new Marked({ gfm: true });

    marked.use({
        walkTokens(token) {
            if (token.type === "link" || token.type === "image") {
                token.href = journalDestination(token.href, token.type === "image");
            }
        },
        renderer: {
            heading({ tokens, depth }) {
                const text = this.parser.parseInline(tokens, new TextRenderer());
                const base = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";
                let id = base;
                let suffix = 2;
                while (ids.has(id)) id = `${base}-${suffix++}`;
                ids.add(id);
                headings.push({ id, text, depth });
                return `<h${depth} id="${id}" tabindex="-1">${this.parser.parseInline(tokens)}</h${depth}>\n`;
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
                return `<img src="${escapeAttribute(href)}" alt="${escapeAttribute(text)}"${title ? ` title="${escapeAttribute(title)}"` : ""} loading="lazy" decoding="async">`;
            },
            table(token) {
                fallbackRenderer.parser = this.parser;
                return `<div class="journal-table-scroll" role="region" aria-label="Development record table" tabindex="0">${fallbackRenderer.table(token)}</div>\n`;
            },
        },
    });

    const html = marked.parse(markdown, { async: false });
    return { html, headings, taskGroups: groupJournalTasks(headings) };
}

export function getDevelopmentJournal() {
    const markdown = readFileSync(join(process.cwd(), "docs", "portfolio-development-log.md"), "utf8");
    return renderDevelopmentJournal(markdown);
}
