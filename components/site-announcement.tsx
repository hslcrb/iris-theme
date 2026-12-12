"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Announcement = { anchor: string; en: string; ko: string };

export default function SiteAnnouncement({ announcement, postLanguages = {} }: { announcement: Announcement; postLanguages?: Record<string, "en" | "ko"> }) {
    const pathname = usePathname() ?? "/";
    const normalizedPath = pathname.endsWith("/") ? pathname : pathname + "/";
    const locale = postLanguages[normalizedPath] ?? (/^\/development\/(?:en\/)?$/.test(normalizedPath) ? "en" : "ko");
    const korean = locale === "ko";
    const bar = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = bar.current;
        if (!element) return;
        const root = document.documentElement;
        const measure = () => root.style.setProperty("--iris-announcement-height", Math.ceil(element.getBoundingClientRect().height) + "px");
        measure();
        const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
        observer?.observe(element);
        window.addEventListener("resize", measure);
        return () => {
            observer?.disconnect();
            window.removeEventListener("resize", measure);
            root.style.removeProperty("--iris-announcement-height");
        };
    }, [pathname]);

    return (
        <aside ref={bar} className="iris-announcement" aria-label={korean ? "개발 공지" : "Development announcement"} data-iris-announcement={announcement.anchor} lang={locale}>
            <a href={`/development/${locale}/#${announcement.anchor}`}>
                <span className="iris-announcement-label">{korean ? "최근 기록" : "Latest entry"}</span>
                <span className="iris-announcement-message">{announcement[locale]}</span>
            </a>
        </aside>
    );
}
