export type Contribution = {
    date: string;
    count: number;
    level: number;
};

export const CONTRIBUTION_API = "https://github-contributions-api.jogruber.de/v4/hslcrb?y=last";
export const CONTRIBUTION_PROFILE = "https://github.com/hslcrb";

/** Accept only complete, consecutive daily records; missing days are not invented. */
export function readContributions(payload: unknown): Contribution[] {
    if (!payload || typeof payload !== "object" || !("contributions" in payload)) {
        throw new Error("Missing contribution calendar");
    }

    const values = payload.contributions;
    if (!Array.isArray(values) || values.length < 1 || values.length > 400) {
        throw new Error("Invalid contribution calendar");
    }

    const contributions = values.map((value): Contribution => {
        if (!value || typeof value !== "object") throw new Error("Invalid contribution record");
        const { date, count, level } = value;
        if (
            typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            !Number.isSafeInteger(count) || count < 0 ||
            !Number.isInteger(level) || level < 0 || level > 4
        ) {
            throw new Error("Invalid contribution value");
        }

        const parsed = new Date(`${date}T00:00:00Z`);
        if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
            throw new Error("Invalid contribution date");
        }
        if ((count === 0) !== (level === 0)) throw new Error("Inconsistent contribution level");
        return { date, count, level };
    }).sort((left, right) => left.date.localeCompare(right.date));

    for (let index = 1; index < contributions.length; index += 1) {
        const distance = Date.parse(contributions[index].date) - Date.parse(contributions[index - 1].date);
        if (distance !== 86_400_000) throw new Error("Incomplete contribution calendar");
    }

    return contributions;
}

/** Pad calendar columns with blank spaces, never zero-count future or unknown days. */
export function contributionCells(contributions: Contribution[]): (Contribution | null)[] {
    if (contributions.length === 0) return [];
    const offset = new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay();
    const cells: (Contribution | null)[] = [...Array<null>(offset).fill(null), ...contributions];
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
}
