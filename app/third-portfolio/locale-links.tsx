"use client";

import { useEffect, useState } from "react";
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
    const [fragment, setFragment] = useState("");
    useEffect(() => {
        const update = () => setFragment(window.location.hash);
        update();
        window.addEventListener("hashchange", update);
        return () => window.removeEventListener("hashchange", update);
    }, []);

    function remember(next: PortfolioLocale) {
        try { window.localStorage.setItem(storageKey, next); } catch {}
    }
    return <>
        <a href={`/third-portfolio/en/${fragment}`} hrefLang="en" lang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined} onClick={() => remember("en")}>EN</a>
        <a href={`/third-portfolio/ko/${fragment}`} hrefLang="ko" lang="ko" aria-current={locale === "ko" ? "page" : undefined} onClick={() => remember("ko")}>한국어</a>
    </>;
}
