"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { places, cardTitles, photoBackground, type Place } from "./gallery-data";
import { CARD_WIDTH, COLS, ROWS, DURATION, REVEALS, SELECTED, SLICE_COUNT, clamp, detailQuad, isVisible, quadMatrix, sceneAt, sliceProgress, tileQuad } from "./gallery-motion";
import styles from "./CoastalGallery.module.css";

const tiles = Array.from({ length: COLS*ROWS }, (_, i) => {
    const col = Math.floor(i/ROWS), row = i%ROWS;
    const selected = col===SELECTED.col && row===SELECTED.row;
    return { col, row, selected, place: places[selected?0:(col*3+row*2)%places.length], variant: selected?0:(col+row*3)%5 };
});
const strips = Array.from({ length: SLICE_COUNT }, (_,i)=>i);

function CardFace({ place, variant = 0, large = false }: { place: Place; variant?: number; large?: boolean }) {
    const title = variant===2 ? cardTitles[(places.indexOf(place)+variant)%cardTitles.length] : place.title;
    return (
        <div className={styles.face} data-variant={variant}>
            <div className={styles.photo} style={{ backgroundImage: photoBackground(place, large) }} />
            <div className={styles.paperInk}>
                <span className={styles.cardKicker}>THE COASTAL COLLECTION</span>
                <strong>{title}</strong>
                <span>{place.country} · A collection of places</span>
                {variant===1||variant===2||variant===4 ? <i>DISCOVER MORE</i> : null}
            </div>
            <span className={styles.cardNumber}>IRIS / {String(places.indexOf(place)+1).padStart(2,"0")}</span>
        </div>
    );
}

function Visitor() {
    return <svg viewBox="0 0 110 290" preserveAspectRatio="xMidYMax meet" aria-hidden="true" className={styles.visitorArt}>
        <defs>
            <linearGradient id="gallery-coat" x1="0" x2="1" y1="0" y2=".25"><stop stopColor="#50473e"/><stop offset=".48" stopColor="#a29583"/><stop offset="1" stopColor="#54483f"/></linearGradient>
            <linearGradient id="gallery-hair" x1="0" x2="1" y1="0" y2=".6"><stop stopColor="#29201b"/><stop offset=".65" stopColor="#49352b"/><stop offset="1" stopColor="#6b4c39"/></linearGradient>
        </defs>
        <path fill="#4d4138" d="M36 218 52 217 52 279 45 287 32 285 34 272Z M58 217 74 218 75 273 83 283 70 288 61 279Z"/>
        <path fill="url(#gallery-coat)" d="M37 67Q54 54 73 69L87 118 80 153 82 232Q55 242 27 232L31 154 22 119Z"/>
        <path fill="#74675b" d="M27 79Q17 87 13 112L8 167 16 179 24 171 31 113Z M76 77Q89 89 93 116L102 169 94 181 85 173 81 117Z"/>
        <path fill="#b3957d" d="M8 166 16 164 18 179 13 187 7 181Z M94 165 102 166 104 181 98 188 92 180Z"/>
        <path fill="url(#gallery-hair)" d="M35 23Q38 1 56 2 75 3 79 27L87 83Q83 111 66 118L53 106 34 116Q20 90 27 55Z"/>
        <path fill="none" stroke="#b78e67" strokeOpacity=".28" strokeWidth="2" d="M44 13Q32 59 42 103M63 12Q81 54 69 103M33 153Q55 160 80 151"/>
    </svg>;
}

