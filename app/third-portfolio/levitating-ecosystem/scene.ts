import * as THREE from "three";

const TAU = Math.PI * 2;
const rockColors = ["#3a4132", "#747765", "#9c9b83", "#c0bca6", "#555749"].map(v => new THREE.Color(v));
const mossColors = ["#394b14", "#53601b", "#657c20", "#819530", "#a9b850", "#c1c876"].map(v => new THREE.Color(v));
const white = new THREE.Color("#e5e7df");

function random(seed: number) {
    let value = seed >>> 0;
    return () => {
        value = (Math.imul(1664525, value) + 1013904223) >>> 0;
        return value / 4294967296;
    };
}

function terrain(x: number, y: number, z: number) {
    return .075 * Math.sin(4.8*x + 2.3*y) * Math.cos(4.2*z - y)
        + .045 * Math.sin(9.3*x - 6.5*z + 5*y)
        + .024 * Math.cos(18*x + 13*y - 11*z)
        + .012 * Math.sin(41*x - 28*z + 17*y);
}

function surface(normal: THREE.Vector3, out: THREE.Vector3) {
    const { x, y, z } = normal;
    const radius = 1 + terrain(x, y, z);
    return out.set(2.6*x*radius, 1.78*y*radius - .23 + .1*Math.cos(3*x+z), 2.28*z*radius);
}

function sampleDirection(rand: () => number, out: THREE.Vector3) {
    const y = 2*rand()-1, a = TAU*rand(), r = Math.sqrt(1-y*y);
    return out.set(r*Math.cos(a), y, r*Math.sin(a));
}

function mossCover(n: THREE.Vector3) {
    return n.y + .27*Math.sin(7*n.x + 4*n.z) + .22*Math.cos(9*n.z - 5*n.y) > -.13;
}

function texture(seed: number) {
    const rand = random(seed);
    const width = 128, data = new Uint8Array(width*width*4);
    for (let i=0;i<width*width;i++) {
        const x=i%width, y=Math.floor(i/width);
        const value=Math.round(157+68*rand()+17*Math.sin(x*.18)*Math.cos(y*.16));
        data.set([value,value,value,255],i*4);
    }
    const map = new THREE.DataTexture(data,width,width);
    map.wrapS=map.wrapT=THREE.RepeatWrapping;
    map.repeat.set(7,5);
    map.magFilter=THREE.LinearFilter;
    map.minFilter=THREE.LinearMipmapLinearFilter;
    map.generateMipmaps=true;
    map.needsUpdate=true;
    return map;
}

function rockGeometry(detail: number) {
    const g = new THREE.SphereGeometry(1,detail,Math.round(detail*.7));
    const p = g.getAttribute("position");
    const c = new Float32Array(p.count*3), n = new THREE.Vector3(), v = new THREE.Vector3();
    const color=new THREE.Color(), rand=random(372);
    for(let i=0;i<p.count;i++) {
        n.fromBufferAttribute(p,i).normalize();
        surface(n,v);
        p.setXYZ(i,v.x,v.y,v.z);
        const palette=mossCover(n)?mossColors:rockColors;
        const f=Math.min(palette.length-1,Math.max(0,Math.floor((.46+terrain(n.x,n.y,n.z)*3.7+rand()*.32)*palette.length)));
        color.copy(palette[f]);
        color.multiplyScalar(.77+.4*rand());
        c.set([color.r,color.g,color.b],i*3);
    }
    g.setAttribute("color",new THREE.BufferAttribute(c,3));
    g.computeVertexNormals();
    return g;
}

