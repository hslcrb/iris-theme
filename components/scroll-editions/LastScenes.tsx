"use client";

import { memo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { sample } from "@/app/third-portfolio/shoreline-motion/motion.mjs";
import Camera from "@/app/third-portfolio/shoreline-motion/Camera";
import { Bottle, Fruit, blends } from "./FruitLabel";
import { Sculpture } from "./Sculpture";
import { useSceneSeek } from "./useSceneSeek";
import "./last-scenes.css";

type SceneProps={progress:number;active:boolean};
const clamp=(value:number)=>Math.min(1,Math.max(0,value));
function span(frame:number,start:number,end:number) {
  const t=clamp((frame-start)/(end-start));
  return t*t*(3-2*t);
}
const mix=(from:number,to:number,t:number)=>from+(to-from)*t;
const image=(name:string)=>`url("/images/scroll-editions/studio/${name}.webp")`;
const css=(values:Record<string,string|number>)=>values as CSSProperties;

function ArtistMark() {
  return <svg aria-hidden="true" viewBox="0 0 68 83" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M16 42C8 24 23 19 32 16C24 5 35 1 40 7C43 0 51 5 50 11C58 12 55 19 49 21C60 23 65 36 55 47" fill="currentColor"/>
    <path d="M14 38Q8 31 11 27M53 17Q61 12 63 22M33 9Q29 2 23 7"/>
    <path d="M17 39Q26 31 34 24Q40 34 53 39Q58 48 52 53Q47 64 36 63Q23 62 19 54Q12 53 14 46Q9 41 17 39Z" fill="#f7eee8"/>
    <path d="M25 44v3M45 44v3M33 53q3 2 6 0M30 63v5l4 2 8-2v-5M29 67q-12 3-17 14M44 67q13 4 17 14M24 71l2 9M47 70l-2 10M25 76h20"/>
  </svg>;
}

const ceramics=[
  ["throwing","Hands at the wheel"],["vessel","Stoneware cups"],["pottery","Bud vases"],
  ["shelves","Glazed tableware"],["throwing","Trimming a vessel"],["table","Porcelain cup"],
];
const pinLayout=[[76,1,-9],[80,32,5],[80,63,-4],[77,89,-7],[106,16,7],[105,78,-4]];

export function Ten({progress}:SceneProps) {
  const frame=progress*209, open=span(frame,45,53), pan=span(frame,69,92)*(1-span(frame,179,207));
  const seek=useSceneSeek();
  const [detail,setDetail]=useState<number|null>(null);
  const [move,setMove]=useState<[number,number]>([0,0]);
  const drag=useRef<{x:number;y:number;left:number;top:number}|null>(null);
  const board=useRef<HTMLDivElement>(null);
  const moveBoard=(e:PointerEvent<HTMLDivElement>)=>{
    if(!drag.current||!board.current)return;
    const b=board.current.getBoundingClientRect();
    setMove([Math.max(-32,Math.min(26,drag.current.left+(e.clientX-drag.current.x)/b.width*100)),Math.max(-15,Math.min(15,drag.current.top+(e.clientY-drag.current.y)/b.height*100))]);
  };
  return <div className="le-stage le-clay">
    <div className="le-intromark" style={{opacity:1-open,visibility:open===1?"hidden":"visible"}}>
      <ArtistMark/><strong style={{clipPath:`inset(0 ${100*(1-span(frame,4,25))}% 0 0)`}}>ODETTE VALE</strong><small style={{opacity:span(frame,20,34)}}>CERAMICIST</small>
    </div>
    <div className="le-board" ref={board} inert={open<.9} style={{opacity:open}} onPointerDown={e=>{
      if(e.button!==0||(e.target as Element).closest("button,a")) return;
      drag.current={x:e.clientX,y:e.clientY,left:move[0],top:move[1]};e.currentTarget.setPointerCapture(e.pointerId);
    }} onPointerMove={moveBoard} onPointerUp={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}}>
      <div className="le-gridpaper" style={{backgroundPosition:`${move[0]*3-pan*150}px ${move[1]*3}px`}}/>
      <div className="le-pins" style={{transform:`translate(${move[0]-pan*32}%,${move[1]}%)`}}>
        <div className="le-clay-title">Odette<br/>Vale</div>
        <button type="button" className="le-work" onClick={()=>seek(.72)}>VIEW WORK<small>✣ &nbsp; DRAG TO MOVE</small></button>
        <div className="le-sticky">Thrown, glazed,<br/>fired by me! <i>⟶</i></div>
        {ceramics.map(([pic,label],i)=>{
          const [x,y,angle]=pinLayout[i],stack=span(frame,104,166);
          return <button key={label} type="button" aria-label={label} onClick={()=>setDetail(i)} className="le-polaroid" style={{
            left:(x-(i>3?stack*22:0))+"%",top:(y+(i===4?stack*12:i===5?-stack*15:0))+"%",transform:`translate(-50%,-50%) rotate(${angle}deg)`}}>
            <span style={{backgroundImage:image(pic),backgroundPosition:i===4?"20% 70%":"center"}}/>
          </button>;
        })}
      </div>
    </div>
    <aside className="le-clayside" inert={open<.9} style={{transform:`translateX(${-105*(1-open)}%)`}}>
      <ArtistMark/><p>Hey there! I’m Odette, a ceramic artist making small-batch vases, bowls and tableware in glazes I mix myself.</p>
      <div><button onClick={()=>setDetail(0)}>OPEN THE STUDIO ↗</button><p>COLLECTIONS</p><button onClick={()=>setDetail(2)}>▱ &nbsp; Vases ↗</button><button onClick={()=>setDetail(3)}>▱ &nbsp; Tableware ↗</button></div>
      <small>Independent ceramics<br/>Studio notebook</small>
    </aside>
    {detail!==null&&<aside className="le-detail" aria-label={ceramics[detail][1]}><button aria-label="Close photograph" onClick={()=>setDetail(null)}>×</button><div style={{backgroundImage:image(ceramics[detail][0])}}/><b>{ceramics[detail][1]}</b></aside>}
  </div>;
}

