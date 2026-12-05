import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import MarkdownView from "../read/MarkdownView";

export const metadata: Metadata = {
    title: "전체 페이지 주소 / IRIS",
    description: "빌드마다 자동 생성하는 IRIS 전체 페이지 주소 문서.",
    alternates: { canonical: "/docs/routes/" },
};

export default function RouteDirectoryPage() {
    const source = readFileSync(join(process.cwd(), "public", "docs", "route-inventory.md"), "utf8");
    // The generated document uses absolute site URLs only, not repository-relative links.
    return <main className="docs-main docs-reader" id="docs-main">
        <Link className="docs-back" href="/docs/" prefetch={false}>← 전체 문서</Link>
        <div className="docs-actions">
            <a href="/docs/route-inventory.md" download>자동 생성 Markdown 다운로드</a>
            <a href="/docs/read/?doc=docs%2Fpublic-route-inventory.md">이전 인벤토리 원천 및 리비전</a>
        </div>
        <section data-iris-route-document="true">
            <MarkdownView source={source} path="docs/public-route-inventory.md" refName="" known={new Set<string>()} revision="" />
        </section>
    </main>;
}