function clumps(count: number, seed: number) {
    const rand=random(seed), n=new THREE.Vector3(), pos=new THREE.Vector3();
    const g=new THREE.IcosahedronGeometry(1,1);
    const mat=new THREE.MeshStandardMaterial({roughness:.94,metalness:0});
    const mesh=new THREE.InstancedMesh(g,mat,count), dummy=new THREE.Object3D();
    const up=new THREE.Vector3(0,1,0);
    for(let i=0;i<count;i++) {
        sampleDirection(rand,n);
        for(let j=0;j<32&&!mossCover(n);j++) sampleDirection(rand,n);
        surface(n,pos);
        const size=.025+Math.pow(rand(),2.2)*.145;
        dummy.position.copy(pos).addScaledVector(n,size*.32);
        dummy.quaternion.setFromUnitVectors(up,n);
        dummy.rotateY(rand()*TAU);
        dummy.scale.set(size*(1+rand()),size*(.5+rand()*.65),size*(.7+rand()));
        dummy.updateMatrix();
        mesh.setMatrixAt(i,dummy.matrix);
        mesh.setColorAt(i,mossColors[Math.floor(rand()*mossColors.length)]);
    }
    mesh.instanceMatrix.needsUpdate=true;
    if(mesh.instanceColor) mesh.instanceColor.needsUpdate=true;
    mesh.computeBoundingSphere();
    return mesh;
}

// A single fern mesh is instanced over the upper surface. Every leaflet
// has an actual curved silhouette and a central raised crease.
function fernGeometry() {
    const positions:number[]=[], colors:number[]=[];
    const point=(v:THREE.Vector3,c:THREE.Color)=>{positions.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b);};
    const leaf=(base:THREE.Vector3,tip:THREE.Vector3,side:THREE.Vector3,width:number,color:THREE.Color)=>{
        const mid=base.clone().lerp(tip,.42);
        const left=mid.clone().addScaledVector(side,width),right=mid.clone().addScaledVector(side,-width);
        const ridge=mid.clone().add(new THREE.Vector3(0,.016,0));
        for(const v of [base,left,ridge,left,tip,ridge,tip,right,ridge,right,base,ridge]) point(v,color);
    };
    for(let f=0;f<7;f++) {
        const a=f/7*TAU, radial=new THREE.Vector3(Math.cos(a),0,Math.sin(a)), side=new THREE.Vector3(-Math.sin(a),0,Math.cos(a));
        for(let j=1;j<=10;j++) {
            const t=j/11;
            const base=radial.clone().multiplyScalar(.65*t).add(new THREE.Vector3(0,.56*Math.sin(t*1.72),0));
            const next=radial.clone().multiplyScalar(.65*(t+.11)).add(new THREE.Vector3(0,.56*Math.sin((t+.11)*1.72),0));
            leaf(base,next,side,.006,mossColors[3]);
            for(const sign of [-1,1]) {
                const len=.145*Math.sin(Math.PI*t)*(.95+.12*f/7);
                const tip=base.clone().addScaledVector(side,sign*len).addScaledVector(radial,.09*(1-t)).add(new THREE.Vector3(0,.04,0));
                leaf(base,tip,radial,.023*Math.sin(Math.PI*t)+.006,mossColors[(j+f)%4+1]);
            }
        }
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    return geometry;
}

function ferns(count:number,seed:number) {
    const rand=random(seed), up=new THREE.Vector3(0,1,0),n=new THREE.Vector3(),p=new THREE.Vector3(),dummy=new THREE.Object3D();
    const mesh=new THREE.InstancedMesh(fernGeometry(),new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.85}),count);
    for(let i=0;i<count;i++) {
        const a=rand()*TAU, y=.28+.72*rand(), r=Math.sqrt(1-y*y);
        n.set(r*Math.cos(a),y,r*Math.sin(a));
        surface(n,p);
        dummy.position.copy(p).addScaledVector(n,.015);
        dummy.quaternion.setFromUnitVectors(up,n.clone().lerp(up,.65).normalize());
        dummy.rotateY(rand()*TAU);
        const s=.29+Math.pow(rand(),2)*.63;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        mesh.setMatrixAt(i,dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
    mesh.computeBoundingSphere();
    return mesh;
}

function island(detail:number, moss:number, foliage:number, seed:number) {
    const group=new THREE.Group();
    const map=texture(seed);
    const base=new THREE.Mesh(rockGeometry(detail),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.97,map,bumpMap:map,bumpScale:.07}));
    group.add(base,clumps(moss,seed+19));
    if(foliage) group.add(ferns(foliage,seed+31));
    return group;
}

