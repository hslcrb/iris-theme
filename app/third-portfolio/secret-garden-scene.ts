import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

export interface GardenView {
    resize(width: number, height: number): void;
    paint(time: number, pointerX: number, pointerY: number): void;
    dispose(): void;
}

function destroy(root: THREE.Object3D) {
    const geometry = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    root.traverse(object => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;
        geometry.add(object.geometry);
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
            materials.add(material);
            for (const property of Object.values(material)) if (property instanceof THREE.Texture) textures.add(property);
        }
    });
    for (const item of geometry) item.dispose();
    for (const item of materials) item.dispose();
    for (const item of textures) item.dispose();
}

export async function openGarden(canvas: HTMLCanvasElement, url: string, signal: AbortSignal): Promise<GardenView> {
    const context = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "low-power" });
    if (!context) throw new Error("WebGL2 unavailable");
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Garden HTTP ${response.status}`);
    const bytes = await response.arrayBuffer();
    signal.throwIfAborted();
    const loaded = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes, url.slice(0, url.lastIndexOf("/") + 1));
    let renderer: THREE.WebGLRenderer | undefined;
    const scene = new THREE.Scene();
    scene.add(loaded.scene);
    try {
        signal.throwIfAborted();
        loaded.scene.traverse(object => {
            if (object instanceof THREE.Mesh && !Array.isArray(object.material) &&
                object.material.name.startsWith("Strawberry moon")) {
                object.material.dispose();
                object.material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
            }
        });
        renderer = new THREE.WebGLRenderer({ canvas, context });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.23;
        const sky = new THREE.Mesh(new THREE.SphereGeometry(240, 16, 12), new THREE.ShaderMaterial({
            side: THREE.BackSide,
            depthWrite: false,
            vertexShader: `varying vec3 d; void main(){d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
            fragmentShader: `varying vec3 d; void main(){
                vec3 n=normalize(d);
                vec3 col=mix(vec3(.119,.060,.155),vec3(.022,.014,.060),smoothstep(-.04,.52,n.y));
                float h=exp(-pow(max(abs(n.y-.18)*4.,.001),2.));
                col+=vec3(.095,.021,.048)*h*(.35+.65*smoothstep(-.4,.65,n.x));
                gl_FragColor=vec4(col,1.);
                #include <colorspace_fragment>
            }`,
        }));
        sky.frustumCulled = false;
        scene.add(sky);
        scene.add(new THREE.HemisphereLight("#b8bbff", "#46585b", 2.4));
        const key = new THREE.DirectionalLight("#ffd0e1", 2.8);
        key.position.set(12, 23, -13);
        const fill = new THREE.DirectionalLight("#a8bddf", 1.6);
        fill.position.set(-20, 14, 25);
        const lantern = new THREE.PointLight("#ffb776", 120, 40, 1.8);
        lantern.position.set(0, 4.5, -1);
        scene.add(key, fill, lantern);
        const camera = new THREE.PerspectiveCamera(38, 1, .2, 300);
        const motes = 100;
        const data = new Float32Array(motes * 3);
        const seeds = Array.from({ length: motes }, (_, i) => [
            Math.sin(i * 81.77) * 25, .55 + (i % 23) * .28, 22 - (i * 37 % 109) * .45, i * .89,
        ]);
        const geometry = new THREE.BufferGeometry();
        const positions = new THREE.BufferAttribute(data, 3).setUsage(THREE.DynamicDrawUsage);
        geometry.setAttribute("position", positions);
        const sparks = new THREE.Points(geometry, new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            uniforms: { ratio: { value: 1 } },
            vertexShader: `uniform float ratio; varying float soft; void main(){
                vec4 p=modelViewMatrix*vec4(position,1.); soft=.4+.5*sin(position.x+position.z);
                gl_Position=projectionMatrix*p; gl_PointSize=clamp(75./-p.z,1.6,4.4)*ratio;
            }`,
            fragmentShader: `varying float soft; void main(){float r=length(gl_PointCoord-.5)*2.;
                gl_FragColor=vec4(.98,.69,.74,(1.-smoothstep(.06,1.,r))*soft);}
            `,
        }));
        sparks.frustumCulled = false;
        scene.add(sparks);
        let width = 1;
        let height = 1;
        let disposed = false;
        const output = renderer;
        return {
            resize(w, h) {
                if (disposed) return;
                width = Math.max(1, w);
                height = Math.max(1, h);
                const ratio = Math.min(window.devicePixelRatio || 1, width < 630 ? 1.25 : 1.45, Math.sqrt(1_800_000 / (width * height)));
                output.setPixelRatio(ratio);
                output.setSize(width, height, false);
                sparks.material.uniforms.ratio.value = ratio;
            },
            paint(t, px, py) {
                if (disposed) return;
                const a = width / height;
                const portrait = a < .8;
                camera.aspect = a;
                camera.fov = portrait ? Math.min(65, 52 + (0.65 - a) * 23) : Math.max(36, Math.min(50, 38.2 + (1.6 - a) * 14));
                camera.position.set(-3.5 + Math.sin(t * .34) * .53 + px * .38, portrait ? 8.9 - py * .26 : 7.5 - py * .31, portrait ? 57 : 44.5);
                camera.lookAt(portrait ? .2 : -7.8, portrait ? 4.3 : 9.3, -6);
                camera.updateProjectionMatrix();
                for (let i = 0; i < motes; i++) {
                    const [x, y, z, phase] = seeds[i];
                    positions.setXYZ(i, x + Math.sin(t * .3 + phase) * .82, y + Math.cos(t * .47 + phase) * .62, z + Math.sin(t * .22 + phase) * .66);
                }
                positions.needsUpdate = true;
                output.render(scene, camera);
            },
            dispose() {
                if (disposed) return;
                disposed = true;
                destroy(scene);
                output.dispose();
            },
        };
    } catch (error) {
        destroy(scene);
        renderer?.dispose();
        throw error;
    }
}
