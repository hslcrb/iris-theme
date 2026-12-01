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
        ? "생각의 시작부터 실제 동작까지. 세종문화회관 리뉴얼, 헤트라스 상세 페이지와 이호세의 작업 과정·자격 사항을 살펴보세요."
        : "From a brief to a browser. Explore Hose Rhee's 2026 Sejong Center renewal, Hetras detail design, process, and qualifications.";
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
