"use client";

import { createElement, Fragment, useMemo, useEffect, type ReactNode } from "react";
import { marked } from "marked";
import { documentLink } from "@/lib/repository-documents.mjs";

// Markdown is data, including MDX and historical content. Render a closed set
// of React elements; never evaluate expressions, JSX or repository HTML.
type DocToken = {
    type: string; text?: string; raw?: string; tokens?: DocToken[]; depth?: number;
    href?: string; title?: string | null; lang?: string; ordered?: boolean; start?: number | string;
    items?: DocToken[]; task?: boolean; checked?: boolean;
    header?: { text: string; tokens: DocToken[] }[];
    rows?: { text: string; tokens: DocToken[] }[][];
};

type Heading = { id: string; label: string; depth: number };
const plain = (token: DocToken): string => token.tokens?.map(plain).join("") ?? token.text ?? "";
const slug = (text: string) => text.toLowerCase().trim().replace(/[^\p{L}\p{N}\p{M}_ -]/gu, "").replace(/\s+/g, "-") || "section";

function compile(source: string, path: string, ref: string, known: ReadonlySet<string>, revision: string) {
    const headings: Heading[] = [], used = new Set<string>();
    const unique = (name: string) => {
        let id = name, suffix = 1;
        while (used.has(id)) id = name + "-" + suffix++;
        used.add(id);
        return id;
    };
    const render = (tokens: DocToken[] = []): ReactNode[] => tokens.map((token, i) => {
        const children = () => token.tokens ? render(token.tokens) : token.text;
        const key = i;
        switch (token.type) {
            case "space": return null;
            case "heading": {
                const label = plain(token), depth = Math.min(6, Math.max(1, token.depth ?? 2));
                const id = unique(slug(label));
                headings.push({ id, label, depth });
                return createElement("h" + depth, { key, id }, children());
            }
            case "paragraph": return <p key={key}>{children()}</p>;
            case "text": case "escape": return <Fragment key={key}>{children()}</Fragment>;
            case "strong": return <strong key={key}>{children()}</strong>;
            case "em": return <em key={key}>{children()}</em>;
            case "del": return <del key={key}>{children()}</del>;
            case "codespan": return <code key={key}>{token.text}</code>;
            case "code": return <pre key={key}><code>{token.text}</code></pre>;
            case "br": return <br key={key} />;
            case "hr": return <hr key={key} />;
            case "blockquote": return <blockquote key={key}>{children()}</blockquote>;
            case "list": {
                const items = token.items?.map((item, j) => <li key={j}>{item.task && <input type="checkbox" checked={!!item.checked} disabled aria-label={item.checked ? "완료" : "미완료"} />} {render(item.tokens)}</li>);
                const start = typeof token.start === "number" ? token.start : undefined;
                return token.ordered ? <ol key={key} start={start}>{items}</ol> : <ul key={key}>{items}</ul>;
            }
            case "table": return <div key={key} className="journal-table-scroll" tabIndex={0} role="region" aria-label="표">
                <table><thead><tr>{token.header?.map((cell, j) => <th key={j} scope="col">{render(cell.tokens)}</th>)}</tr></thead>
                    <tbody>{token.rows?.map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k}>{render(cell.tokens)}</td>)}</tr>)}</tbody></table>
            </div>;
            case "link": {
                const href = documentLink(token.href ?? "", path, ref, known, revision);
                return href ? <a key={key} href={href} title={token.title ?? undefined} rel="noreferrer">{children()}</a> : <Fragment key={key}>{children()}</Fragment>;
            }
            case "image": {
                const href = documentLink(token.href ?? "", path, ref, known, revision, true);
                const fallback = documentLink(token.href ?? "", path, ref, known, revision);
                // Repository image URLs can be historical; no Next image proxy or third-party tracking pixels.
                return href ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={key} src={href} alt={token.text ?? ""} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                ) : fallback ? <a key={key} href={fallback} rel="noreferrer">이미지 원본: {token.text || "보기"}</a> : <span key={key}>{token.text}</span>;
            }
            case "html": {
                const value = (token.text ?? token.raw ?? "").trim();
                if (/^<!--[\s\S]*-->$/.test(value)) return null;
                const anchor = /^<a\s+id="([a-zA-Z0-9_-]+)"\s*><\/a>$/.exec(value);
                if (anchor) return <span key={key} id={unique(anchor[1])} />;
                return <span key={key} className="docs-literal-html">{value}</span>;
            }
            default: return <Fragment key={key}>{token.raw ?? children()}</Fragment>;
        }
    });
    const nodes = render(marked.lexer(source, { gfm: true }) as unknown as DocToken[]);
    return { headings, nodes };
}

export default function MarkdownView({ source, path, refName, known, revision }: { source: string; path: string; refName: string; known: ReadonlySet<string>; revision: string }) {
    const result = useMemo(() => {
        try { return compile(source, path, refName, known, revision); }
        catch { return null; }
    }, [source, path, refName, known, revision]);
    useEffect(() => {
        if (!result || !window.location.hash) return;
        const frame = requestAnimationFrame(() => {
            try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView(); }
            catch { /* Invalid URL fragment. */ }
        });
        return () => cancelAnimationFrame(frame);
    }, [result]);
    if (!result) return <><p role="status">Markdown 분석 실패. 원문 텍스트를 표시합니다.</p><pre className="docs-raw">{source}</pre></>;
    return <div className="docs-reader-layout">
        {result.headings.length > 0 && <aside className="journal-sidebar docs-toc">
            <nav aria-label="문서 목차"><h2>이 문서의 목차</h2><ol>{result.headings.map(heading => <li key={heading.id} style={{ paddingInlineStart: Math.max(0, heading.depth - 2) * 10 }}><a href={"#" + encodeURIComponent(heading.id)}>{heading.label || heading.id}</a></li>)}</ol></nav>
        </aside>}
        <article className="journal-prose docs-prose">{result.nodes.length ? result.nodes : <p>빈 문서입니다.</p>}</article>
    </div>;
}
