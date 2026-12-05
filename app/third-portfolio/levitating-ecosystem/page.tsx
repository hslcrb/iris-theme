import type { Metadata, Viewport } from "next";
import EcosystemExperience from "./EcosystemExperience";

export const metadata: Metadata = {
    title: { absolute: "IRIS | Levitating Ecosystem" },
    description: "An original scroll-driven spatial ecology study with floating terrain, atmospheric light and environmental telemetry.",
    alternates: { canonical: "/third-portfolio/levitating-ecosystem/" },
    openGraph: { title: "IRIS | Levitating Ecosystem", images: [] },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#dfe7ea" };

export default function LevitatingEcosystemPage() {
    return <div lang="en" data-portfolio-embedded="true"><EcosystemExperience /></div>;
}
