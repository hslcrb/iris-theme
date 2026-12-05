import test from "node:test";
import assert from "node:assert/strict";
import { ecosystemPose, clamp, smooth } from "./motion.mjs";

test("all 210 observed frame positions have finite, bounded, reversible poses",()=>{
    const frames=Array.from({length:210},(_,i)=>ecosystemPose(i/209));
    for(const pose of frames) {
        for(const key of ["hero","transition","ground","data","approach","end","satellites"]) {
            assert.ok(Number.isFinite(pose[key]) && pose[key]>=0 && pose[key]<=1,key);
        }
        assert.ok([...pose.camera,...pose.target,pose.fov,pose.blur].every(Number.isFinite));
        assert.ok(pose.fov>=43 && pose.fov<=53);
    }
    for(let i=209;i>=0;i--) assert.deepEqual(ecosystemPose(i/209),frames[i]);
});

test("camera advances monotonically and stops at the terrain without overshoot",()=>{
    const frames=Array.from({length:210},(_,i)=>ecosystemPose(i/209));
    for(let i=1;i<frames.length;i++){
        assert.ok(frames[i].camera[2]<=frames[i-1].camera[2]+1e-12);
        assert.ok(frames[i].approach>=frames[i-1].approach-1e-12);
    }
    assert.equal(frames[0].camera[2],10.4);
    assert.ok(Math.abs(frames[209].camera[2]-3.35)<1e-12);
    assert.equal(frames[0].hero,1);
    assert.equal(frames[209].data,1);
});

test("copy and telemetry occupy their intended scroll bands",()=>{
    assert.equal(ecosystemPose(.05).hero,1);
    assert.equal(ecosystemPose(.34).hero,0);
    assert.ok(ecosystemPose(.38).transition>.95);
    assert.equal(ecosystemPose(.57).transition,0);
    assert.equal(ecosystemPose(.60).ground,1);
    assert.equal(ecosystemPose(.58).data,0);
    assert.equal(ecosystemPose(.8).ground,0);
    assert.equal(ecosystemPose(.8).data,1);
    assert.equal(clamp(-.2),0);assert.equal(clamp(2),1);
    assert.equal(smooth(.3,.5,.2),0);assert.equal(smooth(.3,.5,.8),1);
});

import { readFileSync } from "node:fs";

test("the published Blender GLB contains all scene groups and packed textures",()=>{
    const assets=new URL("../../../public/third-portfolio/levitating-ecosystem/",import.meta.url);
    const manifest=JSON.parse(readFileSync(new URL("scene.json",assets),"utf8"));
    assert.equal(manifest.authoring,"Blender");
    assert.equal(manifest.model,"ecosystem.glb");
    const b=readFileSync(new URL(manifest.model,assets));
    assert.equal(b.toString("ascii",0,4),"glTF");
    assert.equal(b.readUInt32LE(4),2);
    assert.equal(b.readUInt32LE(8),b.length);
    assert.ok(b.length<25*1024*1024,"Worker asset size limit");
    assert.equal(b.readUInt32LE(16),0x4e4f534a);
    const document=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString("utf8"));
    assert.match(document.asset.generator,/Blender/i);
    const nodes=new Map(document.nodes.map(n=>[n.name,n]));
    for(const name of ["Island","Field sensor",...Array.from({length:6},(_,i)=>"Satellite"+i)]){
        assert.ok(nodes.has(name),name);
        assert.ok(nodes.get(name).children?.length,name+" must contain authored geometry");
    }
    assert.ok(document.meshes.length>=42);
    assert.ok(document.images.length>=2);
    assert.ok(document.images.every(i=>Number.isInteger(i.bufferView)&&!i.uri));
    assert.ok(document.buffers.every(i=>!i.uri));
    assert.ok(document.materials.some(m=>m.normalTexture&&m.pbrMetallicRoughness?.baseColorTexture));
    assert.ok(readFileSync(new URL("../../../docs/artwork/levitating-ecosystem/scene.blend",import.meta.url)).length>1000);
});
