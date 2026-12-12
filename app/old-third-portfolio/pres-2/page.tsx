import type { Metadata, Viewport } from "next";
import { PortfolioDocumentLanguage } from "../locale-links";
import "../portfolio-font.css";
import { CasePresentation } from "../presentation/CasePresentation";
import { sejongPresentation } from "../presentation/sejong-content";

const title = "세종문화회관 리뉴얼 발표 | 이호세";
const description = "관객과 대관 담당자가 각자의 길을 찾도록. 실제 정보구조와 피그잼 와이어프레임부터 공연 탐색과 방문 계획까지 이어지는 세종문화회관 리뉴얼 발표입니다.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/old-third-portfolio/pres-2/" },
    openGraph: {
        title,
        description,
        url: "/old-third-portfolio/pres-2/",
        locale: "ko_KR",
        siteName: "이호세 포트폴리오",
        type: "website",
        images: [],
    },
    twitter: { title, description, card: "summary", images: [] },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#000000" };

export default function SejongPresentationPage() {
    return (
        <div className="portfolio-language" lang="ko">
            <PortfolioDocumentLanguage locale="ko" />
            <CasePresentation key="sejong" data={sejongPresentation} />
        </div>
    );
}
