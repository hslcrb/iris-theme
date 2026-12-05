"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { assetRoot, commitPattern, digestPattern, documentHref, documentTitle, repository, sourceLinks, type DocumentCatalogue, type DocumentEntry } from "@/lib/repository-documents.mjs";
import MarkdownView from "./MarkdownView";

type Ready = { state: "ready"; catalogue: DocumentCatalogue; doc: DocumentEntry; commitSha: string; revision: string; source: string; sha256: string; integrity: "snapshot" | "git" | "unverified" | "binary" };
type Result = Ready | { state: "loading" } | { state: "error"; message: string; fallback?: string };
type Revision = { sha: string; date: string; message: string };

const hex = (data: ArrayBuffer) => Array.from(new Uint8Array(data), n => n.toString(16).padStart(2, "0")).join("");
async function checkedFetch(url: string, signal: AbortSignal) {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response;
}

async function loadDocument(signal: AbortSignal): Promise<Result> {
    const params = new URLSearchParams(window.location.search);
    const path = params.get("doc") ?? "";
    const revision = (params.get("rev") ?? "").toLowerCase();
    if (revision && !commitPattern.test(revision)) return { state: "error", message: "리비전에는 40자리 Git 커밋 SHA가 필요합니다." };
    const catalogue = await (await checkedFetch(assetRoot + "catalogue.json", signal)).json() as DocumentCatalogue;
    if (catalogue.version !== 1 || !commitPattern.test(catalogue.commitSha)) throw new Error("Invalid document catalogue");
    const doc = catalogue.documents.find(entry => entry.path === path);
    if (!doc || !digestPattern.test(doc.sha256)) return { state: "error", message: "배포 문서 목록에 없는 경로입니다." };
    const commitSha = revision || catalogue.commitSha;
    const links = sourceLinks(doc.path, commitSha);
    if (doc.format === "binary") return { state: "ready", catalogue, doc, commitSha, revision, source: "", sha256: revision ? "" : doc.sha256, integrity: "binary" };
    try {
        const bytes = await (await checkedFetch(revision ? links.raw : assetRoot + doc.sha256 + ".txt", signal)).arrayBuffer();
        const sha256 = hex(await crypto.subtle.digest("SHA-256", bytes));
        let integrity: Ready["integrity"] = "snapshot";
        if (!revision && sha256 !== doc.sha256) return { state: "error", message: "SHA-256 불일치: 배포 원문을 표시하지 않습니다.", fallback: links.source };
        if (revision) {
            integrity = "unverified";
            try {
                const metadata = await (await checkedFetch(links.metadata, signal)).json() as { type?: string; sha?: string };
                if (metadata.type === "file" && metadata.sha && commitPattern.test(metadata.sha)) {
                    const header = new TextEncoder().encode("blob " + bytes.byteLength + "\0");
                    const gitBlob = new Uint8Array(header.length + bytes.byteLength);
                    gitBlob.set(header); gitBlob.set(new Uint8Array(bytes), header.length);
                    const actual = hex(await crypto.subtle.digest("SHA-1", gitBlob.buffer));
                    if (actual !== metadata.sha.toLowerCase()) return { state: "error", message: "Git 블롭 해시 불일치: 이 리비전을 표시하지 않습니다.", fallback: links.source };
                    integrity = "git";
                }
            } catch {
                // A public REST rate limit must not hide a still-readable raw revision.
                if (signal.aborted) throw new Error("Aborted");
            }
        }
        return { state: "ready", catalogue, doc, commitSha, revision, source: new TextDecoder().decode(bytes), sha256, integrity };
    } catch (error) {
        if (signal.aborted) throw error;
        return { state: "error", message: "원문을 읽지 못했습니다. 해당 커밋에 이 경로가 없거나 네트워크 요청이 실패했습니다.", fallback: links.source };
    }
}

