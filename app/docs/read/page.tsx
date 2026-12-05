import type { Metadata } from "next";
import DocumentReader from "./DocumentReader";

export const metadata: Metadata = {
    title: "문서 열람 / IRIS",
    description: "저장소 문서와 커밋별 원문을 열람합니다.",
    robots: { index: false, follow: true },
};

export default function ReadPage() {
    return <DocumentReader />;
}
