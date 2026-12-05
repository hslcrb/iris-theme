import { routeParams } from "./route-params.mjs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalDocument, { journalPageMetadata } from "../JournalDocument";

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return routeParams();
}

async function pageLocale(params: Props["params"]) {
    const { locale } = await params;
    if (locale !== "en" && locale !== "ko") notFound();
    return locale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return journalPageMetadata(await pageLocale(params));
}

export default async function LocalizedDevelopmentPage({ params }: Props) {
    return <JournalDocument locale={await pageLocale(params)} />;
}
