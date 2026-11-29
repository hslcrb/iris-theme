import type { Metadata } from "next";
import { PortfolioShow } from "@/components/portfolio-show";
import "./portfolio-shows.css";

export const metadata: Metadata = {
    title: "Portfolio Shows — IRIS / Rhee",
    description: "Two projects, three minutes. Sejong Center and Hetras, through the choices behind the screens. An English portfolio presentation by IRIS, also known as Rhee.",
    alternates: { canonical: "/portfolio-shows/" },
    openGraph: { title: "Portfolio Shows — IRIS", description: "See the work. Ask me why.", url: "/portfolio-shows/" },
};

export default function PortfolioShowsPage() {
    return (
        <>
            {/* eslint-disable-next-line @next/next/no-css-tags -- Keep the upstream GPL stylesheet and its license notice unchanged. */}
            <link rel="stylesheet" href="/vendor/fullpage/fullpage.min.css" precedence="presentation-vendor" />
            <PortfolioShow />
        </>
    );
}
