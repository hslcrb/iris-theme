import type { Metadata, Viewport } from "next";
import { PortfolioDocumentLanguage } from "../locale-links";
import "../portfolio-font.css";
import { CasePresentation } from "../presentation/CasePresentation";
import { hetrasPresentation } from "../presentation/hetras-content";

const title = "헤트라스 상세페이지 리디자인 발표 | 이호세";
const description = "향과 사용감, 선물로 받게 될 구성을 직접 살펴보는 헤트라스 상세페이지 리디자인 발표. 실제 원고와 디자인 자료를 따라 세종문화회관 발표까지 이어집니다.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/old-third-portfolio/pres/" },
    robots: { index: true, follow: true },
    openGraph: {
        title,
        description,
        url: "/old-third-portfolio/pres/",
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
            <CasePresentation key="hetras" data={hetrasPresentation} />
        </div>
    );
}
