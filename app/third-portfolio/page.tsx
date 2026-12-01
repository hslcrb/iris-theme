import type { Metadata } from "next";
import { PortfolioEdition } from "./edition";
import { getPortfolioMetadata } from "./portfolio-metadata";

export const metadata: Metadata = getPortfolioMetadata("en");

export default function Page() {
    return <PortfolioEdition />;
}
