"use client";

import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import AiNativeHero from "./AiNativeHero";
import ReviewDriftDemo from "./ReviewDriftDemo";
import GlassTilesDemo from "./GlassTilesDemo";
import {
    CredentialsOutline,
    IntroductionOutline,
    PortraitOutline,
    PresentationOutline,
    ProjectsOutline,
    SkillsOutline,
} from "./PortfolioOutline";
import { OriginalDemoShelf } from "./OriginalDemoGallery";
import PortfolioOutlineArrival from "./PortfolioOutlineArrival";
import { LanguageLinks } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioExperience.module.css";

export default function PortfolioExperience({ locale }: { locale: PortfolioLocale }) {
    const l = (en: string, ko: string) => locale === "en" ? en : ko;

    useEffect(() => {
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        return () => { document.documentElement.lang = previous; };
    }, [locale]);

    return (
        <MotionConfig reducedMotion="user">
            <div className={styles.portfolio} lang={locale}>
                <a href="#about" className={styles["skip-link"]}>{l("Skip to introduction", "자기소개로 바로 가기")}</a>
                <header className={styles["site-header"]}>
                    <Link href="/" className={styles.wordmark} data-deep-mode-trigger="logo" aria-label={l("IRIS home", "IRIS 홈")}>iris</Link>
                    <nav aria-label={l("Portfolio navigation", "포트폴리오 메뉴")}>
                        <a href="#about">{l("Introduction", "소개")}</a>
                        <a href="#projects">{l("Projects", "프로젝트")}</a>
                        <a href="#presentation">{l("Presentation", "발표")}</a>
                        <a href="#credentials">{l("Qualifications", "자격증")}</a>
                        <a href="#skills">{l("Programs", "프로그램")}</a>
                        <a href="/development/">{l("Journal", "개발기")}</a>
                    </nav>
                    <div className={styles["language-switch"]} role="group" aria-label={l("Language", "언어")}><LanguageLinks locale={locale} /></div>
                </header>

                <PortfolioOutlineArrival />
                <main>
                    <div id="portfolio-before-glass">
                        <AiNativeHero locale={locale} />
                        <IntroductionOutline locale={locale}>
                            <OriginalDemoShelf locale={locale} ids={["lavikatiyar-freelancer-profile-card", "isaiahbjork-profile-hover-card"]} />
                        </IntroductionOutline>
                        <ProjectsOutline locale={locale}>
                            <OriginalDemoShelf locale={locale} ids={["maudbenaddi-notched-project-card", "unlumen-github-graph", "jatin-yadav05-project-showcase"]} />
                        </ProjectsOutline>
                        <PresentationOutline locale={locale} />
                        <CredentialsOutline locale={locale}>
                            <OriginalDemoShelf locale={locale} ids={["arunachalam-profile-card-testimonial-carousel"]} />
                        </CredentialsOutline>
                        <SkillsOutline locale={locale}>
                            <OriginalDemoShelf locale={locale} ids={["ravikatiyar162-expandable-skill-tags", "jatin-yadav05-skills-showcase", "olovajs-orbiting-skills", "xubohuah-flow-button", "dillionverma-interactive-hover-button", "dev-yadhakim-animated-state-icons"]} />
                        </SkillsOutline>
                        <PortraitOutline locale={locale}>
                            <OriginalDemoShelf locale={locale} ids={["skyleen77-flip-card"]} />
                        </PortraitOutline>
                        <div id="work" lang="en">
                            <ReviewDriftDemo />
                        </div>
                    </div>
                    <GlassTilesDemo />
                </main>
            </div>
        </MotionConfig>
    );
}
