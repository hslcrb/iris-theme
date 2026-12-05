"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { documentHref, type DocumentCatalogue, type DocumentEntry } from "@/lib/repository-documents.mjs";

const groupLabels: Record<string, string> = { root: "저장소 루트", docs: "개발 및 설계 기록", public: "공개 자산 문서" };
const sizeLabel = (bytes: number) => bytes >= 1024 * 1024 ? (bytes / (1024 * 1024)).toFixed(1) + " MB" : Math.ceil(bytes / 1024) + " KB";

function Entry({ doc }: { doc: DocumentEntry }) {
    return <article className="docs-entry">
        <span className="docs-kicker">{doc.format === "markdown" ? "Markdown" : doc.format === "binary" ? "File" : "Text"} · {sizeLabel(doc.bytes)}</span>
        <h3><a href={documentHref(doc.path)}>{doc.title}</a></h3>
        <p className="docs-path">{doc.path}</p>
        <a className="docs-entry-link" href={documentHref(doc.path)} aria-label={doc.title + " 읽기"}>문서 읽기 <span aria-hidden="true">↗</span></a>
    </article>;
}

export default function Catalogue({ catalogue }: { catalogue: DocumentCatalogue }) {
    const [query, setQuery] = useState("");
    const [group, setGroup] = useState("");
    const groups = useMemo(() => [...new Set(catalogue.documents.map(doc => doc.group))], [catalogue.documents]);
    const filtered = useMemo(() => {
        const term = query.trim().toLocaleLowerCase();
        return catalogue.documents.filter(doc => (!group || doc.group === group) && (!term || (doc.title + " " + doc.path).toLocaleLowerCase().includes(term)));
    }, [catalogue.documents, group, query]);
    const featured = catalogue.documents.find(doc => doc.path === "docs/portfolio-development-log.md");
    return <main className="docs-main" id="docs-main">
        <section className="docs-hero">
            <p className="docs-kicker">IRIS / OPEN DOCUMENTATION</p>
            <h1>만들어진 모든 것의<br />기록.</h1>
            <p>개발기, 설계, 연구, 기술 문서. 저장소의 공개 원천을 한곳에서 읽고 변경의 이력을 따라갑니다. Lemonade 스킬 패키지는 문서 아카이브에서 제외합니다.</p>
            <div className="docs-stats"><span><strong>{catalogue.documents.length}</strong>개 문서</span><span><strong>{groups.length}</strong>개 분류</span><a href={"https://github.com/hslcrb/iris-theme/commit/" + catalogue.commitSha}>빌드 원천 {catalogue.commitSha.slice(0, 12)}</a></div>
        </section>
        <section className="docs-featured">
            <p className="docs-kicker">PUBLIC ROUTES · 자동 생성 문서</p>
            <h2>전체 페이지 주소</h2>
            <p>헤더 Index와 동일한 빌드 데이터로 생성한 최신 페이지 목록입니다. 저장소 원천 문서의 리비전과 구분됩니다.</p>
            <div className="docs-actions"><Link href="/docs/routes/" prefetch={false}>최신 전체 페이지 문서 읽기</Link><a href="/docs/route-inventory.md" download>Markdown 다운로드</a></div>
        </section>
        {featured && <section className="docs-featured">
            <p className="docs-kicker">DEVELOPMENT JOURNAL · 대표 기록</p>
            <h2>IRIS 개발기</h2>
            <p>프로젝트의 과정과 선택, 검증을 담은 공식 기록.</p>
            <div className="docs-actions"><Link href="/development/ko/" prefetch={false}>기존 개발기 읽기</Link><a href={documentHref(featured.path)}>원천과 리비전 보기</a></div>
        </section>}
        <section aria-labelledby="docs-directory-title">
            <div className="docs-directory-head"><h2 id="docs-directory-title">전체 문서</h2><span aria-live="polite">{filtered.length}개</span></div>
            <div className="docs-filters">
                <label>문서 검색<input type="search" placeholder="제목 또는 저장소 경로" value={query} onChange={event => setQuery(event.target.value)} /></label>
                <label>분류<select value={group} onChange={event => setGroup(event.target.value)}><option value="">모든 분류</option>{groups.map(value => <option key={value} value={value}>{groupLabels[value] ?? value}</option>)}</select></label>
            </div>
            {filtered.length === 0 && <p role="status">검색 조건에 맞는 문서가 없습니다.</p>}
            {groups.map(value => {
                const entries = filtered.filter(doc => doc.group === value);
                return entries.length > 0 && <section className="docs-group" key={value}>
                    <h2>{groupLabels[value] ?? value} <span>{entries.length}</span></h2>
                    <div className="docs-grid">{entries.map(doc => <Entry key={doc.path} doc={doc} />)}</div>
                </section>;
            })}
        </section>
    </main>;
}
