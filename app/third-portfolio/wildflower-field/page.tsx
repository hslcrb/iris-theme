import type { Metadata, Viewport } from "next";
import WildflowerField from "./WildflowerField";

export const metadata: Metadata = {
    title: { absolute: "IRIS | Wildflower Field" },
    description: "An interactive, scroll-driven garden of light and wildflowers rendered in real time.",
    alternates: { canonical: "/third-portfolio/wildflower-field/" },
    openGraph: { title: "IRIS | Wildflower Field", images: [] },
};
export const viewport: Viewport = { colorScheme: "dark", themeColor: "#070906" };

export default function WildflowerFieldPage() {
    return <div lang="en" data-portfolio-embedded="true"><WildflowerField /></div>;
}
