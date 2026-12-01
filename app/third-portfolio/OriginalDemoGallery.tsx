import type { CSSProperties, ReactNode } from "react";
import OriginalDemo, { type OriginalDemoId } from "@/components/twentyfirst/OriginalDemo";
import styles from "./OriginalDemoGallery.module.css";

type OriginalSource = {
    title: string;
    author: string;
    href: string;
    theme: "light" | "dark";
    minHeight?: CSSProperties["minHeight"];
};

const originals = {
    "lavikatiyar-freelancer-profile-card": {
        title: "Freelancer Profile Card",
        author: "lavikatiyar",
        href: "https://21st.dev/@lavikatiyar/components/freelancer-profile-card",
        theme: "dark",
    },
    "isaiahbjork-profile-hover-card": {
        title: "Profile Hover Card",
        author: "isaiahbjork",
        href: "https://21st.dev/@isaiahbjork/components/profile-hover-card",
        theme: "light",
    },
    "maudbenaddi-notched-project-card": {
        title: "Notched Project Card",
        author: "maudbenaddi",
        href: "https://21st.dev/@maudbenaddi/components/notched-project-card",
        theme: "dark",
    },
    "unlumen-github-graph": {
        title: "GitHub Graph",
        author: "unlumen",
        href: "https://21st.dev/@unlumen/components/github-graph",
        theme: "dark",
        minHeight: 360,
    },
    "jatin-yadav05-project-showcase": {
        title: "Project Showcase",
        author: "jatin-yadav05",
        href: "https://21st.dev/@jatin-yadav05/components/project-showcase",
        theme: "dark",
    },
    "arunachalam-profile-card-testimonial-carousel": {
        title: "Profile Card Testimonial Carousel",
        author: "arunachalam",
        href: "https://21st.dev/@arunachalam/components/profile-card-testimonial-carousel",
        theme: "dark",
    },
    "ravikatiyar162-expandable-skill-tags": {
        title: "Expandable Skill Tags",
        author: "ravikatiyar162",
        href: "https://21st.dev/@ravikatiyar162/components/expandable-skill-tags",
        theme: "dark",
    },
    "jatin-yadav05-skills-showcase": {
        title: "Skills Showcase",
        author: "jatin-yadav05",
        href: "https://21st.dev/@jatin-yadav05/components/skills-showcase",
        theme: "dark",
    },
    "olovajs-orbiting-skills": {
        title: "Orbiting Skills",
        author: "olovajs",
        href: "https://21st.dev/@olovajs/components/orbiting-skills",
        theme: "dark",
        minHeight: 500,
    },
    "xubohuah-flow-button": {
        title: "FlowButton",
        author: "xubohuah",
        href: "https://21st.dev/@xubohuah/components/flow-button",
        theme: "light",
    },
    "dillionverma-interactive-hover-button": {
        title: "Interactive Hover Button",
        author: "dillionverma",
        href: "https://21st.dev/@dillionverma/components/interactive-hover-button",
        theme: "dark",
        minHeight: 240,
    },
    "dev-yadhakim-animated-state-icons": {
        title: "Animated State Icons",
        author: "dev.yadhakim",
        href: "https://21st.dev/@dev.yadhakim/components/animated-state-icons",
        theme: "dark",
    },
    "skyleen77-flip-card": {
        title: "Flip Card",
        author: "skyleen77",
        href: "https://21st.dev/@skyleen77/components/flip-card",
        theme: "dark",
    },
} satisfies Partial<Record<OriginalDemoId, OriginalSource>>;

export function OriginalDemoFigure({ id }: { id: keyof typeof originals }) {
    const source: OriginalSource = originals[id];

    return (
        <figure className={styles.figure} lang="en">
            <figcaption className={styles.caption}>
                <a href={source.href} className={styles.source} target="_blank" rel="noopener noreferrer">
                    <span>{source.title}</span><span aria-hidden="true">↗</span>
                </a>
                <span className={styles.credit}>
                    <span>Original demo</span><span aria-hidden="true">·</span><span>@{source.author}</span>
                </span>
            </figcaption>
            <OriginalDemo id={id} theme={source.theme} minHeight={source.minHeight} className={styles.demo} />
        </figure>
    );
}

export function OriginalDemoGallery({ children, layout = "stack" }: { children: ReactNode; layout?: "stack" | "pair" }) {
    return <div className={`${styles.gallery} ${layout === "pair" ? styles.pair : ""}`}>{children}</div>;
}
