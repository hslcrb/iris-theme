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
type Chapter = { title: string; note: string; drawing: Study; still: number; paper: string };

const chapters: Chapter[] = [
    { title: "이호세의 작업 노트", note: "배 위에서 찍은 광안대교 사진을 글자로 옮겼다. 잉크 자국 안에서 두 장이 포개진다.", drawing: One, still: .31, paper: "#0b0b0b" },
    { title: "문장에서 피어나는 꽃", note: "IRIS는 붓꽃이면서 눈의 홍채다. 글자를 더하고 지우며 나만의 꽃을 인쇄할 수 있다.", drawing: Two, still: .60, paper: "#1c1b18" },
    { title: "글자로 지은 동물원", note: "ASCII LAND에서 풍경을 만들던 글자에 날개를 달았다. 동물 이름을 고르면 무리가 바뀐다.", drawing: Three, still: .34, paper: "#090b0f" },
    { title: "구름 위의 주방", note: "접히는 조리기와 포개지는 팬을 만들었다. 같은 움직임도 어디에 축을 두느냐에 따라 달라진다.", drawing: Four, still: .26, paper: "#eddfbd" },
    { title: "도시를 품은 창", note: "직접 모델링한 경주의 월정교와 송대말, 사진과 글자로 남긴 부산을 한 창가에 모았다.", drawing: Five, still: .88, paper: "#a08ed4" },
    { title: "프리즘을 통과하는 빛", note: "빛 한 줄을 여덟 색으로 나눴다. 포인터를 위아래로 움직이면 유리 모서리의 반사도 달라진다.", drawing: Six, still: .52, paper: "#101012" },
    { title: "궤도를 그리는 갤러리", note: "세종문화회관의 예매 동선부터 한봄의 점심시간까지, 내가 자주 들여다본 질문들을 펼쳤다.", drawing: Seven, still: .35, paper: "#0d0d0d" },
    { title: "방콕의 세 가지 풍경", note: "여행 화면을 설계한 습작이다. 여덟 장의 사진마다 글자를 어디에 둘지 메모를 남겼다.", drawing: Eight, still: .27, paper: "#e5c6af" },
    { title: "활자로 깨어나는 눈", note: "눈동자 속을 자세히 보면 글자가 보인다. 카메라 조리개가 닫히면 활자가 빛처럼 흩어진다.", drawing: Nine, still: .38, paper: "#100c09" },
    { title: "무화과 향을 그리는 작업대", note: "도자기의 곡선 옆에 헤트라스 시안을 붙였다. 향을 화면으로 전하려면 무엇부터 보여 줘야 할까.", drawing: Ten, still: .64, paper: "#ba8e98" },
    { title: "과일 사이로 넘어가는 병", note: "라벨 하나를 네 가지 색으로 인쇄했다. 병이 돌아갈 때 글자가 곡면을 따라 휘어진다.", drawing: Eleven, still: .47, paper: "#c4b4dc" },
    { title: "인쇄물의 궤적", note: "경주와 부산, 퀘이사와 헤트라스에서 장면을 골라 포스터 아홉 종으로 엮었다.", drawing: Twelve, still: .34, paper: "#0c0c0c" },
    { title: "레이스로 조각한 초상", note: "점으로 인쇄한 얼굴에 실로 짠 옷깃을 더했다. 옆으로 끌어 보면 실과 망점이 다르게 움직인다.", drawing: Thirteen, still: .28, paper: "#34251f" },
    { title: "다시, 광안대교", note: "2025년 10월 15일 밤의 사진으로 돌아왔다. 구름 사이에 은하수를 더한 건 그날을 기억하는 내 방식이다.", drawing: Fourteen, still: .34, paper: "#efebe7" },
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
            <p>수원에서 디자인하고 개발하는 이호세입니다. 학교 급식을 알려 주는 도구를 만들고, 경주를 걸어 볼 수 있게 모델링하고, 수학여행에서 돌아와서는 부산의 밤을 글자로 그렸습니다.</p>
            <nav aria-label="장면 목록"><ol>{chapters.map((chapter, i) => <li key={chapter.title}>
                <a href={"#" + chapterId(i)}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div>{chapter.title}<small>{chapter.note}</small></div></a>
            </li>)}</ol></nav>
            <Link href="/development/ko/#motion-atlas-blender-20261217" prefetch={false}>제작 과정 읽기 ↗</Link>
            <Link href="/third-portfolio/ko/" prefetch={false}>제3 포트폴리오로 돌아가기 ↗</Link>
        </footer>
    </main>;
}
