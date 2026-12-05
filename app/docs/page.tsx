import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { DocumentCatalogue } from "@/lib/repository-documents.mjs";
import Catalogue from "./Catalogue";

export const metadata: Metadata = {
    title: "문서 아카이브 / IRIS",
    description: "IRIS 저장소의 공개 문서, 개발 기록, 원천 자료와 리비전.",
    alternates: { canonical: "/docs/" },
};

export default function DocsPage() {
    const catalogue = JSON.parse(readFileSync(join(process.cwd(), "public/repository-documents/catalogue.json"), "utf8")) as DocumentCatalogue;
    return <Catalogue catalogue={catalogue} />;
}
