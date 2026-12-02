"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { PortfolioLocale } from "./locale";
import { CONTRIBUTION_API, CONTRIBUTION_PROFILE, contributionCells, readContributions, type Contribution } from "./github-activity-data";
import snapshot from "./github-activity-snapshot.json";
import styles from "./GitHubActivity.module.css";

const initialContributions = readContributions(snapshot);
const colors = ["#19211c", "#0e4429", "#006d32", "#26a641", "#39d353"];

type CalendarState = {
    contributions: Contribution[];
    fetchedAt: string;
    status: "saved" | "loading" | "current" | "unavailable";
};

function dateLabel(date: string, locale: PortfolioLocale, full = false) {
    return new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-GB", {
        ...(full ? { year: "numeric" as const } : {}),
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${date}T00:00:00Z`));
}

function ContributionTotal({ total, locale }: { total: number; locale: PortfolioLocale }) {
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
        <p>
            <span className={styles["screen-reader-total"]}>
                {`${total.toLocaleString(isKorean ? "ko-KR" : "en-GB")}${isKorean ? "회 기여" : " contributions"}`}
            </span>
            <strong ref={count} data-contribution-total={total} aria-hidden="true">0</strong>
            <span aria-hidden="true"> {isKorean ? "회" : "contributions"}</span>
        </p>
    );
}

export default function GitHubActivity({ locale = "ko" }: { locale?: PortfolioLocale }) {
    const root = useRef<HTMLDivElement>(null);
    const calendar = useRef<HTMLDivElement>(null);
    const dayButtons = useRef<(HTMLButtonElement | null)[]>([]);
    const isVisible = useInView(root, { once: true, amount: 0.2 });
    const [resource, setResource] = useState<CalendarState>({
        contributions: initialContributions,
        fetchedAt: snapshot.fetchedAt,
        status: "saved",
    });
    const [activeDate, setActiveDate] = useState(initialContributions.at(-1)!.date);
    const [inspectedDate, setInspectedDate] = useState<string | null>(null);
    const cells = useMemo(() => contributionCells(resource.contributions), [resource.contributions]);
    const total = resource.contributions.reduce((sum, day) => sum + day.count, 0);
    const inspected = resource.contributions.find((day) => day.date === inspectedDate);
    const isKorean = locale === "ko";
    const weeks = cells.length / 7;
    const first = resource.contributions[0];
    const last = resource.contributions.at(-1)!;
    const currentActive = resource.contributions.some((day) => day.date === activeDate) ? activeDate : last.date;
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
        if (calendar.current) calendar.current.scrollLeft = calendar.current.scrollWidth;
        return () => {
            disposed = true;
            controller.abort();
            window.clearTimeout(timeout);
        };
    }, [isVisible]);

    function navigateDay(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        const movement: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
        let next = index;
        if (event.key in movement) next += movement[event.key];
        else if (event.key === "Home") next = cells.findIndex(Boolean);
        else if (event.key === "End") next = cells.findLastIndex(Boolean);
        else return;
        event.preventDefault();
        next = Math.min(cells.findLastIndex(Boolean), Math.max(cells.findIndex(Boolean), next));
        const day = cells[next];
        if (day) {
            setActiveDate(day.date);
            setInspectedDate(day.date);
            dayButtons.current[next]?.focus({ preventScroll: true });
            dayButtons.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
        }
    }

    return (
        <div ref={root} className={styles.activity} data-github-activity data-status={resource.status}>
            <div className={styles["activity-heading"]}>
                <a href={CONTRIBUTION_PROFILE} target="_blank" rel="noreferrer" className={styles["profile-link"]}>
                    {isKorean ? "깃허브 기여 기록" : "GitHub contributions"}
                </a>
                <ContributionTotal total={total} locale={locale} />
            </div>

            <div className={styles["calendar-scroll"]} ref={calendar}>
                <div className={styles.calendar} style={{ "--weeks": weeks } as CSSProperties}>
                    <div className={styles["month-labels"]} aria-hidden="true">
                        {Array.from({ length: weeks }, (_, week) => {
                            const day = cells.slice(week * 7, week * 7 + 7).find((cell) => cell?.date.endsWith("-01"));
                            return <span key={week}>{day ? new Intl.DateTimeFormat(isKorean ? "ko-KR" : "en-GB", { month: "short", timeZone: "UTC" }).format(new Date(day.date)) : ""}</span>;
                        })}
                    </div>
                    <div
                        className={styles["calendar-grid"]}
                        data-reveal={isVisible}
                        role="group"
                        aria-label={isKorean ? "날짜별 깃허브 기여 기록, 방향키로 날짜 이동" : "Daily GitHub contributions, use arrow keys to move between dates"}
                    >
                        {cells.map((day, index) => day ? (
                            <button
                                key={day.date}
                                ref={(element) => { dayButtons.current[index] = element; }}
                                type="button"
                                className={styles["day-cell"]}
                                style={{
                                    "--cell-color": colors[day.level],
                                    "--cell-delay": `${Math.floor(index / 7) * 14 + (index % 7) * 22}ms`,
                                } as CSSProperties}
                                data-date={day.date}
                                data-count={day.count}
                                data-level={day.level}
                                tabIndex={day.date === currentActive ? 0 : -1}
                                aria-label={`${dateLabel(day.date, locale, true)} · ${day.count.toLocaleString()}${isKorean ? "회 기여" : " contributions"}`}
                                title={`${dateLabel(day.date, locale, true)} · ${day.count.toLocaleString()}${isKorean ? "회 기여" : " contributions"}`}
                                onFocus={() => { setActiveDate(day.date); setInspectedDate(day.date); }}
                                onPointerEnter={() => setInspectedDate(day.date)}
                                onClick={() => { setActiveDate(day.date); setInspectedDate(day.date); }}
                                onKeyDown={(event) => navigateDay(event, index)}
                            />
                        ) : <span key={`empty-${index}`} className={styles["empty-cell"]} aria-hidden="true" />)}
                    </div>
                </div>
            </div>

            <div className={styles["activity-detail"]}>
                <p aria-live="polite" aria-atomic="true">
                    {inspected
                        ? `${dateLabel(inspected.date, locale)} · ${inspected.count.toLocaleString()}${isKorean ? "회 기여" : " contributions"}`
                        : `${dateLabel(first.date, locale, true)} — ${dateLabel(last.date, locale, true)}`}
                </p>
                <div className={styles.legend} aria-label={isKorean ? "기여 횟수에 따른 색상" : "Contribution intensity"}>
                    <span>{isKorean ? "적음" : "Less"}</span>
                    {colors.map((color) => <span key={color} className={styles["legend-cell"]} style={{ backgroundColor: color }} />)}
                    <span>{isKorean ? "많음" : "More"}</span>
                </div>
            </div>
            <p className={styles["activity-status"]} aria-live="polite">
                    {resource.status === "loading" ? (isKorean ? "최근 기록 확인 중" : "Checking latest activity")
                        : resource.status === "current" ? (isKorean ? "최신 기록 연결됨" : "Latest activity connected")
                            : `${refreshedDate} ${isKorean ? "저장 기록" : "saved activity"}${resource.status === "unavailable" ? (isKorean ? " · 연결 안 됨" : " · connection unavailable") : ""}`}
            </p>
        </div>
    );
}
