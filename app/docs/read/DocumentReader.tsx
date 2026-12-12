"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { assetRoot, commitPattern, digestPattern, documentHref, documentTitle, repository, sourceLinks, type DocumentCatalogue, type DocumentEntry, type DocumentHistoryIndex, type DocumentRevision } from "@/lib/repository-documents.mjs";
import MarkdownView from "./MarkdownView";

type Ready = { state: "ready"; catalogue: DocumentCatalogue; doc: DocumentEntry; commitSha: string; revision: string; source: string; sha256: string; integrity: "snapshot" | "git" | "unverified" | "binary"; history: DocumentHistoryIndex | null };
type Result = Ready | { state: "loading" } | { state: "error"; message: string; fallback?: string };

const hex = (data: ArrayBuffer) => Array.from(new Uint8Array(data), n => n.toString(16).padStart(2, "0")).join("");
async function checkedFetch(url: string, signal?: AbortSignal) {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response;
}

async function loadHistory(commitSha: string, signal?: AbortSignal): Promise<DocumentHistoryIndex> {
    if (!commitPattern.test(commitSha)) throw new Error("Invalid history snapshot");
    const index = await (await checkedFetch(assetRoot + "history-" + commitSha + ".json", signal)).json() as DocumentHistoryIndex;
    if (!index || index.version !== 1 || index.commitSha !== commitSha || typeof index.complete !== "boolean" || !index.histories || typeof index.histories !== "object" || Array.isArray(index.histories)) throw new Error("Invalid document history index");
    for (const rows of Object.values(index.histories)) {
        if (!Array.isArray(rows) || rows.some(row => !row || typeof row.sha !== "string" || !commitPattern.test(row.sha) || typeof row.blobSha !== "string" || !commitPattern.test(row.blobSha) || typeof row.date !== "string" || typeof row.message !== "string")) throw new Error("Invalid revision record");
    }
    return index;
}

function historyRows(index: DocumentHistoryIndex | null, path: string): DocumentRevision[] {
    return index && Object.prototype.hasOwnProperty.call(index.histories, path) ? index.histories[path] : [];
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
    const useSnapshot = commitSha === catalogue.commitSha;
    if (doc.format === "binary") return { state: "ready", catalogue, doc, commitSha, revision, source: "", sha256: useSnapshot ? doc.sha256 : "", integrity: "binary", history: null };
    try {
        const bytes = await (await checkedFetch(useSnapshot ? assetRoot + doc.sha256 + ".txt" : links.raw, signal)).arrayBuffer();
        const sha256 = hex(await crypto.subtle.digest("SHA-256", bytes));
        let integrity: Ready["integrity"] = useSnapshot ? "snapshot" : "unverified";
        let history: DocumentHistoryIndex | null = null;
        if (useSnapshot && sha256 !== doc.sha256) return { state: "error", message: "SHA-256 불일치: 배포 원문을 표시하지 않습니다.", fallback: links.source };
        if (!useSnapshot) {
            try {
                history = await loadHistory(catalogue.commitSha, signal);
            } catch {
                // A missing or partial index must not block a directly accessible raw document.
                if (signal.aborted) throw new Error("Aborted");
            }
            const expected = historyRows(history, doc.path).find(row => row.sha === commitSha);
            if (expected) {
                const header = new TextEncoder().encode("blob " + bytes.byteLength + "\0");
                const gitBlob = new Uint8Array(header.length + bytes.byteLength);
                gitBlob.set(header); gitBlob.set(new Uint8Array(bytes), header.length);
                const actual = hex(await crypto.subtle.digest("SHA-1", gitBlob.buffer));
                if (actual !== expected.blobSha) return { state: "error", message: "Git 블롭 해시 불일치: 이 리비전을 표시하지 않습니다.", fallback: links.source };
                integrity = "git";
            }
        }
        return { state: "ready", catalogue, doc, commitSha, revision, source: new TextDecoder().decode(bytes), sha256, integrity, history };
    } catch (error) {
        if (signal.aborted) throw error;
        return { state: "error", message: "원문을 읽지 못했습니다. 해당 커밋에 이 경로가 없거나 네트워크 요청이 실패했습니다.", fallback: links.source };
    }
}

