"use client";

import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import AiNativeHero from "./AiNativeHero";
import ReviewDriftDemo from "./ReviewDriftDemo";
import GlassTilesDemo from "./GlassTilesDemo";
import {
    IntroductionOutline,
    ProjectsOutline,
    PresentationOutline,
    CredentialsOutline,
    SkillsOutline,
    PortraitOutline,
} from "./PortfolioOutline";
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
                        <a href="#introduction">{l("Introduction", "소개")}</a>
                        <a href="#projects">{l("Projects", "프로젝트")}</a>
                        <a href="#work">{l("Reviews", "리뷰")}</a>
                        <a href="/development/">{l("Journal", "개발기")}</a>
                    </nav>
                    <div className={styles["language-switch"]} role="group" aria-label={l("Language", "언어")}><LanguageLinks locale={locale} /></div>
                </header>

                <main>
                    <div id="portfolio-before-glass">
                        <AiNativeHero locale={locale} />
                        <IntroductionOutline locale={locale} />
                        <ProjectsOutline locale={locale} />
                        <PresentationOutline locale={locale} />
                        <CredentialsOutline locale={locale} />
                        <div id="work" lang="en">
                            <ReviewDriftDemo />
                        </div>
                        <SkillsOutline locale={locale} />
                    </div>
                    <GlassTilesDemo />
                    <PortraitOutline locale={locale} />
                </main>
            </div>
        </MotionConfig>
    );
}
