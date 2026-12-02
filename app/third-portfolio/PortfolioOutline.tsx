import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import { NotchedProjectCard as OriginalProjectCard } from "@/components/twentyfirst/generated/packages/maudbenaddi-notched-project-card/components/ui/notched-project-card.js";
import { ExpandableSkillTags as OriginalSkillTags } from "@/components/twentyfirst/generated/packages/ravikatiyar162-expandable-skill-tags/components/ui/expandable-skill-tags.js";
import { featuredProjects, localize } from "./portfolio-content";
import { profile, credentials, capabilityGroups } from "./portfolio-data";
import { portfolioTools } from "./tool-catalog";
import PresentationGateway from "./PresentationGateway";
import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioOutline.module.css";

type Props = { locale: PortfolioLocale; children?: ReactNode };
const NotchedProjectCard = OriginalProjectCard as unknown as ComponentType<{
    href: string; title: string; description?: string; image: string; imageAlt?: string;
    badge?: string; tags?: string[]; surface?: string; monochrome?: boolean;
}>;
const ExpandableSkillTags = OriginalSkillTags as unknown as ComponentType<{
    title: string; skills: string[]; initialCount?: number;
}>;
const choose = (locale: PortfolioLocale, en: string, ko: string) => locale === "en" ? en : ko;

function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
    return (
        <section id={id} className={styles.section} aria-labelledby={id + "-heading"}>
            <header className={styles.sectionHead}>
                <span className={styles.index} aria-hidden="true">{index} / 06</span>
                <h2 id={id + "-heading"} className={styles.heading}>{title}</h2>
            </header>
            <div className={styles.body}>{children}</div>
        </section>
    );
}

export function OutlineSlot({ children }: { children: ReactNode }) {
    return <div className={styles.componentSlot}>{children}</div>;
}

export function IntroductionOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="about" index="01" title={t("Introduction", "자기소개")}>
            <div className={styles.introGrid}>
                <div>
                    <p className={styles.kicker}>2026 / {t("Recruitment portfolio", "채용연계 포트폴리오")}</p>
                    <h3 className={styles.name}>{localize(profile.name, locale)}</h3>
                    <p className={styles.lead}>{localize(profile.intro, locale)}</p>
                    <p className={styles.description}>{localize(profile.statement, locale)}</p>
                </div>
                <dl className={styles.facts}>
                    <div>
                        <dt>{t("School", "학교")}</dt>
                        <dd>
                            {localize(profile.school, locale)}
                            <span className={styles["school-lockup"]}>
                                <Image src="/third-portfolio/profile/hanbom.svg" width={1979} height={539} alt="" aria-hidden="true" />
                            </span>
                        </dd>
                    </div>
                    <div><dt>{t("Department", "학과")}</dt><dd>{localize(profile.department, locale)}</dd></div>
                    <div><dt>{t("Location", "지역")}</dt><dd>{t("Suwon, Gyeonggi-do", "경기도 수원시")}</dd></div>
                </dl>
            </div>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function ProjectsOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    const links = [
        { name: t("Rhee Main", "리메인"), href: "https://www.rheehose.com/", type: t("Website", "웹사이트") },
        { name: t("Rhee Life", "리라이프"), href: "https://www.rhee.life/", type: t("Website", "웹사이트") },
        { name: t("Detail pages", "상세페이지"), href: "https://first.sangse.rhee.life/", type: t("Product detail", "상세페이지") },
    ];
    return (
        <Section id="projects" index="02" title={t("Selected work", "주요 프로젝트")}>
            <p className={styles.kicker}>{t("Recruitment-linked projects / 2026", "2026 채용연계 프로젝트")}</p>
            <div className={styles.featuredGrid}>
                {featuredProjects.map((project) => (
                    <article key={project.id} className={styles.project}>
                        <div className={"twentyfirst-original dark " + styles.originalSurface}>
                            <NotchedProjectCard
                                href={`/third-portfolio/${locale}/work/${project.id}/`}
                                title={localize(project.title, locale)}
                                description={localize(project.summary, locale)}
                                image={project.image.src}
                                imageAlt={localize(project.image.alt, locale)}
                                badge="2026"
                                tags={[localize(project.category, locale)]}
                                surface="#050505"
                                monochrome={false}
                            />
                        </div>
                        <div className={styles.projectActions}>
                            <a href={project.links.live}>{t("Live project", "실제 프로젝트")} <span aria-hidden="true">↗</span></a>
                            <a href={project.links.source}>{t("Repository", "저장소")} <span aria-hidden="true">↗</span></a>
                        </div>
                    </article>
                ))}
            </div>
            <h3 className={styles.subheading}>{t("More projects", "그 외 프로젝트")}</h3>
            <ul className={styles.links}>
                {links.map(({ name, href, type }) => (
                    <li key={href}>
                        <a href={href} className={styles.linkRow}>
                            <span className={styles.linkName}>{name}<span className={styles.address}>{href}</span></span>
                            <span className={styles.linkType}>{type}</span>
                            <span className={styles.arrow} aria-hidden="true">↗</span>
                        </a>
                    </li>
                ))}
            </ul>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function PresentationOutline({ locale }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="presentation" index="03" title={t("Presentation", "발표")}>
            <PresentationGateway locale={locale} />
        </Section>
    );
}

