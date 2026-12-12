"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import "./glass-tiles-utils/glass-tiles.css";

/**
  * Glass Tiles
  * A wall of thick rounded glass tiles with light moving behind it. Each tile refracts the light
  * through its bevel, so a passing beam becomes a bright line hugging the tile's inner edge —
  * the light seems to live inside the glass. The pointer carries a lamp behind the wall.
  */

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;
const FRAG = `precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uCols; uniform vec2 uMouse; uniform float uLamp;
uniform vec3 uGlow; uniform vec3 uDeep; uniform vec3 uGround;
uniform sampler2D uTilePalette; uniform float uTileCount; uniform float uTileOffset;
uniform float uSlidingRows; uniform float uRowLength; uniform vec4 uRowOffsets;
uniform vec2 uPaletteSize;

// The light behind the glass: a few slow beams and soft pools, in screen units (y 0..1).
float light(vec2 p){
  float t = uTime;
  float v = 0.0;
  for (int i = 0; i < 3; i++){
    float fi = float(i);
    float y = 0.5 + 0.32 * sin(p.x * (0.9 + fi * 0.35) + t * (0.21 + fi * 0.07) + fi * 2.1) + 0.12 * sin(p.x * 2.7 - t * 0.3 + fi);
    v += exp(-pow((p.y - y) / 0.02, 2.0)) * (1.0 - fi * 0.18);
  }
  for (int i = 0; i < 3; i++){
    float fi = float(i);
    vec2 c = vec2(0.5 * uRes.x / uRes.y + 0.6 * sin(t * 0.13 + fi * 2.4), 0.5 + 0.35 * cos(t * 0.11 + fi * 1.7));
    v += exp(-dot(p - c, p - c) / 0.05) * 0.35;
  }
  vec2 m = uMouse / uRes.y;
  v += exp(-dot(p - m, p - m) / 0.012) * 1.2 * uLamp;
  return v;
}

void main(){
  vec2 p = gl_FragCoord.xy / uRes.y;
  float aspect = uRes.x / uRes.y;
  float size = aspect / uCols;
  float rowOffset = 0.0;
  if (uSlidingRows > 0.0) {
    p.y = gl_FragCoord.y / uRes.y * 4.0 * size;
    float row = floor(p.y / size);
    rowOffset = row < 1.0 ? uRowOffsets.w : row < 2.0 ? uRowOffsets.z : row < 3.0 ? uRowOffsets.y : uRowOffsets.x;
    p.x += rowOffset * size;
  }
  vec2 id = floor(p / size);
  vec3 glow = uGlow;
  vec3 deep = uDeep;
  vec3 ground = uGround;
  if (uTileCount > 0.0) {
    vec2 palettePosition;
    if (uSlidingRows > 0.0) {
      // The texture uses the same top-to-bottom rows as the visible SVG tracks.
      float paletteRow = uPaletteSize.y - 1.0 - id.y;
      // Keep exact tile boundaries away from reciprocal-rounding errors in mod.
      float paletteColumn = id.x - floor((id.x + 0.5) / uRowLength) * uRowLength;
      palettePosition = (vec2(paletteColumn, paletteRow) + 0.5) / uPaletteSize;
    } else {
      float index = mod(id.y * uCols + id.x + uTileOffset, uTileCount);
      palettePosition = vec2((index + 0.5) / uTileCount, 0.5);
    }
    glow = texture2D(uTilePalette, palettePosition).rgb;
    deep = glow * 0.24;
    ground = glow * 0.022;
  }
  vec2 q = (fract(p / size) - 0.5) * 2.0;            // -1..1 inside a tile
  // A squircle (|x|^9 + |y|^9)^(1/9): rounded corners and a normal with no creases on the diagonals.
  vec2 aq = abs(q);
  float sq = pow(pow(aq.x, 9.0) + pow(aq.y, 9.0), 1.0 / 9.0);
  float d = sq - 0.955;                                // leaves a thin grout
  if (d > 0.0) { gl_FragColor = vec4(ground * 0.6, 1.0); return; }
  // Bevel: the outer part of the tile bends light inwards.
  float edge = clamp(1.0 + d / 0.55, 0.0, 1.0);
  vec2 g = normalize(sign(q) * pow(aq + 1e-4, vec2(8.0)));
  float bend = pow(edge, 2.2);
  vec2 centre = (id + 0.5) * size;
  centre.x -= rowOffset * size;
  // Through the face the light is sampled almost straight; through the bevel it is pulled from across the tile.
  vec2 look = centre + q * size * 0.5 * (1.0 - 0.55 * bend) - g * bend * size * 0.9;
  float L = light(look);
  // Frosted face: dim and soft; bevel: bright, a sharp line where the beam is caught.
  float face = light(centre + q * size * 0.32) * 0.3;
  float rim = L * pow(edge, 1.5) * 3.2;
  float fres = pow(edge, 8.0) * 0.08;
  vec3 col = ground + deep * (face + 0.04) + glow * (rim + face * 0.6) + vec3(1.0) * pow(max(rim - 1.2, 0.0), 2.0) * 0.35 + fres;
  // a faint inner gradient so each tile reads as a thick block
  col *= 0.85 + 0.15 * (0.5 + 0.5 * q.y);
  gl_FragColor = vec4(col, 1.0);
}`;