const fruitPositions=[[33,21,8,-27],[69,33,11,14],[30,61,12,-26],[83,57,10,26],[69,77,9,35],[13,79,18,-17],[92,12,15,11]];
const stops=[0,85,135,189];
const ProductLayer=memo(function ProductLayer({index}: {index:number}) {
  return <><strong className="le-flavour" style={{fontSize:index===3?"14.8cqw":index===2?"22cqw":"27cqw"}}>{blends[index].name}</strong>
    {fruitPositions.map(([x,y,size,angle],j)=><span key={j} className={"le-floating-fruit le-fruit-"+j} style={css({"--fx":x+"%","--fy":y+"%","--size":size+"cqw","--rotation":angle+"deg","--step":j+1})}><Fruit flavour={index} variation={j}/></span>)}
    <Bottle flavour={index}/>
  </>;
});
export function Eleven({progress}:SceneProps) {
  const frame=209*progress, seek=useSceneSeek();
  const shift=span(frame,54,78)+span(frame,108,130)+span(frame,155,179);
  const current=Math.round(shift);
  const [panel,setPanel]=useState(false);
  return <div className="le-stage le-blends">
    {blends.map((b,i)=>Math.abs(i-shift)<1&&<div key={b.name} className="le-product" style={css({background:b.back,transform:`translateX(${(i-shift)*100}%)`,"--drift":Math.sin(progress*Math.PI*2)*.35+"cqw","--intro":(1-span(frame,0,16))*18+"%"})}><ProductLayer index={i}/></div>)}
    <header className="le-minihead le-blendhead" inert={frame<9} style={{opacity:span(frame,5,20)}}>
      <b>Blendy</b><nav aria-label="Choose a smoothie">{blends.map((b,i)=><button key={b.name} aria-pressed={current===i} onClick={()=>{setPanel(false);seek(stops[i]/209);}}>{b.name}</button>)}</nav>
      <button onClick={()=>setPanel(!panel)}>Recipe &nbsp; | &nbsp; Details</button>
    </header>
    <footer className="le-blendfoot" inert={frame<16} style={{opacity:span(frame,12,26)}}><button aria-label="Previous flavour" onClick={()=>seek(stops[(current+3)%4]/209)}>←</button><button onClick={()=>setPanel(!panel)}>VIEW BLEND</button><button aria-label="Next flavour" onClick={()=>seek(stops[(current+1)%4]/209)}>→</button></footer>
    {panel&&<aside className="le-recipes"><button onClick={()=>setPanel(false)} aria-label="Close ingredients">×</button><b>{blends[current].name}</b><span>{blends[current].ingredient.toLowerCase()}</span><small>250 ml · smoothie</small></aside>}
  </div>;
}

