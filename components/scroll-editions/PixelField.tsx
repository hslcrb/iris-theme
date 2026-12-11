"use client";

import { useEffect, useRef, useState } from "react";
import { type EditionProps } from "./first-scene-math";

const animals = [
    {name:"Moth",rgb:[203,130,84],shape:["##        ##"," ###    ### "," ##### #####","  ######### ","   #######  ","   #######  ","  ## ## ##  ","     ##     "]},
    {name:"Rabbit",rgb:[247,210,199],shape:["        #   ","        ##  ","         ## ","       # ## ","       #####","  ##########"," #########  ","##########  "," #######    "," ###  ##    "]},
    {name:"Sea turtle",rgb:[126,180,149],shape:["  ##       ## ","   ###   #### ","   #########  ","  ########### "," ############ ","############# ","  ##########  ","  #########   "," ######  ###  ","  ##      ##  "]},
    {name:"Squid",rgb:[227,121,165],shape:[" ##    ","####   ","#####  ","#####  "," ##### ","  #### ","  #### ","   ### ","    ## ","   # ##","    # #","      #"]},
    {name:"Owl",rgb:[204,183,146],shape:["#       ## ","###    ### ","########## "," ### ##### "," ##########"," ######### ","  ######## ","   ####### ","    #######","   ##  ## #"]},
    {name:"Flying fish",rgb:[139,202,212],shape:["   ##       ","   ####  ## ","    ########","  ######### ","########### ","  #######   "," ##  ####   ","       ##   "]},
    {name:"Eagle",rgb:[224,198,211],shape:[" ##       ## ","  ###   ###  ","  #### ####  ","   ##########","    #######  ","    #####    ","   ####      ","  ##         "]},
];
const randomAt=(n:number)=>{const a=Math.sin(n*12.9898+78.233)*43758.5453;return a-Math.floor(a);};
const swarm=Array.from({length:31},(_,i)=>({x:randomAt(i*5),y:randomAt(i*5+1),size:.28+randomAt(i*5+2)*1.08,direction:randomAt(i*5+3)<.5?-1:1,phase:randomAt(i*5+4)*6.28}));
function speciesAt(frame:number){return frame<51?0:frame<96?1:frame<138?2:frame<174?3:4;}

function printAnimal(context:CanvasRenderingContext2D,index:number) {
    const animal=animals[index],cell=7;
    context.font="5px monospace";context.textAlign="center";
    animal.shape.forEach((row,y)=>{[...row].forEach((char,x)=>{
        if(char!=="#")return;
        const shade=.72+randomAt(y*31+x)*.36;
        const [r,g,b]=animal.rgb.map(c=>Math.min(255,Math.round(c*shade)));
        context.fillStyle=`rgb(${r} ${g} ${b})`;context.fillRect(x*cell,y*cell,cell-.65,cell-.65);
        context.fillStyle="rgba(20,24,32,.62)";context.fillText("∙+:×=÷"[Math.floor(randomAt(x*17+y)*6)],x*cell+3,y*cell+5);
    });});
}

