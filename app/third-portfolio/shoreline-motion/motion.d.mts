export type CardPose = { x:number; y:number; angle:number; scale:number; z:number; opacity:number };
export type ScenePose = { f:number; cards:CardPose[]; title:number; letters:number; reorder:number; pitch:number; panel:number; top:number; bottom:number; lens:number; dark:number; marquee:number; travel:number };
export function sample(progress:number):ScenePose;
export function smoothStep(current:number,target:number,elapsed:number):number;
