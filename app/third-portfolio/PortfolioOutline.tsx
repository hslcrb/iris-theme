import Image from "next/image";
import type { ReactNode } from "react";
import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioOutline.module.css";

type OutlineProps = { locale: PortfolioLocale };
type CompositionProps = OutlineProps & { children?: ReactNode };

const copy = {
    en: { skills: "Programs and AI", ai: "AI use" },
    ko: { skills: "프로그램과 AI 활용", ai: "AI 활용능력" },
} as const;

export function SkillsOutline({ locale }: OutlineProps) {
    const text = copy[locale];
    return (
        <section id="skills" className={styles.section} aria-labelledby="outline-skills-heading">
            <h2 id="outline-skills-heading" className={styles.heading}>{text.skills}</h2>
            <ul className={styles.skills}>
                {["Illustrator", "Figma", "VSCode", "Codex", text.ai].map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
        </section>
    );
}

const sectionCopy = {
    en: {
        introduction: "Introduction",
        school: "School",
        schoolName: "Hanbom High School",
        department: "Department",
        departmentName: "Big Data Information",
        location: "Location",
        locationName: "Suwon, Gyeonggi-do",
        projects: "Projects",
        websites: "Websites",
        detailPages: "Detail pages",
        presentation: "Presentation",
        openPresentation: "Open presentation",
        credentials: "Qualifications",
        openCredentials: "View certificates",
        portrait: "Portrait",
        portraitAlt: "Portrait of Hose Rhee",
        originalImage: "Original image",
    },
    ko: {
        introduction: "자기소개",
        school: "학교",
        schoolName: "한봄고등학교",
        department: "학과",
        departmentName: "빅데이터정보과",
        location: "지역",
        locationName: "경기도 수원시",
        projects: "프로젝트",
        websites: "웹사이트",
        detailPages: "상세페이지",
        presentation: "발표",
        openPresentation: "발표 페이지 열기",
        credentials: "자격증",
        openCredentials: "자격증 보기",
        portrait: "프로필 사진",
        portraitAlt: "이호세의 프로필 사진",
        originalImage: "원본 이미지",
    },
} as const;

const portfolioLinks = [
    { name: "리메인", href: "https://www.rheehose.com/" },
    { name: "리라이프", href: "https://www.rhee.life/" },
] as const;

export function OutlineSlot({ children }: { children: ReactNode }) {
    return <div className={styles.componentSlot}>{children}</div>;
}

export function IntroductionOutline({ locale, children }: CompositionProps) {
    const text = sectionCopy[locale];
    return (
        <section id="about" className={styles.section} aria-labelledby="outline-about-heading">
            <h2 id="outline-about-heading" className={styles.heading}>{text.introduction}</h2>
            <dl className={styles.facts}>
                <div><dt>{text.school}</dt><dd>{text.schoolName}</dd></div>
                <div><dt>{text.department}</dt><dd>{text.departmentName}</dd></div>
                <div><dt>{text.location}</dt><dd>{text.locationName}</dd></div>
            </dl>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </section>
    );
}

export function ProjectsOutline({ locale, children }: CompositionProps) {
    const text = sectionCopy[locale];
    return (
        <section id="projects" className={styles.section} aria-labelledby="outline-projects-heading">
            <h2 id="outline-projects-heading" className={styles.heading}>{text.projects}</h2>
            <div className={styles.projectGroups}>
                <div>
                    <h3 className={styles.subheading}>{text.websites}</h3>
                    <ul className={styles.links}>
                        {portfolioLinks.map(({ name, href }) => (
                            <li key={href}>
                                <a href={href} className={styles.linkRow}>
                                    <span><span className={styles.linkName}>{name}</span><span className={styles.address}>{href}</span></span>
                                    <span className={styles.arrow} aria-hidden="true">↗</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className={styles.subheading}>{text.detailPages}</h3>
                    <ul className={styles.links}>
                        <li>
                            <a href="https://first.sangse.rhee.life/" className={styles.linkRow}>
                                <span><span className={styles.linkName}>{text.detailPages}</span><span className={styles.address}>https://first.sangse.rhee.life/</span></span>
                                <span className={styles.arrow} aria-hidden="true">↗</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </section>
    );
}

export function PresentationOutline({ locale, children }: CompositionProps) {
    const text = sectionCopy[locale];
    return (
        <section id="presentation" className={styles.section} aria-labelledby="outline-presentation-heading">
            <h2 id="outline-presentation-heading" className={styles.heading}>{text.presentation}</h2>
            <a href="https://iristheme.rhee.life/third-portfolio/pres" className={styles.presentationLink}>
                <span>{text.openPresentation}</span><span aria-hidden="true">↗</span>
            </a>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </section>
    );
}

export function CredentialsOutline({ locale, children }: CompositionProps) {
    const text = sectionCopy[locale];
    return (
        <section id="credentials" className={styles.section} aria-labelledby="outline-credentials-heading">
            <h2 id="outline-credentials-heading" className={styles.heading}>{text.credentials}</h2>
            <a href="https://github.com/hslcrb/my_FormsandResumes/blob/main/Certificating/cert.md" className={styles.headingLink}>
                <span>{text.openCredentials}</span><span className={styles.arrow} aria-hidden="true">↗</span>
            </a>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </section>
    );
}

export function PortraitOutline({ locale, children }: CompositionProps) {
    const text = sectionCopy[locale];
    return (
        <section id="portrait" className={styles.section} aria-labelledby="outline-portrait-heading">
            <h2 id="outline-portrait-heading" className={styles.heading}>{text.portrait}</h2>
            <figure className={styles.portrait}>
                <Image
                    src="/images/third-portfolio/hose-rhee-portrait.png"
                    alt={text.portraitAlt}
                    width={413}
                    height={531}
                    unoptimized
                    className={styles.portraitImage}
                />
                <figcaption>
                    <a href="https://github.com/hslcrb/my_FormsandResumes/blob/main/2026-1_KakaoTalk_20260522_171942204%20(1).png" className={styles.sourceLink}>
                        <span>{text.originalImage}</span><span aria-hidden="true">↗</span>
                    </a>
                </figcaption>
            </figure>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </section>
    );
}
