import assert from "node:assert/strict";
import test from "node:test";
import { CARD_WIDTH, CARD_HEIGHT, COLS, ROWS, DURATION, FPS, REVEALS, SELECTED, SLICE_COUNT, detailQuad, isVisible, quadMatrix, sceneAt, selectionAt, sliceProgress, tileQuad } from "./gallery-motion.ts";

function cross(a,b,c) {
    return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
}
function verifyQuad(q,w,h) {
    assert.ok(q.every((p,i)=>cross(p,q[(i+1)%4],q[(i+2)%4])>0),"convex and consistently wound");
    const m=quadMatrix(q,w,h).slice(9,-1).split(",").map(Number);
    assert.equal(m.length,16);
    assert.ok(m.every(Number.isFinite));
    let error=0;
    [[0,0],[CARD_WIDTH,0],[CARD_WIDTH,CARD_HEIGHT],[0,CARD_HEIGHT]].forEach(([x,y],i)=>{
        const denominator=m[3]*x+m[7]*y+m[15];
        assert.ok(denominator>0,"positive homogeneous denominator");
        error=Math.max(error,Math.hypot((m[0]*x+m[4]*y+m[12])/denominator-q[i][0]*w,(m[1]*x+m[5]*y+m[13])/denominator-q[i][1]*h));
    });
    assert.ok(error<.01,`corner projection error: ${error}`);
    return error;
}
test("all 210 source-clock samples keep visible tiles and detail quads finite",()=>{
    let count=0,maxError=0;
    for(let frame=0;frame<DURATION*FPS;frame++){
        const time=frame/FPS;
        for(let col=0;col<COLS;col++)for(let row=0;row<ROWS;row++){
            const q=tileQuad(col,row,time);
            if(isVisible(q)){maxError=Math.max(maxError,verifyQuad(q,720,406));count++;}
        }
        for(const [w,h] of [[720,406],[390,844],[1920,1080]]){
            maxError=Math.max(maxError,verifyQuad(detailQuad(time,w/h<.95),w,h));count++;
        }
    }
    assert.equal(count,12814);
    console.log(`Checked ${count} quads; largest corner error ${maxError.toFixed(6)} px`);
});
test("the selected slot and extracted card agree at launch",()=>{
    assert.deepEqual(detailQuad(3.98),tileQuad(SELECTED.col,SELECTED.row,3.98));
    assert.equal(sceneAt(3.98).pull,0);
    assert.equal(sceneAt(4.18).pull,1);
    assert.deepEqual(detailQuad(4.18),detailQuad(7));
    assert.notDeepEqual(detailQuad(7,true),detailQuad(7,false));
});
test("all five destinations and ten staggered strips settle before the next cue",()=>{
    for(let index=0;index<REVEALS.length;index++){
        assert.equal(selectionAt(REVEALS[index]),index);
        const end=REVEALS[index+1]??DURATION;
        for(let strip=0;strip<SLICE_COUNT;strip++){
            assert.equal(sliceProgress(end-.001,index,strip),1);
            if(index>0)assert.equal(sliceProgress(REVEALS[index]-.001,index,strip),0);
            let previous=0;
            for(let time=REVEALS[index];time<end;time+=.01){const value=sliceProgress(time,index,strip);assert.ok(value>=previous&&value<=1);previous=value;}
        }
    }
});
test("scene state is bounded and the final composition remains stable",()=>{
    for(let f=0;f<=DURATION*FPS;f++){
        const state=sceneAt(f/FPS);
        for(const name of ["pull","floor","figure","wallShade","captionOne","captionTwo","captionThree","details"]) assert.ok(state[name]>=0&&state[name]<=1,name);
    }
    assert.equal(sceneAt(-2).time,0);
    assert.equal(sceneAt(20).time,DURATION);
    assert.equal(sceneAt(7).index,4);
    assert.deepEqual(sceneAt(7),sceneAt(8));
});
