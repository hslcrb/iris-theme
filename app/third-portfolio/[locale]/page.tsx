import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioEdition } from "../edition";

type PageProps = { params: Promise<{ locale: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
    return [{ locale: "en" }, { locale: "ko" }];
}

export const metadata: Metadata = {
    title: "Hose Rhee — AI native / IRIS",
    description: "A new-generation AI native. Publisher, developer, and your next creative partner.",
    alternates: { canonical: "/third-portfolio/en/" },
    openGraph: { title: "Hose Rhee — AI native / IRIS", description: "Independent mind. Infinite possibility.", locale: "en_US", url: "/third-portfolio/en/" },
};

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    if (locale !== "en" && locale !== "ko") notFound();
    return <PortfolioEdition />;
}
