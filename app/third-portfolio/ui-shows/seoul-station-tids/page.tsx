import type { Metadata } from "next";
import SeoulDepartureBoard from "./SeoulDepartureBoard";
import styles from "./board.module.css";

export const metadata: Metadata = {
    title: "서울역 열차 출발 안내 · UI Shows | IRIS",
    description: "서울역 카드형 TIDS의 비공식 교육용 React 재현. 운행 정보는 가상입니다.",
    alternates: { canonical: "/third-portfolio/ui-shows/seoul-station-tids/" },
};

export default function SeoulStationTidsPage() {
    return (
        <main className={styles.stage} lang="ko">
            <SeoulDepartureBoard />
        </main>
    );
}
