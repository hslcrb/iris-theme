import type { Metadata } from "next";
import Link from "next/link";
import catalog from "./projects.json";
import styles from "./worlds.module.css";

export const metadata: Metadata = {
    title: "3D Worlds | IRIS",
    alternates: { canonical: "/3d-worlds/" },
    description: "A directory of Rhee Creative’s 3D worlds, digital twins, and interactive studies.",
};

const groups = [
    { id: "worlds", en: "Imagined worlds", ko: "상상 속 월드" },
    { id: "twins", en: "Digital twins & models", ko: "디지털 트윈과 모델" },
    { id: "experiences", en: "Interactive studies", ko: "인터랙티브 작업" },
];

export default function WorldsPage() {
    return (
        <main className={styles.page}>
            <header className={styles.masthead}>
                <Link href="/" prefetch={false}>← IRIS INDEX</Link>
                <span>{catalog.length} PROJECTS</span>
            </header>
            <section className={styles.hero} aria-labelledby="world-title">
                <div className={styles.diagram} aria-hidden="true"><i /><i /><i /></div>
                <p className={styles.eyebrow}>RHEE CREATIVE / SPATIAL INDEX</p>
                <h1 id="world-title">3D Worlds<span>.</span></h1>
                <p lang="ko">상상 속 월드부터 도시의 디지털 트윈까지.</p>
                <p>Explore imagined worlds, digital twins, and interactive studies.</p>
            </section>
            <nav className={styles.contents} aria-label="Project categories">
                {groups.map(group => <a href={`#${group.id}`} key={group.id}>{group.en} <span lang="ko">{group.ko}</span></a>)}
            </nav>
            <aside className={styles.notice}>
                <p>Some projects require sign-in or an invitation. Each link opens the project itself, not a shared credential.</p>
                <p lang="ko">일부 프로젝트는 로그인이나 초대가 필요합니다. 아래 링크는 공유 권한을 부여하지 않는 프로젝트 주소입니다.</p>
            </aside>
            {groups.map((group, groupIndex) => (
                <section className={styles.section} key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
                    <header className={styles.sectionHead}>
                        <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                        <h2 id={`${group.id}-title`}>{group.en} <small lang="ko">{group.ko}</small></h2>
                    </header>
                    <ul className={styles.grid}>
                        {catalog.filter(project => project.group === group.id).map(project => (
                            <li key={project.id}>
                                <a className={styles.card} href={project.url} rel="noreferrer">
                                    <span className={styles.cardTitle}>{project.en} <b aria-hidden="true">↗</b></span>
                                    <span lang="ko">{project.ko}</span>
                                    <span className={styles.description}>{project.summaryEn}</span>
                                    <span className={styles.description} lang="ko">{project.summaryKo}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
            <footer className={styles.masthead}><Link href="/" prefetch={false}>← IRIS INDEX</Link><Link href="/development/" prefetch={false}>Development journal · 개발기</Link></footer>
        </main>
    );
}
