import * as THREE from "three";
import { cameraAt, COLUMNS, panelPosition } from "./gallery-motion";
import { places } from "./gallery-data";

const vertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorld;
uniform float uScroll;
uniform float uFocus;
void main() {
    vUv = uv;
    vec3 p = position;
    p.z += sin(uv.x * 3.14159265) * sin(uv.y * 3.14159265) * (.07 + .15 * uFocus) * sin(uScroll * 9.42478 + uv.x * 2.0);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
}`;

const photograph = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorld;
uniform sampler2D uPhoto;
uniform float uLoaded;
uniform float uImageAspect;
uniform float uPanelAspect;
uniform float uFocus;
uniform float uScroll;
uniform vec3 uTint;
void main() {
    vec2 uv = vUv;
    vec2 scale = vec2(min(1.0, uPanelAspect / uImageAspect), min(1.0, uImageAspect / uPanelAspect));
    vec2 photoUv = (uv - .5) * scale + .5;
    float horizon = .48 + .035 * sin(uv.x * 8.0 + uScroll * 5.0);
    vec3 sky = mix(vec3(.12,.23,.27), vec3(.72,.54,.35), uv.y);
    vec3 sea = mix(vec3(.018,.10,.12), vec3(.18,.42,.43), uv.y * 1.7);
    vec3 fallback = mix(sea, sky, smoothstep(horizon-.015,horizon+.015,uv.y));
    vec3 color = mix(fallback, texture2D(uPhoto, photoUv).rgb, uLoaded);
    float edge = min(min(uv.x, 1.0-uv.x), min(uv.y, 1.0-uv.y));
    float vignette = 1.0 - .28 * dot(uv-.5, uv-.5);
    float distanceFade = exp(-.025 * length(cameraPosition - vWorld));
    color = color * uTint * vignette * (.67 + .33 * uFocus) * distanceFade;
    color = mix(vec3(.29,.20,.13), color, smoothstep(.004,.014,edge));
    gl_FragColor = vec4(color,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`;

const floorVertex = /* glsl */ `
varying vec3 vWorld;
void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
}`;
const floorFragment = /* glsl */ `
varying vec3 vWorld;
uniform float uScroll;
uniform vec2 uLight;
void main() {
    vec2 p = vWorld.xz;
    float pool = exp(-.13 * dot(p-uLight,p-uLight));
    float seams = 1.0 - smoothstep(.006,.035,min(abs(fract(p.x*.45+.5)-.5),abs(fract(p.y*.45+.5)-.5)));
    float rings = .5 + .5 * sin(length(p-uLight)*4.0-uScroll*8.0);
    vec3 color = vec3(.034,.020,.015) + pool * vec3(.18,.115,.067) + pool * rings * .012;
    color *= 1.0 - seams * .18;
    gl_FragColor = vec4(color,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`;

export type GalleryRenderer = {
    draw: (progress: number, width: number, height: number, px: number, py: number) => void;
    pick: (x: number, y: number) => number | null;
    dispose: () => void;
};

