"use client";

import { useEffect } from "react";
import SeasonsJourney from "./SeasonsJourney";
import NarrativeShowcase, { NarrativeContact } from "./NarrativeShowcase";
import type { ReactNode } from "react";
import type { PortfolioLocale } from "./locale";

export default function PortfolioExperience({ locale, finale, archive }: { locale: PortfolioLocale; finale?: ReactNode; archive?: ReactNode }) {
    useEffect(() => {
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        return () => { document.documentElement.lang = previous; };
    }, [locale]);

    return (
        <main className="seasons-portfolio" lang={locale}>
            <SeasonsJourney locale={locale} />
            <NarrativeShowcase locale={locale} hasFinale={Boolean(finale)} />
            {finale}
            <NarrativeContact locale={locale} />
            {archive}
        </main>
    );
}
