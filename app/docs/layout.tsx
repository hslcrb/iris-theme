import Link from "next/link";
import "../development/development.css";
import "./docs.css";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="journal-page repository-docs" lang="ko">
            <a className="journal-skip" href="#docs-main">문서 본문 바로 가기</a>
            <header className="journal-header docs-header">
                <Link href="/" className="wordmark" aria-label="IRIS 홈" data-deep-mode-trigger="logo">
                    <span className="wordmark-glyph">iris<span className="wordmark-dot">.</span></span>
                </Link>
                <nav aria-label="문서 내비게이션">
                    <Link href="/docs/">문서 전체</Link>
                    <Link href="/development/ko/">개발기</Link>
                    <Link href="/third-portfolio/ko/">제3 포트폴리오</Link>
                    <a href="https://github.com/hslcrb/iris-theme">GitHub</a>
                </nav>
            </header>
            {children}
            <footer className="docs-footer">IRIS · Repository documentation <Link href="/docs/">전체 문서</Link></footer>
        </div>
    );
}