const rgb = (hex: string) => {
    const v = parseInt(hex.slice(1), 16);
    return [
        ((v >> 16) & 255) / 255,
        ((v >> 8) & 255) / 255,
        (v & 255) / 255,
    ] as const;
};

export type GlassTilesPalette = { glow: string; deep: string; ground: string };
export type GlassTile = { index: number; column: number; row: number };
export type GlassSlidingRows = {
    /** Four top-to-bottom offsets, expressed in tile widths. */
    offsets: RefObject<number[]>;
    /** The same four, equally sized color rows used by the DOM tool tracks. */
    paletteRows: readonly (readonly string[])[];
    advance: (seconds: number) => void;
    connect: (redraw: (() => void) | null) => void;
};

const DEFAULT: GlassTilesPalette = {
    glow: "#c25cff",
    deep: "#3a1a8a",
    ground: "#07040e",
};

type Props = {
    palette?: GlassTilesPalette;
    columns?: number;
    speed?: number;
    motion?: "full" | "reduced";
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    /** Decorative content for each tile; row zero is the bottom shader row. */
    renderTile?: (tile: GlassTile) => ReactNode;
    /** Dominant SVG colors, repeated in the same bottom-origin order as renderTile. */
    tileColors?: readonly string[];
    tileOffset?: number;
    /** One renderer shared by four independently moving rows supplied in children. */
    slidingRows?: GlassSlidingRows;
};

type Uniforms = Record<"res" | "time" | "cols" | "mouse" | "lamp" | "rowOffsets", WebGLUniformLocation | null>;

function FigmaIcon() {
    return (
        <svg className="gt__icon" viewBox="0 0 400 600" aria-hidden="true" focusable="false">
            <use href="/images/third-portfolio/figma.svg#figma-logo" />
        </svg>
    );
}

