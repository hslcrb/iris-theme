import { FIELD_POINTS, STRIDE, makeField } from "./field-geometry";
import { fieldPose } from "./field-motion";
import { vertex, fragment } from "./field-shaders";

export type FieldFrame = {
    progress: number;
    pointerX: number;
    pointerY: number;
    pointerStrength: number;
    time: number;
};

export function createFieldRenderer(canvas: HTMLCanvasElement, compact: boolean) {
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
    if (!gl) throw new Error("WebGL unavailable");
    const context = gl;
    const resources: WebGLShader[] = [];
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    function dispose() {
        if (buffer) context.deleteBuffer(buffer);
        if (program) context.deleteProgram(program);
        for (const shader of resources) context.deleteShader(shader);
        buffer = null;
        program = null;
    }
    function compile(kind: number, source: string) {
        const shader = context.createShader(kind);
        if (!shader) throw new Error("Cannot allocate field shader");
        resources.push(shader);
        context.shaderSource(shader, source);
        context.compileShader(shader);
        if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
            throw new Error(context.getShaderInfoLog(shader) || "Field shader compilation failed");
        }
        return shader;
    }
    try {
        program = context.createProgram();
        buffer = context.createBuffer();
        if (!program || !buffer) throw new Error("Cannot allocate field geometry");
        context.attachShader(program, compile(context.VERTEX_SHADER, vertex));
        context.attachShader(program, compile(context.FRAGMENT_SHADER, fragment));
        context.linkProgram(program);
        if (!context.getProgramParameter(program, context.LINK_STATUS)) {
            throw new Error(context.getProgramInfoLog(program) || "Field shader link failed");
        }
        context.useProgram(program);
        const count = compact ? 32000 : FIELD_POINTS;
        context.bindBuffer(context.ARRAY_BUFFER, buffer);
        context.bufferData(context.ARRAY_BUFFER, makeField(count), context.STATIC_DRAW);
        const attributes: [string, number, number][] = [
            ["aPosition", 3, 0], ["aSize", 1, 3], ["aColor", 3, 4], ["aFlower", 1, 7], ["aSeed", 2, 8],
        ];
        for (const [name, size, offset] of attributes) {
            const index = context.getAttribLocation(program, name);
            if (index < 0) throw new Error("Missing field attribute " + name);
            context.enableVertexAttribArray(index);
            context.vertexAttribPointer(index, size, context.FLOAT, false, STRIDE * 4, offset * 4);
        }
        const uniform = (name: string) => {
            const location = context.getUniformLocation(program!, name);
            if (location === null) throw new Error("Missing field uniform " + name);
            return location;
        };
        const u = {
            resolution: uniform("uResolution"), pointer: uniform("uPointer"), strength: uniform("uPointerStrength"),
            travel: uniform("uTravel"), bank: uniform("uBank"), pitch: uniform("uPitch"), dissolve: uniform("uDissolve"),
            time: uniform("uTime"), ratio: uniform("uPixelRatio"), maxPoint: uniform("uMaxPointSize"),
        };
        const pointRange = context.getParameter(context.ALIASED_POINT_SIZE_RANGE) as Float32Array;
        context.uniform1f(u.maxPoint, Math.min(pointRange[1], compact ? 72 : 116));
        context.disable(context.DEPTH_TEST);
        context.enable(context.BLEND);
        context.blendFunc(context.SRC_ALPHA, context.ONE_MINUS_SRC_ALPHA);
        context.clearColor(0.016, 0.019, 0.012, 1);
        let ratio = 1;
        function resize(width: number, height: number) {
            ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.1 : 1.5, Math.sqrt(1900000 / Math.max(1, width * height)));
            const w = Math.max(1, Math.round(width * ratio)), h = Math.max(1, Math.round(height * ratio));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            context.viewport(0, 0, w, h);
            context.uniform2f(u.resolution, w, h);
            context.uniform1f(u.ratio, ratio);
        }
        function draw(frame: FieldFrame) {
            const pose = fieldPose(frame.progress);
            context.clear(context.COLOR_BUFFER_BIT);
            context.uniform2f(u.pointer, frame.pointerX, frame.pointerY);
            context.uniform1f(u.strength, frame.pointerStrength);
            context.uniform1f(u.travel, pose.travel);
            context.uniform1f(u.bank, pose.bank);
            context.uniform1f(u.pitch, pose.pitch);
            context.uniform1f(u.dissolve, pose.dissolve);
            context.uniform1f(u.time, frame.time);
            context.drawArrays(context.POINTS, 0, count);
        }
        return { resize, draw, dispose };
    } catch (error) {
        dispose();
        throw error;
    }
}
