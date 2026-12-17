"use client";

import { useId, useState } from "react";
import { ease, type EditionProps } from "./first-scene-math";
import { AtlasObject } from "./AtlasObject";
import { useSceneSeek } from "./useSceneSeek";

function Cooker({open,uid}:{open:number;uid:string}) {
    return <svg viewBox="0 0 150 170" aria-hidden="true" overflow="visible">
        <defs><linearGradient id={uid+"-body"}><stop stopColor="#b8aa96"/><stop offset=".1" stopColor="#f9f2df"/><stop offset=".44" stopColor="#f2e8d6"/><stop offset=".82" stopColor="#ded2c0"/><stop offset="1" stopColor="#b4a795"/></linearGradient></defs>
        {[-1,1].map((sign,i)=><g key={sign} transform={`translate(${75+sign*3.5} 148) rotate(${sign*open*37})`}>
            <path d={i?"M-3-128Q0-142 5-142H18Q24-141 26-126L33-121V-9Q33 0 26 1H-2Z":"M-36-121Q-34-128-26-128H-24L-20-139Q-18-143-12-143H0Q9-142 10-133L12-124Q18-122 18-115V-8Q18-1 12 0H-30Q-37-1-37-10Z"} fill={`url(#${uid}-body)`} stroke="#c8bda9" strokeWidth="1.25"/>
            <path d={i?"M5-129L8-137H17L19-129Z":"M-16-129L-13-137H-1L1-129Z"} fill="#a19179"/>
            <path d={i?"M0-120Q4-123 12-123H22V-9H0Z":"M-33-118Q-33-123-26-123H9V-9H-33Z"} fill="#f1e9da" stroke="#e4d8c7"/>
            {i===0?<rect x="-13" y="-9" width="10" height="5" rx="1" fill="#373936"/>:
                [5,14,23].map(x=><circle key={x} cx={x} cy="-8" r="4" fill="#e4d8c6" stroke="#a99b86"/>)}
        </g>)}
    </svg>;
}

function Pots({spread,uid}:{spread:number;uid:string}) {
    return <svg viewBox="0 0 185 230" aria-hidden="true" overflow="visible">
        <defs><linearGradient id={uid+"-pot"}><stop stopColor="#b7ae9b"/><stop offset=".16" stopColor="#fff9e6"/><stop offset=".58" stopColor="#f4e9cf"/><stop offset=".9" stopColor="#d8c8a9"/><stop offset="1" stopColor="#ad9c82"/></linearGradient></defs>
        {[0,1,2,3].map(i=>{
            const y=191-i*(7+28*spread);const w=54-i*4;
            return <g key={i} transform={`translate(82 ${y})`}>
                <path d={`M${w-5} -3L${w+32} -22Q${w+40} -24 ${w+40} -18L${w-1} 2Z`} fill={`url(#${uid}-pot)`}/>
                <path d={`M-${w} 0Q-${w-2} 26 -${w-12} 29Q0 40 ${w-12} 29Q${w-3} 25 ${w} 0Z`} fill={`url(#${uid}-pot)`}/><ellipse rx={w} ry="8" fill="#514d44" stroke="#e6daca" strokeWidth="3"/>
            </g>;
        })}
        {[0,1].map(i=><g key={i} transform={`translate(82 ${149-i*(4+12*spread)-spread*95})`}>
            <ellipse rx={53+i*2} ry="8" fill="#a6967e"/><ellipse cy="-3" rx={51+i*2} ry="8" fill={`url(#${uid}-pot)`}/>
            <path d="M-9-7l-2-6q8-5 22 0l-3 6z" fill="#887a63"/>
        </g>)}
    </svg>;
}

export function Four({progress,active}:EditionProps) {
    const frame=progress*209;const uid=useId().replace(/:/g,"");
    const seek=useSceneSeek();
    const [menu,setMenu]=useState<string|null>(null);
    const descent=ease(frame,67,124)*(1-ease(frame,161,198));
    const open=Math.sin(Math.PI*descent);
    const strings=1-ease(frame,63,76)*(1-ease(frame,190,200));
    const spread=(1-ease(frame,16,53))*.95+ease(frame,127,154)*.92;
    const menuItems=["Views","Stack","Hinge","Counter","Lift"];
    function jump(fraction:number){seek(fraction);setMenu(null);}
    return <div className="se-first se-shop">
        <header><b>IRIS</b><nav aria-label="Kitchenware exhibit">{menuItems.map((m,i)=><button key={m} onClick={()=>i===0?setMenu(menu===m?null:m):jump([0,.2,.45,.65,.88][i])}>{m}{!i?" ﹀":""}</button>)}</nav><button aria-label="Find a kitchenware view" onClick={()=>setMenu(menu==="Find"?null:"Find")}>⌕</button></header>
        {menu && <div className="se-shop-menu">{["Pans","Stack","On the counter","Suspended"].map((m,i)=><button key={m} onClick={()=>jump([.12,.23,.68,.95][i])}>{m}</button>)}</div>}
        <div className="se-shop-story">
            <div className="se-shop-sheet" style={{transform:`translateY(${-descent*50}%)`}}>
                <article className="se-shop-hero">
                    <div className="se-shop-sky"><div className="se-shop-stars"/><small>Hose Rhee<br/>Object study</small><b>fold</b></div>
                    <div className="se-shop-yellow"><div><em>04</em><p>Four pans.<br/>Two lids.<br/>One small shelf.</p></div><div className="se-shop-pots"><Pots spread={spread} uid={uid}/><AtlasObject subject="pots" active={active} pose={spread}/></div><button onClick={()=>jump(.68)}>Lower the cooker ↓</button></div>
                </article>
                <article className="se-shop-kitchen">
                    <div style={{opacity:ease(descent,.77,.95)}}><strong>Where does the hinge go?</strong><span>I pin the two halves at the base.<br/>Scroll back to see them open.</span></div>
                </article>
            </div>
            <svg className="se-shop-balloons" aria-hidden="true" viewBox="0 0 150 200" preserveAspectRatio="xMidYMax meet" style={{opacity:strings,transform:`translateY(${-130*(1-strings)-descent*45}%)`}}>
                <defs><radialGradient id={uid+"-gold"} cx=".72" cy=".28" r=".85"><stop stopColor="#fff48e"/><stop offset=".22" stopColor="#ffdf23"/><stop offset=".72" stopColor="#f7c503"/><stop offset="1" stopColor="#c99000"/></radialGradient></defs>
                {[[28,20,26],[55,4,29],[77,23,27],[102,5,30],[121,23,26],[74,-4,28]].map(([x,y,r],i)=><g key={i}>
                    <path stroke="#f3e8cb" strokeWidth="1" d={`M${x} ${y+r*1.2}L75 200`}/>
                    <ellipse cx={x} cy={y} rx={r} ry={r*1.27} fill={`url(#${uid}-gold)`}/><path fill="#dbac04" d={`M${x} ${y+r*1.2}l-2 5h5z`}/>
                </g>)}
            </svg>
            <div className="se-shop-cooker" style={{left:`${57.6-descent*8.7}%`,top:`${54+descent*1.4}%`,transform:`translate(-50%,-50%) scale(${1-descent*.42}) rotate(${-6*open}deg)`}}><Cooker open={open} uid={uid}/><AtlasObject subject="cooker" active={active} pose={open}/></div>
        </div>
    </div>;
}
