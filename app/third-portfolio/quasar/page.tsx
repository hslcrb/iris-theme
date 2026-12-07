import type { Metadata, Viewport } from "next";
import Quasar from "./Quasar";

const title = "퀘이사 · Quasar | IRIS";
const description = "윤하의 〈퀘이사〉에서 출발한 스크롤 작품. 두 빛이 꽃과 궤도, 나비와 결정을 지나 같은 하늘에 닿습니다.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/third-portfolio/quasar/" },
    openGraph: { title, description, locale: "ko_KR", images: [] },
    twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#050e11" };

export default function QuasarPage() {
    return <Quasar />;
}