export function Three({progress,active}:EditionProps) {
    const ref=useRef<HTMLCanvasElement>(null);
    const input=useRef<HTMLInputElement>(null);
    const sprites=useRef<(HTMLCanvasElement|null)[]>([]);
    const [selected,setSelected]=useState<{species:number;interval:number}|null>(null);
    const [scatter,setScatter]=useState(0);
    const [tweaks,setTweaks]=useState(false);
    const [density,setDensity]=useState(22);
    const [entry,setEntry]=useState("");
    const [response,setResponse]=useState("");
    const [suggestions,setSuggestions]=useState(false);
    const [size,setSize]=useState({width:0,height:0});
    const natural=speciesAt(progress*209);
    const species=selected?.interval===natural?selected.species:natural;

    useEffect(()=>{
        const el=ref.current;if(!el)return;
        const observer=new ResizeObserver(([e])=>setSize({width:e.contentRect.width,height:e.contentRect.height}));
        observer.observe(el);return ()=>observer.disconnect();
    },[]);
    useEffect(()=>{
        const canvas=ref.current;
        if(!canvas || !active || !size.width || !size.height)return;
        const ratio=Math.min(window.devicePixelRatio||1,2);
        if(canvas.width!==Math.round(size.width*ratio))canvas.width=Math.round(size.width*ratio);
        if(canvas.height!==Math.round(size.height*ratio))canvas.height=Math.round(size.height*ratio);
        const ctx=canvas.getContext("2d");if(!ctx)return;
        if(!sprites.current[species]){
            const stamp=document.createElement("canvas");stamp.width=98;stamp.height=91;
            const brush=stamp.getContext("2d");if(!brush)return;
            printAnimal(brush,species);sprites.current[species]=stamp;
        }
        const stamp=sprites.current[species];if(!stamp)return;
        ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,size.width,size.height);
        const scale=Math.max(size.width/720,size.height/685);
        ctx.imageSmoothingEnabled=false;
        swarm.slice(0,density).forEach((a,i)=>{
            const phase=a.phase+progress*19;
            const x=((a.x+a.direction*(progress*.59+scatter*.047)+Math.sin(phase)*.036+20)%1)*size.width;
            const y=((a.y+Math.cos(phase)*.042+scatter*.047*a.direction+20)%1)*size.height;
            // The generator keeps the typing surface clear as the flock moves behind it.
            if(x>.26*size.width&&x<.74*size.width&&y>.32*size.height&&y<.63*size.height)return;
            ctx.save();ctx.translate(x,y);
            ctx.rotate((species===1?0:Math.sin(i*.9+phase)*.44)+(species===4?.18:0));
            ctx.scale((a.direction<0?-1:1)*a.size*scale*.77,a.size*scale*.77);
            ctx.globalAlpha=(species===0?.48:.79)+randomAt(i*17)*.18;
            ctx.drawImage(stamp,-stamp.width/2,-stamp.height/2);ctx.restore();
        });
    },[size,active,species,scatter,density,progress]);

    function choose(index:number){setSelected({species:index,interval:natural});setResponse("");setSuggestions(false);}
    function apply(){
        const name=entry.trim().toLowerCase();if(!name)return;
        const found=animals.findIndex(a=>name.includes(a.name.toLowerCase()));
        if(found>=0){choose(found);setResponse(animals[found].name+" selected");setEntry("");}
        else {setResponse("Choose a species above or type its name.");setSuggestions(true);}
    }
    return <div className="se-first se-field">
        <canvas ref={ref} aria-label="Pixel animals moving across a dark grid" onClick={()=>setScatter(s=>s+1)}/>
        <div className="se-field-species">{animals.map((animal,i)=><button key={animal.name} aria-pressed={i===species} onClick={()=>choose(i)}><i style={{backgroundColor:`rgb(${animal.rgb.join(" ")})`}}/>{animal.name}</button>)}</div>
        <button className="se-field-tweaks" onClick={()=>setTweaks(!tweaks)} aria-expanded={tweaks}>☷　Tweaks</button>
        {tweaks&&<label className="se-field-settings">Flock size <input type="range" min="6" max={swarm.length} value={density} onChange={e=>setDensity(+e.target.value)}/></label>}
        <div className="se-field-center"><div className="se-field-orb"/><strong>Good afternoon, Rheehose</strong>
            <form onSubmit={e=>{e.preventDefault();apply();}}>
                <label><span aria-hidden="true">⌕</span><input ref={input} value={entry} onChange={e=>setEntry(e.target.value)} placeholder="Name a little creature..." aria-label="Choose an animal by name"/></label>
                <div className="se-field-actions"><button type="button" aria-expanded={suggestions} onClick={()=>setSuggestions(!suggestions)}>＋　Add a species</button><button type="submit" aria-label="Apply species">↑</button></div>
            </form>
            {suggestions && <div className="se-field-suggestions">{animals.map((a,i)=><button key={a.name} onClick={()=>choose(i)}>{a.name}</button>)}</div>}
            <output>{response}</output>
        </div>
        <button className="se-field-scatter" onClick={()=>setScatter(s=>s+1)}>click to scatter</button>
    </div>;
}
