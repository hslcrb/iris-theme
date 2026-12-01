import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioEdition } from "../edition";

type PageProps = { params: Promise<{ locale: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
    return [{ locale: "en" }, { locale: "ko" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === "ko" ? "제3 포트폴리오 / IRIS" : "Third Portfolio / IRIS",
        alternates: { canonical: `/third-portfolio/${locale}/`, languages: { en: "/third-portfolio/en/", ko: "/third-portfolio/ko/" } },
    };
}

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    if (locale !== "en" && locale !== "ko") notFound();
    return <PortfolioEdition locale={locale} />;
}