export function createGalleryRenderer(canvas: HTMLCanvasElement, invalidate: () => void): GalleryRenderer {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x100906, 1);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(53, 1, .1, 40);
    const geometry = new THREE.PlaneGeometry(3.02, 1.94, 16, 10);
    const floorGeometry = new THREE.PlaneGeometry(34, 34);
    const floorMaterial = new THREE.ShaderMaterial({ vertexShader: floorVertex, fragmentShader: floorFragment,
        uniforms: { uScroll: { value: 0 }, uLight: { value: new THREE.Vector2() } } });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.0;
    scene.add(floor);
    const ceiling = new THREE.Mesh(floorGeometry, new THREE.MeshBasicMaterial({ color: 0x100906, side: THREE.DoubleSide }));
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 5.65;
    scene.add(ceiling);
    const shellGeometry = new THREE.CylinderGeometry(10.65, 10.65, 6.7, 80, 1, true);
    const shellMaterial = new THREE.MeshBasicMaterial({ color: 0x241710, side: THREE.BackSide });
    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    shell.position.y = 2.3;
    scene.add(shell);

    let disposed = false;
    const blank = new THREE.DataTexture(new Uint8Array([35,55,58,255]), 1, 1);
    blank.needsUpdate = true;
    const textures = new Set<THREE.Texture>([blank]);
    const materials = places.map(() => new THREE.ShaderMaterial({
        vertexShader: vertex, fragmentShader: photograph,
        uniforms: { uPhoto: { value: blank }, uLoaded: { value: 0 },
            uImageAspect: { value: 1.5 }, uPanelAspect: { value: 3.02 / 1.94 },
            uScroll: { value: 0 }, uFocus: { value: 0 }, uTint: { value: new THREE.Color(1, .92, .82) } },
    }));
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    places.forEach((place, index) => {
        const load = (url: string, fallback: boolean) => {
            loader.load(url, texture => {
                if (disposed) { texture.dispose(); return; }
                textures.add(texture);
                texture.colorSpace = THREE.SRGBColorSpace;
                const image = texture.image as { width: number; height: number };
                materials[index].uniforms.uImageAspect.value = image.width / Math.max(1, image.height);
                materials[index].uniforms.uPhoto.value = texture;
                materials[index].uniforms.uLoaded.value = 1;
                invalidate();
            }, undefined, () => {
                if (!disposed && !fallback) load(place.fallback, true);
            });
        };
        load("https://images.unsplash.com/" + place.photo + "?auto=format&fit=crop&w=1000&q=82", false);
    });

    const panels: THREE.Mesh[] = [];
    for (let column = 0; column < COLUMNS; column++) {
        for (let row = 0; row < 3; row++) {
            const station = column % 4 === 0 && row === 1;
            const index = station ? column / 4 : (column + row * 2) % places.length;
            const panel = new THREE.Mesh(geometry, materials[index]);
            const { x, y, z } = panelPosition(column, row);
            panel.position.set(x, y, z);
            panel.lookAt(0, y, 0);
            panel.userData.placeIndex = index;
            panels.push(panel);
            scene.add(panel);
        }
    }
    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let previousWidth = 0, previousHeight = 0, previousDpr = 0;
    return {
        draw(progress, width, height, px, py) {
            if (disposed || width < 1 || height < 1) return;
            const dpr = Math.min(window.devicePixelRatio || 1, width < 720 ? 1.25 : 1.75);
            if (width !== previousWidth || height !== previousHeight || dpr !== previousDpr) {
                renderer.setPixelRatio(dpr);
                renderer.setSize(width, height, false);
                camera.aspect = width / height;
                camera.updateProjectionMatrix();
                previousWidth = width; previousHeight = height; previousDpr = dpr;
            }
            const view = cameraAt(progress, width / height, px, py);
            camera.position.set(...view.position);
            camera.lookAt(...view.target);
            floorMaterial.uniforms.uScroll.value = progress;
            floorMaterial.uniforms.uLight.value.set(Math.sin(view.angle) * 6, Math.cos(view.angle) * 6);
            materials.forEach((material, i) => {
                material.uniforms.uScroll.value = progress;
                material.uniforms.uFocus.value = i === view.index ? view.focus : .15;
            });
            renderer.render(scene, camera);
        },
        pick(x, y) {
            if (disposed) return null;
            pointer.set(x, y);
            ray.setFromCamera(pointer, camera);
            const hit = ray.intersectObjects(panels, false)[0];
            return hit ? Number(hit.object.userData.placeIndex) : null;
        },
        dispose() {
            disposed = true;
            geometry.dispose(); floorGeometry.dispose(); shellGeometry.dispose();
            floorMaterial.dispose(); shellMaterial.dispose(); ceiling.material.dispose();
            materials.forEach(material => material.dispose());
            textures.forEach(texture => texture.dispose());
            renderer.dispose();
        },
    };
}
