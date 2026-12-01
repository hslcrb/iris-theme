import type { Metadata, Viewport } from "next";
import { PortfolioEdition } from "./edition";

export const metadata: Metadata = {
    title: "Hose Rhee — 2026 Portfolio / IRIS",
    description: "Hose Rhee's 2026 portfolio. An immediate, pointer-responsive dot field and a scroll-driven diagonal review study.",
    alternates: { canonical: "/third-portfolio/en/", languages: { en: "/third-portfolio/en/", ko: "/third-portfolio/ko/", "x-default": "/third-portfolio/en/" } },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#050505" };

export default function Page() {
    return <PortfolioEdition />;
}
