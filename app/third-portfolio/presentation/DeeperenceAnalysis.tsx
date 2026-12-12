import {
    deeperenceLimitations,
    deeperenceOverview,
    deeperenceSections,
    deeperenceStrengths,
    type DeeperenceObservation,
} from "./deeperence-analysis-data";
import styles from "./DeeperenceAnalysis.module.css";

function AnalysisObservations({
    id,
    title,
    observations,
}: {
    id: string;
    title: string;
    observations: readonly DeeperenceObservation[];
}) {
    return (
        <section id={id} className={styles["analysis-observations"]} aria-labelledby={`${id}-title`}>
            <h4 id={`${id}-title`} className={styles["observations-title"]}>{title}</h4>
            <ol className={styles["observation-list"]}>
                {observations.map(observation => (
                    <li id={`deeperence-${observation.id}`} key={observation.id} className={styles.observation}>
                        <h5 className={styles["observation-title"]}>{observation.title}</h5>
                        <p className={styles["observation-description"]}>{observation.description}</p>
                        {observation.application && (
                            <p className={styles["observation-application"]}>→ {observation.application}</p>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default function DeeperenceAnalysis() {
    return (
        <article
            id="deeperence-analysis"
            className={styles["analysis-surface"]}
            aria-labelledby="deeperence-analysis-title"
            tabIndex={0}
            lang="ko"
        >
            <header id="deeperence-analysis-overview" className={styles["analysis-overview"]}>
                <h3 id="deeperence-analysis-title" className={styles["analysis-title"]}>
                    {deeperenceOverview.title}
                </h3>
                <p className={styles["analysis-subtitle"]}>{deeperenceOverview.subtitle}</p>
                <div id="deeperence-analysis-scope" className={styles["analysis-scope"]}>
                    {deeperenceOverview.scope.map(line => <p key={line}>{line}</p>)}
                </div>
            </header>

            <div
                id="deeperence-section-table-region"
                className={styles["table-scroll"]}
                role="region"
                aria-label="딥퍼랑스 상세페이지 열여덟 섹션 구성표"
                tabIndex={0}
            >
                <table id="deeperence-section-table" className={styles["section-table"]}>
                    <caption className={styles["screen-reader-caption"]}>
                        딥퍼랑스 상세페이지의 순서·단계·내용·하는 일·이미지 종류
                    </caption>
                    <colgroup>
                        <col className={styles["order-column"]} />
                        <col className={styles["stage-column"]} />
                        <col className={styles["content-column"]} />
                        <col className={styles["purpose-column"]} />
                        <col className={styles["image-column"]} />
                    </colgroup>
                    <thead>
                        <tr>
                            <th scope="col">순서</th>
                            <th scope="col">단계</th>
                            <th scope="col">내용</th>
                            <th scope="col">하는 일</th>
                            <th scope="col">이미지 종류</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deeperenceSections.map(section => (
                            <tr id={`deeperence-section-${section.id}`} key={section.id}>
                                <td className={styles["section-order"]}>{String(section.order).padStart(2, "0")}</td>
                                <td className={styles["section-stage"]}>{section.stage}</td>
                                <th scope="row">{section.content}</th>
                                <td>{section.purpose}</td>
                                <td>{section.imageType}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AnalysisObservations id="deeperence-strengths" title="잘한 점 3가지" observations={deeperenceStrengths} />
            <AnalysisObservations id="deeperence-limitations" title="아쉬운 점 2가지" observations={deeperenceLimitations} />

            <footer id="deeperence-analysis-source" className={styles["analysis-source"]}>
                <p>출처: <a href={deeperenceOverview.source}>{deeperenceOverview.source}</a></p>
                <p>{deeperenceOverview.qualification}</p>
            </footer>
        </article>
    );
}
