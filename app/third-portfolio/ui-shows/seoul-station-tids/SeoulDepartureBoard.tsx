"use client";

import { useEffect, useState } from "react";
import { boardRows, DEMO_START, DEMO_DURATION, formatTime } from "./board-model";
import styles from "./board.module.css";

type TrainRow = ReturnType<typeof boardRows>[number];

function PlatformDiagram({ rows }: { rows: TrainRow[] }) {
    const active = new Set(rows.filter(row => row.boarding).map(row => row.platform));
    return (
        <div className={styles.diagram} aria-hidden="true">
            <svg viewBox="0 0 720 110" preserveAspectRatio="xMidYMid meet">
                <path d="M8 96 H712" stroke="#354273" strokeWidth="9" fill="none" />
                {Array.from({ length: 6 }, (_, i) => {
                    const x = 65 + i * 118;
                    const left = i * 2 + 3;
                    const right = left + 1;
                    return (
                        <g key={left}>
                            <path d={`M${x - 39} 96 L${x} 60 V13 M${x + 39} 96 L${x + 14} 60 V13`} stroke="#344269" strokeWidth="5" fill="none" />
                            {Array.from({ length: 7 }, (_, step) => <path key={step} d={`M${x - 21} ${19 + step * 7} h56`} stroke="#222d4f" strokeWidth="3" />)}
                            <rect x={x - 22} y="3" width="25" height="19" rx="2" fill={active.has(left) ? "#36a77b" : "#49577f"} />
                            <rect x={x + 7} y="3" width="25" height="19" rx="2" fill={active.has(right) ? "#3e62ff" : "#49577f"} />
                            <text x={x - 9.5} y="17" fill="white" fontSize="12" fontWeight="700" textAnchor="middle">{left}</text>
                            <text x={x + 19.5} y="17" fill="white" fontSize="12" fontWeight="700" textAnchor="middle">{right}</text>
                            <path d={`M${x - 12} 77 v-15 h8 v15 Z M${x + 18} 77 v-15 h8 v15 Z`} fill="#5979ff" />
                        </g>
                    );
                })}
                <path d="M12 96 H210 L245 64 V36" stroke="#40cf99" strokeWidth="6" strokeLinejoin="round" strokeDasharray="7 4" fill="none" />
                <circle cx="12" cy="96" r="6" fill="#ff627e" />
            </svg>
        </div>
    );
}

function DepartureCard({ row }: { row: TrainRow }) {
    return (
        <li className={`${styles.train} ${row.boarding ? styles.boarding : styles.waiting}`}>
            <div className={styles.trainTop}>
                <div className={styles.time}>{formatTime(row.minute)} <small>출발</small></div>
                <div className={styles.kind}>{row.kind}</div>
                <div className={styles.trainNo}>{row.number}</div>
            </div>
            <div className={styles.destination}>{row.destination} <small>도착</small></div>
            <div className={styles.english}>{row.english}</div>
            <div className={styles.via}>{row.via.map(stop => <span key={stop}>{stop}</span>)}</div>
            <div className={styles.status}>
                {row.boarding ? <><span className={styles.arrow} aria-hidden="true">↑</span><small>타는 곳</small><strong>{row.platform}</strong></> : <span>대기중<small>Waiting</small></span>}
            </div>
        </li>
    );
}

export default function SeoulDepartureBoard() {
    const [elapsed, setElapsed] = useState(0);
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setInterval(() => {
            if (!document.hidden) setElapsed(value => (value + 1) % DEMO_DURATION);
        }, 6500);
        return () => window.clearInterval(timer);
    }, [paused]);
    const now = DEMO_START + elapsed;
    const rows = boardRows(now);
    return (
        <section className={styles.board} aria-label="서울역 열차 출발 안내 — 비공식 가상 전광판">
            <header className={styles.header}>
                <div className={styles.clock}><strong>{formatTime(now)}</strong><span>현재시간 · 모의</span></div>
                <div className={styles.message}><strong>열차 타는 곳은 출발 15분 전에 표시됩니다.</strong><span>Platform numbers are displayed 15 minutes before departure.</span></div>
                <div className={styles.station}><strong>서울역</strong><span>SEOUL STATION</span></div>
            </header>
            <PlatformDiagram rows={rows} />
            <ol className={styles.trains} aria-label="가상 출발 열차">
                {rows.map(row => <DepartureCard key={row.number} row={row} />)}
            </ol>
            <footer className={styles.footer}>
                <span className={styles.exit}>⌄ &nbsp; 나오는 곳</span>
                <span className={styles.entrance}>⌃ &nbsp; 열차 타는 곳</span>
            </footer>
            <div className={styles.disclaimer}>
                <span>UI SHOWS 001 · 비공식 교육용 재현 / 가상 운행정보</span>
                <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "재생" : "일시정지"}</button>
                <button type="button" onClick={() => setElapsed(value => (value + 1) % DEMO_DURATION)}>다음 분</button>
            </div>
        </section>
    );
}
