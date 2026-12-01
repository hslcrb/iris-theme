import type { Metadata } from "next";
import { PortfolioEdition } from "./edition";
import { ChooseBrowserLanguage } from "./locale-links";

export const metadata: Metadata = {
    title: "Third Portfolio / IRIS",
    alternates: { canonical: "/third-portfolio/en/", languages: { en: "/third-portfolio/en/", ko: "/third-portfolio/ko/" } },
};

export default function Page() {
    return <><ChooseBrowserLanguage /><PortfolioEdition locale="en" /></>;
}
