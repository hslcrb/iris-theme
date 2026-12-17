"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useSceneSeek } from "./useSceneSeek";
import "./first-scenes.css";

export { Two } from "./PrintedGarden";
export { Three } from "./PixelField";
export { Four } from "./Counterweight";

import { ease, type EditionProps } from "./first-scene-math";

import { atlasWorks, type Print } from "./atlas-works";

const prints = atlasWorks.flatMap((work, index) =>
    work.pair.map((print, side) => ({ print, index, side })),
);

function Artwork({ print }: { print: Print }) {
    return <span aria-hidden="true" className="se-print-image" style={{
        backgroundColor: print.paper,
        backgroundImage: print.src ? `url("${print.src}")` : undefined,
    }}>{print.type && <b>{print.type}</b>}</span>;
}

type Selection = { index: number; side: number };

function WorkPreview({ selection, close }: { selection: Selection; close: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [side, setSide] = useState(selection.side);
    const work = atlasWorks[selection.index];
    const print = work.pair[side];
    const heading = useId();

    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    return <dialog ref={dialog} className="se-studio-preview" aria-labelledby={heading} onClose={close}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button className="se-preview-close" onClick={() => dialog.current?.close()}>Close ×</button>
        <figure>
            <Artwork print={print}/>
            <figcaption aria-live="polite">{print.caption}</figcaption>
            <div className="se-preview-switch" role="group" aria-label="Project prints">
                {work.pair.map((item, i) => <button key={item.caption} aria-pressed={i === side}
                    aria-label={item.caption} onClick={() => setSide(i)}>0{i + 1}</button>)}
            </div>
        </figure>
        <div className="se-preview-story">
            <h3 id={heading}>{work.name}</h3>
            <p>{work.note}</p>
            <a target="_blank" rel="noopener noreferrer" href={work.href}>{work.action} ↗</a>
        </div>
    </dialog>;
}

export function One({ progress, active }: EditionProps) {
    const frame = progress * 209;
    const seek = useSceneSeek();
    const filterId = useId().replace(/:/g, "");
    const menuButton = useRef<HTMLButtonElement>(null);
    const [menu, setMenu] = useState(false);
    const [angle, setAngle] = useState(0);
    const [drag, setDrag] = useState<{ x: number; start: number } | null>(null);
    const [preview, setPreview] = useState<Selection | null>(null);
    const [row, setRow] = useState<number | null>(null);
    const firstLift = ease(frame, 81, 92);
    const secondLift = ease(frame, 161, 173);
    const visibility = .85 + .15 * ease(frame, 16, 34);
    const letterDistortion = 15 * ease(frame, 0, 21) * (1 - ease(frame, 23, 41));
    const ring = ease(frame, 43, 65);
    const showTable = frame >= 166;
    const rotation = angle + ease(frame, 113, 158) * 2.6;
    const highlighted = row ?? Math.min(atlasWorks.length - 1, Math.floor(ease(frame, 174, 209) * atlasWorks.length));
    const featured = atlasWorks[highlighted];
    return <div className="se-first se-studio" role="group" lang="en" aria-label="Hose Rhee’s studio"
        onKeyDown={event => {
            if (menu && event.key === "Escape") {
                setMenu(false);
                menuButton.current?.focus();
            }
        }}>
        <svg className="se-ink-filter" aria-hidden="true"><defs><filter id={filterId} x="-25%" y="-30%" width="150%" height="165%">
            <feTurbulence type="fractalNoise" baseFrequency=".021 .06" numOctaves="2" seed="6" result="grain"/>
            <feDisplacementMap in="SourceGraphic" in2="grain" scale={letterDistortion} xChannelSelector="R" yChannelSelector="G"/>
            <feGaussianBlur stdDeviation={letterDistortion / 11}/>
        </filter></defs></svg>
        <div className="se-studio-stamp" aria-hidden="true"><b>hose</b><b>rhee</b></div>
        {frame < 33 && <button className="se-studio-enter" style={{opacity:1-ease(frame,16,33)}} onClick={()=>seek(.32)}>Scroll ↓</button>}
        <div className="se-studio-page" aria-hidden={frame > 90} style={{transform:`translateY(${-firstLift * 106}%)`,opacity:1-firstLift}}>
            <svg className="se-studio-ink" viewBox="0 0 480 350" role="img" aria-label="My photograph of Gwangan Bridge dissolves into ASCII lettering" style={{opacity:.88+.12*ring,transform:`rotate(${(frame-55)*.18}deg) scale(${.82+ring*.18})`}}>
                <defs><mask id={filterId+"-ring"}>
                    <path fill="white" fillRule="evenodd" d="M49 177C64 146 86 120 120 99C162 76 186 33 235 24C286 19 346 29 373 53C404 79 422 111 439 156C457 196 435 238 419 265C399 296 355 326 306 336C249 353 192 333 142 318C104 306 86 283 57 266C33 251 50 233 39 211C21 197 35 181 49 177ZM233 127C210 138 192 153 197 177C211 197 207 211 191 227C174 247 197 265 224 269C254 272 284 253 293 234C308 211 331 208 348 184C368 154 360 117 326 102C295 89 258 112 233 127Z"/>
                </mask></defs>
                <g mask={`url(#${filterId}-ring)`}><rect width="480" height="350" fill="#181819"/>
                    <image href={atlasWorks[0].pair[0].src} width="480" height="350" preserveAspectRatio="xMidYMid slice"/>
                    <image href={atlasWorks[0].pair[1].src} width="480" height="350" preserveAspectRatio="xMidYMid slice" opacity={ring}/>
                </g>
            </svg>
            <div className="se-studio-name" style={{opacity:visibility,filter:letterDistortion ? `url(#${filterId})` : undefined}}>Hose Rhee</div>
            <aside className="se-studio-pillar" style={{opacity:.82+.18*ease(frame,27,43)}}>
                <small>Suwon<br/>South Korea</small>
                <div><small>Designer &amp;<br/>Developer</small><strong>I draw<br/>with<br/>code.</strong></div>
                <small className="se-studio-avail">IRIS<br/>2026</small>
            </aside>
        </div>
        <div inert={!active || frame < 88 || frame > 166} className="se-studio-page se-studio-work" style={{transform:`translateY(${(1-firstLift)*100-secondLift*108}%)`,opacity:firstLift*(1-secondLift)}}
            onPointerDown={event=>{if ((event.target as Element).closest("button")) return; setDrag({x:event.clientX,start:angle});event.currentTarget.setPointerCapture(event.pointerId);}}
            onPointerMove={event=>{if (drag) setAngle(drag.start+(event.clientX-drag.x)/105);}}
            onPointerUp={()=>setDrag(null)} onPointerCancel={()=>setDrag(null)}>
            <span className="se-work-years">16 prints</span><strong>Work</strong>
            {frame > 55 && prints.map(({print, index, side}, i) => {
                const theta = (i / prints.length) * Math.PI * 2 + rotation;
                const depth = Math.cos(theta);
                const y = Math.sin(theta * 2 + .8) * 12 + Math.sin(i*9.4) * 8;
                return <button key={i} onClick={()=>setPreview({index, side})} aria-haspopup="dialog" aria-label={`${atlasWorks[index].name} · ${print.caption}`} className="se-work-print" style={{
                    left:`${50+Math.sin(theta)*22}%`,top:`${50+y}%`,width:`${4.8+depth*1.8}cqw`,zIndex:depth>0?3:1,
                    opacity:.48+(depth+1)*.23,transform:`translate(-50%,-50%) perspective(170px) rotateY(${Math.sin(theta)*55}deg) rotate(${Math.sin(theta+.8)*11}deg)`,
                }}><Artwork print={print}/></button>;
            })}
            <small className="se-studio-caption">Drag to spin<br/>Click to open</small>
        </div>
        <div className="se-studio-page se-studio-index" inert={!active || !showTable} style={{transform:`translateY(${(1-secondLift)*100}%)`,opacity:secondLift}}>
            <strong>Selected<br/><span>projects</span></strong>
            <div className="se-studio-list" onPointerLeave={()=>setRow(null)} onBlur={()=>setRow(null)}>
                <div className="se-studio-row se-studio-labels">
                    <span>No.</span><span>Project</span><span>Subject</span><span>Medium</span><span>View</span>
                </div>
                {atlasWorks.map(({name, subject, medium}, index) =>
                    <button key={name} className={`se-studio-row ${index === highlighted ? "se-studio-highlight" : ""}`}
                        aria-haspopup="dialog" onFocus={() => setRow(index)} onPointerEnter={() => setRow(index)}
                        onClick={() => setPreview({index, side: 0})}>
                        <span>{String(index+1).padStart(2,"0")}</span><span>{name}</span>
                        <span>{subject}</span><span>{medium}</span><span aria-hidden="true">↗</span>
                    </button>
                )}
            </div>
            {showTable && <div aria-hidden="true" className="se-index-card" style={{top:`${31+highlighted*3}%`,opacity:ease(frame,174,181)}}>
                <b>{featured.name}</b><Artwork print={featured.pair[0]}/><small>{featured.medium}</small>
            </div>}
        </div>
        <svg className="se-studio-sign" aria-hidden="true" viewBox="0 0 30 30"><path fill="currentColor" d="M4 4q6-5 13 1q13-3 11 6q-1 5-7 8q4 9-4 8q-4-2-5-6q-7 1-10-5q-2-7 2-12z"/><circle cx="22" cy="9" r="2" fill="#111"/></svg>
        <button ref={menuButton} className="se-studio-menu" onClick={() => setMenu(!menu)} aria-expanded={menu}>Menu</button>
        {menu && <nav className="se-studio-nav" aria-label="Studio scenes">
            {["Intro", "Work", "Index"].map((label, i) => <button key={label} onClick={() => {
                seek([0, .57, .92][i]);
                setMenu(false);
                menuButton.current?.focus();
            }}>{label}</button>)}
            <a href="#chapters" onClick={() => setMenu(false)}>All 14 scenes ↘</a>
        </nav>}
        {preview && <WorkPreview selection={preview} close={() => setPreview(null)}/>}
    </div>;
}
