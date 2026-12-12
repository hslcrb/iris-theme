import Link from "next/link";

export default function BlogFooter({ lang = "ko" }: { lang?: "ko" | "en" }) {
    return <footer className="blog-footer">
        <p>IRIS <span>Rhee Creative</span></p>
        <nav aria-label={lang === "ko" ? "마지막 메뉴" : "Footer navigation"}>
            <Link href="/">{lang === "ko" ? "글 목록으로" : "All writing"}</Link>
            <a href="https://github.com/hslcrb/iris-theme">GitHub</a>
            <a href="#top">{lang === "ko" ? "맨 위로" : "Back to top"}</a>
        </nav>
    </footer>;
}
