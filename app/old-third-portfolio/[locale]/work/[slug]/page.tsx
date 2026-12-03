import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "../../../ProjectCaseStudy";
import { isPortfolioLocale, portfolioLocales } from "../../../locale";
import { featuredProjects, localize } from "../../../portfolio-content";
import "../../../portfolio-font.css";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const viewport: Viewport = { colorScheme: "dark", themeColor: "#000000" };

export function generateStaticParams() {
    return portfolioLocales.flatMap(locale => featuredProjects.map(project => ({ locale, slug: project.id })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const project = featuredProjects.find(item => item.id === slug);
    if (!isPortfolioLocale(locale) || !project) notFound();
    const title = `${localize(project.title, locale)} — ${locale === "ko" ? "이호세의 작업" : "A project by Hose Rhee"} | IRIS`;
    const description = localize(project.summary, locale);
    const canonical = `/old-third-portfolio/${locale}/work/${slug}/`;
    return {
        title,
        description,
        alternates: {
            canonical,
            languages: {
                en: `/old-third-portfolio/en/work/${slug}/`,
                ko: `/old-third-portfolio/ko/work/${slug}/`,
                "x-default": `/old-third-portfolio/en/work/${slug}/`,
            },
        },
        openGraph: {
            title,
            description,
            url: canonical,
            locale: locale === "ko" ? "ko_KR" : "en_US",
            alternateLocale: [locale === "ko" ? "en_US" : "ko_KR"],
            type: "article",
            images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: localize(project.image.alt, locale) }],
        },
        twitter: { title, description, card: "summary_large_image", images: [project.image.src] },
    };
}

export default async function Page({ params }: PageProps) {
    const { locale, slug } = await params;
    if (!isPortfolioLocale(locale) || (slug !== "sejong" && slug !== "hetras")) notFound();
    return <ProjectCaseStudy projectId={slug} locale={locale} />;
}