function sensor() {
    const group=new THREE.Group();
    const metal=new THREE.MeshStandardMaterial({color:"#a9aca4",metalness:.68,roughness:.37});
    const shield=new THREE.MeshStandardMaterial({color:white,roughness:.44});
    const panel=new THREE.MeshStandardMaterial({color:"#25394a",metalness:.45,roughness:.28});
    const part=(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number)=>{
        const mesh=new THREE.Mesh(g,m);mesh.position.set(x,y,z);group.add(mesh);return mesh;
    };
    part(new THREE.CylinderGeometry(.037,.053,1.55,16),metal,0,.775,0);
    part(new THREE.CylinderGeometry(.018,.018,.38,12),metal,0,1.64,0);
    part(new THREE.SphereGeometry(.035,12,8),metal,0,1.85,0);
    for(let i=0;i<7;i++) part(new THREE.CylinderGeometry(.11,.13,.04,24),shield,.02,1.30+i*.052,0);
    part(new THREE.CylinderGeometry(.075,.075,.39,16),metal,.02,1.45,0);
    const arm=part(new THREE.CylinderGeometry(.019,.019,.37,12),metal,-.16,.92,.02);arm.rotation.z=Math.PI/2;
    const solar=new THREE.Group();
    solar.position.set(-.31,.96,.035);
    solar.rotation.x=-.45;
    group.add(solar);
    const plate=new THREE.Mesh(new THREE.BoxGeometry(.43,.33,.025),metal);solar.add(plate);
    const cells=new THREE.Mesh(new THREE.BoxGeometry(.40,.30,.027),panel);cells.position.z=.012;solar.add(cells);
    for(let i=1;i<5;i++) {
        const line=new THREE.Mesh(new THREE.BoxGeometry(.004,.30,.004),metal);line.position.set(-.2+i*.08,0,.03);solar.add(line);
    }
    for(let i=1;i<4;i++) {
        const line=new THREE.Mesh(new THREE.BoxGeometry(.4,.003,.004),metal);line.position.set(0,-.15+i*.075,.03);solar.add(line);
    }
    part(new THREE.BoxGeometry(.16,.19,.12),shield,.12,.65,.02);
    const normal=new THREE.Vector3(.45,.86,-.18).normalize();
    surface(normal,group.position);
    return group;
}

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
        vec3 col=mix(vec3(.51,.61,.66),vec3(.87,.90,.90),cloud);col=mix(col,vec3(.98,.98,.94),sun*.62);
        gl_FragColor=vec4(col,1.);}`
    });
    const mesh=new THREE.Mesh(geometry,material);mesh.renderOrder=-100;return mesh;
}

export function makeEcosystem() {
    const scene=new THREE.Scene();
    scene.fog=new THREE.FogExp2("#c6d0d1",.025);
    const background=sky();scene.add(background);
    scene.add(new THREE.HemisphereLight("#e7f1f7","#6e6f42",2.0));
    const sun=new THREE.DirectionalLight("#fff3d0",3.5);sun.position.set(-5,8,6);scene.add(sun);
    const fill=new THREE.DirectionalLight("#d7e6f5",1.0);fill.position.set(4,2,-5);scene.add(fill);
    const main=island(108,3100,110,29);
    main.name="Island";main.add(sensor());scene.add(main);
    const coords=[[-5.4,2.7,-3.5,.31],[-4.1,-1.3,-2.2,.48],[5.2,.5,-2.7,.37],[4.8,-1.8,1,.28],[1.7,3.3,-10,.22],[-7,0,-14,.45]];
    const satellites=coords.map(([x,y,z,s],i)=>{
        const group=island(42,340,8,71+i*13);group.name="Satellite"+i;
        group.position.set(x,y,z);group.scale.setScalar(s);group.rotation.set(.12*i,i*1.3,.11*i);scene.add(group);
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
