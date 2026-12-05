import type { Metadata } from "next";
import ShorelineExperience from "./ShorelineExperience";
export const metadata: Metadata = {
 title: { absolute: "IRIS | Shoreline Motion" },
 description: "A scroll-driven photographic motion study, built as an interactive web experience.",
 alternates: { canonical: "/third-portfolio/shoreline-motion/" },
 openGraph: { title: "IRIS | Shoreline Motion", images: [] }
};
export default function Page(){return <div lang="en" data-portfolio-embedded="true"><ShorelineExperience /></div>;}
