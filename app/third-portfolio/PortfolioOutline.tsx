import type { PortfolioLocale } from "./locale";
import styles from "./PortfolioOutline.module.css";

type OutlineProps = { locale: PortfolioLocale };

const copy = {
    en: { skills: "Programs and AI", ai: "AI use" },
    ko: { skills: "프로그램과 AI 활용", ai: "AI 활용능력" },
} as const;

export function SkillsOutline({ locale }: OutlineProps) {
    const text = copy[locale];
    return (
        <section id="skills" className={styles.section} aria-labelledby="outline-skills-heading">
            <h2 id="outline-skills-heading" className={styles.heading}>{text.skills}</h2>
            <ul className={styles.skills}>
                {["Illustrator", "Figma", "VSCode", "Codex", text.ai].map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
        </section>
    );
}
