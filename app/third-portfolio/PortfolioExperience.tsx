"use client";

import { useEffect } from "react";
import SeasonsJourney from "./SeasonsJourney";
import type { PortfolioLocale } from "./locale";

export default function PortfolioExperience({ locale }: { locale: PortfolioLocale }) {
    useEffect(() => {
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        return () => { document.documentElement.lang = previous; };
    }, [locale]);

    return <div className="seasons-portfolio" lang={locale}><SeasonsJourney locale={locale} /></div>;
}
