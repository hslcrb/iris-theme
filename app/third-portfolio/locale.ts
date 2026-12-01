export type PortfolioLocale = "en" | "ko";

export function chooseLocale(saved: string | null, languages: readonly string[]): PortfolioLocale {
    if (saved === "en" || saved === "ko") return saved;
    for (const language of languages) {
        const base = language.toLowerCase().split("-")[0];
        if (base === "ko" || base === "en") return base;
    }
    return "en";
}
