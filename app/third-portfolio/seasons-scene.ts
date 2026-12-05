import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
    seasonsMoonFragment, seasonsOceanFragment, seasonsOceanVertex,
    seasonsParticleFragment, seasonsParticleVertex, seasonsSkyFragment, seasonsSkyVertex,
} from "./seasons-shaders";

export type SeasonsScene = {
    setProgress: (progress: number) => void;
    setPointer: (x: number, y: number) => void;
    setPaused: (paused: boolean) => void;
    setTheme: (darkMode: boolean) => void;
    resize: (width: number, height: number, dpr: number) => void;
    dispose: () => void;
};

type Options = {
    canvas: HTMLCanvasElement;
    onReady: () => void;
    onError: (error: Error) => void;
    reducedMotion: boolean;
    darkMode: boolean;
};

type TreePlacement = { position: [number, number, number]; rotation: number; scale: number; type: "broadleaf" | "pine" };
type PlacementData = {
    trees: TreePlacement[];
    roadCenter: [number, number, number][];
    signs?: { position: [number, number, number]; width: number; height: number; rotation: number }[];
};
type SeasonalUniforms = {
    uTime: { value: number }; uNight: { value: number }; uWinter: { value: number };
    uSpring: { value: number }; uSummer: { value: number }; uAutumn: { value: number };
};

const ASSET_ROOT = "/third-portfolio/seasons/";
const clamp01 = (n: number) => Math.min(1, Math.max(0, Number.isFinite(n) ? n : 0));
const smooth = (a: number, b: number, value: number) => {
    const x = clamp01((value - a) / (b - a));
    return x * x * (3 - 2 * x);
};

function disposeResources(roots: THREE.Object3D[]) {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    const instanceMeshes = new Set<THREE.InstancedMesh>();
    for (const root of roots) root.traverse(object => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;
        if (object instanceof THREE.InstancedMesh) instanceMeshes.add(object);
        geometries.add(object.geometry);
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
            materials.add(material);
            for (const value of Object.values(material)) if (value instanceof THREE.Texture) textures.add(value);
        }
    });
    instanceMeshes.forEach(mesh => mesh.dispose());
    textures.forEach(texture => texture.dispose());
    materials.forEach(material => material.dispose());
    geometries.forEach(geometry => geometry.dispose());
}