export default function CoastalGallery() {
    const stage = useRef<HTMLElement>(null);
    const wall = useRef<HTMLDivElement>(null);
    const tileNodes = useRef<Array<HTMLDivElement|null>>([]);
    const focusCard = useRef<HTMLDivElement>(null);
    const sliceNodes = useRef<Array<HTMLDivElement|null>>([]);
    const floor = useRef<HTMLDivElement>(null);
    const visitor = useRef<HTMLDivElement>(null);
    const copy = useRef<HTMLDivElement>(null);
    const detail = useRef<HTMLDivElement>(null);
    const clock = useRef(0);
    const playingRef = useRef(true);
    const indexRef = useRef(0);
    const [index,setIndex] = useState(0);
    const [playing,setPlaying] = useState(true);
    const [menu,setMenu] = useState(false);
    const [finished,setFinished] = useState(false);
    const slider = useRef<HTMLInputElement>(null);
    const menuTrigger = useRef<HTMLButtonElement>(null);
    const menuPanel = useRef<HTMLElement>(null);
    const pullTarget = useRef<HTMLButtonElement>(null);

    const paint = useCallback((time: number) => {
        const el = stage.current;
        if (!el) return;
        const w = el.clientWidth, h=el.clientHeight;
        if (!w||!h) return;
        const scene=sceneAt(time);
        if (indexRef.current!==scene.index) {
            indexRef.current=scene.index;
            setIndex(scene.index);
        }
        if (wall.current) wall.current.style.filter = "brightness("+scene.wallShade+")";
        tiles.forEach((tile,i)=>{
            const node=tileNodes.current[i];
            if(!node) return;
            const q=tileQuad(tile.col,tile.row,time);
            const visible=isVisible(q)&&!(tile.selected&&time>=3.78);
            node.style.visibility=visible?"visible":"hidden";
            if(visible) node.style.transform=quadMatrix(q,w,h);
        });
        if(floor.current) {
            floor.current.style.opacity=String(scene.floor);
            floor.current.style.setProperty("--pool-y",scene.floorY*100+"%");
        }
        if(visitor.current) {
            visitor.current.style.opacity=String(scene.figure);
            visitor.current.style.left=scene.figureX*100+"%";
            visitor.current.style.top=scene.figureY*100+"%";
            visitor.current.style.height=scene.figureHeight*100+"%";
            visitor.current.style.transform="translate(-50%,-100%) rotate("+scene.figureAngle+"deg)";
        }
        if(focusCard.current) {
            focusCard.current.style.visibility=time>=3.98?"visible":"hidden";
            const spin=180*Math.max(0,1-Math.max(0,time-4.03)/.14);
            focusCard.current.style.setProperty("--pull-turn",spin+"deg");
            focusCard.current.style.transform=quadMatrix(detailQuad(time,w/h<.95),w,h);
        }
        strips.forEach((i)=>{
            const node=sliceNodes.current[i];
            if(!node) return;
            const progress=sliceProgress(time,scene.index,i);
            node.style.setProperty("--flip", progress*180+"deg");
            node.style.setProperty("--seam",String(Math.sin(progress*Math.PI)*.8));
        });
        if(copy.current) {
            copy.current.style.setProperty("--caption-1",String(scene.captionOne));
            copy.current.style.setProperty("--caption-2",String(scene.captionTwo));
            copy.current.style.setProperty("--caption-3",String(scene.captionThree));
        }
        if(detail.current) {
            detail.current.style.opacity=String(scene.details);
            detail.current.style.visibility=scene.details>.05?"visible":"hidden";
        }
        if(pullTarget.current) {
            pullTarget.current.style.visibility=time>=2.8&&time<3.78?"visible":"hidden";
            pullTarget.current.style.transform=quadMatrix(tileQuad(SELECTED.col,SELECTED.row,time),w,h);
        }
        if(slider.current) slider.current.value=String(time);
    },[]);

    const pause = useCallback(() => { playingRef.current=false; setPlaying(false); },[]);
    const seek = useCallback((value: number) => {
        pause();
        clock.current=clamp(value,0,DURATION);
        setFinished(clock.current>=DURATION);
        paint(clock.current);
    },[paint,pause]);
    const choose = useCallback((next: number) => {
        setMenu(false);
        if (menuPanel.current?.contains(document.activeElement)) menuTrigger.current?.focus();
        const i=(next+places.length)%places.length;
        seek(i===0?4.32:REVEALS[i]+.38);
    },[seek]);
    const toggle = useCallback(() => {
        if(playingRef.current){pause();return;}
        setMenu(false);
        if(clock.current>=DURATION){clock.current=0;setFinished(false);paint(0);}
        setPlaying(true);playingRef.current=true;
    },[paint,pause]);

    useEffect(()=>{
        const media=window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame=0, last=0;
        const step=(now:number)=>{
            if(document.hidden){last=now;frame=requestAnimationFrame(step);return;}
            if(playingRef.current&&last) {
                clock.current=clamp(clock.current+Math.min(.06,(now-last)/1000),0,DURATION);
                paint(clock.current);
                if(clock.current===DURATION){playingRef.current=false;setPlaying(false);setFinished(true);}
            }
            last=now;
            frame=requestAnimationFrame(step);
        };
        const reduce=()=>{if(media.matches)seek(4.32);};
        reduce();
        paint(clock.current);
        const resize=()=>paint(clock.current);
        const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(resize):null;
        if(stage.current)observer?.observe(stage.current);
        window.addEventListener("resize",resize);
        media.addEventListener("change",reduce);
        frame=requestAnimationFrame(step);
        return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener("resize",resize);media.removeEventListener("change",reduce);};
    },[paint,seek]);

    useEffect(()=>{
        const onKey=(event:KeyboardEvent)=>{
            if(event.key==="Escape"&&menuPanel.current){setMenu(false);menuTrigger.current?.focus();return;}
            const target=event.target;
            if(target instanceof HTMLElement && target.closest("button,a,input"))return;
            if(event.key==="ArrowRight"){event.preventDefault();choose(indexRef.current+1);}
            if(event.key==="ArrowLeft"){event.preventDefault();choose(indexRef.current-1);}
            if(event.code==="Space"){event.preventDefault();toggle();}
        };
        window.addEventListener("keydown",onKey);
        return()=>window.removeEventListener("keydown",onKey);
    },[choose,toggle]);

    useEffect(()=>{if(menu)menuPanel.current?.querySelector("button")?.focus();},[menu]);

    const place=places[index], previous=places[Math.max(0,index-1)];
    return (
        <main ref={stage} className={styles.stage} aria-label="IRIS coastal photographic gallery">
            <div ref={floor} className={styles.floor} aria-hidden="true"/>
            <div ref={wall} className={styles.wall} aria-hidden="true">
                {tiles.map((tile,i)=><div key={i} ref={node=>{tileNodes.current[i]=node;}} className={styles.tile}><CardFace place={tile.place} variant={tile.variant}/></div>)}
            </div>
            <div className={styles.vignette} aria-hidden="true"/>
            <div className={styles.visitor} ref={visitor} aria-hidden="true"><span className={styles.shadow}/><Visitor/></div>
            <div ref={copy} className={styles.copy} aria-hidden="true">
                <div className={styles.captionOne}><h2>Every card is a place.</h2><p>Somewhere the light stays a little longer.</p></div>
                <div className={styles.captionTwo}><h2>Each one is hand<br/>picked.</h2></div>
                <div className={styles.captionThree}><h2>Pull one off the wall.</h2><p>Look closer. Take the long way home.</p></div>
            </div>
            <button ref={pullTarget} className={styles.pullTarget} type="button" onClick={()=>seek(4.32)} aria-label="Pull the Amalfi card off the wall" title="Pull this card off the wall"/>
            <div ref={focusCard} className={styles.focusCard} aria-hidden="true">
                <div className={styles.pullRotor}>
                <div className={styles.pullBack}/>
                <div className={styles.pullFace}>
                <CardFace place={place} large/>
                {strips.map(i=><div key={i} ref={node=>{sliceNodes.current[i]=node;}} className={styles.slice} style={{left:(i/SLICE_COUNT*100)+"%",width:(100/SLICE_COUNT+.15)+"%"}}>
                    <div className={styles.sliceRotor}>
                        <div className={styles.front}><div className={styles.sliceImage} style={{left:-i*CARD_WIDTH/SLICE_COUNT}}><CardFace place={previous} large/></div></div>
                        <div className={styles.back}><div className={styles.sliceImage} style={{left:-i*CARD_WIDTH/SLICE_COUNT}}><CardFace place={place} large/></div></div>
                    </div>
                </div>)}
                </div>
                </div>
            </div>
            <header className={styles.header}>
                <Link className={styles.mark} href="/third-portfolio/ko/" prefetch={false}>IRIS &amp; Coast</Link>
                <nav aria-label="Gallery controls">
                    <button ref={menuTrigger} type="button" aria-expanded={menu} aria-controls={menu?"gallery-index":undefined} onClick={()=>{pause();setMenu(v=>!v);}}>Index</button>
                    <span className={styles.rule}/>
                    <button type="button" onClick={toggle}>{playing?"Pause":finished?"Replay":"Play"}</button>
                </nav>
            </header>
            <div ref={detail} className={styles.detail}>
                <div className={styles.counter}>0{index+1} / 0{places.length}</div>
                <h1>{place.title}</h1>
                <p className={styles.country}>{place.country}</p>
                <p className={styles.description}>{place.line}</p>
                <div className={styles.detailActions}>
                    <button type="button" onClick={()=>choose(index-1)} aria-label="Previous place">←</button>
                    <button type="button" onClick={()=>choose(index+1)} aria-label="Next place">→</button>
                    <a href={place.source} target="_blank" rel="noreferrer">Photo by {place.artist} ↗</a>
                </div>
            </div>
            {menu&&<nav ref={menuPanel} id="gallery-index" className={styles.index} aria-label="Places">
                {places.map((p,i)=><button type="button" key={p.title} onClick={()=>choose(i)} aria-current={i===index?"true":undefined}><span>0{i+1}</span>{p.title}<small>{p.country}</small></button>)}
                <button type="button" onClick={()=>{setMenu(false);menuTrigger.current?.focus();}}>Close</button>
            </nav>}
            <div className={styles.transport}><label htmlFor="gallery-clock">Sequence</label><input ref={slider} id="gallery-clock" type="range" min="0" max={DURATION} step="0.01" defaultValue="0" onChange={e=>seek(Number(e.target.value))}/><span>07s</span></div>
            <noscript><div className={styles.noScript}><h1>Coastal Gallery</h1>{places.map(p=><p key={p.title}><a href={p.source}>{p.title} · {p.artist}</a></p>)}</div></noscript>
        </main>
    );
}
