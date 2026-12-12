import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: "https://iristheme.rhee.life", changeFrequency: "monthly", priority: 1 },
        { url: "https://iristheme.rhee.life/portfolio-shows/", changeFrequency: "monthly", priority: 0.9 },
        { url: "https://iristheme.rhee.life/portfolio-shows/transcript/", changeFrequency: "monthly", priority: 0.6 },
        { url: "https://iristheme.rhee.life/docs/", changeFrequency: "weekly", priority: 0.7 },
        { url: "https://iristheme.rhee.life/development/", changeFrequency: "monthly", priority: 0.7 },
        { url: "https://iristheme.rhee.life/development/en/", changeFrequency: "monthly", priority: 0.7 },
        { url: "https://iristheme.rhee.life/development/ko/", changeFrequency: "monthly", priority: 0.7 },
        { url: "https://iristheme.rhee.life/third-portfolio/en/", changeFrequency: "monthly", priority: 0.8 },
        { url: "https://iristheme.rhee.life/third-portfolio/ko/", changeFrequency: "monthly", priority: 0.9 },
        { url: "https://iristheme.rhee.life/old-third-portfolio/en/", changeFrequency: "yearly", priority: 0.3 },
        { url: "https://iristheme.rhee.life/old-third-portfolio/ko/", changeFrequency: "yearly", priority: 0.3 },
        { url: "https://iristheme.rhee.life/third-portfolio/pres/", changeFrequency: "monthly", priority: 0.7 },
        { url: "https://iristheme.rhee.life/third-portfolio/pres-2/", changeFrequency: "monthly", priority: 0.7 },
        ...["en", "ko"].flatMap((locale) => ["sejong", "hetras"].map((project) => ({
            url: `https://iristheme.rhee.life/third-portfolio/${locale}/work/${project}/`,
            changeFrequency: "monthly" as const,
            priority: 0.7,
        }))),
    ];
}
