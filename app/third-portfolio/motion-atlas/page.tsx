import type { Metadata } from "next";
import MotionAtlas from "./MotionAtlas";

export const metadata: Metadata = {
    title: { absolute: "Motion Atlas · IRIS" },
    description: "Fourteen interactive studies in type, light, objects and photography. Scroll to move through each composition.",
    alternates: { canonical: "/third-portfolio/motion-atlas/" },
    openGraph: { title: "Motion Atlas · IRIS", url: "/third-portfolio/motion-atlas/", images: [] },
};

export default function Page() {
    return <MotionAtlas />;
}
