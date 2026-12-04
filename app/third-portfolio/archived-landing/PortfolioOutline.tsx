import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import { ExpandableSkillTags as OriginalSkillTags } from "@/components/twentyfirst/generated/packages/ravikatiyar162-expandable-skill-tags/components/ui/expandable-skill-tags.js";
import { localize } from "./portfolio-content";
import { profile, credentials, capabilityGroups } from "./portfolio-data";
import { portfolioTools } from "./tool-catalog";
import PresentationGateway from "./PresentationGateway";
import GitHubProjects from "./GitHubProjects";
import GitHubActivity from "./GitHubActivity";
import TypedLabel from "./TypedLabel";
import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioOutline.module.css";

type Props = { locale: PortfolioLocale; children?: ReactNode };
const ExpandableSkillTags = OriginalSkillTags as unknown as ComponentType<{
    title: string; skills: string[]; initialCount?: number;
}>;
const choose = (locale: PortfolioLocale, en: string, ko: string) => locale === "en" ? en : ko;

function Section({ id, title, children, wide = false }: { id: string; title: string; children: ReactNode; wide?: boolean }) {
    return (
        <section id={id} className={[styles.section, wide ? styles["wide-section"] : ""].filter(Boolean).join(" ")} aria-labelledby={id + "-heading"}>
            <header className={styles.sectionHead}>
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
        <Section id="about" title={t("Introduction", "자기소개")}>
            <div className={styles.introGrid}>
                <div>
                    <p className={styles["intro-label"]}><TypedLabel text={`2026 ${t("Recruitment portfolio", "채용연계 포트폴리오")}`} /></p>
                    <h3 className={styles.name}>{localize(profile.name, locale)}</h3>
                    <p className={styles.lead}>{localize(profile.intro, locale)}</p>
                    <p className={styles.description}>{localize(profile.statement, locale)}</p>
                </div>
                <dl className={styles.facts}>
                    <div>
                        <dt>{t("School", "학교")}</dt>
                        <dd className={styles["identity-fact"]}>
                            <Image className={styles["school-crest"]} src="/third-portfolio/archived-landing/profile/hanbom-crest-white.svg" width={443} height={539} alt="" aria-hidden="true" />
                            <span>{localize(profile.school, locale)}</span>
                        </dd>
                    </div>
                    <div>
                        <dt>{t("Department", "학과")}</dt>
                        <dd className={styles["identity-fact"]}>
                            <Image
                                className={styles["department-emblem"]}
                                src="/third-portfolio/archived-landing/profile/cyberguardians-white.png"
                                width={512}
                                height={512}
                                alt={t("CyberGuardians", "사이버가디언즈")}
                            />
                            <span>{localize(profile.department, locale)}</span>
                        </dd>
                    </div>
                    <div>
                        <dt>{t("Location", "지역")}</dt>
                        <dd className={styles["identity-fact"]}>
                            <Image className={styles["city-emblem"]} src="/third-portfolio/archived-landing/profile/suwon-emblem-white.svg" width={61} height={84} alt="" aria-hidden="true" />
                            <span>{t("Suwon, Gyeonggi-do", "경기도 수원시")}</span>
                        </dd>
                    </div>
                </dl>
            </div>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function ProjectsOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="projects" title={t("Projects", "프로젝트")} wide>
            <GitHubProjects locale={locale} />
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function PresentationOutline({ locale }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="presentation" title={t("Employment-linked projects", "채용연계 프로젝트")}>
            <PresentationGateway locale={locale} />
        </Section>
    );
}

export function CredentialsOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    return (
        <Section id="credentials" title={t("Qualifications", "자격증")}>
            <ul className={styles.credentialList}>
                {credentials.map((item) => (
                    <li key={item.id}>
                        <time>{item.date}</time>
                        <div><h3>{localize(item.name, locale)}</h3><p>{localize(item.issuer, locale)}</p></div>
                        <span>{item.grade ? t("Grade ", "등급 ") + item.grade : ""}</span>
                    </li>
                ))}
            </ul>
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}

export function SkillsOutline({ locale, children }: Props) {
    const t = (en: string, ko: string) => choose(locale, en, ko);
    const tools = Array.from(new Set(portfolioTools.map((tool) => tool.name)));
    return (
        <Section id="skills" title={t("Programs and AI", "프로그램과 인공지능 활용")}>
            <div className={styles.skillsGrid}>
                <div className={"twentyfirst-original dark " + styles.originalSurface}>
                    <ExpandableSkillTags title={t("My toolkit", "사용하는 도구")} skills={tools} initialCount={tools.length} />
                </div>
                <div className={styles.aiPractice}>
                    <h3 className={styles["practice-label"]}>{t("AI workflow", "인공지능 활용 방식")}</h3>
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
        <Section id="portrait" title={t("Profile", "프로필")}>
            <div className={styles.portraitGrid}>
                <figure className={styles.portrait}>
                    <Image src="/images/third-portfolio/archived-landing/hose-rhee-portrait.png" alt={t("Portrait of Hose Rhee", "이호세의 프로필 사진")} width={413} height={531} unoptimized className={styles.portraitImage} />
                </figure>
                <div>
                    <h3 className={styles.name}>{localize(profile.name, locale)}</h3>
                    <p className={styles.description}>{localize(profile.school, locale)} · {localize(profile.department, locale)}</p>
                    <ul className={styles["profile-links"]} aria-label={t("Profiles and tools", "프로필과 사용하는 도구")}>
                        {[
                            { id: "github", label: t("GitHub", "깃허브"), href: "https://github.com/hslcrb" },
                            { id: "codex", label: t("Codex", "코덱스"), href: "#glass-tiles" },
                            { id: "linkedin", label: t("LinkedIn", "링크드인"), href: "https://linkedin.com/in/rheehose" },
                            { id: "rhee", label: t("Rhee", "리"), href: "https://www.rheehose.com/" },
                        ].map((item) => (
                            <li key={item.id}>
                                <a href={item.href} className={styles["profile-link"]} aria-label={item.label} title={item.label}>
                                    <Image src={`/third-portfolio/archived-landing/profile/${item.id}-white.svg`} width={40} height={40} alt="" aria-hidden="true" />
                                    <span>{item.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <GitHubActivity locale={locale} />
            {children && <OutlineSlot>{children}</OutlineSlot>}
        </Section>
    );
}
