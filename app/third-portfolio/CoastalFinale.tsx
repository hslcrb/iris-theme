"use client";

import { useEffect, useRef, useState } from "react";
import type { BufferAttribute, Object3D, PerspectiveCamera, Points, PointsMaterial, Scene, WebGLRenderer } from "three";
import { BURST_DURATION, PARTICLE_COUNT, coastalFrame, mayAnimate, paintParticleSample } from "./coastal-finale";
import styles from "./CoastalFinale.module.css";

const BASE = "/third-portfolio/coastal-finale";
const CAMERA_FOV = 41.1121;

type Stage = "poster" | "ready" | "fallback";
type Motion = "playing" | "paused" | "ended" | "reduced";

const copy = {
    ko: {
        caption: "해안, 해가 기우는 시간",
        title: "저녁은 바다에 남는다",
        play: "불꽃 이어보기",
        pause: "불꽃 멈추기",
        replay: "불꽃 다시 보기",
        journey: "여정 처음으로",
        journal: "개발기",
    },
    en: {
        caption: "The coast at dusk",
        title: "The last light stays on the water",
        play: "Resume fireworks",
        pause: "Pause fireworks",
        replay: "Replay fireworks",
        journey: "Back to the beginning",
        journal: "Development journal",
    },
} as const;

export default function CoastalFinale({ locale }: { locale: "ko" | "en" }) {
    const host = useRef<HTMLElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const toggle = useRef<() => void>(() => {});
    const [stage, setStage] = useState<Stage>("poster");
    const [motion, setMotion] = useState<Motion>("playing");
    const labels = copy[locale];

    useEffect(() => {
        const container = host.current;
        const surface = canvas.current;
        if (!container || !surface || typeof IntersectionObserver === "undefined") return;
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        let reduced = query.matches;
        let near = false;
        let stopped = false;
        let disposed = false;
        let starting = false;
        let failed = false;
        let running = 0;
        let last: number | null = null;
        let elapsed = 0;
        let renderer: WebGLRenderer | undefined;
        let scene: Scene | undefined;
        let camera: PerspectiveCamera | undefined;
        let fireworks: Points | undefined;
        let material: PointsMaterial | undefined;
        let positions: BufferAttribute | undefined;
        let resizeObserver: ResizeObserver | undefined;
        const point: [number, number, number] = [0, 0, 0];

        const controller = new AbortController();

        function release(sceneToFree: Object3D | undefined) {
            const geometries = new Set<{ dispose(): void }>();
            const materials = new Set<{ dispose(): void }>();
            sceneToFree?.traverse(object => {
                if (!("geometry" in object) || !("material" in object)) return;
                geometries.add(object.geometry as { dispose(): void });
                const list = Array.isArray(object.material) ? object.material : [object.material];
                for (const item of list) materials.add(item as { dispose(): void });
            });
            for (const geometry of geometries) geometry.dispose();
            for (const disposable of materials) disposable.dispose();
        }

        function draw() {
            if (!scene || !camera || !renderer || !fireworks || !material || !positions || failed || disposed) return;
            const burst = coastalFrame(elapsed);
            fireworks.visible = !reduced && burst.opacity > .003;
            if (fireworks.visible) {
                for (let i = 0; i < PARTICLE_COUNT; i++) {
                    paintParticleSample(i, elapsed, point);
                    positions.setXYZ(i, point[0], point[1], point[2]);
                }
                positions.needsUpdate = true;
                material.opacity = burst.opacity;
            }
            renderer.render(scene, camera);
        }

        function size() {
            if (!renderer || !camera || failed || disposed) return;
            const width = Math.max(1, container!.clientWidth);
            const height = Math.max(1, container!.clientHeight);
            const ratio = Math.min(window.devicePixelRatio || 1, 1.35, Math.sqrt(1_750_000 / (width * height)));
            camera.aspect = width / height;
            camera.fov = camera.aspect < .85 ? CAMERA_FOV + 15 * (1 - camera.aspect / .85) + 14 : CAMERA_FOV;
            camera.updateProjectionMatrix();
            renderer.setPixelRatio(ratio);
            renderer.setSize(width, height, false);
            if (visible && !document.hidden) draw();
        }

        function cancelFrame() {
            if (running) cancelAnimationFrame(running);
            running = 0;
            last = null;
        }

        function schedule() {
            if (running || !renderer || !scene || !camera || failed || disposed || elapsed >= BURST_DURATION ||
                !mayAnimate(visible, !document.hidden, reduced, stopped)) return;
            running = requestAnimationFrame(step);
        }

        function step(now: number) {
            running = 0;
            if (!mayAnimate(visible, !document.hidden, reduced, stopped)) {
                last = null;
                return;
            }
            elapsed = Math.min(BURST_DURATION, elapsed + (last === null ? 0 : Math.min(.05, (now - last) / 1000)));
            last = now;
            draw();
            if (elapsed >= BURST_DURATION) {
                last = null;
                setMotion("ended");
            } else schedule();
        }

        function releaseGraphics() {
            resizeObserver?.disconnect();
            resizeObserver = undefined;
            release(scene);
            scene = undefined;
            renderer?.dispose();
            renderer = undefined;
            camera = undefined;
            fireworks = undefined;
            material = undefined;
            positions = undefined;
        }

        function fallback() {
            if (failed || disposed) return;
            failed = true;
            cancelFrame();
            controller.abort();
            releaseGraphics();
            setStage("fallback");
        }

        async function prepare() {
            if (starting || disposed || reduced || !near || failed) return;
            starting = true;
            try {
                const gl = surface!.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" });
                if (!gl) {
                    fallback();
                    return;
                }
                const [three, { GLTFLoader }] = await Promise.all([
                    import("three"),
                    import("three/addons/loaders/GLTFLoader.js"),
                ]);
                if (disposed || failed) return;
                const response = await fetch(`${BASE}/coastal-finale.glb`, { signal: controller.signal });
                if (!response.ok) throw new Error(`GLB response ${response.status}`);
                const buffer = await response.arrayBuffer();
                if (disposed || failed) return;
                const loaded = await new GLTFLoader().parseAsync(buffer, `${BASE}/`);
                if (disposed || failed) {
                    release(loaded.scene);
                    return;
                }
                const renderedScene = new three.Scene();
                renderedScene.add(loaded.scene);
                renderedScene.background = new three.Color("#6b596a");
                scene = renderedScene;
                camera = new three.PerspectiveCamera(CAMERA_FOV, 1, .1, 400);
                camera.position.set(0, 7.5, 25);
                camera.lookAt(0, 7.2, -38);
                renderer = new three.WebGLRenderer({ canvas: surface!, context: gl });
                renderer.outputColorSpace = three.SRGBColorSpace;
                renderer.toneMapping = three.NoToneMapping;
                positions = new three.BufferAttribute(new Float32Array(PARTICLE_COUNT * 3), 3).setUsage(three.DynamicDrawUsage);
                const colors = new Float32Array(PARTICLE_COUNT * 3);
                const shades = ["#e9b29f", "#efcfa6", "#a7b7d7"].map(hex => new three.Color(hex));
                for (let i = 0; i < PARTICLE_COUNT; i++) shades[Math.floor(i / 48)].toArray(colors, i * 3);
                const geometry = new three.BufferGeometry();
                geometry.setAttribute("position", positions);
                geometry.setAttribute("color", new three.BufferAttribute(colors, 3));
                material = new three.PointsMaterial({
                    size: .22,
                    vertexColors: true,
                    transparent: true,
                    depthWrite: false,
                    opacity: 0,
                });
                fireworks = new three.Points(geometry, material);
                fireworks.frustumCulled = false;
                renderedScene.add(fireworks);
                resizeObserver = new ResizeObserver(size);
                resizeObserver.observe(container!);
                size();
                // Paint before revealing the opaque WebGL surface.
                if (visible && !document.hidden && !reduced) {
                    draw();
                    setStage("ready");
                    schedule();
                }
            } catch {
                if (!disposed) fallback();
            }
        }

        const approach = new IntersectionObserver(entries => {
            near = entries.some(entry => entry.isIntersecting);
            if (near) void prepare();
        }, { rootMargin: "360px" });
        const exposure = new IntersectionObserver(entries => {
            visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .18);
            if (visible && renderer && !failed && !document.hidden && !reduced) {
                draw();
                setStage("ready");
                schedule();
            } else cancelFrame();
        }, { threshold: .18 });
        approach.observe(container);
        exposure.observe(container);

        function onVisibility() {
            if (document.hidden) cancelFrame();
            else if (visible && renderer && !reduced && !failed) {
                draw();
                setStage("ready");
                schedule();
            }
        }

        function onPreference() {
            reduced = query.matches;
            if (reduced) {
                cancelFrame();
                if (!failed) setStage("poster");
                setMotion("reduced");
                return;
            }
            setMotion(stopped ? "paused" : elapsed >= BURST_DURATION ? "ended" : "playing");
            if (near) void prepare();
            if (visible && renderer && !document.hidden && !failed) {
                draw();
                setStage("ready");
                schedule();
            }
        }
        onPreference();
        toggle.current = () => {
            if (failed || reduced) return;
            if (elapsed >= BURST_DURATION) {
                elapsed = 0;
                stopped = false;
            } else stopped = !stopped;
            if (stopped) cancelFrame();
            else schedule();
            setMotion(stopped ? "paused" : "playing");
        };

        document.addEventListener("visibilitychange", onVisibility);
        query.addEventListener("change", onPreference);
        surface.addEventListener("webglcontextlost", fallback, { once: true });
        return () => {
            disposed = true;
            controller.abort();
            cancelFrame();
            toggle.current = () => {};
            document.removeEventListener("visibilitychange", onVisibility);
            query.removeEventListener("change", onPreference);
            surface.removeEventListener("webglcontextlost", fallback);
            approach.disconnect();
            exposure.disconnect();
            releaseGraphics();
        };
    }, []);

    return (
        <section ref={host} id="coastal-finale" className={styles.finale} aria-labelledby="coastal-finale-title" data-finale={stage} data-motion={motion}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static poster with declared size; no runtime optimizer. */}
            <img className={styles.poster} src={`${BASE}/poster.jpg`} alt="" width={1440} height={810} loading="lazy" decoding="async" />
            <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
            <div className={styles.content}>
                <p className={styles.caption}>{labels.caption}</p>
                <h2 id="coastal-finale-title" className={styles.title}>{labels.title}</h2>
                <div className={styles.actions}>
                    <a href="#seasons-world">{labels.journey}</a>
                    <a href={`/development/${locale}/`}>{labels.journal}</a>
                    {stage === "ready" && motion !== "reduced" && <button type="button" onClick={() => toggle.current()}>{motion === "playing" ? labels.pause : motion === "paused" ? labels.play : labels.replay}</button>}
                </div>
            </div>
        </section>
    );
}
