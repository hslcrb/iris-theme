import type { Metadata, Viewport } from "next";
import { PortfolioDocumentLanguage } from "../locale-links";
import "../portfolio-font.css";
import { PresentationDeck } from "./PresentationDeck";

const title = "헤트라스 상세페이지 리디자인 발표 | 이호세";
const description = "헤트라스 망고씨드버터 퍼퓸 핸드크림 상세페이지의 기획부터 향 선택, 사용법, 실제 수정 전후와 최종 디자인까지 소개합니다.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/third-portfolio/pres/" },
    robots: { index: true, follow: true },
    openGraph: {
        title,
        description,
        url: "/third-portfolio/pres/",
        type: "website",
        locale: "ko_KR",
        siteName: "이호세 포트폴리오",
        images: [],
    },
    twitter: {
        title,
        description,
        card: "summary",
        images: [],
    },
};

export const viewport: Viewport = {
    colorScheme: "dark",
    themeColor: "#000000",
};

export default function PresentationPage() {
    return (
        <div className="portfolio-language" lang="ko">
            <PortfolioDocumentLanguage locale="ko" />
            <PresentationDeck />
        </div>
    );
}
