import Link from "next/link";

export default function BlogHeader({ lang = "ko" }: { lang?: "ko" | "en" }) {
    const korean = lang === "ko";
    return <header className="blog-header">
        <Link href="/" className="wordmark" aria-label={korean ? "아이리스 글 목록" : "IRIS journal home"} data-deep-mode-trigger="logo">
            <span className="wordmark-glyph">iris<span className="wordmark-dot">.</span></span>
        </Link>
        <p className="blog-byline">Rhee Creative</p>
        <nav aria-label={korean ? "블로그 메뉴" : "Blog navigation"}>
            <Link href="/">{korean ? "글 목록" : "All writing"}</Link>
            <Link href={`/development/${lang}/`}>{korean ? "개발기" : "Development journal"}</Link>
            <a href="https://github.com/hslcrb/iris-theme">{korean ? "소스" : "Source"}</a>
        </nav>
    </header>;
}
