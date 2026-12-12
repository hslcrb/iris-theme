import type { Metadata, Viewport } from "next";
import { PortfolioEdition } from "./edition";

export const metadata: Metadata = {
    title: "Hose Rhee — Archived Third Portfolio / IRIS",
    description: "Hose Rhee's 2026 portfolio with actual GitHub projects and activity, Hetras and Sejong Center presentations, and design and development tools.",
    alternates: { canonical: "/old-third-portfolio/en/", languages: { en: "/old-third-portfolio/en/", ko: "/old-third-portfolio/ko/", "x-default": "/old-third-portfolio/en/" } },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#050505" };

export default function Page() {
    return <PortfolioEdition />;
}
