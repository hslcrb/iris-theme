import type { Metadata } from "next";
import type { PortfolioLocale } from "./locale";

const languageUrls = {
    en: "/old-third-portfolio/en/",
    ko: "/old-third-portfolio/ko/",
    "x-default": "/old-third-portfolio/en/",
};

export function getPortfolioMetadata(locale: PortfolioLocale): Metadata {
    const title = locale === "ko"
        ? "이호세 — 2026 포트폴리오 | IRIS"
        : "Hose Rhee — 2026 Portfolio | IRIS";
    const description = locale === "ko"
        ? "이호세의 2026 포트폴리오. 세종문화회관 리뉴얼과 헤트라스 상세페이지를 중심으로, 분석과 디자인, 구현의 이유를 소개합니다."
        : "Hose Rhee’s 2026 portfolio. Explore the Sejong Center renewal and Hetras product detail design, from research and visual decisions to working websites.";

    return {
        title,
        description,
        alternates: { canonical: languageUrls[locale], languages: languageUrls },
        openGraph: {
            title,
            description,
            locale: locale === "ko" ? "ko_KR" : "en_US",
            alternateLocale: locale === "ko" ? ["en_US"] : ["ko_KR"],
            url: languageUrls[locale],
            type: "website",
        },
        twitter: { title, description, card: "summary_large_image" },
    };
}
