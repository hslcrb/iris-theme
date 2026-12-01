import Link from "next/link";
import AsciiBigBang from "./AsciiBigBang";
import ArtworkInspector from "./ArtworkInspector";
import { enCopy, koCopy } from "./copy-en";
import { LanguageLinks } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import styles from "./ThirdPortfolio.module.css";

const artworks = [
    { src: "/images/portfolio/figma-hetras-hero.webp", width: 860, height: 1300 },
    { src: "/images/portfolio/figma-hetras-scents-full.webp", width: 860, height: 5702 },
    { src: "/images/portfolio/figma-hetras-usage.webp", width: 860, height: 1087 },
];

export function PortfolioEdition({ locale }: { locale: PortfolioLocale }) {
    const korean = locale === "ko";
    const copy = korean ? koCopy : enCopy;
    return <main lang={locale} className={styles.edition}>
        <nav aria-label={korean ? "포트폴리오 탐색" : "Portfolio navigation"}>
            <Link href="/">IRIS</Link>
            <a href="#work">{korean ? "작품" : "Work"}</a>
            <Link href="/portfolio-shows/">{korean ? "발표" : "Portfolio Shows"}</Link>
            <Link href="/development/">{korean ? "개발기" : "Development journal"}</Link>
            <LanguageLinks locale={locale} />
        </nav>
        <h1>{korean ? "제3 포트폴리오" : "Third Portfolio"}</h1>
        <p>{korean ? "아이리스의 흑백 인트로와 원본색으로 남긴 작품. 장면을 직접 재생하고 멈추거나 작품의 세부를 확대해 보세요." : "An IRIS introduction in monochrome, with the original color of the artwork preserved. Play the scene, inspect a still, or take a closer look at the work."}</p>
        <AsciiBigBang copy={copy} />
        <section id="work" className={styles.work} aria-labelledby="work-title">
            <h2 id="work-title">{korean ? "헤트라스 상세페이지" : "Hetras product story"}</h2>
            <p>{korean ? "도입 화보부터 향 안내와 사용법까지, 기존 디자인 자료 세 장을 순서대로 살펴볼 수 있어요." : "Inspect three existing design references in order: opening composition, scent guide, and instructions."}</p>
            <ArtworkInspector images={artworks.map((artwork, index) => ({ ...artwork, alt: copy.chapters[index] }))} labels={copy} />
            <p><a href="https://first.sangse.rhee.life/detail.html">{korean ? "실제 상세페이지" : "View the live product page"}</a></p>
        </section>
    </main>;
}