/** A single world; the DOM wrapper owns ordinary scrolling and semantic text. */
export function createSeasonsScene({ canvas, onReady, onError, reducedMotion, darkMode }: Options): SeasonsScene {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "low-power" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.10;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, .15, 3000);
    const fog = new THREE.FogExp2("#dfe9eb", .012);
    scene.fog = fog;
    const uniforms: SeasonalUniforms = {
        uTime: { value: 0 }, uNight: { value: darkMode ? 1 : 0 }, uWinter: { value: 1 },
        uSpring: { value: 0 }, uSummer: { value: 0 }, uAutumn: { value: 0 },
    };
    const pixelRatio = { value: 1 };
    const fogColor = { value: fog.color };
    const pointer = new THREE.Vector2();
    const easedPointer = new THREE.Vector2();
    const cameraPosition = new THREE.Vector3();
    const cameraTarget = new THREE.Vector3();
    const cameraCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 5, 40), new THREE.Vector3(0, 12, -15),
        new THREE.Vector3(22, 26, -58), new THREE.Vector3(30, 45, -110),
        new THREE.Vector3(12, 55, -180), new THREE.Vector3(0, 88, -250),
    ], false, "catmullrom", .32);
    const targetCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 6, 0), new THREE.Vector3(0, 8, -80),
        new THREE.Vector3(-18, 12, -160), new THREE.Vector3(0, 28, -260),
        new THREE.Vector3(0, 35, -400), new THREE.Vector3(0, 45, -650),
    ], false, "catmullrom", .32);
    let width = 1;
    let height = 1;
    let progress = 0;
    let easedProgress = 0;
    let targetNight = darkMode ? 1 : 0;
    let frame = 0;
    let lastTick = 0;
    let lastPaint = 0;
    let paused = false;
    let loaded = false;
    let disposed = false;
    let failed = false;
    let contextIsLost = false;
    let requestedDpr = 1;
    let resolutionScale = 1;
    let pendingResolutionScale: number | null = null;
    let slowFrames = 0;
    let delayedFrames = 0;
    let lastSelectionTime = -Infinity;
    let lastSelectionProgress = -Infinity;
    const ownedRoots: THREE.Object3D[] = [scene];
    const abort = new AbortController();
    const timeout = window.setTimeout(() => abort.abort(), 30000);
    const materialCache = new Map<THREE.Material, THREE.Material>();
    type TreeRecord = { matrix: THREE.Matrix4; sphere: THREE.Sphere };
    const treeBatches: { records: TreeRecord[]; parts: { mesh: THREE.InstancedMesh; localMatrix: THREE.Matrix4 }[]; isPine: boolean; selected: number[] }[] = [];
    const frustum = new THREE.Frustum();
    const projectionView = new THREE.Matrix4();

    renderer.debug.onShaderError = () => reportError(new Error("The landscape shader could not be rendered on this graphics device."));

    const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 32, 20), new THREE.ShaderMaterial({
        uniforms, vertexShader: seasonsSkyVertex, fragmentShader: seasonsSkyFragment,
        side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    }));
    sky.name = "SeasonsAtmosphere";
    sky.renderOrder = -10;
    scene.add(sky);

    const ambient = new THREE.HemisphereLight("#dce9f0", "#768483", 2.1);
    const sunLight = new THREE.DirectionalLight("#fff5e4", 2.2);
    sunLight.position.set(-80, 160, -150);
    const rim = new THREE.DirectionalLight("#dce9ff", .55);
    rim.position.set(30, 40, 80);
    scene.add(ambient, sunLight, rim);
    const sunMaterial = new THREE.MeshBasicMaterial({ color: "#fff1cf", transparent: true, fog: false, toneMapped: false });
    const sun = new THREE.Mesh(new THREE.SphereGeometry(43, 40, 24), sunMaterial);
    sun.position.set(42, 145, -760);
    scene.add(sun);
    const moonMaterial = new THREE.ShaderMaterial({
        vertexShader: "varying vec3 vNormal; void main(){vNormal=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: seasonsMoonFragment, fog: false, toneMapped: false,
    });
    const moon = new THREE.Mesh(new THREE.SphereGeometry(46, 48, 28), moonMaterial);
    moon.position.set(-16, 133, -660);
    scene.add(moon);
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(3200, 2400, 80, 48), new THREE.ShaderMaterial({
        uniforms: { ...uniforms, uFogColor: fogColor }, vertexShader: seasonsOceanVertex,
        fragmentShader: seasonsOceanFragment, side: THREE.DoubleSide, fog: false, toneMapped: false,
    }));
    ocean.name = "DistantOcean";
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(0, -3, -1580);
    scene.add(ocean);

    let seed = 120426;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const particleCount = 850;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
        particlePositions.set([(random() - .5) * 70, random() * 24, 4 - random() * 75], i * 3);
        particleSeeds[i] = random();
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute("aSeed", new THREE.BufferAttribute(particleSeeds, 1));
    const particles = new THREE.Points(particleGeometry, new THREE.ShaderMaterial({
        uniforms: { ...uniforms, uPixelRatio: pixelRatio }, vertexShader: seasonsParticleVertex,
        fragmentShader: seasonsParticleFragment, transparent: true, depthWrite: false, fog: false, toneMapped: false,
    }));
    particles.name = "SnowPetalsAndLeaves";
    particles.frustumCulled = false;
    scene.add(particles);

    type Cars = { body: THREE.InstancedMesh; windows: THREE.InstancedMesh; wheels: THREE.InstancedMesh; lamps: THREE.InstancedMesh; tails: THREE.InstancedMesh; curve: THREE.CatmullRomCurve3 };
    let cars: Cars | null = null;
    const carCount = 14;
    const dummy = new THREE.Object3D();
    const tangent = new THREE.Vector3();
    const sideways = new THREE.Vector3();
    const carPosition = new THREE.Vector3();
    const carMatrix = new THREE.Matrix4();
    const partMatrix = new THREE.Matrix4();
    const lightMaterial = new THREE.MeshStandardMaterial({ color: "#fff4c8", emissive: "#fff4c8", emissiveIntensity: .2, roughness: .35 });
    const tailMaterial = new THREE.MeshStandardMaterial({ color: "#b92d1e", emissive: "#ff3016", emissiveIntensity: .3 });
    const dayFog = new THREE.Color();
    const nightFog = new THREE.Color("#263650");
    const winterFog = new THREE.Color("#dfe9eb");
    const springFog = new THREE.Color("#cddbd8");
    const summerFog = new THREE.Color("#b8d0d2");
    const autumnFog = new THREE.Color("#d2bca5");

    function seasonalMaterial(source: THREE.Material, isTree: boolean, isPine = false) {
        const cached = materialCache.get(source);
        if (cached) return cached;
        const material = source.clone();
        materialCache.set(source, material);
        if (!(material instanceof THREE.MeshStandardMaterial)) return material;
        const name = source.name.toLowerCase();
        const foliage = isTree && /leav|twig|needle|foliage/.test(name);
        const ground = /terrain|mountain|meadow|grass/.test(name);
        const trail = /trail/.test(name);
        const snowcap = /snowcap/.test(name);
        const roof = /roof|tile|snowcap/.test(name);
        const snowAmount = isTree ? (foliage ? 1 : .22) : ground ? .96 : roof ? .90 : /road/.test(name) ? .12 : .34;
        material.roughness = Math.max(.72, material.roughness);
        // The distant scanned surfaces retain their color/alpha maps; normal maps multiply
        // derivative and texture work without readable detail in this moving wide shot.
        if (isTree) { material.normalMap = null; material.roughnessMap = null; material.metalnessMap = null; material.aoMap = null; }
        material.onBeforeCompile = shader => {
            Object.assign(shader.uniforms, uniforms);
            shader.vertexShader = `varying float vSeasonFacing;\n${shader.vertexShader}`;
            shader.vertexShader = shader.vertexShader.replace("#include <beginnormal_vertex>", `
                #include <beginnormal_vertex>
                vSeasonFacing=normalize(mat3(modelMatrix)*objectNormal).y;
            `);
            shader.fragmentShader = `uniform float uWinter; uniform float uSpring; uniform float uSummer; uniform float uAutumn; uniform float uNight; varying float vSeasonFacing;\n${shader.fragmentShader}`;
            shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `
                #include <color_fragment>
                ${foliage ? `
                    float leafValue=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*1.8+.42,.42,1.);
                    vec3 seasonTint=${isPine ? "vec3(.18,.34,.15)*uSpring+vec3(.10,.25,.10)*uSummer+vec3(.15,.25,.095)*uAutumn" : "vec3(.30,.52,.13)*uSpring+vec3(.12,.32,.075)*uSummer+vec3(.92,.25,.025)*uAutumn"}+vec3(.83,.91,.92)*uWinter;
                    diffuseColor.rgb=seasonTint*leafValue;
                    ${!isPine ? "diffuseColor.a*=1.-uWinter*.92;" : ""}
                ` : ground ? `
                    // The authoring scene is winter-white; multiplying it cannot reveal grass.
                    diffuseColor.rgb=vec3(.15,.31,.105)*uSpring+vec3(.075,.21,.08)*uSummer+vec3(.34,.17,.045)*uAutumn+vec3(.88,.93,.95)*uWinter;
                ` : trail ? `
                    diffuseColor.rgb=mix(vec3(.25,.16,.075),vec3(.68,.73,.75),uWinter);
                ` : ""}
                ${snowcap ? "diffuseColor.a*=uWinter;" : ""}
                float snowFacing=smoothstep(-.05,.7,vSeasonFacing);
                float snowCover=uWinter*${snowAmount.toFixed(2)}*${ground ? "(.68+.32*snowFacing)" : foliage ? "(.56+.44*snowFacing)" : "snowFacing"};
                diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,.95),snowCover);
            `);
        };
        if (foliage && !isPine) material.alphaTest = Math.max(.3, material.alphaTest);
        if (snowcap) material.alphaTest = .18;
        material.customProgramCacheKey = () => `seasons-v2-${ground}-${trail}-${snowcap}-${foliage}-${isPine}-${snowAmount}`;
        material.needsUpdate = true;
        return material;
    }

    function addTrees(prototype: THREE.Object3D, placements: TreePlacement[], isPine: boolean) {
        prototype.updateMatrixWorld(true);
        let rootY = 0;
        prototype.traverse(object => {
            if (object instanceof THREE.Mesh && /trunk|bark/.test((Array.isArray(object.material) ? object.material[0] : object.material).name)) {
                object.geometry.computeBoundingBox();
                const box = object.geometry.boundingBox?.clone().applyMatrix4(object.matrixWorld);
                if (box) rootY = box.min.y;
            }
        });
        const bounds = new THREE.Box3().setFromObject(prototype);
        const prototypeHeight = bounds.max.y - rootY;
        const prototypeRadius = bounds.getSize(new THREE.Vector3()).length() / 2;
        const records = placements.map(record => {
            dummy.position.set(record.position[0], record.position[1] - rootY * record.scale, record.position[2]);
            dummy.rotation.set(0, record.rotation, 0);
            dummy.scale.setScalar(record.scale);
            dummy.updateMatrix();
            return {
                matrix: dummy.matrix.clone(),
                sphere: new THREE.Sphere(new THREE.Vector3(record.position[0], record.position[1] + prototypeHeight * record.scale / 2, record.position[2]), prototypeRadius * record.scale * 1.2),
            };
        });
        const batch = { records, parts: [] as { mesh: THREE.InstancedMesh; localMatrix: THREE.Matrix4 }[], isPine, selected: [] as number[] };
        prototype.traverse(object => {
            if (!(object instanceof THREE.Mesh)) return;
            const sourceMaterials = Array.isArray(object.material) ? object.material : [object.material];
            const materials = sourceMaterials.map(material => seasonalMaterial(material, true, isPine));
            const mesh = new THREE.InstancedMesh(object.geometry, Array.isArray(object.material) ? materials : materials[0], records.length);
            mesh.name = `${isPine ? "Pine" : "Broadleaf"}_${object.name}`;
            mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
            // Individual authored-tree spheres are culled before submission, rather than
            // letting a single world-sized batch keep every invisible tree on the GPU.
            mesh.frustumCulled = false;
            mesh.count = 0;
            batch.parts.push({ mesh, localMatrix: object.matrixWorld.clone() });
            scene.add(mesh);
        });
        treeBatches.push(batch);
    }

    function selectVisibleTrees() {
        const now = performance.now();
        if (now - lastSelectionTime < 180 && Math.abs(easedProgress - lastSelectionProgress) < .012) return;
        lastSelectionTime = now;
        lastSelectionProgress = easedProgress;
        camera.updateMatrixWorld();
        projectionView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
        frustum.setFromProjectionMatrix(projectionView);
        const maxDistance = Math.min(360, 2.5 / fog.density);
        let visibleTreeCount = 0;
        for (const batch of treeBatches) {
            const budget = width < 720 ? (batch.isPine ? 36 : 28) : (batch.isPine ? 60 : 44);
            const candidates: { index: number; distance: number }[] = [];
            for (let index = 0; index < batch.records.length; index++) {
                const { sphere } = batch.records[index];
                const distance = camera.position.distanceTo(sphere.center) - sphere.radius;
                if (distance < maxDistance && frustum.intersectsSphere(sphere)) candidates.push({ index, distance });
            }
            candidates.sort((a, b) => a.distance - b.distance);
            const visible = candidates.slice(0, budget).map(item => item.index);
            visibleTreeCount += visible.length;
            // Tree transforms are immutable. Skip the matrix writes and GPU upload
            // when the same ordered selection is already resident in every part.
            if (visible.length === batch.selected.length && visible.every((index, slot) => index === batch.selected[slot])) continue;
            for (const part of batch.parts) {
                visible.forEach((index, slot) => part.mesh.setMatrixAt(slot, carMatrix.multiplyMatrices(batch.records[index].matrix, part.localMatrix)));
                part.mesh.count = visible.length;
                part.mesh.instanceMatrix.needsUpdate = true;
            }
            batch.selected = visible;
        }
        canvas.dataset.visibleTrees = String(visibleTreeCount);
    }

    function applyPixelBudget() {
        pixelRatio.value = Math.min(requestedDpr, 1) * resolutionScale;
        renderer.setPixelRatio(pixelRatio.value);
        renderer.setSize(width, height, false);
        canvas.dataset.renderScale = pixelRatio.value.toFixed(2);
    }

    function createCars(roadCenter: [number, number, number][]) {
        if (roadCenter.length < 2) throw new Error("The authored road centerline is missing.");
        const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1.75, .72, 3.9), new THREE.MeshStandardMaterial({ color: "white", roughness: .45, metalness: .22 }), carCount);
        const windows = new THREE.InstancedMesh(new THREE.BoxGeometry(1.54, .62, 1.9), new THREE.MeshStandardMaterial({ color: "#243642", roughness: .24, metalness: .25 }), carCount);
        const wheels = new THREE.InstancedMesh(new THREE.CylinderGeometry(.35, .35, .22, 8).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#172024", roughness: .9 }), carCount * 4);
        const lamps = new THREE.InstancedMesh(new THREE.BoxGeometry(.42, .18, .08), lightMaterial, carCount * 2);
        const tails = new THREE.InstancedMesh(new THREE.BoxGeometry(.35, .15, .08), tailMaterial, carCount * 2);
        const palette = ["#dedfda", "#6d8391", "#ebe8df", "#494e53", "#b4aaa0", "#b35e49", "#87998c"];
        for (let i = 0; i < carCount; i++) body.setColorAt(i, new THREE.Color(palette[i % palette.length]));
        [body, windows, wheels, lamps, tails].forEach(mesh => { mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(mesh); });
        cars = { body, windows, wheels, lamps, tails, curve: new THREE.CatmullRomCurve3(roadCenter.map(p => new THREE.Vector3(...p)), false, "centripetal") };
        dummy.scale.setScalar(1);
    }

    function updateCars() {
        if (!cars) return;
        for (let i = 0; i < carCount; i++) {
            const direction = i % 2 ? -1 : 1;
            const t = ((i / carCount + uniforms.uTime.value * .0065 * direction) % 1 + 1) % 1;
            cars.curve.getPointAt(t, carPosition);
            cars.curve.getTangentAt(t, tangent).normalize();
            sideways.set(tangent.z, 0, -tangent.x).normalize();
            carPosition.addScaledVector(sideways, 2.35 * direction);
            dummy.position.copy(carPosition);
            dummy.rotation.set(0, Math.atan2(tangent.x * direction, tangent.z * direction), 0);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            carMatrix.copy(dummy.matrix);
            const place = (mesh: THREE.InstancedMesh, index: number, x: number, y: number, z: number) => {
                partMatrix.makeTranslation(x, y, z).premultiply(carMatrix);
                mesh.setMatrixAt(index, partMatrix);
            };
            place(cars.body, i, 0, .72, 0);
            place(cars.windows, i, 0, 1.27, -.15);
            for (let j = 0; j < 4; j++) place(cars.wheels, i * 4 + j, j < 2 ? -.85 : .85, .36, j % 2 ? -1.22 : 1.22);
            for (let j = 0; j < 2; j++) {
                place(cars.lamps, i * 2 + j, j ? -.57 : .57, .79, 1.99);
                place(cars.tails, i * 2 + j, j ? -.57 : .57, .76, -1.99);
            }
        }
        for (const mesh of [cars.body, cars.windows, cars.wheels, cars.lamps, cars.tails]) mesh.instanceMatrix.needsUpdate = true;
    }

    async function addSignText(signs: NonNullable<PlacementData["signs"]>) {
        await document.fonts.load('500 48px "Pretendard GOV Variable"');
        if (disposed || failed) return;
        for (const record of signs) {
            const surface = document.createElement("canvas");
            surface.width = 768; surface.height = 176;
            const context = surface.getContext("2d");
            if (!context) continue;
            context.fillStyle = "#175991"; context.fillRect(0, 0, 768, 176);
            context.strokeStyle = "#f2f6f8"; context.lineWidth = 3; context.strokeRect(8, 8, 752, 160);
            context.fillStyle = "#fff"; context.textAlign = "center";
            context.font = '600 64px "Pretendard GOV Variable", "Pretendard GOV", sans-serif';
            context.fillText("Lorem ipsum", 384, 80);
            context.font = '400 31px "Pretendard GOV Variable", "Pretendard GOV", sans-serif';
            context.fillText("Dolor sit amet", 384, 135);
            const texture = new THREE.CanvasTexture(surface);
            texture.colorSpace = THREE.SRGBColorSpace;
            const sign = new THREE.Mesh(new THREE.PlaneGeometry(record.width, record.height), new THREE.MeshStandardMaterial({ map: texture, roughness: .85, side: THREE.DoubleSide }));
            sign.name = "LoremAddressSign";
            sign.position.set(...record.position);
            sign.position.z += .045;
            sign.rotation.y = record.rotation;
            scene.add(sign);
        }
        if (loaded) paint(0);
    }

    function updateSeason(delta: number) {
        const ease = reducedMotion ? 1 : 1 - Math.exp(-Math.max(delta, 0) * 4.8);
        easedProgress += (progress - easedProgress) * ease;
        easedPointer.lerp(pointer, ease);
        uniforms.uNight.value += (targetNight - uniforms.uNight.value) * (reducedMotion ? 1 : 1 - Math.exp(-delta * 2.6));
        const a = smooth(.16, .30, easedProgress), b = smooth(.40, .52, easedProgress), c = smooth(.66, .78, easedProgress), d = smooth(.90, 1, easedProgress);
        uniforms.uWinter.value = 1 - a + d;
        uniforms.uSpring.value = a - b;
        uniforms.uSummer.value = b - c;
        uniforms.uAutumn.value = c - d;
        dayFog.setRGB(
            winterFog.r * uniforms.uWinter.value + springFog.r * uniforms.uSpring.value + summerFog.r * uniforms.uSummer.value + autumnFog.r * uniforms.uAutumn.value,
            winterFog.g * uniforms.uWinter.value + springFog.g * uniforms.uSpring.value + summerFog.g * uniforms.uSummer.value + autumnFog.g * uniforms.uAutumn.value,
            winterFog.b * uniforms.uWinter.value + springFog.b * uniforms.uSpring.value + summerFog.b * uniforms.uSummer.value + autumnFog.b * uniforms.uAutumn.value,
        );
        fog.color.copy(dayFog).lerp(nightFog, uniforms.uNight.value);
        fog.density = THREE.MathUtils.lerp(.012, .00125, smooth(0, .66, easedProgress));
        ambient.color.setRGB(THREE.MathUtils.lerp(.86, .48, uniforms.uNight.value), THREE.MathUtils.lerp(.92, .61, uniforms.uNight.value), THREE.MathUtils.lerp(.97, .86, uniforms.uNight.value));
        ambient.intensity = THREE.MathUtils.lerp(2.0, 1.15, uniforms.uNight.value);
        sunLight.intensity = THREE.MathUtils.lerp(2.3, .65, uniforms.uNight.value);
        sunLight.color.setRGB(1 - uniforms.uNight.value * .32, .94 - uniforms.uNight.value * .16, .86 + uniforms.uNight.value * .14);
        renderer.toneMappingExposure = THREE.MathUtils.lerp(1.08, 1.12, uniforms.uNight.value);
        sun.visible = uniforms.uNight.value < .5;
        moon.visible = uniforms.uNight.value >= .5;
        lightMaterial.emissiveIntensity = .2 + uniforms.uNight.value * 3;
        tailMaterial.emissiveIntensity = .3 + uniforms.uNight.value * 1.4;
    }

    function paint(delta = 0) {
        if (disposed || failed || contextIsLost) return;
        if (pendingResolutionScale !== null) {
            resolutionScale = pendingResolutionScale;
            pendingResolutionScale = null;
            // Resizing clears the drawing buffer, so do it immediately before its next paint.
            applyPixelBudget();
        }
        updateSeason(delta);
        canvas.dataset.renderProgress = easedProgress.toFixed(4);
        // Begin at the Blender poster's lens, then physically open the field of view.
        const openingFov = THREE.MathUtils.lerp(30, width < 600 ? 59 : 49, smooth(0, .20, easedProgress));
        if (Math.abs(camera.fov - openingFov) > .01) {
            camera.fov = openingFov;
            camera.updateProjectionMatrix();
        }
        cameraCurve.getPoint(easedProgress, cameraPosition);
        targetCurve.getPoint(easedProgress, cameraTarget);
        const parallax = reducedMotion ? 0 : 1;
        camera.position.copy(cameraPosition);
        camera.position.x += easedPointer.x * .58 * parallax;
        camera.position.y -= easedPointer.y * .18 * parallax;
        cameraTarget.x += easedPointer.x * .75 * parallax;
        cameraTarget.y -= easedPointer.y * .25 * parallax;
        camera.lookAt(cameraTarget);
        selectVisibleTrees();
        sky.position.copy(camera.position);
        particles.position.copy(camera.position);
        updateCars();
        const beforeRender = performance.now();
        try { renderer.render(scene, camera); }
        catch (error) { reportError(error); }
        if (!reducedMotion && !paused) {
            slowFrames = performance.now() - beforeRender > 35 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
            if (slowFrames >= 8 && resolutionScale > .65) {
                pendingResolutionScale = Math.max(.65, resolutionScale - .15);
                slowFrames = 0;
            }
        }
    }

    function tick(now: number) {
        frame = 0;
        if (disposed || failed || contextIsLost || paused || reducedMotion) return;
        const frameInterval = lastTick ? now - lastTick : 0;
        // Cheap CPU submission can still leave a saturated GPU delaying animation callbacks.
        delayedFrames = frameInterval > (width < 720 ? 65 : 50) ? delayedFrames + 1 : Math.max(0, delayedFrames - 1);
        if (delayedFrames >= 8 && resolutionScale > .65) {
            pendingResolutionScale = Math.max(.65, resolutionScale - .15);
            delayedFrames = 0;
        }
        const elapsed = lastTick ? Math.min(.1, frameInterval / 1000) : 0;
        lastTick = now;
        uniforms.uTime.value += elapsed;
        const interval = width < 720 ? 1000 / 24 : 1000 / 30;
        if (now - lastPaint >= interval - 1) {
            paint(Math.min(.1, Math.max(elapsed, (now - lastPaint) / 1000)));
            lastPaint = now;
        }
        frame = requestAnimationFrame(tick);
    }

    function start() {
        cancelAnimationFrame(frame);
        frame = 0; lastTick = 0; lastPaint = performance.now(); delayedFrames = 0; slowFrames = 0;
        if (disposed || failed || contextIsLost || paused || !loaded) return;
        paint(reducedMotion ? 1 : 0);
        if (!reducedMotion) frame = requestAnimationFrame(tick);
    }

    function reportError(error: unknown) {
        if (disposed || failed) return;
        failed = true;
        abort.abort();
        window.clearTimeout(timeout);
        cancelAnimationFrame(frame);
        onError(error instanceof Error ? error : new Error("The seasonal landscape could not be loaded."));
    }

    function contextLost(event: Event) {
        event.preventDefault();
        contextIsLost = true;
        cancelAnimationFrame(frame);
        if (!disposed) onError(new Error("The graphics context was interrupted."));
    }
    function contextRestored() {
        if (disposed || failed) return;
        contextIsLost = false;
        if (loaded) { paint(0); start(); if (!failed) onReady(); }
    }
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", contextRestored);

    async function loadModel(name: string) {
        const response = await fetch(ASSET_ROOT + name, { signal: abort.signal });
        if (!response.ok) throw new Error(`Landscape asset unavailable (${response.status}).`);
        const data = await response.arrayBuffer();
        if (disposed || failed) throw new Error("Landscape loading was cancelled.");
        const gltf = await new GLTFLoader().parseAsync(data, ASSET_ROOT);
        if (disposed || failed) { disposeResources([gltf.scene]); throw new Error("Landscape loading was cancelled."); }
        ownedRoots.push(gltf.scene);
        return gltf.scene;
    }

    async function loadWorld() {
        const [landscape, broadleaf, pine, placements] = await Promise.all([
            loadModel("landscape.glb"), loadModel("hanbom-tree.glb"), loadModel("hanbom-pine.glb"),
            fetch(ASSET_ROOT + "placement.json", { signal: abort.signal }).then(async response => {
                if (!response.ok) throw new Error(`Landscape placement unavailable (${response.status}).`);
                return await response.json() as PlacementData;
            }),
        ]);
        if (disposed || failed) return;
        if (!Array.isArray(placements.trees) || !Array.isArray(placements.roadCenter)) throw new Error("Landscape placement data is invalid.");
        landscape.traverse(object => {
            if (!(object instanceof THREE.Mesh)) return;
            object.castShadow = false; object.receiveShadow = false;
            object.material = Array.isArray(object.material) ? object.material.map(material => seasonalMaterial(material, false)) : seasonalMaterial(object.material, false);
        });
        scene.add(landscape);
        addTrees(broadleaf, placements.trees.filter(tree => tree.type === "broadleaf"), false);
        addTrees(pine, placements.trees.filter(tree => tree.type === "pine"), true);
        createCars(placements.roadCenter);
        loaded = true;
        // A reload part-way down the document starts at that actual scroll position.
        easedProgress = progress;
        uniforms.uNight.value = targetNight;
        window.clearTimeout(timeout);
        paint(reducedMotion ? 1 : 0);
        start();
        if (!failed && !contextIsLost) onReady();
        void addSignText(placements.signs ?? []).catch(() => { /* Geometry remains readable if a font cannot be rasterized. */ });
    }
    void loadWorld().catch(reportError);

    return {
        setProgress(value) {
            progress = clamp01(value);
            if (reducedMotion) { easedProgress = progress; if (loaded && !paused) paint(1); }
        },
        setPointer(x, y) {
            if (disposed || reducedMotion) return;
            pointer.set(THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1));
        },
        setPaused(value) {
            if (disposed || paused === value) return;
            paused = value;
            if (paused) { cancelAnimationFrame(frame); frame = 0; lastTick = 0; }
            else start();
        },
        setTheme(value) {
            targetNight = value ? 1 : 0;
            if (paused || reducedMotion) {
                // Keep the still frame's appearance in sync with its HTML without resuming time.
                uniforms.uNight.value = targetNight;
                if (loaded) paint(0);
            }
        },
        resize(nextWidth, nextHeight, dpr) {
            if (disposed) return;
            width = Math.max(1, nextWidth); height = Math.max(1, nextHeight);
            requestedDpr = Math.max(1, dpr);
            applyPixelBudget();
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            particleGeometry.setDrawRange(0, width < 720 ? 360 : particleCount);
            lastSelectionTime = -Infinity;
            if (loaded) paint(reducedMotion ? 1 : 0);
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            abort.abort(); window.clearTimeout(timeout); cancelAnimationFrame(frame);
            canvas.removeEventListener("webglcontextlost", contextLost);
            canvas.removeEventListener("webglcontextrestored", contextRestored);
            disposeResources(ownedRoots);
            scene.clear(); materialCache.clear();
            renderer.dispose();
        },
    };
}
