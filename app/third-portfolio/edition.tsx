import PortfolioExperience from "./PortfolioExperience";
import type { PortfolioLocale } from "./locale";

export function PortfolioEdition({ locale = "en" }: { locale?: PortfolioLocale }) {
    return <PortfolioExperience locale={locale} />;
}
