import type { Metadata } from "next";
import StudioExperience from "./StudioExperience";

export const metadata: Metadata = {
    title: "Sonic Studio | Third Portfolio",
    description: "A tactile interactive portfolio study by Rhee.",
    alternates: { canonical: "/third-portfolio/sonic-studio/" },
};

export default function SonicStudioPage() {
    return <StudioExperience />;
}
