import type { Metadata } from "next";
import { PortfolioEdition } from "./edition";

export const metadata: Metadata = {
    title: "Lorem ipsum.",
    description: "Dolor sit amet, consectetur adipiscing elit.",
    alternates: { canonical: "/third-portfolio/en/", languages: { en: "/third-portfolio/en/", ko: "/third-portfolio/ko/", "x-default": "/third-portfolio/en/" } },
};

export default function Page() {
    return <PortfolioEdition />;
}
