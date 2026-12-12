import type { Metadata, Viewport } from "next";
import CoastalGallery from "./CoastalGallery";

export const metadata: Metadata = {
    title: { absolute: "IRIS | Coastal Gallery" },
    description: "A scroll-driven, interactive 3D WebGL photographic gallery by IRIS.",
    alternates: { canonical: "/third-portfolio/coastal-gallery/" },
    openGraph: { title: "IRIS | Coastal Gallery", images: [] },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#100906" };

export default function CoastalGalleryPage() {
    return <div lang="en" data-portfolio-embedded="true"><CoastalGallery /></div>;
}
