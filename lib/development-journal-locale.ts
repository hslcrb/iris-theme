export type JournalLocale = "en" | "ko";

export const journalLanguageStorageKey = "iris:development:language";

export function chooseJournalLocale(saved: string | null, languages: readonly string[]): JournalLocale {
    if (saved === "en" || saved === "ko") return saved;
    for (const language of languages) {
        const base = language.toLowerCase().split(/[-_]/)[0];
        if (base === "en" || base === "ko") return base;
    }
    return "en";
}

export function journalLocaleHref(locale: JournalLocale, hash = "") {
    return `/development/${locale}/${hash.startsWith("#") ? hash : ""}`;
}

export function journalDateLabel(date: string | null, locale: JournalLocale) {
    if (!date) return locale === "ko" ? "날짜 없는 작업" : "Undated tasks";
    if (locale === "en") return date;
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const parts = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(date);
    return parts ? `${parts[3]}년 ${months.indexOf(parts[2]) + 1}월 ${Number(parts[1])}일` : date;
}
