"use client";

import { useId, useRef, useState } from "react";
import { ease, type EditionProps } from "./first-scene-math";

const palette = ["#d35331","#e44434","#e54867","#e77d49","#b44731","#fe926e","#f2dc8d","#f5a4ae","#f6e0d3","#e7e6df"];
const flowers = [[54,142,1,-18],[270,134,.79,21],[289,168,.69,-22],[364,141,.8,12],[407,143,.83,-12],[349,195,.59,13],[376,238,.68,-16],[403,212,.99,12]];
const fronds = [[18,246,1,1,0],[127,253,1,.84,-14],[289,217,-1,.9,15],[440,220,1,1,-25],[525,264,-1,.82,12],[671,242,-1,.85,-15]];

function Poppy({colour, index}: {colour:string;index:number}) {
    return <g>
        {Array.from({length:5},(_,n)=><g key={n} transform={`rotate(${n*72+index*9})`}>
            <path d="M-3 6C-10 5-22 1-30-8C-35-15-36-23-31-27C-30-33-22-36-16-33C-10-37-2-34 2-29C10-26 11-18 7-10C4-4 2 1-3 6Z" fill={colour} stroke="#af5339" strokeWidth=".78"/>
            {[-21,-12,-3].map((t,i)=><path key={t} d={`M-4 -3 Q ${t} -10 ${t-3} ${-20-i*2}`} fill="none" stroke="#f7c89a" strokeWidth=".8" opacity=".9"/>)}
        </g>)}
        <circle r="8.7" fill="#332820"/><circle r="4.8" fill="#0d1010"/><circle cy="-2" cx="-2" r="1.5" fill="#96917c"/>
        {Array.from({length:12},(_,n)=><circle key={n} cx={11*Math.cos(n*Math.PI/6)} cy={11*Math.sin(n*Math.PI/6)} r="1.55" fill="#25231f"/>)}
    </g>;
}

function Frond({index}: {index:number}) {
    const bone = "#aaa494";
    return <g stroke={bone} fill="none" strokeLinecap="round">
        <path d="M0 0C-6-15-20-5-13 3C-7 12 3 1 20-6C47-13 66-23 61-45C57-60 37-70 47-87C64-111 63-119 49-136" strokeWidth="1.6"/>
        <path d="M46-22C38-36 35-48 20-56M56-58C60-75 66-77 75-86M48-85C41-98 36-103 32-112" strokeWidth="1.35"/>
        {[[22,-7,-60,.8],[38,-31,-75,.8],[59,-51,34,.66],[63,-74,42,.95],[48,-85,-25,.6],[46,-103,-32,.8]].map(([x,y,a,s],i)=>
            <g key={i} transform={`translate(${x} ${y}) rotate(${a+index*3}) scale(${s})`}>
            <path d="M0 0L0-29" strokeWidth=".8"/>{Array.from({length:8},(_,n)=><path key={n} d={`M0 ${-n*3}l${6-n*.55} ${-5+n*.2}l${-6+n*.55} 2l${-6+n*.55} -3z`} fill={bone} strokeWidth=".35"/>)}</g>)}
        <g transform="translate(48 -135) rotate(-32)"><ellipse rx="5.1" ry="9" fill={bone}/><path d="M-2-8q-3 9 1 17M1-8q4 9 1 17" stroke="#34332c" strokeWidth=".8"/><path d="M-6-8q5-3 12 0" strokeWidth="2"/></g>
    </g>;
}