const prints=[
  ["cat","STUDIO","sky"],["architecture","FORME","paper"],["figure","DK","blue"],
  ["elephant","ELEPHANT","cream"],["print","Edition № 7","paper"],["pottery","Index  /  objects","lilac"],
  ["wave","Surface","cream"],["vessel","Collection","paper"],["foam","FIELD NOTES","sky"]
];
const Poster=memo(function Poster({index}: {index:number}) {
  const [pic,title,palette]=prints[index%prints.length];
  return <div className={"le-poster le-poster-"+palette}><b>{title}</b><span style={{backgroundImage:image(pic)}}/><small>Design study &nbsp; / &nbsp; {String(index%9+1).padStart(2,"0")}</small></div>;
});
const orbitCount=32;
export function Twelve({progress}: SceneProps) {
  const f=progress*209, seek=useSceneSeek(), enter=span(f,0,28), stack=span(f,98,124), flatten=span(f,146,180), end=span(f,161,184);
  return <div className="le-stage le-design">
    <header className="le-artnav" inert={stack>.9} style={{opacity:(1-stack)*enter}}><b>◎ Kinetica</b><nav aria-label="Artwork views"><button onClick={()=>seek(.23)}>Presets</button><button onClick={()=>seek(.65)}>How it plays</button><button onClick={()=>seek(.96)}>Library</button></nav><button onClick={()=>seek(.96)}>Open collection →</button></header>
    <div className="le-artintro" style={{opacity:enter*(1-stack)}}><h3>Finished<br/>artwork</h3><h3>Now give<br/>it (life)</h3></div>
    <div className="le-artnote" style={{opacity:span(f,16,29)*(1-stack)}}>Bring your static layouts into motion — with no timeline or keyframes to wrestle in.<span>Choose a piece. Change your perspective.</span></div>
    <div className="le-orbit" style={{opacity:1-end}} aria-hidden="true">{Array.from({length:orbitCount},(_,i)=>{
      const ring=i%2, k=Math.floor(i/2), theta=k*Math.PI/8+progress*5+ring*.32;
      const phase=theta+stack*.55, z=Math.cos(phase);
      const x=mix(50+Math.cos(theta)*(ring?42:22),50+Math.sin(phase)*17,stack);
      const y=mix(47+Math.sin(theta)*(ring?53:28),52+z*9,stack);
      const turn=mix(18*Math.sin(theta*2)+15,0,stack);
      const flip=mix(68*Math.sin(theta+1),phase*180/Math.PI,stack);
      const tilt=flatten*(i%3-1)*16;
      return <div className="le-orbit-card" key={i} style={{left:mix(x,i%8*12-11,flatten)+"%",top:mix(y,Math.floor(i/8)*21+8,flatten)+"%",zIndex:Math.round((z+1)*40),opacity:span(f,i*.49,i*.49+9)*(k%2===0?1:stack),transform:`translate(-50%,-50%) perspective(80cqw) rotateX(${flatten*56}deg) rotateZ(${turn+tilt}deg) rotateY(${flip*(1-flatten)}deg) scale(${mix(ring?1.12:.85,1.3+z*.2,stack)})`,filter:`blur(${(1-stack)*Math.max(0,Math.abs(Math.sin(theta))-.73)*1.7}px)`}}><Poster index={i}/></div>;
    })}</div>
    <div className="le-artend" inert={end<.9} style={{opacity:end}}>
      <div className="le-mosaic"><div style={{transform:`perspective(90cqw) rotateX(33deg) rotateZ(-24deg) translateY(${-8*end}%)`}}>{Array.from({length:64},(_,i)=><Poster key={i} index={(i*7+Math.floor(i/8))%9}/>)}</div></div>
      <div className="le-best"><h3>Begin with<br/>the best<br/>bits</h3><p>Hundreds of hand-shaped motion presets, ready for designers.</p><p>Choose your motion. Upload your files. Skip the blank canvas.</p><button onClick={()=>seek(.24)}>See all presets →</button></div>
    </div>
  </div>;
}

