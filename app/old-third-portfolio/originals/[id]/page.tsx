import { routeParams } from "./route-params.mjs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OriginalPreviewDocument from "@/components/twentyfirst/OriginalPreviewDocument";
import { isIsolatedOriginal } from "@/components/twentyfirst/isolation";

export const dynamicParams = false;

export const metadata: Metadata = {
    title: "Original component preview — IRIS",
    robots: { index: false, follow: false },
    alternates: { canonical: "/old-third-portfolio/" },
};

export function generateStaticParams() {
    return routeParams();
}

export default async function OriginalPreviewPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (!isIsolatedOriginal(id)) notFound();
    return <OriginalPreviewDocument id={id} />;
}
