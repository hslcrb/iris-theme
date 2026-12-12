import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { fireflyFragment, fireflyVertex, skyFragment, skyVertex } from "./magic-hour-shaders";

export type MagicHourScene = {
    setPointer: (x: number, y: number) => void;
    setProgress: (value: number) => void;
    setPaused: (paused: boolean) => void;
    resize: (width: number, height: number, dpr: number) => void;
    dispose: () => void;
};

type SceneOptions = {
    canvas: HTMLCanvasElement;
    onReady: () => void;
    onError: (error: Error) => void;
    reducedMotion: boolean;
};

const LANDSCAPE_URL = "/third-portfolio/world/magic-hour-meadow.glb";

function disposeTree(root: THREE.Object3D) {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    root.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;
        geometries.add(object.geometry);
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
            materials.add(material);
            for (const value of Object.values(material)) {
                if (value instanceof THREE.Texture) textures.add(value);
            }
        }
    });
    textures.forEach((texture) => texture.dispose());
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
}

/** The caller owns visibility, input and text. This engine owns only the WebGL landscape. */
export function createMagicHourScene({ canvas, onReady, onError, reducedMotion }: SceneOptions): MagicHourScene {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: "low-power" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.debug.onShaderError = () => reportError(new Error("This graphics driver could not render the landscape."));
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#a294ba", .0065);
    const camera = new THREE.PerspectiveCamera(41.1, 1, .15, 550);
    camera.position.set(0, 2.5, 9);
    const target = new THREE.Vector3(0, 5, -15);
    const pointer = new THREE.Vector2();
    const smoothPointer = new THREE.Vector2();
    const clock = { value: 0 };
    const ratio = { value: 1 };
    let width = 1;
    let height = 1;
    let progress = 0;
    let smoothProgress = 0;
    let frame = 0;
    let lastTick = 0;
    let lastPaint = 0;
    let paused = false;
    let disposed = false;
    let loaded = false;
    let lost = false;
    let failed = false;

    const sky = new THREE.Mesh(
        new THREE.SphereGeometry(240, 32, 20),
        new THREE.ShaderMaterial({
            uniforms: { uTime: clock }, vertexShader: skyVertex, fragmentShader: skyFragment,
            side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
        }),
    );
    sky.name = "IntoTheWorldSky";
    sky.renderOrder = -10;
    scene.add(sky);

    const ambient = new THREE.HemisphereLight("#a6b7f5", "#253c38", 2.25);
    const sunlight = new THREE.DirectionalLight("#ffd5a0", 2.4);
    sunlight.position.set(-35, 18, -45);
    const rim = new THREE.DirectionalLight("#9daddc", .55);
    rim.position.set(20, 15, 20);
    scene.add(ambient, sunlight, rim);

    // A fixed seed makes the same small lights appear on reload, in either language.
    let seed = 3941;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const positions = new Float32Array(72 * 3);
    const seeds = new Float32Array(72);
    for (let i = 0; i < seeds.length; i++) {
        positions[i * 3] = (random() - .5) * 35;
        positions[i * 3 + 1] = .4 + random() * 2.3;
        positions[i * 3 + 2] = 5 - random() * 36;
        seeds[i] = random();
    }
    const fireflyGeometry = new THREE.BufferGeometry();
    fireflyGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    fireflyGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const fireflies = new THREE.Points(fireflyGeometry, new THREE.ShaderMaterial({
        uniforms: { uTime: clock, uPixelRatio: ratio },
        vertexShader: fireflyVertex, fragmentShader: fireflyFragment,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        toneMapped: false,
    }));
    fireflies.name = "EveningFireflies";
    fireflies.frustumCulled = false;
    scene.add(fireflies);

    function paint(delta = 0) {
        if (disposed || lost || failed) return;
        const ease = reducedMotion ? 1 : 1 - Math.exp(-delta * 3);
        smoothPointer.lerp(pointer, ease);
        smoothProgress += (progress - smoothProgress) * ease;
        const p = reducedMotion ? 0 : smoothProgress;
        camera.position.set(smoothPointer.x * .34, 2.5 - smoothPointer.y * .10 + p * .24, 9 - p * 1.1);
        target.set(smoothPointer.x * .45, 5.0 + p * .28 - smoothPointer.y * .12, -15);
        camera.lookAt(target);
        sky.position.copy(camera.position);
        try { renderer.render(scene, camera); }
        catch (error) { reportError(error); }
    }

    function tick(now: number) {
        frame = 0;
        if (disposed || paused || lost || failed || reducedMotion) return;
        const delta = lastTick ? Math.min((now - lastTick) / 1000, .1) : 0;
        lastTick = now;
        clock.value += delta;
        // Compact screens draw at 30 fps without changing their animation's time scale.
        const interval = width < 720 ? 1000 / 30 : 1000 / 60;
        if (now - lastPaint >= interval - 1) {
            paint(Math.max(delta, (now - lastPaint) / 1000));
            lastPaint = now;
        }
        frame = requestAnimationFrame(tick);
    }

    function start() {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTick = 0;
        lastPaint = performance.now();
        if (disposed || lost || failed || paused || !loaded) return;
        paint();
        if (!reducedMotion) frame = requestAnimationFrame(tick);
    }

    function reportError(error: unknown) {
        if (disposed || failed) return;
        failed = true;
        cancelAnimationFrame(frame);
        onError(error instanceof Error ? error : new Error("The 3D landscape could not be loaded."));
    }

    function contextLost(event: Event) {
        event.preventDefault();
        lost = true;
        cancelAnimationFrame(frame);
        // A restored context is allowed to recover; this is not an asset-loading failure.
        if (!disposed) onError(new Error("The graphics context was interrupted."));
    }
    function contextRestored() {
        if (disposed || failed) return;
        lost = false;
        if (loaded) { paint(); start(); if (!failed) onReady(); }
    }
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", contextRestored);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    fetch(LANDSCAPE_URL, { signal: controller.signal })
        .then((response) => {
            if (!response.ok) throw new Error(`Landscape request failed (${response.status}).`);
            return response.arrayBuffer();
        })
        .then((bytes) => {
            if (disposed) return undefined;
            return new GLTFLoader().parseAsync(bytes, "/third-portfolio/world/");
        })
        .then((gltf) => {
            window.clearTimeout(timeout);
            if (!gltf) return;
            if (disposed) { disposeTree(gltf.scene); return; }
            gltf.scene.traverse((object) => {
                if (!(object instanceof THREE.Mesh)) return;
                object.castShadow = false;
                object.receiveShadow = false;
                if (!object.name.startsWith("Grass") || !object.geometry.getAttribute("uv")) return;
                // glTF flips Blender's V: the exported root is 1, and the tip is 0.
                const sourceMaterials = Array.isArray(object.material) ? object.material : [object.material];
                for (const material of sourceMaterials) {
                    material.onBeforeCompile = (shader: THREE.WebGLProgramParametersWithUniforms) => {
                        shader.uniforms.uWorldTime = clock;
                        shader.vertexShader = `uniform float uWorldTime;\n${shader.vertexShader}`;
                        shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `
                            #include <begin_vertex>
                            float windWeight = (1.0 - uv.y) * (1.0 - uv.y);
                            float breeze = sin(position.x * .38 + position.z * .22 + uWorldTime * 1.25);
                            float flutter = sin(position.x * 1.8 - position.z * .74 + uWorldTime * 2.6);
                            transformed.x += (breeze * .105 + flutter * .024) * windWeight;
                            transformed.z += cos(position.x * .3 + uWorldTime * .8) * .045 * windWeight;
                        `);
                    };
                    material.customProgramCacheKey = () => "into-the-world-grass-v1";
                    material.needsUpdate = true;
                }
                // The shader moves blade tips slightly beyond the authored bounds.
                object.frustumCulled = false;
            });
            scene.add(gltf.scene);
            loaded = true;
            // Loading or resizing a paused scene still needs a single complete still frame.
            paint();
            start();
            if (!failed && !lost) onReady();
        })
        .catch(reportError)
        .finally(() => window.clearTimeout(timeout));

    return {
        setPointer(x, y) {
            if (disposed || reducedMotion) return;
            pointer.set(THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1));
        },
        setProgress(value) {
            if (disposed || reducedMotion) return;
            progress = THREE.MathUtils.clamp(value, 0, 1);
        },
        setPaused(value) {
            if (disposed || paused === value) return;
            paused = value;
            if (paused) { cancelAnimationFrame(frame); frame = 0; lastTick = 0; }
            else start();
        },
        resize(nextWidth, nextHeight, dpr) {
            if (disposed) return;
            width = Math.max(1, nextWidth);
            height = Math.max(1, nextHeight);
            ratio.value = Math.min(Math.max(1, dpr), width < 720 ? 1.25 : 1.6);
            renderer.setPixelRatio(ratio.value);
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            // Portrait keeps the landscape's width spacious without exaggerating near grass.
            camera.fov = width < 600 ? 52 : 41.1;
            camera.updateProjectionMatrix();
            fireflyGeometry.setDrawRange(0, width < 720 ? 36 : 72);
            if (loaded) paint();
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            controller.abort();
            window.clearTimeout(timeout);
            cancelAnimationFrame(frame);
            canvas.removeEventListener("webglcontextlost", contextLost);
            canvas.removeEventListener("webglcontextrestored", contextRestored);
            disposeTree(scene);
            scene.clear();
            renderer.dispose();
        },
    };
}
