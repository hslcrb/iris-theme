"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { One, Two, Three, Four } from "@/components/scroll-editions/FirstScenes";
import { Five, Six, Seven, Eight, Nine } from "@/components/scroll-editions/MiddleScenes";
import { Ten, Eleven, Twelve, Thirteen, Fourteen } from "@/components/scroll-editions/LastScenes";
import { SceneSeekContext } from "@/components/scroll-editions/useSceneSeek";
import { chapterOffset, chapterProgress } from "./scroll-position";
import { smoothStep } from "../shoreline-motion/motion.mjs";
import s from "./atlas.module.css";

type Study = ComponentType<{ progress: number; active: boolean }>;
type Chapter = { title: string; drawing: Study; still: number; paper: string };

const chapters: Chapter[] = [
    { title: "만들고 고쳐 온 작업들", drawing: One, still: .31, paper: "#0b0b0b" },
    { title: "글자에서 피어나는 리라이프", drawing: Two, still: .60, paper: "#1c1b18" },
    { title: "픽셀로 만든 작은 세계", drawing: Three, still: .34, paper: "#090b0f" },
    { title: "생활의 공간을 생각하는 주방", drawing: Four, still: .26, paper: "#eddfbd" },
    { title: "창 너머의 도시와 공간", drawing: Five, still: .88, paper: "#a08ed4" },
    { title: "빛과 색을 살피는 실험", drawing: Six, still: .52, paper: "#101012" },
    { title: "나의 작업이 그리는 궤도", drawing: Seven, still: .35, paper: "#0d0d0d" },
    { title: "방콕을 바라보는 여행 인터페이스", drawing: Eight, still: .27, paper: "#e5c6af" },
    { title: "형태를 바라보는 눈", drawing: Nine, still: .38, paper: "#100c09" },
    { title: "물건과 화면을 살피는 작업대", drawing: Ten, still: .64, paper: "#ba8e98" },
    { title: "과일로 색을 입힌 패키지 연구", drawing: Eleven, still: .47, paper: "#c4b4dc" },
    { title: "종이에서 화면으로 옮겨 온 인쇄물", drawing: Twelve, still: .34, paper: "#0c0c0c" },
    { title: "글자와 선으로 빚은 초상", drawing: Thirteen, still: .28, paper: "#34251f" },
    { title: "풍경을 바라보고 화면을 만드는 일", drawing: Fourteen, still: .34, paper: "#efebe7" },
];

const chapterId = (index: number) => "scene-" + String(index + 1).padStart(2, "0");
const clamp = (x: number) => Math.max(0, Math.min(1, x));

function ChapterView({ chapter, index }: { chapter: Chapter; index: number }) {
    const track = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const [near, setNear] = useState(index === 0);
    const [active, setActive] = useState(index === 0);
    const [progress, setProgress] = useState(0);

    const seek = useCallback((value: number) => {
        const t = track.current, v = stage.current;
        if (!t || !v) return;
        const fraction = clamp(value);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
            setProgress(fraction);
            return;
        }
        const trackTop = window.scrollY + t.getBoundingClientRect().top;
        const top = chapterOffset(fraction, trackTop, parseFloat(getComputedStyle(v).top), t.offsetHeight, v.offsetHeight);
        window.scrollTo({ top, behavior: "instant" });
    }, []);

    useEffect(() => {
        const t = track.current, v = stage.current;
        if (!t || !v) return;
        const preferences = window.matchMedia("(prefers-reduced-motion: reduce)");
        let listening = false, raf = 0, drawing = 0;
        let target = 0, displayed = 0, previousTime = 0;
        const draw = (now: number) => {
            drawing = 0;
            displayed = smoothStep(displayed, target, previousTime ? now - previousTime : 16);
            previousTime = now;
            setProgress(displayed);
            if (displayed !== target) drawing = requestAnimationFrame(draw);
            else previousTime = 0;
        };
        const synchronize = (immediate = false) => {
            raf = 0;
            const top = parseFloat(getComputedStyle(v).top) || 0;
            const bounds = t.getBoundingClientRect();
            setActive(bounds.top < window.innerHeight && bounds.bottom > top);
            if (!preferences.matches) {
                target = chapterProgress(bounds.top, top, t.offsetHeight, v.offsetHeight);
                if (immediate || Math.abs(target - displayed) > .22) {
                    cancelAnimationFrame(drawing);
                    drawing = 0;
                    previousTime = 0;
                    displayed = target;
                    setProgress(target);
                } else if (!drawing && displayed !== target) {
                    drawing = requestAnimationFrame(draw);
                }
            }
        };
        const request = () => { if (!raf) raf = requestAnimationFrame(() => synchronize()); };
        const resize = new ResizeObserver(request);
        const listen = () => {
            if (listening) return;
            listening = true;
            window.addEventListener("scroll", request, { passive: true });
            resize.observe(v);
            resize.observe(t);
            synchronize(true);
        };
        const stop = () => {
            listening = false;
            window.removeEventListener("scroll", request);
            resize.disconnect();
            cancelAnimationFrame(raf);
            cancelAnimationFrame(drawing);
            previousTime = drawing = raf = 0;
        };
        const changePreference = () => {
            if (preferences.matches) {
                cancelAnimationFrame(drawing);
                previousTime = drawing = 0;
                setProgress(chapter.still);
            }
            if (listening) synchronize(true);
        };
        const observer = new IntersectionObserver(([entry]) => {
            setNear(entry.isIntersecting);
            if (entry.isIntersecting) listen();
            else { stop(); setActive(false); }
        }, { rootMargin: "90% 0px" });
        observer.observe(t);
        preferences.addEventListener("change", changePreference);
        changePreference();
        return () => {
            stop();
            observer.disconnect();
            preferences.removeEventListener("change", changePreference);
        };
    }, [chapter]);

    const Drawing = chapter.drawing;
    return <section id={chapterId(index)} data-scroll-scene={index + 1} ref={track} className={s.track}
        aria-labelledby={chapterId(index) + "-title"} tabIndex={-1} style={{ backgroundColor: chapter.paper }}>
        <div className={s.stage} ref={stage} data-progress={progress.toFixed(4)}>
            <h2 id={chapterId(index) + "-title"} className={s.sr} lang="ko">{chapter.title}</h2>
            {near && <SceneSeekContext.Provider value={seek}><div inert={!active} className={s.surface}><Drawing progress={progress} active={active} /></div></SceneSeekContext.Provider>}
            <a className={s.skip} href={index + 1 < chapters.length ? "#" + chapterId(index + 1) : "#chapters"} lang="ko">다음 장면으로</a>
        </div>
    </section>;
}

export default function MotionAtlas() {
    return <main className={s.atlas} data-portfolio-embedded="true">
        <h1 className={s.sr}>Motion Atlas</h1>
        <a className={s.skip} href="#chapters" lang="ko">장면 목록으로</a>
        {chapters.map((chapter, index) => <ChapterView key={chapter.title} chapter={chapter} index={index} />)}
        <footer id="chapters" tabIndex={-1} className={s.index} lang="ko">
            <h2>Motion Atlas</h2>
            <nav aria-label="장면 목록"><ol>{chapters.map((chapter, i) => <li key={chapter.title}>
                <a href={"#" + chapterId(i)}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{chapter.title}</a>
            </li>)}</ol></nav>
            <Link href="/third-portfolio/ko/" prefetch={false}>제3 포트폴리오로 돌아가기 ↗</Link>
        </footer>
    </main>;
}
