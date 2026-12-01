"use client";

import Link from "next/link";
import { useEffect } from "react";
import { chooseLocale, type PortfolioLocale } from "./locale";

const storageKey = "iris:third-portfolio:language";

export function ChooseBrowserLanguage() {
    useEffect(() => {
        let saved: string | null = null;
        try { saved = window.localStorage.getItem(storageKey); } catch {}
        if (chooseLocale(saved, navigator.languages?.length ? navigator.languages : [navigator.language]) === "ko") {
            window.location.replace("/third-portfolio/ko/" + window.location.hash);
        }
    }, []);
    return null;
}

export function LanguageLinks({ locale }: { locale: PortfolioLocale }) {
    function remember(next: PortfolioLocale) {
        try { window.localStorage.setItem(storageKey, next); } catch {}
    }
    return <>
        <Link href="/third-portfolio/en/" hrefLang="en" lang="en" aria-current={locale === "en" ? "page" : undefined} onClick={() => remember("en")}>English</Link>
        <Link href="/third-portfolio/ko/" hrefLang="ko" lang="ko" aria-current={locale === "ko" ? "page" : undefined} onClick={() => remember("ko")}>한국어</Link>
    </>;
}
