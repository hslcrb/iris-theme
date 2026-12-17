import type { Metadata } from "next";
import MotionAtlas from "./MotionAtlas";

export const metadata: Metadata = {
    title: { absolute: "Motion Atlas · IRIS" },
    description: "Hose Rhee’s fourteen interactive studies, from a photograph of Gwangan Bridge to a city in 3D. Scroll to turn the objects and explore each project.",
    alternates: { canonical: "/third-portfolio/motion-atlas/" },
    openGraph: { title: "Motion Atlas · IRIS", url: "/third-portfolio/motion-atlas/", images: [] },
};

export default function Page() {
    return <MotionAtlas />;
}
