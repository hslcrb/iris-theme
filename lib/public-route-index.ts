export type PublicRoute = {
    href: string;
    label: string;
};

export type PublicRouteGroup = {
    title: string;
    links: PublicRoute[];
};

const productionOrigin = "https://iristheme.rhee.life";
const routeRow = /^\|\s*\[\x60([^\x60]+)\x60\]\((https:\/\/[^)\s]+)\)\s*\|\s*(.+?)\s*\|$/;

/** Parse historical labels and cross-check the generated public directory Markdown. */
export function parsePublicRouteIndex(markdown: string): PublicRouteGroup[] {
    const groups: PublicRouteGroup[] = [];
    const seen = new Set<string>();
    let current: PublicRouteGroup | undefined;

    for (const line of markdown.split(/\r?\n/)) {
        const heading = /^## (.+)$/.exec(line);
        if (heading) {
            current = { title: heading[1].replace(/\s+\(\d+(?: additional pages)?\)$/, ""), links: [] };
            continue;
        }
        const row = routeRow.exec(line);
        if (!row) continue;

        const [, href, absolute, description] = row;
        const url = new URL(absolute);
        if (!current || url.origin !== productionOrigin || url.pathname !== href ||
            url.search || url.hash || href.startsWith("//") ||
            !(href.endsWith("/") || /\/(?:robots\.txt|sitemap\.xml)$/.test(href))) {
            throw new Error("Invalid public route inventory row: " + line);
        }
        if (seen.has(href)) throw new Error("Duplicate public route: " + href);
        seen.add(href);
        if (current.links.length === 0) groups.push(current);
        current.links.push({ href, label: description.replace(/\x60/g, "") });
    }
    if (groups.length === 0 || !seen.has("/")) {
        throw new Error("The public route inventory is empty or missing the main portal");
    }
    return groups;
}
