export function clamp(n: number, min: number, max: number): number;
export function pointerTarget(x: number, y: number, rect: {left:number;top:number;width:number;height:number}): [number,number];
export function damp(current: number,target: number,seconds: number,speed?:number): number;
export function revealProgress(top:number,height:number): number;
