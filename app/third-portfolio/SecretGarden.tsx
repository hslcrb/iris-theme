"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioLocale } from "./locale";
import type { GardenView } from "./secret-garden-scene";
import styles from "./SecretGarden.module.css";

const path = "/third-portfolio/secret-garden";
const copy = {
    ko: {
        edition: "이호세 · 제3 포트폴리오",
        line: "달빛이 열어 둔",
        title: "비밀정원",
        intro: "고려의 궁터, 만월대에 달이 뜨면.",
        work: "작업 보기",
        note: "정원 제작기",
        place: "개성 만월대 · 회경전 상상 복원",
        play: "정원 움직임 켜기",
        pause: "정원 움직임 멈추기",
        still: "정지 화면",
    },
    en: {
        edition: "Ho-se Rhee · Third Portfolio",
        line: "Beyond the moonlight",
        title: "A secret garden",
        intro: "Moonrise over Manwoldae, the old palace grounds of Goryeo.",
        work: "Explore the work",
        note: "Making the garden",
        place: "Manwoldae, Kaesong · An imagined Hoegyeongjeon",
        play: "Play garden motion",
        pause: "Pause garden motion",
        still: "Still view",
    },
} as const;

export default function SecretGarden({ locale }: { locale: PortfolioLocale }) {
    const host = useRef<HTMLElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const command = useRef<() => void>(() => {});
    const [stage, setStage] = useState<"poster" | "ready" | "fallback">("poster");
    const [playing, setPlaying] = useState(false);
    const [interactive, setInteractive] = useState(false);
    const words = copy[locale];

    useEffect(() => {
        const root = host.current;
        const surface = canvas.current;
        if (!root || !surface) return;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let requested = !motion.matches;
        let near = false;
        let alive = true;
        let failed = false;
        let pending = false;
        let ticket = 0;
        let current: GardenView | undefined;
        let loadAbort: AbortController | undefined;
        let scheduled = 0;
        let elapsed = 0;
        let last = 0;
        let px = 0, py = 0, x = 0, y = 0;

        function clearFrame() {
            cancelAnimationFrame(scheduled);
            scheduled = 0;
            last = 0;
        }
        function draw() { current?.paint(elapsed, x, y); }
        function frame(now: number) {
            scheduled = 0;
            if (!alive || !near || !current || !requested || document.hidden) return;
            if (last && now - last < 30) {
                scheduled = requestAnimationFrame(frame);
                return;
            }
            const dt = last ? Math.min((now - last) / 1000, .06) : 0;
            last = now;
            elapsed += dt;
            x += (px - x) * .12;
            y += (py - y) * .12;
            draw();
            scheduled = requestAnimationFrame(frame);
        }
        function sync() {
            clearFrame();
            if (!alive) return;
            setPlaying(requested && !failed);
            if (requested && near && !document.hidden && !failed) {
                if (current) scheduled = requestAnimationFrame(frame);
                else void prepare();
            }
        }
        function release() {
            ticket++;
            loadAbort?.abort();
            loadAbort = undefined;
            pending = false;
            clearFrame();
            current?.dispose();
            current = undefined;
        }
        function fallback() {
            if (failed || !alive) return;
            failed = true;
            release();
            setStage("fallback");
            setPlaying(false);
            setInteractive(false);
        }
        async function prepare() {
            if (pending || failed || !requested || !near || !alive || current) return;
            pending = true;
            const attempt = ++ticket;
            const ctrl = new AbortController();
            loadAbort = ctrl;
            try {
                const { openGarden } = await import("./secret-garden-scene");
                if (!alive || attempt !== ticket) return;
                const scene = await openGarden(surface!, `${path}/manwoldae.glb`, ctrl.signal);
                if (!alive || attempt !== ticket) { scene.dispose(); return; }
                current = scene;
                resize();
                setStage("ready");
                sync();
            } catch {
                if (alive && attempt === ticket) fallback();
            } finally {
                if (attempt === ticket) pending = false;
            }
        }
        function resize() {
            if (!current || !root) return;
            current.resize(root.clientWidth, root.clientHeight);
            draw();
        }
        function changeMotion() {
            requested = !motion.matches;
            if (!requested) { release(); setStage(failed ? "fallback" : "poster"); }
            sync();
        }
        function move(event: PointerEvent) {
            if (event.pointerType === "touch" || !requested || !root) return;
            const r = root.getBoundingClientRect();
            px = (event.clientX - r.left) / r.width * 2 - 1;
            py = (event.clientY - r.top) / r.height * 2 - 1;
        }
        function leave() { px = 0; py = 0; }
        function contextLost(event: Event) { event.preventDefault(); fallback(); }

        if (typeof IntersectionObserver !== "function" || typeof ResizeObserver !== "function") return;
        const view = new IntersectionObserver(([entry]) => {
            near = entry.isIntersecting;
            setInteractive(!failed);
            sync();
        });
        const sizes = new ResizeObserver(resize);
        view.observe(root);
        sizes.observe(root);
        root.addEventListener("pointermove", move, { passive: true });
        root.addEventListener("pointerleave", leave);
        surface.addEventListener("webglcontextlost", contextLost);
        document.addEventListener("visibilitychange", sync);
        motion.addEventListener("change", changeMotion);
        command.current = () => { requested = !requested; sync(); };
        return () => {
            alive = false;
            release();
            view.disconnect();
            sizes.disconnect();
            root.removeEventListener("pointermove", move);
            root.removeEventListener("pointerleave", leave);
            surface.removeEventListener("webglcontextlost", contextLost);
            document.removeEventListener("visibilitychange", sync);
            motion.removeEventListener("change", changeMotion);
            command.current = () => {};
        };
    }, []);

    return (
        <section ref={host} className={styles.garden} id="journey" aria-labelledby="garden-title" data-garden={stage} data-motion={playing ? "running" : "still"}>
            <span className={styles.legacyAnchor} id="seasons-world" aria-hidden="true" />
            <div className={styles.art} aria-hidden="true">
                <picture>
                    <source media="(max-aspect-ratio: 4/5)" srcSet={`${path}/garden-portrait.webp`} />
                    <img src={`${path}/garden-wide.webp`} alt="" fetchPriority="high" decoding="async" width="1440" height="900" />
                </picture>
                <canvas ref={canvas} />
            </div>
            <div className={styles.content}>
                <p className={styles.edition}><span aria-hidden="true" />{words.edition}</p>
                <h1 id="garden-title"><span>{words.line}</span>{words.title}<i aria-hidden="true">.</i></h1>
                <p className={styles.intro}>{words.intro}</p>
                <nav aria-label={locale === "ko" ? "포트폴리오 바로가기" : "Portfolio shortcuts"} className={styles.links}>
                    <a className={styles.primary} href="#selected-work">{words.work} <span aria-hidden="true">↓</span></a>
                    <a className={styles.secondary} href={`/development/${locale}/#the-moonlit-garden-at-manwoldae`}>{words.note} <span aria-hidden="true">↗</span></a>
                </nav>
            </div>
            <div className={styles.credit}>
                <span className={styles.index} aria-hidden="true">00 /</span>
                <span>{words.place}</span>
                {interactive ? <button type="button" onClick={() => command.current()} aria-label={playing ? words.pause : words.play}>
                    <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>
                </button> : stage === "fallback" ? <span className={styles.still}>{words.still}</span> : null}
            </div>
        </section>
    );
}
