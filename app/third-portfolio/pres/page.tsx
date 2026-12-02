import type { Metadata } from "next";
import { PresentationDeck } from "./PresentationDeck";

export const metadata: Metadata = {
    title: "Ex: Design presentation — IRIS",
    description: "Ex: An interactive seven-chapter wireframe for a detail-page redesign presentation.",
    alternates: { canonical: "/third-portfolio/pres/" },
    robots: { index: false, follow: true },
    openGraph: {
        title: "Ex: Design presentation — IRIS",
        description: "Ex: A work-in-progress presentation wireframe, from the first question to the final design.",
        url: "/third-portfolio/pres/",
        type: "website",
        images: [],
    },
    twitter: {
        title: "Ex: Design presentation — IRIS",
        description: "Ex: A seven-chapter interactive design wireframe.",
        card: "summary",
        images: [],
    },
};

export default function PresentationPage() {
    return <PresentationDeck />;
}