function History({ doc, commitSha, currentRevision }: { doc: DocumentEntry; commitSha: string; currentRevision: string }) {
    const [rows, setRows] = useState<Revision[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");
    async function nextPage() {
        if (loading || done) return;
        setLoading(true); setError("");
        try {
            const query = new URLSearchParams({ path: doc.path, sha: commitSha, per_page: "50", page: String(page) });
            const response = await fetch("https://api.github.com/repos/" + repository + "/commits?" + query);
            if (!response.ok) throw new Error("GitHub HTTP " + response.status);
            const items = await response.json() as { sha?: string; commit?: { message?: string; committer?: { date?: string } } }[];
            if (!Array.isArray(items)) throw new Error("Invalid GitHub response");
            const revisions = items.flatMap(item => item.sha && commitPattern.test(item.sha) ? [{ sha: item.sha, date: item.commit?.committer?.date ?? "", message: item.commit?.message?.split("\n")[0] ?? "" }] : []);
            setRows(previous => [...previous, ...revisions.filter(row => !previous.some(old => old.sha === row.sha))]);
            setPage(previous => previous + 1);
            setDone(items.length < 50);
        } catch (failure) { setError(failure instanceof Error ? failure.message : "이력 조회 실패"); }
        finally { setLoading(false); }
    }
    return <section className="docs-history" aria-labelledby="docs-history-title">
        <h2 id="docs-history-title">리비전</h2>
        <p>배포 원천 커밋까지의 동일 경로 변경 이력을 필요할 때 조회합니다. 이름이 바뀐 이전 경로는 GitHub에서 별도로 확인하세요.</p>
        <form action="/docs/read/" method="get" className="docs-revision-form">
            <input type="hidden" name="doc" value={doc.path} />
            <label>커밋 SHA<input name="rev" required pattern="[a-fA-F0-9]{40}" maxLength={40} placeholder="40자리 Git 커밋 SHA" /></label>
            <button type="submit">리비전 열기</button>
        </form>
        <div className="docs-actions"><button type="button" onClick={nextPage} disabled={loading || done}>{loading ? "조회 중…" : done ? "마지막 페이지" : page === 1 ? "변경 이력 불러오기" : "이전 커밋 더 보기"}</button><a href={sourceLinks(doc.path, commitSha).history}>GitHub 전체 이력 ↗</a></div>
        {error && <p role="alert">GitHub 이력을 조회하지 못했습니다 ({error}). 원본 이력 링크는 계속 사용할 수 있습니다.</p>}
        {done && rows.length === 0 && <p>이 경로의 커밋 이력이 없습니다.</p>}
        {rows.length > 0 && <ol className="docs-revisions">{rows.map(row => <li key={row.sha}>
            <a href={documentHref(doc.path, row.sha)} aria-current={row.sha === currentRevision ? "page" : undefined}>{row.message || row.sha.slice(0, 12)}</a>
            <span><code>{row.sha.slice(0, 12)}</code> · <time dateTime={row.date}>{row.date.slice(0, 10)}</time></span>
            <a href={"https://github.com/" + repository + "/commit/" + row.sha}>커밋 ↗</a>
        </li>)}</ol>}
    </section>;
}

function ReadyReader({ data }: { data: Ready }) {
    const { doc, commitSha, catalogue, revision, source, sha256, integrity } = data;
    const known = useMemo(() => new Set(catalogue.documents.map(entry => entry.path)), [catalogue]);
    const links = sourceLinks(doc.path, commitSha);
    return <>
        <section className="docs-reader-head">
            <p className="docs-kicker">{revision ? "HISTORICAL REVISION" : "DEPLOYED SNAPSHOT"}</p>
            <h1>{revision && doc.format === "markdown" ? documentTitle(source, doc.path) : doc.title}</h1><p className="docs-path">{doc.path}</p>
            <div className="docs-actions">
                {revision && <a href={documentHref(doc.path)}>배포 최신본</a>}
                <a href={links.source}>GitHub 원본 ↗</a><a href={links.raw}>Raw 원문 ↗</a><a href={links.metadata}>GitHub API 메타데이터 ↗</a>
                {doc.format !== "binary" && !revision && <a href={assetRoot + doc.sha256 + ".txt"} download={doc.path.split("/").at(-1)}>배포 원문 다운로드</a>}
            </div>
            <dl className="docs-integrity">
                <dt>Git 커밋</dt><dd><a href={"https://github.com/" + repository + "/commit/" + commitSha}><code>{commitSha}</code></a></dd>
                <dt>SHA-256</dt><dd>{sha256 ? <code>{sha256}</code> : "이 리비전은 원본 파일에서 확인하세요."}</dd>
                <dt>무결성</dt><dd>{integrity === "snapshot" ? "배포 매니페스트와 원문 SHA-256 일치" : integrity === "git" ? "GitHub 블롭 SHA-1 일치 · SHA-256은 원문에서 계산" : integrity === "binary" ? "빌드 시 파일 해시 기록 · 브라우저 본문 검증 제외" : "SHA-256 계산 완료 · GitHub 블롭 대조 미확인"}</dd>
            </dl>
        </section>
        <History doc={doc} commitSha={catalogue.commitSha} currentRevision={revision} />
        {doc.format === "markdown" ? <MarkdownView source={source} path={doc.path} refName={commitSha} known={known} revision={revision} /> : doc.format === "text" ? <pre className="docs-raw">{source}</pre> : <p>바이너리 문서는 <a href={links.source}>GitHub 원본</a>에서 열람하거나 다운로드하세요.</p>}
    </>;
}

export default function DocumentReader() {
    const [result, setResult] = useState<Result>({ state: "loading" });
    useEffect(() => {
        const controller = new AbortController();
        loadDocument(controller.signal).then(value => {
            if (!controller.signal.aborted) setResult(value);
        }).catch(() => {
            if (!controller.signal.aborted) setResult({ state: "error", message: "문서 목록 또는 원문을 불러오지 못했습니다." });
        });
        return () => controller.abort();
    }, []);
    return <main className="docs-main docs-reader" id="docs-main">
        <Link className="docs-back" href="/docs/" prefetch={false}>← 전체 문서</Link>
        {result.state === "loading" ? <p role="status" aria-live="polite">문서 원문과 무결성을 확인하는 중…</p> : result.state === "error" ? <section role="alert"><h1>문서 열람 실패</h1><p>{result.message}</p>{result.fallback && <a href={result.fallback}>GitHub 원본에서 확인 ↗</a>}</section> : <ReadyReader data={result} />}
    </main>;
}
