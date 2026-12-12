export type PortfolioLocale = "en" | "ko";

export const portfolioLocales = ["en", "ko"] as const;

export function isPortfolioLocale(value: string): value is PortfolioLocale {
    return value === "en" || value === "ko";
}

export function portfolioLocaleHref(locale: PortfolioLocale, pathname = "/old-third-portfolio/", hash = ""): string {
    const match = pathname.match(/^\/old-third-portfolio(?:\/(?:en|ko))?(\/.*)?$/);
    const suffix = match?.[1] || "/";
    const fragment = hash.startsWith("#") ? hash : "";
    return `/old-third-portfolio/${locale}${suffix}${fragment}`;
}

export function chooseLocale(saved: string | null, languages: readonly string[]): PortfolioLocale {
    if (saved === "en" || saved === "ko") return saved;
    for (const language of languages) {
        const base = language.toLowerCase().split("-")[0];
        if (base === "ko" || base === "en") return base;
    }
    return "en";
}
