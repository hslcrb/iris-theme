"use client";

import { useId, useState } from "react";
import { useSceneSeek } from "./useSceneSeek";
import "./first-scenes.css";

export { Two } from "./PrintedGarden";
export { Three } from "./PixelField";
export { Four } from "./Counterweight";

import { ease, type EditionProps } from "./first-scene-math";

const projectPrints = [
    "/third-portfolio/projects/github/placeholders/playtheclipse.svg",
    "/third-portfolio/projects/github/placeholders/wayglass.svg",
    "/third-portfolio/projects/github/placeholders/theswitcher.svg",
    "/third-portfolio/projects/github/placeholders/jsonote.svg",
    "/third-portfolio/projects/github/placeholders/hanbom-data.svg",
    "/third-portfolio/projects/github/placeholders/reisian.svg",
    "/third-portfolio/projects/github/placeholders/labelstudio.svg",
    "/images/portfolio/hetras-desktop.webp",
    "/images/portfolio/sejong-home.webp",
    "/images/portfolio/sejong-programs.webp",
];
const projectPhoto = (i: number) => projectPrints[i % projectPrints.length];
const awards = [
    ["PlayTheClipse", "Java / WASM", "Browser workbench"], ["Wayglass", "Rust", "Web archive"],
    ["The Switcher", "TypeScript", "Local font tools"], ["JSONote", "Next.js", "File-based notes"],
    ["HANBOM DATA", "REST / MCP", "Education data"], ["Reisian", "Visual tools", "Site editor"],
    ["LabelStudio", "Design tools", "FIG documents"], ["Hetras", "Figma", "Interface study"],
];