export function CredentialsOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="credentials" index="04" title={t("Qualifications", "자격증")}>
            <ul className={styles.credentialList}>
                {credentials.map((item) => (
                    <li key={item.id}>
                        <time>{item.date}</time>
                        <div><h3>{localize(item.name, locale)}</h3><p>{localize(item.issuer, locale)}</p></div>
                        <span>{item.grade ? t("Grade ", "등급 ") + item.grade : ""}</span>
                    </li>
                ))}
            </ul>
            <a href="https://github.com/hslcrb/my_FormsandResumes/blob/main/Certificating/cert.md" className={styles.textLink}>{t("View certificate record", "자격증 원문 보기")} <span aria-hidden="true">↗</span></a>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function SkillsOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    const tools = Array.from(new Set(portfolioTools.map((tool) => tool.name)));
    return (
        <Section id="skills" index="05" title={t("Programs and AI", "프로그램과 AI 활용")}>
            <div className={styles.skillsGrid}>
                <div className={"twentyfirst-original dark " + styles.originalSurface}>
                    <ExpandableSkillTags title={t("My toolkit", "사용하는 도구")} skills={tools} initialCount={5} />
                </div>
                <div className={styles.aiPractice}>
                    <p className={styles.kicker}>{t("AI-native workflow", "AI 네이티브 작업 방식")}</p>
                    <h3>{t("From brief to working product", "요구사항에서 작동하는 결과물까지")}</h3>
                    <p>{localize(capabilityGroups.find((group) => group.id === "ai-and-review")!.description, locale)}</p>
                    <p>{localize(capabilityGroups.find((group) => group.id === "documentation")!.description, locale)}</p>
                </div>
            </div>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function PortraitOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="portrait" index="06" title={t("Profile", "프로필")}>
            <div className={styles.portraitGrid}>
                <figure className={styles.portrait}>
                    <Image src="/images/third-portfolio/hose-rhee-portrait.png" alt={t("Portrait of Hose Rhee", "이호세의 프로필 사진")} width={413} height={531} unoptimized className={styles.portraitImage} />
                    <figcaption><a href="https://github.com/hslcrb/my_FormsandResumes/blob/main/2026-1_KakaoTalk_20260522_171942204%20(1).png" className={styles.sourceLink}>{t("Original image", "원본 이미지")} ↗</a></figcaption>
                </figure>
                <div>
                    <h3 className={styles.name}>{localize(profile.name, locale)}</h3>
                    <p className={styles.description}>{localize(profile.school, locale)} · {localize(profile.department, locale)}</p>
                    <a className={styles.textLink} href="https://github.com/hslcrb">GitHub ↗</a>
                    <a className={styles.textLink} href="/development/">{t("Development journal", "개발기")} ↗</a>
                </div>
            </div>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}
