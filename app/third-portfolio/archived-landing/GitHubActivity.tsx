"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { PortfolioLocale } from "./locale";
import { CONTRIBUTION_API, CONTRIBUTION_PROFILE, readContributions, type Contribution } from "./github-activity-data";
import ContributionSkyline from "./ContributionSkyline";
import snapshot from "./github-activity-snapshot.json";
import styles from "./GitHubActivity.module.css";

const initialContributions = readContributions(snapshot);

type CalendarState = {
    contributions: Contribution[];
    fetchedAt: string;
    status: "saved" | "loading" | "current" | "unavailable";
};

function ContributionTotal({ total, locale }: { total: number; locale: PortfolioLocale }) {
    const [initialTotal] = useState(total);
    const count = useRef<HTMLElement>(null);
    const value = useRef(0);
    const entered = useInView(count, { amount: 0.5 });
    const reducedMotion = useReducedMotion();
    const isKorean = locale === "ko";

    useEffect(() => {
        const element = count.current;
        if (!element) return;
        const format = (next: number) => {
            value.current = next;
            element.textContent = Math.round(next).toLocaleString(locale === "ko" ? "ko-KR" : "en-GB");
        };
        if (!entered) {
            format(reducedMotion ? total : 0);
            return;
        }
        const animation = animate(value.current, total, {
            duration: reducedMotion ? 0 : value.current === 0 ? 1.8 : 0.7,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: format,
            onComplete: () => format(total),
        });
        return () => animation.stop();
    }, [entered, total, locale, reducedMotion]);

    return (
        <p className={styles.total}>
            <span className={styles["screen-reader-total"]}>
                {`${total.toLocaleString(isKorean ? "ko-KR" : "en-GB")}${isKorean ? "회 기여" : " contributions"}`}
            </span>
            <strong ref={count} data-contribution-total={total} aria-hidden="true">
                {initialTotal.toLocaleString(isKorean ? "ko-KR" : "en-GB")}
            </strong>
            <span className={styles["total-unit"]} aria-hidden="true">
                {isKorean ? "회 기여" : "contributions"}
            </span>
        </p>
    );
}

export default function GitHubActivity({ locale = "ko" }: { locale?: PortfolioLocale }) {
    const root = useRef<HTMLDivElement>(null);
    const isVisible = useInView(root, { once: true, amount: 0.2 });
    const [resource, setResource] = useState<CalendarState>({
        contributions: initialContributions,
        fetchedAt: snapshot.fetchedAt,
        status: "saved",
    });
    const total = resource.contributions.reduce((sum, day) => sum + day.count, 0);
    const isKorean = locale === "ko";
    const refreshedDate = new Intl.DateTimeFormat(isKorean ? "ko-KR" : "en-GB", {
        month: "long",
        day: "numeric",
        timeZone: "Asia/Seoul",
    }).format(new Date(resource.fetchedAt));

    useEffect(() => {
        if (!isVisible) return;
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 15_000);
        let disposed = false;

        async function refresh() {
            setResource((current) => ({ ...current, status: "loading" }));
            try {
                const response = await fetch(CONTRIBUTION_API, { signal: controller.signal });
                if (!response.ok) throw new Error(`Contribution response ${response.status}`);
                const contributions = readContributions(await response.json());
                if (!disposed) {
                    setResource({ contributions, fetchedAt: new Date().toISOString(), status: "current" });
                }
            } catch {
                if (!disposed) setResource((current) => ({ ...current, status: "unavailable" }));
            } finally {
                window.clearTimeout(timeout);
            }
        }

        void refresh();
        return () => {
            disposed = true;
            controller.abort();
            window.clearTimeout(timeout);
        };
    }, [isVisible]);

    return (
        <div ref={root} className={styles.activity} data-github-activity data-status={resource.status}>
            <div className={styles["activity-heading"]}>
                <h3 className={styles["activity-title"]}>
                    <a href={CONTRIBUTION_PROFILE} className={styles["profile-link"]}>
                        <Image src="/third-portfolio/archived-landing/profile/github-white.svg" width={22} height={22} alt="" aria-hidden="true" />
                        <span>{isKorean ? "깃허브 기여 기록" : "GitHub contributions"}</span>
                    </a>
                </h3>
                <ContributionTotal total={total} locale={locale} />
            </div>

            <ContributionSkyline data={resource.contributions} locale={locale} />

            <p className={styles["activity-status"]} aria-live="polite">
                {resource.status === "loading" ? (isKorean ? "최근 기록 확인 중" : "Checking latest activity")
                    : resource.status === "current" ? (isKorean ? "최신 기록 연결됨" : "Latest activity connected")
                        : `${refreshedDate} ${isKorean ? "저장 기록" : "saved activity"}${resource.status === "unavailable" ? (isKorean ? " · 연결 안 됨" : " · connection unavailable") : ""}`}
            </p>
        </div>
    );
}
