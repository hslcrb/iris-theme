// Shared, dependency-free document catalogue and URL rules.
export const repository = "hslcrb/iris-theme";
export const commitPattern = /^[a-f0-9]{40}$/i;
export const digestPattern = /^[a-f0-9]{64}$/;
export const assetRoot = "/repository-documents/";

export function documentFormat(path) {
    // Lemonade is a skill distribution, not part of the public document archive.
    if (path === "lemonade-skills-main" || path.startsWith("lemonade-skills-main/")) return null;
    const name = path.split("/").at(-1);
    if (/\.(?:md|mdx|markdown)$/i.test(name)) return "markdown";
    if (/\.(?:txt|rst|adoc|csv)$/i.test(name) || /^(?:LICENSE|NOTICE|COPYING|README|CHANGELOG)(?:\.[a-z0-9-]+)?$/i.test(name)) return "text";
    if (/\.(?:pdf|docx?|hwpx?|odt|rtf|pptx?|xlsx?)$/i.test(name)) return "binary";
    return null;
}

export function documentTitle(source, path) {
    let fence = null, comment = false, previous = "";
    for (const line of source.split(/\r?\n/)) {
        if (comment || /^\s*<!--/.test(line)) {
            comment = !line.includes("-->");
            previous = "";
            continue;
        }
        const marker = /^\s{0,3}(\x60{3,}|~{3,})(.*)$/.exec(line);
        if (marker) {
            if (!fence) fence = marker[1];
            else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
            previous = "";
            continue;
        }
        if (fence) continue;
        const heading = /^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);
        if (heading) return heading[1].slice(0, 180);
        if (previous && /^\s{0,3}(?:=+|-+)\s*$/.test(line)) return previous.slice(0, 180);
        previous = /^\S/.test(line) ? line.trim() : "";
    }
    return path.split("/").at(-1);
}

export function documentHref(path, revision = "", fragment = "") {
    const params = new URLSearchParams({ doc: path });
    if (revision) params.set("rev", revision);
    return "/docs/read/?" + params.toString() + fragment;
}

export function encodedPath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
}

export function sourceLinks(path, ref) {
    if (!commitPattern.test(ref)) throw new Error("Invalid commit reference");
    const encoded = encodedPath(path);
    return {
        source: "https://github.com/" + repository + "/blob/" + ref + "/" + encoded,
        raw: "https://raw.githubusercontent.com/" + repository + "/" + ref + "/" + encoded,
        history: "https://github.com/" + repository + "/commits/" + ref + "/" + encoded,
        metadata: "https://api.github.com/repos/" + repository + "/contents/" + encoded + "?ref=" + ref,
    };
}

// Resolve repository-relative links without allowing executable schemes or
// treating a user-supplied URL as a GitHub API endpoint.
export function documentLink(href, path, ref, known, revision = "", image = false) {
    if (typeof href !== "string" || !href.trim() || /[\x00-\x1f\x7f\\]/.test(href)) return null;
    if (href.startsWith("#")) return image ? null : href;
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) {
        try {
            const url = new URL(href.startsWith("//") ? "https:" + href : href);
            if (image) return url.protocol === "https:" && url.hostname === "raw.githubusercontent.com" && url.pathname.startsWith("/" + repository + "/") ? url.href : null;
            return ["https:", "http:", "mailto:"].includes(url.protocol) ? url.href : null;
        } catch { return null; }
    }
    try {
        const url = new URL(href, "https://repo.invalid/" + encodedPath(path));
        if (url.origin !== "https://repo.invalid") return null;
        const target = decodeURIComponent(url.pathname.slice(1));
        if (target.split("/").some(part => !part || part === "." || part === ".." || /[\\\x00-\x1f]/.test(part))) return null;
        if (!image && known.has(target)) return documentHref(target, revision, url.hash);
        const links = sourceLinks(target, ref);
        return (image ? links.raw : links.source) + url.hash;
    } catch { return null; }
}
