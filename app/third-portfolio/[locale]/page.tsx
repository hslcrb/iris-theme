import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioEdition } from "../edition";
import { getPortfolioMetadata } from "../portfolio-metadata";
import { isPortfolioLocale } from "../locale";

type PageProps = { params: Promise<{ locale: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
    return [{ locale: "en" }, { locale: "ko" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    return getPortfolioMetadata(isPortfolioLocale(locale) ? locale : "en");
}

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    if (!isPortfolioLocale(locale)) notFound();
    return <PortfolioEdition locale={locale} />;
}
