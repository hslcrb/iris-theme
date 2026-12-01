import type { Metadata } from "next";
import { PortfolioEdition } from "./edition";

export const metadata: Metadata = {
    title: "Hose Rhee — AI native / IRIS",
    description: "A new-generation AI native. Publisher, developer, and your next creative partner.",
    alternates: { canonical: "/third-portfolio/en/" },
};

export default function Page() {
    return <PortfolioEdition />;
}
