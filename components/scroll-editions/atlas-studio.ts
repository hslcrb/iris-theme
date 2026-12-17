import {
    DirectionalLight, HemisphereLight, Mesh, MeshStandardMaterial, OrthographicCamera, PMREMGenerator,
    Scene, SRGBColorSpace, Texture, WebGLRenderer, type WebGLRenderTarget,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { blends } from "./FruitLabel";
import { createRig, frames, type Subject } from "./atlas-rig";

// Use the printed SVG artwork for both the flat fallback and the curved UV patch.
// The standalone copy has no external fonts, files or stylesheets to resolve.
async function printLabel(canvas: HTMLCanvasElement) {
    const source = canvas.closest(".le-product")?.querySelector("svg[data-label]");
    if (!source) throw new Error("Missing label illustration");
    const copy = source.cloneNode(true) as SVGSVGElement;
    copy.setAttribute("width", "510");
    copy.setAttribute("height", "834");
    const artwork = new XMLSerializer().serializeToString(copy);
    const url = URL.createObjectURL(new Blob([artwork], { type: "image/svg+xml" }));
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const texture = new Texture(image);
        texture.flipY = false;
        texture.colorSpace = SRGBColorSpace;
        texture.needsUpdate = true;
        return texture;
    } finally {
        URL.revokeObjectURL(url);
    }
}

// Keep the screen-printed finish of the original portrait over the lit Blender relief.
function screenPrint(material: MeshStandardMaterial, pitch: { value: number }) {
    material.onBeforeCompile = shader => {
        shader.uniforms.dotPitch = pitch;
        shader.fragmentShader = "uniform float dotPitch;\n" + shader.fragmentShader.replace(
            "#include <colorspace_fragment>",
            `#include <colorspace_fragment>
            vec2 screenPos = mat2(.966,-.259,.259,.966) * gl_FragCoord.xy / dotPitch;
            float ink = dot(gl_FragColor.rgb, vec3(.48,.36,.16));
            float radius = .07 + .49 * sqrt(max(0., ink));
            float mark = 1. - smoothstep(radius - .06, radius + .06, length(fract(screenPos) - .5));
            gl_FragColor.rgb = mix(vec3(.212,.141,.122), vec3(.97,.81,.78),
                                    clamp(.72 * ink + .41 * mark - .14, 0., 1.));`,
        );
    };
}

function studioMap(renderer: WebGLRenderer) {
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(renderer);
    try {
        return generator.fromScene(room, .025, .1, 100, { size: 64 });
    } finally {
        room.dispose();
        generator.dispose();
    }
}

export type Studio = { draw: (pose: number) => void; dispose: () => void };

export async function buildStudio(
    canvas: HTMLCanvasElement, subject: Subject, flavour: number | undefined, signal: AbortSignal,
): Promise<Studio> {
    const name = subject === "pots" || subject === "cooker" ? "kitchen" : subject;
    const response = await fetch(`/third-portfolio/motion-atlas/models/${name}.glb`, { signal });
    if (!response.ok) throw new Error(`Could not load ${name}`);
    const { scene: model } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
    signal.throwIfAborted();
    const label = subject === "bottle" ? await printLabel(canvas) : undefined;
    signal.throwIfAborted();
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!context) throw new Error("No WebGL 2");
    const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    const stage = new Scene();
    const ambient = subject === "tower" || subject === "camera" ? .65 : 1.25;
    stage.add(model, new HemisphereLight(0xfffaff, 0xe4d4dd, ambient));
    const key = new DirectionalLight(0xfff5e9, subject === "tower" ? 1.25 : subject === "camera" ? 1.55 : 2.05);
    const rim = new DirectionalLight(0xd5e5ff, 2.35);
    key.position.set(-3, 4, 5);
    rim.position.set(3, 2, -2);
    stage.add(key, rim);
    const camera = new OrthographicCamera(-1, 1, 1, -1, .01, 2000);
    camera.position.z = subject === "portrait" ? 600 : 10;
    const pitch = { value: 3 };
    const score = createRig(model, subject);
    let map: WebGLRenderTarget | undefined;
    const [boxWidth, boxHeight] = frames[subject];
    let latest = 0, failed = false;
    const lost = (event: Event) => {
        event.preventDefault();
        canvas.removeAttribute("data-drawn");
    };
    const restore = () => {
        map?.dispose();
        map = undefined;
        failed = false;
        draw(latest);
    };

    function draw(pose: number) {
        latest = pose;
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h || failed || context!.isContextLost()) return;
        try {
            if (!map && ["iris", "camera", "prism"].includes(subject)) {
                map = studioMap(renderer);
                stage.environment = map.texture;
                stage.environmentIntensity = subject === "camera" ? .32 : 1;
            }
            // Never use the transformed DOM bounds. The camera scales 44× during the last cut.
            const ratio = Math.min(subject === "camera" ? 3 : 1.7, (window.devicePixelRatio || 1) *
                (subject === "camera" ? 2 : 1), 2048 / Math.max(w, h));
            const width = Math.max(1, Math.round(w * ratio)), height = Math.max(1, Math.round(h * ratio));
            if (canvas.width !== width || canvas.height !== height || !canvas.hasAttribute("data-drawn")) {
                renderer.setSize(width, height, false);
                pitch.value = Math.max(2.3, height / 167);
                const stretch = subject === "prism" || subject === "tower";
                const vertical = stretch ? boxHeight : Math.max(boxHeight, boxWidth * h / w);
                const horizontal = stretch ? boxWidth : vertical * w / h;
                camera.left = -horizontal / 2;
                camera.right = horizontal / 2;
                camera.top = vertical / 2;
                camera.bottom = -vertical / 2;
                camera.updateProjectionMatrix();
            }
            score.progress(Math.max(0, Math.min(1, pose)), true);
            if (subject === "prism") key.position.x = pose * 7 - 4;
            renderer.render(stage, camera);
            if (!failed && !context!.isContextLost() && !canvas.hasAttribute("data-drawn")) canvas.dataset.drawn = "";
        } catch {
            failed = true;
            canvas.removeAttribute("data-drawn");
        }
    }

    function dispose() {
        canvas.removeEventListener("webglcontextlost", lost);
        canvas.removeEventListener("webglcontextrestored", restore);
        score.kill();
        model.traverse(object => {
            if (object instanceof Mesh) {
                object.geometry.dispose();
                object.material.dispose();
            }
        });
        map?.dispose();
        label?.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
    }

    renderer.debug.onShaderError = () => { failed = true; };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restore);
    model.traverse(object => {
        if (!(object instanceof Mesh) || !(object.material instanceof MeshStandardMaterial)) return;
        const material = object.material;
        if (material.name === "Rose") screenPrint(material, pitch);
        if (subject === "prism") {
            material.transparent = true;
            material.depthWrite = false;
            material.opacity = material.name === "Crystal" ? .21 : .64;
        }
        if (label && flavour !== undefined) {
            const ink = blends[flavour];
            switch (material.name) {
                case "Drink": material.color.set(ink.drink); break;
                case "Lid": material.color.set(ink.light); break;
                case "Seal": material.color.set(ink.dark); break;
                case "Label": material.map = label; break;
            }
        }
    });
    return { draw, dispose };
}
