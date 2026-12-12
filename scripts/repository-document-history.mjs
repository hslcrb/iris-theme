import { execFileSync } from "node:child_process";

const sha = /^[a-f0-9]{40}$/;
const marker = "IRIS-DOCUMENT-COMMIT";
const git = (root, args, options = {}) => execFileSync("git", args, {
    cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...options,
});
const shallow = root => git(root, ["rev-parse", "--is-shallow-repository"]).trim() === "true";

export function parseDocumentHistory(raw, paths) {
    const histories = new Map(paths.map(path => [path, []]));
    const fields = raw.split("\0");
    let current = null;
    for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        if (!field.trim()) continue;
        if (field === marker) {
            const [commitSha, date, message] = fields.slice(i + 1, i + 4);
            if (!sha.test(commitSha) || date === undefined || message === undefined) throw new Error("Invalid Git history commit header");
            current = { sha: commitSha, date, message };
            i += 3;
            continue;
        }
        const match = /^\n?:\d{6} (\d{6}) [a-f0-9]{40} ([a-f0-9]{40}) [A-Z]\d*$/.exec(field);
        if (!match || !current || i + 1 >= fields.length) throw new Error("Invalid Git history raw diff");
        const path = fields[++i];
        const rows = histories.get(path);
        if (!rows || !/^100(?:644|755)$/.test(match[1])) continue;
        if (!rows.some(row => row.sha === current.sha)) rows.push({ ...current, blobSha: match[2] });
    }
    return Object.fromEntries(histories);
}

export function buildDocumentHistory(root, commitSha, paths, { completeHistory = false } = {}) {
    if (!sha.test(commitSha)) throw new Error("Invalid document history snapshot");
    // The native build may be shallow. Try once to obtain commit/tree objects,
    // without downloading all historical media blobs or delaying builds indefinitely.
    if (completeHistory && shallow(root)) {
        try {
            git(root, ["-c", "protocol.version=2", "fetch", "--unshallow", "--filter=blob:none", "--no-tags", "--no-recurse-submodules", "https://github.com/hslcrb/iris-theme.git", commitSha], {
                timeout: 45_000, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
            });
        } catch {
            console.warn("Document history: full Git history unavailable; publishing the available history with an explicit partial flag.");
        }
    }
    const complete = !shallow(root);
    // Traverse reachable commits once. Compare merge commits against their
    // first parent, but do not discard commits on merged branches.
    const raw = paths.length ? git(root, ["--literal-pathspecs", "log", "--full-history", "--topo-order", "--diff-merges=first-parent", "--root", "--raw", "--no-abbrev", "--no-renames", "--no-color", "--no-notes", "--no-show-signature", "-z", "--format=%x00" + marker + "%x00%H%x00%cI%x00%s%x00", commitSha, "--", ...paths]) : "";
    return { version: 1, commitSha, complete, histories: parseDocumentHistory(raw, paths) };
}
