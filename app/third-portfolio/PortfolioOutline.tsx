import Image from "next/image";
import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioOutline.module.css";

type OutlineProps = { locale: PortfolioLocale };

const copy = {
    en: {
        introduction: "Introduction",
        location: "Location",
        locationValue: "Suwon, Gyeonggi-do",
        school: "School",
        schoolValue: "Hanbom High School",
        department: "Department",
        departmentValue: "Big Data Information Department",
        projects: "Projects",
        websites: "Websites",
        detailPages: "Product detail pages",
        detailPage: "Product detail page",
        presentation: "Presentation",
        presentationLink: "Presentation landing page",
        credentials: "Qualifications",
        skills: "Programs and AI",
        ai: "AI use",
        portrait: "Portrait",
        portraitAlt: "Portrait of Hose Rhee",
        portraitSource: "Source image",
    },
    ko: {
        introduction: "자기소개",
        location: "지역",
        locationValue: "경기도 수원시",
        school: "학교",
        schoolValue: "한봄고등학교",
        department: "학과",
        departmentValue: "빅데이터정보과",
        projects: "프로젝트",
        websites: "웹사이트",
        detailPages: "상세페이지",
        detailPage: "상세페이지",
        presentation: "발표",
        presentationLink: "발표 랜딩 페이지",
        credentials: "자격증",
        skills: "프로그램과 AI 활용",
        ai: "AI 활용능력",
        portrait: "공개 증명사진",
        portraitAlt: "이호세의 증명사진",
        portraitSource: "원본 이미지",
    },
} as const;

const certificateSource = "https://github.com/hslcrb/my_FormsandResumes/blob/main/Certificating/cert.md";
const portraitSource = "https://github.com/hslcrb/my_FormsandResumes/blob/main/2026-1_KakaoTalk_20260522_171942204%20(1).png";

function OutgoingArrow() {
    return <span className={styles.arrow} aria-hidden="true">↗</span>;
}

export function IntroductionOutline({ locale }: OutlineProps) {
    const text = copy[locale];
    return (
        <section id="about" className={styles.section} aria-labelledby="outline-about-heading">
            <h2 id="outline-about-heading" className={styles.heading}>{text.introduction}</h2>
            <dl className={styles.facts}>
                <div><dt>{text.location}</dt><dd>{text.locationValue}</dd></div>
                <div><dt>{text.school}</dt><dd>{text.schoolValue}</dd></div>
                <div><dt>{text.department}</dt><dd>{text.departmentValue}</dd></div>
            </dl>
        </section>
    );
}

export function ProjectsOutline({ locale }: OutlineProps) {
    const text = copy[locale];
    return (
        <section id="projects" className={styles.section} aria-labelledby="outline-projects-heading">
            <h2 id="outline-projects-heading" className={styles.heading}>{text.projects}</h2>
            <div className={styles.projectGroups}>
                <div>
                    <h3 className={styles.subheading}>{text.websites}</h3>
                    <ul className={styles.links}>
                        <li>
                            <a className={styles.linkRow} href="https://www.rheehose.com/" target="_blank" rel="noreferrer">
                                <span><span className={styles.linkName} lang="ko">리메인</span><span className={styles.address}>www.rheehose.com</span></span>
                                <OutgoingArrow />
                            </a>
                        </li>
                        <li>
                            <a className={styles.linkRow} href="https://www.rhee.life/" target="_blank" rel="noreferrer">
                                <span><span className={styles.linkName} lang="ko">리라이프</span><span className={styles.address}>www.rhee.life</span></span>
                                <OutgoingArrow />
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className={styles.subheading}>{text.detailPages}</h3>
                    <ul className={styles.links}>
                        <li>
                            <a className={styles.linkRow} href="https://first.sangse.rhee.life/" target="_blank" rel="noreferrer">
                                <span><span className={styles.linkName}>{text.detailPage}</span><span className={styles.address}>first.sangse.rhee.life</span></span>
                                <OutgoingArrow />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export function PresentationOutline({ locale }: OutlineProps) {
    const text = copy[locale];
    return (
        <section id="presentation" className={styles.section} aria-labelledby="outline-presentation-heading">
            <h2 id="outline-presentation-heading" className={styles.heading}>{text.presentation}</h2>
            <a className={styles.presentationLink} href="https://iristheme.rhee.life/third-portfolio/pres">
                {text.presentationLink}<OutgoingArrow />
            </a>
        </section>
    );
}

export function CredentialsOutline({ locale }: OutlineProps) {
    return (
        <section id="credentials" className={styles.section} aria-labelledby="outline-credentials-heading">
            <h2 id="outline-credentials-heading" className={`${styles.heading} ${styles.linkHeading}`}>
                <a className={styles.headingLink} href={certificateSource} target="_blank" rel="noreferrer">
                    {copy[locale].credentials}<OutgoingArrow />
                </a>
            </h2>
        </section>
    );
}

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

export function PortraitOutline({ locale }: OutlineProps) {
    const text = copy[locale];
    return (
        <section id="portrait" className={styles.section} aria-labelledby="outline-portrait-heading">
            <h2 id="outline-portrait-heading" className={styles.heading}>{text.portrait}</h2>
            <figure className={styles.portrait}>
                <Image
                    src="/images/third-portfolio/hose-rhee-portrait.png"
                    width={413}
                    height={531}
                    alt={text.portraitAlt}
                    sizes="(max-width: 360px) 80vw, 248px"
                    className={styles.portraitImage}
                />
                <figcaption>
                    <a className={styles.sourceLink} href={portraitSource} target="_blank" rel="noreferrer">
                        {text.portraitSource}<OutgoingArrow />
                    </a>
                </figcaption>
            </figure>
        </section>
    );
}
