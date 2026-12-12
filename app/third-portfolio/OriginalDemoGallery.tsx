"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import type { PortfolioLocale } from "./locale";
import OriginalDemo, { type OriginalDemoId } from "@/components/twentyfirst/OriginalDemo";
import styles from "./OriginalDemoGallery.module.css";

type OriginalSource = {
    title: string;
    theme: "light" | "dark";
    minHeight?: CSSProperties["minHeight"];
};

const originals = {
    "lavikatiyar-freelancer-profile-card": {
        title: "Freelancer Profile Card",
        theme: "dark",
    },
    "isaiahbjork-profile-hover-card": {
        title: "Profile Hover Card",
        theme: "light",
    },
    "maudbenaddi-notched-project-card": {
        title: "Notched Project Card",
        theme: "dark",
    },
    "unlumen-github-graph": {
        title: "GitHub Graph",
        theme: "dark",
        minHeight: 360,
    },
    "jatin-yadav05-project-showcase": {
        title: "Project Showcase",
        theme: "dark",
    },
    "arunachalam-profile-card-testimonial-carousel": {
        title: "Profile Card Testimonial Carousel",
        theme: "dark",
    },
    "ravikatiyar162-expandable-skill-tags": {
        title: "Expandable Skill Tags",
        theme: "dark",
    },
    "jatin-yadav05-skills-showcase": {
        title: "Skills Showcase",
        theme: "dark",
    },
    "olovajs-orbiting-skills": {
        title: "Orbiting Skills",
        theme: "dark",
        minHeight: 500,
    },
    "xubohuah-flow-button": {
        title: "FlowButton",
        theme: "light",
    },
    "dillionverma-interactive-hover-button": {
        title: "Interactive Hover Button",
        theme: "dark",
        minHeight: 240,
    },
    "dev-yadhakim-animated-state-icons": {
        title: "Animated State Icons",
        theme: "dark",
    },
    "skyleen77-flip-card": {
        title: "Flip Card",
        theme: "dark",
    },
} satisfies Partial<Record<OriginalDemoId, OriginalSource>>;

export function OriginalDemoFigure({ id }: { id: keyof typeof originals }) {
    const source: OriginalSource = originals[id];

    return (
        <figure className={styles.figure} lang="en">
            <figcaption className={styles.caption}>
                <span className={styles.demoTitle}>{source.title}</span>
                <span className={styles.demoLabel}>Original demo</span>
            </figcaption>
            <OriginalDemo id={id} theme={source.theme} minHeight={source.minHeight} className={styles.demo} />
        </figure>
    );
}

export function OriginalDemoGallery({ children, layout = "stack" }: { children: ReactNode; layout?: "stack" | "pair" }) {
    return <div className={`${styles.gallery} ${layout === "pair" ? styles.pair : ""}`}>{children}</div>;
}

/** Show one unmodified sample per section on demand, outside the actual work. */
export function OriginalDemoShelf({ ids, locale }: { ids: readonly (keyof typeof originals)[]; locale: PortfolioLocale }) {
    const [selected, setSelected] = useState<keyof typeof originals | null>(null);
    const panelId = useId();
    const t = (en: string, ko: string) => locale === "en" ? en : ko;
    return (
        <div className={styles.shelf}>
            <div className={styles.shelfHead}>
                <h3>{t("Interaction studies", "인터랙션 스터디")}</h3>
                <span>{t("Original sample content", "원본 예시 데이터")} · {ids.length}</span>
            </div>
            <div className={styles.choices} role="group" aria-label={t("Choose a component preview", "컴포넌트 미리보기 선택")}>
                {ids.map((id) => (
                    <button key={id} type="button" aria-expanded={selected === id} aria-controls={panelId} onClick={() => setSelected((current) => current === id ? null : id)}>
                        <span>{originals[id].title}</span><span aria-hidden="true">{selected === id ? "−" : "+"}</span>
                    </button>
                ))}
            </div>
            <div id={panelId} hidden={selected === null}>
                {selected && <div className={styles.preview}><OriginalDemoFigure key={selected} id={selected} /></div>}
            </div>
        </div>
    );
}
