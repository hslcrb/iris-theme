import AiNativeHero from "./AiNativeHero";
import PortfolioBody from "./PortfolioBody";
import { PortfolioDocumentLanguage } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import "./portfolio-font.css";

export function PortfolioEdition({ locale = "en" }: { locale?: PortfolioLocale }) {
    return <main className="portfolio-language" lang={locale} style={{ background: "#090a0c", color: "#f3f3ee", colorScheme: "dark" }}>
        <PortfolioDocumentLanguage locale={locale} />
        <AiNativeHero locale={locale} />
        <PortfolioBody locale={locale} />
    </main>;
}