function History({ doc, commitSha, currentRevision, initialHistory }: { doc: DocumentEntry; commitSha: string; currentRevision: string; initialHistory: DocumentHistoryIndex | null }) {
    const [history, setHistory] = useState(initialHistory);
    const [limit, setLimit] = useState(50);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const rows = historyRows(history, doc.path);
    const done = history !== null && limit >= rows.length;
    async function nextPage() {
        if (loading || done) return;
        if (history) {
            setLimit(previous => previous + 50);
            return;
        }
        setLoading(true); setError("");
        try { setHistory(await loadHistory(commitSha)); }
        catch { setError("배포된 리비전 목록을 불러오지 못했습니다."); }
        finally { setLoading(false); }
    }
    return <section className="docs-history" aria-labelledby="docs-history-title">
        <h2 id="docs-history-title">리비전</h2>
        <p>빌드 시 Git 이력으로 생성한 변경 기록입니다. GitHub REST API 요청 없이 조회합니다. 이름이 바뀐 이전 경로는 GitHub에서 별도로 확인하세요.</p>
        <form action="/docs/read/" method="get" className="docs-revision-form">
            <input type="hidden" name="doc" value={doc.path} />
            <label>커밋 SHA<input name="rev" required pattern="[a-fA-F0-9]{40}" maxLength={40} placeholder="40자리 Git 커밋 SHA" /></label>
            <button type="submit">리비전 열기</button>
        </form>
        <div className="docs-actions"><button type="button" onClick={nextPage} disabled={loading || done}>{loading ? "조회 중…" : done ? "마지막 페이지" : history ? "이전 커밋 더 보기" : "변경 이력 불러오기"}</button><a href={sourceLinks(doc.path, commitSha).history}>GitHub 전체 이력 ↗</a></div>
        {history && !history.complete && <p role="status">빌드 환경의 Git 이력이 일부만 확보되었습니다. 누락된 커밋은 GitHub 전체 이력 또는 직접 SHA 입력으로 열람할 수 있습니다.</p>}
        {error && <p role="alert">{error} GitHub 원본 이력 링크는 계속 사용할 수 있습니다.</p>}
        {history && rows.length === 0 && <p>확보된 이력에 이 경로의 커밋 기록이 없습니다.</p>}
        {rows.length > 0 && <><p aria-live="polite">{Math.min(limit, rows.length)} / {rows.length}개 리비전</p><ol className="docs-revisions">{rows.slice(0, limit).map(row => <li key={row.sha}>
            <a href={documentHref(doc.path, row.sha)} aria-current={row.sha === currentRevision ? "page" : undefined}>{row.message || row.sha.slice(0, 12)}</a>
            <span><code>{row.sha.slice(0, 12)}</code> · <time dateTime={row.date}>{row.date.slice(0, 10)}</time></span>
            <a href={"https://github.com/" + repository + "/commit/" + row.sha}>커밋 ↗</a>
        </li>)}</ol></>}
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
                <dt>무결성</dt><dd>{integrity === "snapshot" ? "배포 매니페스트와 원문 SHA-256 일치" : integrity === "git" ? "배포 Git 이력의 블롭 SHA-1 일치 · SHA-256은 원문에서 계산" : integrity === "binary" ? "빌드 시 파일 해시 기록 · 브라우저 본문 검증 제외" : "SHA-256 계산 완료 · 배포 이력에서 블롭 대조 미확인"}</dd>
            </dl>
        </section>
        <History doc={doc} commitSha={catalogue.commitSha} currentRevision={revision} initialHistory={data.history} />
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
