import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OriginalPreviewDocument from "@/components/twentyfirst/OriginalPreviewDocument";
import { isolatedOriginalIds, isIsolatedOriginal } from "@/components/twentyfirst/isolation";

export const dynamicParams = false;

export const metadata: Metadata = {
    title: "Original component preview — IRIS",
    robots: { index: false, follow: false },
    alternates: { canonical: "/old-third-portfolio/" },
};

export function generateStaticParams() {
    return isolatedOriginalIds.map((id) => ({ id }));
}

export default async function OriginalPreviewPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (!isIsolatedOriginal(id)) notFound();
    return <OriginalPreviewDocument id={id} />;
}
