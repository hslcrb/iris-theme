import test from "node:test";
import assert from "node:assert/strict";
import { clamp,pointerTarget,damp,revealProgress } from "./stage-motion.mjs";
test("pointer is centered, bounded and finite",()=>{
    const rect={left:10,top:20,width:100,height:200};
    assert.deepEqual(pointerTarget(60,120,rect),[0,0]);
    assert.deepEqual(pointerTarget(-100,500,rect),[-1,1]);
    assert.ok(pointerTarget(0,0,{left:0,top:0,width:0,height:0}).every(Number.isFinite));
});
test("damping approaches target without overshoot and caps long intervals",()=>{
    assert.equal(damp(0,1,0),0);
    assert.ok(damp(0,1,1/60)>0&&damp(0,1,1/60)<1);
    assert.equal(damp(0,1,1),damp(0,1,.05));
    assert.ok(damp(0,1,1/30)>damp(0,1,1/60));
});
test("reveal starts outside viewport and completes before the center",()=>{
    assert.equal(revealProgress(1000,1000),0);
    assert.equal(revealProgress(500,1000),1);
    assert.ok(Math.abs(revealProgress(805,1000)-.5)<1e-9);
    assert.equal(clamp(2,0,1),1);
});
