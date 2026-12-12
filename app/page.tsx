import { readFileSync } from "node:fs";
import { join } from "node:path";
import { IrisExperience } from "@/components/iris-experience";
import type { PublicRouteGroup } from "@/lib/public-route-index";

export default function Home() {
    const groups = JSON.parse(readFileSync(join(process.cwd(), "artifacts", "public-route-index.json"), "utf8")) as PublicRouteGroup[];
    return <IrisExperience routeGroups={groups} />;
}
