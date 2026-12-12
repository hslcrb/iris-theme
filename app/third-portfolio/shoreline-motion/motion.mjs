const clamp = (x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix = (a,b,t)=>a+(b-a)*t;
const ease = (t)=>{t=clamp(t);return t*t*(3-2*t);};
const span = (f,a,b)=>ease((f-a)/(b-a));
function fan(i){const d=i-2.5;return [50+d*16.7,91+Math.abs(d)**2*3.4,d*10.8,1,0];}
function cardPose(f,i){
 const a=fan(i), side=i<3?-1:1, edge=i<3?i:5-i;
 const out=[side<0?8+edge*18:92-edge*18,46+edge*31,side*(23-edge*7),1,18];
 const center=[50+(i-2.5)*8,81+Math.abs(i-2.5)*4,(i-2.5)*5,0.96,46];
 const b=fan(i), entry=span(f,4+i*1.3,21+i*0.6), scatter=span(f,62+i*0.65,77+i*0.5), collapse=span(f,94,101), returnFan=span(f,101,111);
 const first=a.map((v,k)=>mix(v,out[k],scatter));
 const cross=first.map((v,k)=>mix(v,center[k],collapse));
 const final=cross.map((v,k)=>mix(v,b[k],returnFan));
 final[1]+= (1-entry)*65; final[2]+=(1-entry)*(i-2.5)*10;
 return {x:final[0],y:final[1],angle:final[2],scale:final[3],z:final[4],opacity:entry*(1-span(f,142,151))};
}
export function sample(progress){
 const f=clamp(progress)*209;
 return {f, cards:Array.from({length:6},(_,i)=>cardPose(f,i)), title:span(f,8,18)*(1-span(f,59,66)),
 letters:clamp((f-13)/35), reorder:span(f,95,104), pitch:span(f,72,83)*(1-span(f,134,141)), panel:span(f,134,145),
 top:span(f,149,157), bottom:span(f,153,161), lens:Math.exp(mix(0,Math.log(44),span(f,172,179))),
 dark:span(f,176,180), marquee:span(f,184,190), travel:clamp((f-184)/25)};
}
export function smoothStep(current,target,elapsed){return Math.abs(target-current)<0.00012?target:mix(current,target,1-Math.exp(-Math.min(64,Math.max(0,elapsed))/66));}
