"use client";

import { MotionConfig } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import AiNativeHero from "./AiNativeHero";
import GlassTilesDemo from "./GlassTilesDemo";
import {
    CredentialsOutline,
    IntroductionOutline,
    PortraitOutline,
    PresentationOutline,
    ProjectsOutline,
    SkillsOutline,
} from "./PortfolioOutline";
import PortfolioOutlineArrival from "./PortfolioOutlineArrival";
import { LanguageLinks } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import "@/components/twentyfirst/generated/styles.css";
import styles from "./PortfolioExperience.module.css";

export default function PortfolioExperience({ locale, embedded = false }: { locale: PortfolioLocale; embedded?: boolean }) {
    const Content = embedded ? "div" : "main";
    const l = (en: string, ko: string) => locale === "en" ? en : ko;

    useEffect(() => {
        if (embedded) return;
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        return () => { document.documentElement.lang = previous; };
    }, [locale, embedded]);

    return (
        <MotionConfig reducedMotion="user">
            <div className={styles.portfolio} lang={locale} data-portfolio-embedded={embedded ? "true" : undefined}>
                <a href="#about" className={styles["skip-link"]}>{l("Skip to introduction", "자기소개로 바로 가기")}</a>
                <header className={styles["site-header"]}>
                    <nav aria-label={l("Portfolio navigation", "포트폴리오 메뉴")}>
                        <a href="#about">{l("Introduction", "소개")}</a>
                        <a href="#projects">{l("Projects", "프로젝트")}</a>
                        <a href="#presentation">{l("Employment-linked projects", "채용연계 프로젝트")}</a>
                        <a href="#credentials">{l("Qualifications", "자격증")}</a>
                        <a href="#skills">{l("Programs", "프로그램")}</a>
                        <a href="#portrait">{l("Profile", "프로필")}</a>
                        <Link href="/development/" prefetch={false}>{l("Journal", "개발기")}</Link>
                    </nav>
                    <div className={styles["language-switch"]} role="group" aria-label={l("Language", "언어")}><LanguageLinks locale={locale} embedded={embedded} /></div>
                </header>

                <aside aria-label={l("Archived edition", "구버전 안내")} style={{display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:"12px", padding:"14px clamp(20px, 5vw, 64px)", borderBottom:"1px solid #28282c", color:"#c7c7cd", fontSize:"14px"}}>
                    <span>{l("Archived Third Portfolio · 3 December 2026", "(구) 제3포트폴리오 · 2026년 12월 3일")}</span>
                    <Link href={embedded ? `/old-third-portfolio/${locale}/` : `/third-portfolio/${locale}/`} prefetch={false}>
                        {embedded ? l("Open archived portfolio →", "(구) 제3포트폴리오 →") : l("Open current portfolio →", "현재 제3포트폴리오 →")}
                    </Link>
                </aside>
                <PortfolioOutlineArrival />
                <Content>
                    <div id="portfolio-before-glass">
                        <AiNativeHero locale={locale} />
                        <IntroductionOutline locale={locale} />
                        <div id="work">
                            <ProjectsOutline locale={locale} />
                        </div>
                        <PresentationOutline locale={locale} />
                        <CredentialsOutline locale={locale} />
                        <SkillsOutline locale={locale} />
                        <PortraitOutline locale={locale} />
                    </div>
                    <GlassTilesDemo locale={locale} />
                </Content>
            </div>
        </MotionConfig>
    );
}
