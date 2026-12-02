import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { PortfolioEdition } from "../edition";

type PageProps = { params: Promise<{ locale: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
    return [{ locale: "en" }, { locale: "ko" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const korean = locale === "ko";
    const title = korean ? "이호세 — 2026 채용연계 포트폴리오 / IRIS" : "Hose Rhee — 2026 Portfolio / IRIS";
    const description = korean
        ? "이호세의 2026 채용연계 포트폴리오 실제 깃허브 프로젝트와 기여 기록, 헤트라스·세종문화회관 발표, 디자인·개발 도구"
        : "Hose Rhee's 2026 portfolio with actual GitHub projects and activity, Hetras and Sejong Center presentations, and design and development tools.";
    return {
        title,
        description,
        alternates: {
            canonical: `/third-portfolio/${korean ? "ko" : "en"}/`,
            languages: { en: "/third-portfolio/en/", ko: "/third-portfolio/ko/", "x-default": "/third-portfolio/en/" },
        },
        openGraph: { title, description, locale: korean ? "ko_KR" : "en_US", alternateLocale: korean ? "en_US" : "ko_KR", url: `/third-portfolio/${korean ? "ko" : "en"}/` },
    };
}

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#050505" };

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    if (locale !== "en" && locale !== "ko") notFound();
    return <PortfolioEdition locale={locale} />;
}
