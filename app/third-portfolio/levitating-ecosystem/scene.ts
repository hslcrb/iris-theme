import * as THREE from "three";

function sky() {
    const geometry=new THREE.SphereGeometry(65,32,24);
    const material=new THREE.ShaderMaterial({
        side:THREE.BackSide,depthWrite:false,
        uniforms:{uTime:{value:0}},
        vertexShader:`varying vec3 vDirection;void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader:`varying vec3 vDirection;uniform float uTime;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
        float fbm(vec2 p){float n=0.,a=.52;for(int i=0;i<6;i++){n+=a*noise(p);p=mat2(1.6,-1.2,1.2,1.6)*p+13.1;a*=.51;}return n;}
        void main(){vec3 d=normalize(vDirection);vec2 p=d.xy/(.65+abs(d.z));p=p*4.+vec2(uTime*.012,0.);
        float n=fbm(p+fbm(p*.73)*1.9);float cloud=smoothstep(.27,.69,n);
        float sun=pow(max(0.,dot(d,normalize(vec3(-.6,.65,.65)))),6.);
        float edge=fbm(p*2.8+vec2(4.1,7.3));
        float shadow=smoothstep(.19,.73,n+edge*.14);
        vec3 col=mix(vec3(.35,.45,.54),vec3(.93,.95,.96),shadow);
        col=mix(col,vec3(.98,.98,.94),sun*.38+cloud*.21);
        gl_FragColor=vec4(col,1.);}`
    });
    const mesh=new THREE.Mesh(geometry,material);mesh.renderOrder=-100;return mesh;
}

// Meshes are exclusively loaded from the Blender-authored GLB. These
// empty groups retain only the reversible motion transforms.
export function makeEcosystem() {
    const scene=new THREE.Scene();
    scene.fog=new THREE.FogExp2("#c6d0d1",.025);
    const background=sky();scene.add(background);
    scene.add(new THREE.HemisphereLight("#e7f1f7","#6e6f42",2.0));
    const sun=new THREE.DirectionalLight("#fff3d0",3.5);sun.position.set(-5,8,6);scene.add(sun);
    const fill=new THREE.DirectionalLight("#d7e6f5",1.0);fill.position.set(4,2,-5);scene.add(fill);
    const main=new THREE.Group();
    const coords=[[-5.4,2.7,-3.5,.31],[-4.1,-1.3,-2.2,.48],[5.2,.5,-2.7,.37],[4.8,-1.8,1,.28],[1.7,3.3,-10,.22],[-7,0,-14,.45]];
    const satellites=coords.map(([x,y,z,s],i)=>{
        const group=new THREE.Group();
        group.position.set(x,y,z);group.scale.setScalar(s);group.rotation.set(.12*i,i*1.3,.11*i);
        return {group,x,y,z,s,phase:i*.83};
    });
    return {scene,background,main,satellites};
}

export function disposeScene(root:THREE.Object3D) {
    const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
    root.traverse(object=>{
        if(!(object instanceof THREE.Mesh))return;
        geometries.add(object.geometry);
        for(const mat of Array.isArray(object.material)?object.material:[object.material]) {
            materials.add(mat);
            for(const value of Object.values(mat)) if(value instanceof THREE.Texture) textures.add(value);
        }
    });
    textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());
}
