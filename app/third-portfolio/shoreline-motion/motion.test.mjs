import test from 'node:test';
import assert from 'node:assert/strict';
import { sample, smoothStep } from './motion.mjs';
test('every reference frame and subframe has finite, reversible state',()=>{
 for(let i=0;i<=2090;i++){ const p=i/2090, a=sample(p); assert.deepEqual(a,sample(p)); for(const c of a.cards) assert.ok(Object.values(c).every(Number.isFinite)); assert.ok(Object.values(a).filter(x=>typeof x==='number').every(Number.isFinite)); }
 assert.deepEqual(sample(-3),sample(0)); assert.deepEqual(sample(3),sample(1));
});
test('cards rise and spread, then the cloud and lens transition replaces them',()=>{
 assert.ok(sample(74/209).cards[0].y<sample(48/209).cards[0].y);
 assert.equal(sample(110/209).reorder,1); assert.equal(sample(145/209).panel,1);
 assert.ok(sample(179/209).lens>43); assert.equal(sample(180/209).dark,1);
 assert.equal(sample(1).travel,1);
});
test('scroll damping converges and supports reverse',()=>{
 let a=0; for(let i=0;i<120;i++)a=smoothStep(a,1,16);assert.equal(a,1);
 for(let i=0;i<120;i++)a=smoothStep(a,0,16);assert.equal(a,0);
});
