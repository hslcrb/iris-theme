"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import type { PortfolioLocale } from "./locale";
import { fragmentSource, vertexSource } from "./entry-shaders";
import { irisProgress, shaderSize } from "./entry-shader-timing";
import styles from "./ShaderArrival.module.css";

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Shader allocation failed");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(message || "Shader compilation failed");
    }
    return shader;
}

export default function ShaderArrival({ locale }: { locale: PortfolioLocale }) {
    const root = useRef<HTMLElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const playback = useRef({ paused: false, refresh: () => {} });
    const [paused, setPaused] = useState(false);
    const korean = locale === "ko";

    useEffect(() => {
        const section = root.current;
        const surface = canvas.current;
        if (!section || !surface) return;
        const state = playback.current;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let gl: WebGL2RenderingContext | null = null;
        try { gl = surface.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }); } catch { /* CSS fallback remains visible. */ }
        if (!gl) { section.dataset.renderer = "fallback"; return; }
        const context = gl;
        let vertex: WebGLShader | null = null;
        let fragment: WebGLShader | null = null;
        let program: WebGLProgram | null = null;
        let buffer: WebGLBuffer | null = null;
        let raf = 0;
        let elapsed = 0;
        let previous = 0;
        let visible = false;
        let lost = false;
        const release = () => {
            if (vertex) context.deleteShader(vertex);
            if (fragment) context.deleteShader(fragment);
            if (buffer) context.deleteBuffer(buffer);
            if (program) context.deleteProgram(program);
        };
        try {
            vertex = compile(context, context.VERTEX_SHADER, vertexSource);
            fragment = compile(context, context.FRAGMENT_SHADER, fragmentSource);
            program = context.createProgram();
            buffer = context.createBuffer();
            if (!program || !buffer) throw new Error("WebGL allocation failed");
            context.attachShader(program, vertex);
            context.attachShader(program, fragment);
            context.linkProgram(program);
            if (!context.getProgramParameter(program, context.LINK_STATUS)) throw new Error(context.getProgramInfoLog(program) || "Shader linking failed");
            context.useProgram(program);
            context.bindBuffer(context.ARRAY_BUFFER, buffer);
            context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), context.STATIC_DRAW);
            context.enableVertexAttribArray(0);
            context.vertexAttribPointer(0, 2, context.FLOAT, false, 0, 0);
        } catch {
            release();
            section.dataset.renderer = "fallback";
            return;
        }
        const resolution = context.getUniformLocation(program, "u_res");
        const time = context.getUniformLocation(program, "u_time");
        const opening = context.getUniformLocation(program, "u_open");

        function draw() {
            if (lost) return;
            const amount = irisProgress(elapsed, motion.matches);
            context.uniform1f(time, motion.matches ? 1.35 : elapsed);
            context.uniform1f(opening, amount);
            context.drawArrays(context.TRIANGLES, 0, 3);
            section!.dataset.phase = amount === 0 ? "ripple" : amount === 1 ? "atc" : "opening";
        }
        function resize() {
            const size = shaderSize(surface!.clientWidth, surface!.clientHeight, window.devicePixelRatio || 1);
            if (surface!.width !== size.width || surface!.height !== size.height) {
                surface!.width = size.width;
                surface!.height = size.height;
            }
            context.viewport(0, 0, size.width, size.height);
            context.uniform2f(resolution, size.width, size.height);
            draw();
        }
        function stop() {
            cancelAnimationFrame(raf);
            raf = 0;
            previous = 0;
        }
        function canAnimate() {
            return !lost && visible && !document.hidden && !motion.matches && !state.paused;
        }
        function tick(now: number) {
            raf = 0;
            if (!canAnimate()) { previous = 0; return; }
            if (previous) elapsed += Math.min((now - previous) / 1000, 0.1);
            previous = now;
            draw();
            raf = requestAnimationFrame(tick);
        }
        function refresh() {
            stop();
            if (lost) return;
            if (motion.matches) draw();
            if (canAnimate()) raf = requestAnimationFrame(tick);
        }
        function onContextLost(event: Event) {
            event.preventDefault();
            lost = true;
            stop();
            section!.dataset.renderer = "fallback";
        }
        function onContextRestored() {
            // Do not reuse invalid GPU objects; the static fallback stays usable.
            section!.dataset.renderer = "fallback";
        }

        const intersection = new IntersectionObserver(entries => {
            visible = entries[0]?.isIntersecting ?? false;
            refresh();
        });
        const sizes = new ResizeObserver(() => { if (!lost) resize(); });
        intersection.observe(section);
        sizes.observe(surface);
        motion.addEventListener("change", refresh);
        document.addEventListener("visibilitychange", refresh);
        surface.addEventListener("webglcontextlost", onContextLost);
        surface.addEventListener("webglcontextrestored", onContextRestored);
        state.refresh = refresh;
        resize();
        section.dataset.renderer = "ready";
        return () => {
            stop();
            intersection.disconnect();
            sizes.disconnect();
            motion.removeEventListener("change", refresh);
            document.removeEventListener("visibilitychange", refresh);
            surface.removeEventListener("webglcontextlost", onContextLost);
            surface.removeEventListener("webglcontextrestored", onContextRestored);
            state.refresh = () => {};
            release();
        };
    }, []);

    function toggle() {
        playback.current.paused = !playback.current.paused;
        setPaused(playback.current.paused);
        playback.current.refresh();
    }

    return (
        <section ref={root} className={styles.arrival} data-third-portfolio-shader-arrival="" data-renderer="loading" aria-label={korean ? "제3 포트폴리오 오프닝" : "Third Portfolio opening"}>
            <div className={styles.fallback} aria-hidden="true" />
            <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
            <div className={styles.controls}>
                <a href="#seasons-world" className={styles.continue}>{korean ? "포트폴리오 보기" : "Enter portfolio"} <ArrowDown size={15} aria-hidden="true" /></a>
                <button type="button" className={styles.pause} onClick={toggle} aria-pressed={paused} aria-label={korean ? (paused ? "셰이더 재생" : "셰이더 일시정지") : (paused ? "Resume shader" : "Pause shader")}>
                    {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                </button>
            </div>
        </section>
    );
}