export function Two({progress}:EditionProps) {
    const frame=progress*209;
    const defaultLetters = [12,22,26,34,39,44,49,54].filter(n=>frame>=n).length;
    const [input,setInput] = useState<string|null>(null);
    const [colour,setColour] = useState(0);
    const [poster,setPoster] = useState(false);
    const text = input ?? "iris sees".slice(0,defaultLetters===8?9:defaultLetters);
    const amount = input===null ? ease(frame,16,64) : Math.min(1,text.replace(/\s/g,"").length/8);
    const [pointer,setPointer]=useState<{x:number;y:number}|null>(null);
    const svg=useRef<SVGSVGElement>(null);
    const field=useRef<HTMLInputElement>(null);
    const ink = poster?"#282923":"#f2ede3";
    const uid = useId();
    const scale=Math.min(1,10/Math.max(9,text.length));
    const approxWidth=Math.min(635,text.split("").reduce((sum,char)=>sum+("ilI '".includes(char)?27:64),0));
    const start=360-approxWidth/2;

    function download(kind:"svg"|"png") {
        if (!svg.current) return;
        const copy=svg.current.cloneNode(true) as SVGSVGElement;
        copy.setAttribute("xmlns","http://www.w3.org/2000/svg");
        copy.setAttribute("width","1440");copy.setAttribute("height","812");
        const link=document.createElement("a");
        const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:"image/svg+xml;charset=utf-8"}));
        function save(href:string) { link.href=href;link.download=`flower-print.${kind}`;link.click(); }
        if(kind==="svg"){save(url);setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
        const picture=new Image();
        picture.onload=()=>{
            const canvas=document.createElement("canvas");canvas.width=1440;canvas.height=812;
            canvas.getContext("2d")?.drawImage(picture,0,0);
            URL.revokeObjectURL(url);
            canvas.toBlob(blob=>{
                if(!blob)return;
                const file=URL.createObjectURL(blob);save(file);setTimeout(()=>URL.revokeObjectURL(file),1000);
            },"image/png");
        };
        picture.onerror=()=>URL.revokeObjectURL(url);picture.src=url;
    }

    return <div className={`se-first se-garden ${poster?"se-garden-poster":""}`} onPointerMove={e=>{
        if(!svg.current||e.pointerType==="touch")return;
        const matrix=svg.current.getScreenCTM();if(!matrix)return;
        const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());setPointer({x:point.x,y:point.y});
    }} onPointerLeave={()=>setPointer(null)}>
        <div className="se-garden-wordmark">IRIS / letterpress</div>
        <div className="se-garden-modes">{["Type","Poster"].map((mode,i)=><button key={mode} aria-pressed={Number(poster)===i} onClick={()=>setPoster(Boolean(i))}>{mode}</button>)}</div>
        <svg ref={svg} viewBox="0 0 720 406" className="se-garden-art" role="img" aria-label={`Botanical print spelling ${text||"an empty line"}`}>
            <rect width="720" height="406" fill={poster?"#ede5d6":"#1d1d1b"}/>
            <defs><g id={uid+"-sprig"}><path d="M0 1C-9-12-14-6-8-1L-1 3C-12 4-9 11-4 9L0 4C5 17 12 7 4 1C18 2 13-10 5-5Z" fill="#f0ece0" stroke="#746d61" strokeWidth=".8"/><circle r="1.8" fill="#ae4530"/></g></defs>
            <g transform={`translate(${start-85} 0) scale(${scale} 1)`}>
                {fronds.map(([x,y,flip,s,rot],i)=>{
                    const growth=ease(amount,i*.115,i*.115+.32);
                    return <g key={i} opacity={growth} transform={`translate(${x} ${y}) scale(${s*flip*growth} ${s*growth}) rotate(${rot})`}><Frond index={i}/></g>;
                })}
                {flowers.slice(0,5).map(([x,y,s,r],i)=>{
                    const g=ease(amount,i*.13,i*.13+.26);
                    return <g key={i} transform={`translate(${x} ${y}) rotate(${r+(1-g)*30}) scale(${s*g})`}><Poppy colour={palette[colour]} index={i}/></g>;
                })}
            </g>
            <text x="360" y="241" fill={ink} textAnchor="middle" fontFamily="Didot, Bodoni MT, Times New Roman, serif" fontSize="122" letterSpacing="-6" textLength={approxWidth || undefined} lengthAdjust="spacingAndGlyphs">{text}</text>
            <g transform={`translate(${start-85} 0) scale(${scale} 1)`}>{flowers.slice(5).map(([x,y,s,r],i)=>{
                const g=ease(amount,.67+i*.07,.84+i*.08);
                return <g key={i} transform={`translate(${x} ${y}) scale(${s*g}) rotate(${r})`}><Poppy colour={palette[colour]} index={i+5}/></g>;
            })}</g>
            {!poster && <g><path d={`M${360+approxWidth/2+6} ${text?151:180}v${text?97:47}`} stroke={ink} strokeWidth="2" opacity={frame<58 || Math.floor(frame/15)%2===0?1:0}/>
            {pointer&&amount>.97&&<use href={`#${uid}-sprig`} transform={`translate(${pointer.x+16} ${pointer.y+18}) rotate(15)`}/>}</g>}
        </svg>
        {!poster&&<input ref={field} aria-label="Type a botanical print" className="se-garden-input" maxLength={18} value={text} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();setInput("");}}} autoComplete="off" spellCheck={false}/>}
        <div className="se-garden-footer"><span>type to grow　 space cuts　 backspace withers　 enter clears</span><div className="se-garden-tools"><div className="se-garden-palette" aria-label="Petal colours">{palette.map((c,i)=><button key={c} aria-label={`Petal colour ${i+1}`} aria-pressed={i===colour} onClick={()=>setColour(i)} style={{backgroundColor:c}}/>)}</div><button onClick={()=>download("png")}>PNG</button><button onClick={()=>download("svg")}>SVG</button></div></div>
    </div>;
}
