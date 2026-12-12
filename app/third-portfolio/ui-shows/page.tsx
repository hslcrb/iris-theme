import type { Metadata } from "next";
import { uiShows } from "./catalog";
import styles from "./show.module.css";

export const metadata: Metadata = {
    title: "UI Shows | IRIS",
    description: "세상의 인터페이스를 하나씩 관찰하고, 재현하고, 보존하는 UI 연구 전시.",
    alternates: { canonical: "/third-portfolio/ui-shows/" },
};

export default function UIShowsIndex() {
    return (
        <main className={styles.index} lang="ko">
            <header className={styles.intro}>
                <span className={styles.eyebrow}>IRIS / INTERFACE ARCHIVE</span>
                <h1>UI Shows<span>.</span></h1>
                <p>세상의 인터페이스를 하나씩 관찰하고, 직접 만들며 보존합니다.</p>
                <p>디지털과 아날로그를 가리지 않는 UI·UX 재현 실습의 기록.</p>
            </header>
            <section aria-label="전시 목록" className={styles.list}>
                {uiShows.map((show) => (
                    <a className={styles.entry} key={show.slug} href={"./" + show.slug + "/"} target="_blank" rel="noopener noreferrer">
                        <span className={styles.number}>{show.number}</span>
                        <span className={styles.entryText}>
                            <span className={styles.category}>{show.category}</span>
                            <strong>{show.title}</strong>
                            <span>{show.englishTitle}</span>
                            <span className={styles.description}>{show.description}</span>
                        </span>
                        <span aria-label="새 탭에서 열기" className={styles.open}>↗</span>
                    </a>
                ))}
            </section>
        </main>
    );
}
