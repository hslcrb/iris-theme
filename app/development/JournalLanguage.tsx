"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
    chooseJournalLocale,
    journalLanguageStorageKey,
    journalLocaleHref,
    type JournalLocale,
} from "@/lib/development-journal-locale";

function subscribeToHash(change: () => void) {
    window.addEventListener("hashchange", change);
    window.addEventListener("popstate", change);
    return () => {
        window.removeEventListener("hashchange", change);
        window.removeEventListener("popstate", change);
    };
}

function currentHash() {
    return window.location.hash;
}

function serverHash() {
    return "";
}

function saveLanguage(locale: JournalLocale) {
    try {
        localStorage.setItem(journalLanguageStorageKey, locale);
    } catch {
        // Native language links remain usable when storage is unavailable.
    }
}

export default function JournalLanguage({ locale, automatic = false }: { locale: JournalLocale; automatic?: boolean }) {
    const hash = useSyncExternalStore(subscribeToHash, currentHash, serverHash);

    useEffect(() => {
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        if (automatic) {
            let saved: string | null = null;
            try {
                saved = localStorage.getItem(journalLanguageStorageKey);
            } catch {
                // Browser preferences still select a complete static page.
            }
            const preferred = chooseJournalLocale(saved, navigator.languages.length ? navigator.languages : [navigator.language]);
            window.location.replace(journalLocaleHref(preferred, window.location.hash));
        }
        return () => { document.documentElement.lang = previous; };
    }, [automatic, locale]);

    return (
        <div
            className="journal-language-links"
            id="journal-languages"
            role="group"
            aria-label={locale === "ko" ? "개발기 언어" : "Journal language"}
        >
            <a
                href={journalLocaleHref("ko", hash)}
                hrefLang="ko"
                lang="ko"
                aria-current={locale === "ko" ? "page" : undefined}
                onClick={() => saveLanguage("ko")}
            >
                한국어
            </a>
            <a
                href={journalLocaleHref("en", hash)}
                hrefLang="en"
                lang="en"
                aria-current={locale === "en" ? "page" : undefined}
                onClick={() => saveLanguage("en")}
            >
                English
            </a>
        </div>
    );
}
