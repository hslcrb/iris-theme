"use client";

import ArcCardCarousel from "./ArcCardCarousel";
import { githubProjects } from "./github-projects";
import type { PortfolioLocale } from "./locale";

export default function GitHubProjects({ locale = "ko" }: { locale?: PortfolioLocale }) {
    return (
        <ArcCardCarousel
            locale={locale}
            items={githubProjects.map((project, index) => ({
                id: project.id,
                src: `/third-portfolio/archived-landing/projects/github/arc-reference/photo-${index % 10 + 1}.webp`,
                title: project.name,
                meta: project.summary[locale],
                href: project.href,
            }))}
        />
    );
}
