import PortfolioExperience from "./PortfolioExperience";
import CoastalFinale from "./CoastalFinale";
import ArchivedPortfolioExperience from "../old-third-portfolio/PortfolioExperience";
import type { PortfolioLocale } from "./locale";

export function PortfolioEdition({ locale = "en" }: { locale?: PortfolioLocale }) {
    return (
        <PortfolioExperience
            locale={locale}
            finale={<CoastalFinale locale={locale} />}
            archive={<ArchivedPortfolioExperience locale={locale} embedded />}
        />
    );
}
