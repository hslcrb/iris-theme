import { readFileSync } from "node:fs";
import { join } from "node:path";
import { IrisExperience } from "@/components/iris-experience";
import { parsePublicRouteIndex } from "@/lib/public-route-index";

export default function Home() {
    const inventory = readFileSync(join(process.cwd(), "docs", "public-route-inventory.md"), "utf8");
    return <IrisExperience routeGroups={parsePublicRouteIndex(inventory)} />;
}
