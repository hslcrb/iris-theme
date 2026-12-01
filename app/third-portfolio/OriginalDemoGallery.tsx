import type { CSSProperties, ReactNode } from "react";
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
