import PortfolioExperience from "./PortfolioExperience";
import CoastalFinale from "./CoastalFinale";
import type { PortfolioLocale } from "./locale";

export function PortfolioEdition({ locale = "en" }: { locale?: PortfolioLocale }) {
    return <PortfolioExperience locale={locale} finale={<CoastalFinale locale={locale} />} />;
}