export function GlassTiles({
    palette = DEFAULT,
    columns = 8,
    speed = 1,
    motion = "full",
    className = "",
    style,
    children,
    renderTile,
    tileColors,
    tileOffset = 0,
    slidingRows,
}: Props) {
    const host = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const columnCount = Math.max(1, Math.round(Number.isFinite(columns) ? columns : 8));
    const [grid, setGrid] = useState({ columns: columnCount, rows: 8 });

    useEffect(() => {
        const el = host.current, cv = canvas.current;
        if (!el || !cv) return;
        const gl = cv.getContext("webgl", { antialias: false, alpha: false });
        const reducedQuery = matchMedia("(prefers-reduced-motion: reduce)");
        const fineQuery = matchMedia("(hover: hover) and (pointer: fine)");
        let reduced = motion === "reduced" || reducedQuery.matches;
        let coarse = !fineQuery.matches;
        let program: WebGLProgram | null = null;
        let buffer: WebGLBuffer | null = null;
        let paletteTexture: WebGLTexture | null = null;
        let uniforms: Uniforms | null = null;
        let raf = 0, visible = false, alive = true, last = 0, t = 12;
        const m = { x: 0, y: 0, tx: 0, ty: 0, l: 0, tl: 0 };

        const stop = () => {
            cancelAnimationFrame(raf);
            raf = 0;
            last = 0;
        };
        const dispose = () => {
            if (gl) {
                if (buffer) gl.deleteBuffer(buffer);
                if (paletteTexture) gl.deleteTexture(paletteTexture);
                if (program) gl.deleteProgram(program);
            }
            buffer = null;
            paletteTexture = null;
            program = null;
            uniforms = null;
        };
        const initialize = () => {
            dispose();
            el.dataset.fallback = "";
            el.dataset.renderer = "fallback";
            if (!gl || gl.isContextLost()) return;
            const mk = (type: number, source: string) => {
                const shader = gl.createShader(type);
                if (!shader) return null;
                gl.shaderSource(shader, source);
                gl.compileShader(shader);
                if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
                gl.deleteShader(shader);
                return null;
            };
            const vertex = mk(gl.VERTEX_SHADER, VERT);
            const fragment = mk(gl.FRAGMENT_SHADER, FRAG);
            program = gl.createProgram();
            if (!vertex || !fragment || !program) {
                if (vertex) gl.deleteShader(vertex);
                if (fragment) gl.deleteShader(fragment);
                dispose();
                return;
            }
            gl.attachShader(program, vertex);
            gl.attachShader(program, fragment);
            gl.bindAttribLocation(program, 0, "a");
            gl.linkProgram(program);
            gl.deleteShader(vertex);
            gl.deleteShader(fragment);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return dispose();
            buffer = gl.createBuffer();
            if (!buffer) return dispose();
            gl.useProgram(program);
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            gl.enableVertexAttribArray(0);
            gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            const U = (name: string) => gl.getUniformLocation(program!, name);
            uniforms = { res: U("uRes"), time: U("uTime"), cols: U("uCols"), mouse: U("uMouse"), lamp: U("uLamp"), rowOffsets: U("uRowOffsets") };
            gl.uniform3f(U("uGlow"), ...rgb(palette.glow));
            gl.uniform3f(U("uDeep"), ...rgb(palette.deep));
            gl.uniform3f(U("uGround"), ...rgb(palette.ground));
            const paletteRows = slidingRows?.paletteRows;
            const colors = paletteRows ? paletteRows.flat() : tileColors?.length ? tileColors : [palette.glow];
            const paletteWidth = paletteRows ? paletteRows[0].length : colors.length;
            const paletteHeight = paletteRows ? paletteRows.length : 1;
            const pixels = new Uint8Array(colors.flatMap(color => rgb(color).map(channel => Math.round(channel * 255))));
            paletteTexture = gl.createTexture();
            if (!paletteTexture) return dispose();
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, paletteTexture);
            gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, paletteWidth, paletteHeight, 0, gl.RGB, gl.UNSIGNED_BYTE, pixels);
            gl.uniform1i(U("uTilePalette"), 0);
            gl.uniform2f(U("uPaletteSize"), paletteWidth, paletteHeight);
            gl.uniform1f(U("uTileCount"), paletteRows ? colors.length : tileColors?.length ?? 0);
            gl.uniform1f(U("uTileOffset"), tileOffset);
            gl.uniform1f(U("uSlidingRows"), slidingRows ? 1 : 0);
            gl.uniform1f(U("uRowLength"), paletteRows ? paletteWidth : 0);
            delete el.dataset.fallback;
            el.dataset.renderer = "webgl";
        };
        const size = () => {
            const width = Math.max(1, el.clientWidth), height = Math.max(1, el.clientHeight);
            const scale = Math.min(devicePixelRatio || 1, 2) * (coarse ? 0.6 : 0.85);
            cv.width = Math.max(1, Math.round(width * scale));
            cv.height = Math.max(1, Math.round(height * scale));
            const count = width < 640 ? Math.max(4, Math.round(columnCount * 0.55)) : columnCount;
            // WebGL starts at the bottom. Buffer rounding changes vertical CSS pitch slightly.
            const pitch = cv.width / count;
            const rows = Math.ceil(cv.height / pitch);
            el.style.setProperty("--gt-columns", String(count));
            el.style.setProperty("--gt-rows", String(rows));
            el.style.setProperty("--gt-tile-size", `${width / count}px`);
            el.style.setProperty("--gt-tile-height", `${pitch * height / cv.height}px`);
            el.dataset.columns = String(count);
            el.dataset.rows = String(rows);
            el.dataset.motion = reduced ? "reduced" : "full";
            if (gl && uniforms) {
                gl.viewport(0, 0, cv.width, cv.height);
                gl.uniform2f(uniforms.res, cv.width, cv.height);
                gl.uniform1f(uniforms.cols, count);
            }
            return { columns: count, rows };
        };
        const frame = () => {
            if (!gl || !uniforms || gl.isContextLost()) return;
            gl.uniform1f(uniforms.time, t);
            gl.uniform2f(uniforms.mouse, m.x, m.y);
            gl.uniform1f(uniforms.lamp, m.l);
            const offsets = slidingRows?.offsets.current ?? [0, 0, 0, 0];
            gl.uniform4f(uniforms.rowOffsets, offsets[0], offsets[1], offsets[2], offsets[3]);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        const tick = (now: number) => {
            raf = 0;
            if (!alive || !visible || document.hidden || reduced || (!uniforms && !slidingRows)) return;
            const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016;
            if (coarse && now - last < 33) return void (raf = requestAnimationFrame(tick));
            last = now;
            t += dt * speed;
            slidingRows?.advance(dt);
            m.x += (m.tx - m.x) * 0.12;
            m.y += (m.ty - m.y) * 0.12;
            m.l += (m.tl - m.l) * 0.06;
            frame();
            raf = requestAnimationFrame(tick);
        };
        const start = () => {
            if (!alive || !visible || document.hidden || (!uniforms && !slidingRows)) return;
            if (reduced) return frame();
            if (!raf) {
                last = 0;
                raf = requestAnimationFrame(tick);
            }
        };
        const onMove = (event: PointerEvent) => {
            if (coarse || reduced) return;
            const rect = el.getBoundingClientRect();
            m.tx = ((event.clientX - rect.left) / rect.width) * cv.width;
            m.ty = (1 - (event.clientY - rect.top) / rect.height) * cv.height;
            if (!m.l) { m.x = m.tx; m.y = m.ty; }
            m.tl = 1;
        };
        const onLeave = () => { m.tl = 0; };
        const resize = () => {
            const next = size();
            setGrid(previous => previous.columns === next.columns && previous.rows === next.rows ? previous : next);
            slidingRows?.advance(0);
            frame();
        };
        const ro = new ResizeObserver(resize);
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start(); else stop();
        });
        const onVis = () => { if (document.hidden) stop(); else start(); };
        const onPreference = () => {
            reduced = motion === "reduced" || reducedQuery.matches;
            coarse = !fineQuery.matches;
            if (coarse || reduced) { m.l = 0; m.tl = 0; }
            stop();
            resize();
            start();
        };
        const onLost = (event: Event) => {
            event.preventDefault();
            stop();
            uniforms = null;
            el.dataset.fallback = "";
            el.dataset.renderer = "lost";
            if (slidingRows) start();
        };
        const onRestored = () => { initialize(); size(); frame(); start(); };

        initialize();
        size();
        slidingRows?.connect(frame);
        frame();
        ro.observe(el);
        io.observe(el);
        document.addEventListener("visibilitychange", onVis);
        reducedQuery.addEventListener("change", onPreference);
        fineQuery.addEventListener("change", onPreference);
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cv.addEventListener("webglcontextlost", onLost);
        cv.addEventListener("webglcontextrestored", onRestored);
        return () => {
            alive = false;
            slidingRows?.connect(null);
            stop();
            ro.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", onVis);
            reducedQuery.removeEventListener("change", onPreference);
            fineQuery.removeEventListener("change", onPreference);
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
            cv.removeEventListener("webglcontextlost", onLost);
            cv.removeEventListener("webglcontextrestored", onRestored);
            dispose();
        };
    }, [palette.glow, palette.deep, palette.ground, columnCount, speed, motion, tileColors, tileOffset, slidingRows]);

    return (
        <div
            ref={host}
            className={`gt ${className}`}
            style={{
                ["--gt-glow" as string]: palette.glow,
                ["--gt-deep" as string]: palette.deep,
                ["--gt-ground" as string]: palette.ground,
                ...style,
            }}
        >
            <canvas ref={canvas} className="gt__canvas" aria-hidden="true" />
            {!slidingRows && <div className="gt__tiles" aria-hidden="true">
                {Array.from({ length: grid.columns * grid.rows }, (_, position) => {
                    const column = position % grid.columns;
                    const row = grid.rows - 1 - Math.floor(position / grid.columns);
                    const tile = { column, row, index: row * grid.columns + column };
                    return (
                        <div
                            className="gt__tile"
                            key={`${row}-${column}`}
                            data-column={column}
                            data-row={row}
                            style={{ ["--gt-tile-glow" as string]: tileColors?.length ? tileColors[(tile.index + tileOffset) % tileColors.length] : palette.glow }}
                        >
                            {renderTile ? renderTile(tile) : <FigmaIcon />}
                        </div>
                    );
                })}
            </div>}
            {children && <div className="gt__content">{children}</div>}
        </div>
    );
}

export default GlassTiles;
