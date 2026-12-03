"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { chooseLocale, portfolioLocaleHref, type PortfolioLocale } from "./locale";

const storageKey = "iris:old-third-portfolio:language";

function subscribeToHash(onChange: () => void) {
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
        window.removeEventListener("hashchange", onChange);
        window.removeEventListener("popstate", onChange);
    };
}

function getHash() {
    return window.location.hash;
}

function getServerHash() {
    return "";
}

export function PortfolioDocumentLanguage({ locale }: { locale: PortfolioLocale }) {
    useEffect(() => {
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        return () => {
            document.documentElement.lang = previous;
        };
    }, [locale]);
    return null;
}

export function ChooseBrowserLanguage() {
    useEffect(() => {
        let saved: string | null = null;
        try { saved = window.localStorage.getItem(storageKey); } catch {}
        if (chooseLocale(saved, navigator.languages?.length ? navigator.languages : [navigator.language]) === "ko") {
            window.location.replace("/old-third-portfolio/ko/" + window.location.hash);
        }
    }, []);
    return null;
}

export function LanguageLinks({ locale }: { locale: PortfolioLocale }) {
    const pathname = usePathname();
    const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);

    function remember(next: PortfolioLocale) {
        try { window.localStorage.setItem(storageKey, next); } catch {}
    }

    return (
        <>
            <Link
                href={portfolioLocaleHref("en", pathname, hash)}
                hrefLang="en"
                lang="en"
                aria-label="English"
                aria-current={locale === "en" ? "page" : undefined}
                onClick={() => remember("en")}
            >
                EN
            </Link>
            <Link
                href={portfolioLocaleHref("ko", pathname, hash)}
                hrefLang="ko"
                lang="ko"
                aria-current={locale === "ko" ? "page" : undefined}
                onClick={() => remember("ko")}
            >
                한국어
            </Link>
        </>
    );
}
