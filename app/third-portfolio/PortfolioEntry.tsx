import Link from "next/link";
import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioEntry.module.css";

const cases = [
    { id: "hetras", number: "01", en: "Hetras", ko: "헤트라스", detailEn: "Product detail design", detailKo: "상품 상세페이지 디자인", presentation: "/third-portfolio/pres/" },
    { id: "sejong", number: "02", en: "Sejong Center", ko: "세종문화회관", detailEn: "Website renewal and digital experience", detailKo: "웹사이트 리뉴얼과 디지털 경험", presentation: "/third-portfolio/pres-2/" },
] as const;

export default function PortfolioEntry({ locale }: { locale: PortfolioLocale }) {
    const l = (en: string, ko: string) => locale === "ko" ? ko : en;
    return (
        <section className={styles.entry} aria-labelledby="portfolio-entry-title">
            <div className={styles.head}>
                <div>
                    <p className={styles.kicker}>{l("2026 / Third Portfolio", "2026 / 제3포트폴리오")}</p>
                    <h2 id="portfolio-entry-title">{l("Start with the work.", "작업으로 먼저 만나보세요.")}</h2>
                </div>
                <p className={styles.intro}>{l("Explore two employment-linked projects, their case studies and the original presentations.", "두 채용연계 프로젝트의 작업 과정과 사례, 실제 발표 자료를 확인할 수 있습니다.")}</p>
            </div>
            <div className={styles.grid}>
                {cases.map(project => (
                    <article key={project.id} className={styles.project}>
                        <span className={styles.number}>{project.number} / 2026</span>
                        <h3>{l(project.en, project.ko)}</h3>
                        <p>{l(project.detailEn, project.detailKo)}</p>
                        <div className={styles.links}>
                            <Link href={`/third-portfolio/${locale}/work/${project.id}/`} prefetch={false}>{l("Case study", "작업 사례")} <span aria-hidden="true">↗</span></Link>
                            <Link href={project.presentation} prefetch={false}>{l("Presentation", "발표 자료")} <span aria-hidden="true">↗</span></Link>
                        </div>
                    </article>
                ))}
            </div>
            <nav className={styles.onward} aria-label={l("More portfolio evidence", "포트폴리오 자료 바로가기")}>
                <a href="#projects">{l("Other projects", "전체 프로젝트")} <span aria-hidden="true">↓</span></a>
                <a href="#portrait">{l("Profile and GitHub activity", "프로필 및 GitHub 활동")} <span aria-hidden="true">↓</span></a>
                <Link href={`/development/${locale}/`} prefetch={false}>{l("Development journal", "개발기")} <span aria-hidden="true">↗</span></Link>
                <Link className={styles.archive} href={`/old-third-portfolio/${locale}/`} prefetch={false}>{l("Archived Third Portfolio", "(구) 제3포트폴리오")} <span aria-hidden="true">↗</span></Link>
            </nav>
        </section>
    );
}