export function Thirteen({progress,active}:SceneProps) {
  const seek=useSceneSeek();
  const drag=useRef<{start:number;progress:number}|null>(null);
  return <div className="le-stage le-poetry">
    <div className="le-portraitstage" role="group" aria-label="Sculpture, drag horizontally to rotate" onPointerDown={e=>{
      drag.current={start:e.clientX,progress};e.currentTarget.setPointerCapture(e.pointerId);
    }} onPointerMove={e=>{if (drag.current) seek(clamp(drag.current.progress+(e.clientX-drag.current.start)/Math.max(1,e.currentTarget.clientWidth)*1.17));}} onPointerUp={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}}>
      <Sculpture progress={progress} active={active}/>
    </div>
    <header className="le-minihead le-poetnav"><b>Vellum</b><nav aria-label="Portrait angles">{["Product","Resources","Blog","Pricing"].map((v,i)=><button key={v} onClick={()=>seek([0,.34,.65,.99][i])}>{v}</button>)}</nav><a href="#scene-14">NEXT ↗</a></header>
    <h3 className="le-poemtitle">Written<br/>in old lace</h3><h3 className="le-poemend">Poems<br/>never age.</h3>
    <div className="le-gold le-gold-one"><b>No.214</b><span>POEMS PRESERVED</span></div>
    <div className="le-gold le-gold-two"><b>1,587</b><span>HANDWRITTEN VERSES</span></div>
    <div className="le-gold le-gold-three"><b>3:00</b><span>CANDLELIT<br/>WRITING</span></div>
    <p className="le-writing">A quiet home for restless poets.<br/>Where old romance meets a modern<br/>writing desk.</p>
  </div>;
}

const coast=["shore","shell","sail","foam","tower","wave"];
const coastOrder=[3,4,5,2,1,0];
const coastalTitle="Shoreline Motion";
const symbols=["✧","♜","⚓","◒","◇","✧"];
export function Fourteen({progress}:SceneProps) {
  const q=sample(progress), seek=useSceneSeek();
  return <div className={"le-stage le-shore"+(q.dark>.55?" le-night":"")}>
    <header className="le-minihead le-shorenav"><button aria-label="Return to opening fan" onClick={()=>seek(0)}>≋</button><nav aria-label="Coastal scenes">{["Home","Our Team","Cases","Features","Pricing","Contact"].map((v,i)=><button key={v} onClick={()=>seek([2,82,112,156,177,201][i]/209)}>{v}</button>)}</nav><button onClick={()=>seek(112/209)}>View Collections &nbsp; →</button></header>
    <div className="le-shoretitle" aria-label={coastalTitle} style={{opacity:q.title}}>{Array.from(coastalTitle).map((l,i)=><span key={i} aria-hidden="true">{q.letters*coastalTitle.length-i>.65?l:q.letters*coastalTitle.length-i>-5?symbols[i%6]:""}</span>)}</div>
    {q.cards.map((p,i)=><div className="le-coastcard" aria-hidden="true" key={i} style={{left:p.x+"%",top:p.y+"%",opacity:p.opacity,transform:`translate(-50%,-50%) perspective(80cqw) rotateZ(${p.angle}deg) rotateY(${-p.angle*.32}deg) scale(${p.scale})`,backgroundImage:image(coast[i])}}><span style={{opacity:q.reorder,backgroundImage:image(coast[coastOrder[i]])}}/></div>)}
    <div className="le-shorepitch" inert={q.pitch<.7} style={{opacity:q.pitch,filter:`blur(${(1-q.pitch)*4}px)`}}><h3>From shore <span style={{backgroundImage:image("shore")}}/> to product<br/>built through real process</h3><p>Turning moments into meaningful digital experiences.</p><button onClick={()=>seek(156/209)}>View the collection →</button></div>
    <div className="le-cloudpanel" style={{opacity:Math.min(1,q.panel*6),transform:`translate(-50%,-50%) scale(${.2+.8*q.panel})`,backgroundImage:image("cloud"),backgroundPosition:`50% ${48+progress*12}%`}}>
      <div className="le-camera" style={{opacity:1-q.dark,transform:`translate(-50%,-50%) scale(${q.lens}) rotate(-2deg)`}}><Camera/></div>
      <div className="le-cloudtop" style={{opacity:q.top}}>Not just <b>visuals</b></div><div className="le-cloudbottom" style={{opacity:q.bottom}}>Real <b>products</b> that run</div>
    </div>
    <div className="le-black" style={{opacity:q.dark}}/>
    <div className="le-marquee" style={{opacity:q.marquee,transform:`translate(${98-190*q.travel}cqw,-50%)`}}>✺ Crafting <i>digital</i> animation <b>experiences.</b> · The next idea begins here.</div>
  </div>;
}