export function One({ progress, active }: EditionProps) {
    const frame = progress * 209;
    const seek = useSceneSeek();
    const filterId = useId().replace(/:/g, "");
    const [menu, setMenu] = useState(false);
    const [angle, setAngle] = useState(0);
    const [drag, setDrag] = useState<{ x: number; start: number } | null>(null);
    const [preview, setPreview] = useState<number | null>(null);
    const [row, setRow] = useState<number | null>(null);
    const firstLift = ease(frame, 81, 92);
    const secondLift = ease(frame, 161, 173);
    const visibility = ease(frame, 16, 34);
    const letterDistortion = (1 - ease(frame, 23, 41)) * 18;
    const ring = ease(frame, 43, 65);
    const showTable = frame >= 166;
    const rotation = angle + ease(frame, 113, 158) * 2.6;
    const highlighted = row ?? Math.max(0, Math.min(4, Math.floor((frame - 181) / 7)));
    return <div className="se-first se-studio" aria-label="Rheehose project studio">
        <svg className="se-ink-filter" aria-hidden="true"><defs><filter id={filterId} x="-25%" y="-30%" width="150%" height="165%">
            <feTurbulence type="fractalNoise" baseFrequency=".021 .06" numOctaves="2" seed="6" result="grain"/>
            <feDisplacementMap in="SourceGraphic" in2="grain" scale={letterDistortion} xChannelSelector="R" yChannelSelector="G"/>
            <feGaussianBlur stdDeviation={(1 - ease(frame, 22, 38)) * 2}/>
        </filter></defs></svg>
        <div className="se-studio-stamp" aria-hidden="true"><b>rhee</b><b>hose</b></div>
        {frame < 33 && <button className="se-studio-enter" style={{opacity:1-ease(frame,16,33)}} onClick={()=>seek(.24)}>Scroll ↓</button>}
        <div className="se-studio-page" aria-hidden={frame > 90} style={{transform:`translateY(${-firstLift * 106}%)`,opacity:1-firstLift}}>
            <svg className="se-studio-ink" viewBox="0 0 480 350" role="img" aria-label="Ink mask revealing a landscape" style={{opacity:ring,transform:`rotate(${(frame-55)*.18}deg) scale(${.65+ring*.35})`}}>
                <defs><mask id={filterId+"-ring"}>
                    <path fill="white" fillRule="evenodd" d="M49 177C64 146 86 120 120 99C162 76 186 33 235 24C286 19 346 29 373 53C404 79 422 111 439 156C457 196 435 238 419 265C399 296 355 326 306 336C249 353 192 333 142 318C104 306 86 283 57 266C33 251 50 233 39 211C21 197 35 181 49 177ZM233 127C210 138 192 153 197 177C211 197 207 211 191 227C174 247 197 265 224 269C254 272 284 253 293 234C308 211 331 208 348 184C368 154 360 117 326 102C295 89 258 112 233 127Z"/>
                </mask></defs>
                <g mask={`url(#${filterId}-ring)`}><rect width="480" height="350" fill="#181819"/>
                    <image href={projectPhoto(3)} x="0" y="15" width="210" height="90" preserveAspectRatio="xMidYMid slice" opacity=".65"/>
                    <image href={projectPhoto(7)} x="220" y="110" width="235" height="139" preserveAspectRatio="xMidYMid slice"/>
                </g>
            </svg>
            <div className="se-studio-name" style={{opacity:visibility,filter:`url(#${filterId})`}}>Rheehose</div>
            <aside className="se-studio-pillar" style={{opacity:ease(frame,27,43)}}>
                <small>From Figma<br/>to the web</small>
                <div><small>Designer &amp;<br/>Developer</small><strong>Make.<br/>Look.<br/>Refine.</strong></div>
                <small className="se-studio-avail">Work in<br/>progress</small>
            </aside>
        </div>
        <div inert={!active || frame < 88 || frame > 166} className="se-studio-page se-studio-work" style={{transform:`translateY(${(1-firstLift)*100-secondLift*108}%)`,opacity:firstLift*(1-secondLift)}}
            onPointerDown={event=>{if ((event.target as Element).closest("button")) return; setDrag({x:event.clientX,start:angle});event.currentTarget.setPointerCapture(event.pointerId);}}
            onPointerMove={event=>{if (drag) setAngle(drag.start+(event.clientX-drag.x)/105);}}
            onPointerUp={()=>setDrag(null)} onPointerCancel={()=>setDrag(null)}>
            <span className="se-work-years">Portfolio</span><strong>Work</strong>
            {Array.from({length:16},(_,i)=>{
                const theta = (i / 16) * Math.PI * 2 + rotation;
                const depth = Math.cos(theta);
                const y = Math.sin(theta * 2 + .8) * 12 + Math.sin(i*9.4) * 8;
                return <button key={i} onClick={()=>setPreview(i)} aria-label={`Open work print ${i+1}`} className="se-work-print" style={{
                    left:`${50+Math.sin(theta)*22}%`,top:`${50+y}%`,width:`${4.8+depth*1.8}cqw`,zIndex:depth>0?3:1,
                    opacity:.48+(depth+1)*.23,transform:`translate(-50%,-50%) perspective(170px) rotateY(${Math.sin(theta)*55}deg) rotate(${Math.sin(theta+.8)*11}deg)`,
                    backgroundImage:`url("${projectPhoto(i)}")`,
                }}/>;
            })}
            <small className="se-studio-caption">Drag to spin<br/>Click to open</small>
        </div>
        <div className="se-studio-page se-studio-awards" inert={!active || !showTable} style={{transform:`translateY(${(1-secondLift)*100}%)`,opacity:secondLift}}>
            <strong>Works<br/><span>&amp; Records</span></strong>
            <div className="se-studio-list" onPointerLeave={()=>setRow(null)}>
                <div className="se-studio-row se-studio-labels"><span>No.</span><span>Project</span><span>Tools</span><span>What it does</span><span>Type</span></div>
                {awards.map(([name,issuer,award],i)=><button key={i} className={`se-studio-row ${i===highlighted?"se-studio-highlight":""}`} onFocus={()=>setRow(i)} onPointerEnter={()=>setRow(i)} onClick={()=>setPreview(i)}>
                    <span>{String(i+1).padStart(2,"0")}</span><span>{name}</span><span>{issuer}</span><span>{award}</span><span>{i===7?"Study":"Tool"}</span>
                </button>)}
            </div>
            <div aria-hidden="true" className="se-award-card" style={{left:`${49+highlighted*1.4}%`,top:`${25+highlighted*3}%`,opacity:ease(frame,174,181)}}>
                <b>{awards[highlighted][0]}</b><div style={{backgroundImage:`url("${projectPhoto(highlighted)}")`}}/><small>From the project archive</small>
            </div>
        </div>
        <svg className="se-studio-sign" aria-hidden="true" viewBox="0 0 30 30"><path fill="currentColor" d="M4 4q6-5 13 1q13-3 11 6q-1 5-7 8q4 9-4 8q-4-2-5-6q-7 1-10-5q-2-7 2-12z"/><circle cx="22" cy="9" r="2" fill="#111"/></svg>
        <button className="se-studio-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu}>Menu</button>
        {menu && <nav className="se-studio-nav" aria-label="Studio scenes">{["Intro","Work","Records"].map((s,i)=><button key={s} onClick={()=>{seek([.24,.57,.92][i]);setMenu(false);}}>{s}</button>)}<a href="#chapters" onClick={()=>setMenu(false)}>All 14 scenes ↘</a></nav>}
        {preview!==null && <button className="se-studio-preview" aria-label="Close work preview" onClick={()=>setPreview(null)} onKeyDown={e=>{if(e.key==="Escape")setPreview(null);}}><span style={{backgroundImage:`url("${projectPhoto(preview)}")`}}/><b>Close ×</b></button>}
    </div>;
}
