import { useId } from "react";

export const blends=[
  {name:"Berry",back:"#c6b4dc",dark:"#653e7f",light:"#cf9bbe",drink:"#a96697",ingredient:"BLUEBERRY · RASPBERRY"},
  {name:"Kiwi",back:"#b5d68c",dark:"#5e752e",light:"#d8de83",drink:"#aab84f",ingredient:"KIWI · APPLE · LIME"},
  {name:"Banana",back:"#f5df94",dark:"#b99949",light:"#ffedb7",drink:"#ebd38d",ingredient:"BANANA · VANILLA · OAT"},
  {name:"Strawberry",back:"#edb1c3",dark:"#9c4055",light:"#f6b3ab",drink:"#df8c8e",ingredient:"STRAWBERRY · APPLE"},
];

function Leaf({x,y,turn,scale}: {x:number;y:number;turn:number;scale:number}) {
  return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
    <path d="M0 0 Q-4 -21 26 -30 Q31 -6 0 0" fill="#629435" stroke="#50792d" strokeWidth="1"/>
    <path d="M0 0L24 -28 M7 -8l-1 -9 M13 -15l14 -6" stroke="#c1cc5f" strokeWidth=".85" fill="none"/>
  </g>;
}

export function Fruit({flavour,variation=0}: {flavour:number;variation?:number}) {
  const id=useId().replace(/:/g,"");
  const berry=flavour===0,kiwi=flavour===1,banana=flavour===2;
  const purple=berry && variation%3===1;
  const raspberry=berry && variation%3!==2;
  const outside=purple?"#252237":raspberry?"#a50930":berry?"#22374c":"#b40d27";
  const inside=purple?"#6f6078":raspberry?"#ff4262":berry?"#6d91b0":"#ff625b";
  const href=(suffix:string)=>`url(#${id}-${suffix})`;
  return <svg viewBox="0 0 100 100" className="le-fruit" aria-hidden="true">
    <defs>
      <radialGradient id={id+"-red"} cx=".34" cy=".22" r=".9"><stop stopColor={inside}/><stop offset=".6" stopColor={outside}/><stop offset="1" stopColor="#3e1725"/></radialGradient>
      <radialGradient id={id+"-kiwi"}><stop offset=".08" stopColor="#fff4bc"/><stop offset=".25" stopColor="#dedb72"/><stop offset=".7" stopColor="#a7b532"/><stop offset=".93" stopColor="#bbbc40"/><stop offset="1" stopColor="#897c29"/></radialGradient>
      <radialGradient id={id+"-banana"} cx=".38" cy=".33"><stop stopColor="#b48a46"/><stop offset=".19" stopColor="#f7dc96"/><stop offset=".7" stopColor="#ffebba"/><stop offset="1" stopColor="#e9cb88"/></radialGradient>
    </defs>
    {kiwi || banana ? <g transform={variation%2 ? "rotate(22 50 50) scale(1 .94)" : "rotate(-20 50 50)"}>
      <ellipse cx="50" cy="55" rx="38" ry="42" fill={kiwi?"#8d693c":"#d7b470"}/>
      <ellipse cx="49" cy="48" rx="37" ry="40" fill={href(kiwi?"kiwi":"banana")}/>
      {Array.from({length:kiwi?56:33},(_,i)=>{
        const a=i*(kiwi?6.42857:10.909),len=(i*17%10);
        return <g key={i} transform={`rotate(${a} 49 48)`}><path d={`M49 38q${(i%3)-1} -6 0 -${13+len}`} stroke={kiwi?"#e5d75d":"#e3c188"} opacity=".52" strokeWidth={kiwi?".7":".9"} fill="none"/>{kiwi&&<ellipse cx="49" cy={32-i%6} rx="1.05" ry="2" fill="#372f1c"/>}</g>;
      })}
      {kiwi&&<ellipse cx="49" cy="48" rx="8.7" ry="12" fill="#ebe7a0"/>}
    </g> : berry && !raspberry ? <g><circle cx="49" cy="53" r="38" fill={href("red")}/><path d="m45 18 4 7 8 -1 -3 6 2 5 -8 -3 -6 3 2 -6 -6 -5 8 1z" fill="#293244"/></g>
      : raspberry ? <g>{Array.from({length:7},(_,j)=>Array.from({length:Math.max(1,7-Math.abs(j-3))},(_,i)=>{
        const count=7-Math.abs(j-3);return <ellipse key={j+"-"+i} cx={50+(i-(count-1)/2)*10+(j%2)*1.4} cy={17+j*10} rx={9+(i%2)} ry="11" fill={href("red")}/>;
      }))}</g> : <g>
        <path d="M13 34Q18 13 47 15Q75 8 84 29Q91 56 54 91Q43 98 34 84Q11 54 13 34Z" fill={href("red")}/>
        {Array.from({length:56},(_,i)=>{
          const row=Math.floor(i/8),col=i%8,rad=32-row*2.8;
          return <ellipse key={i} cx={49+(col-3.5)*rad/4+(row%2)*1.6} cy={27+row*8.7} rx=".8" ry="1.4" transform={`rotate(-10 49 50)`} fill="#f6da98"/>;
        })}
        <path d="M49 24L23 18l15-2L29 6l16 9L47 2l7 12 15-7 -7 12 16 2 -18 9 -8 -6 -9 7z" fill="#548239"/>
      </g>}
  </svg>;
}

export function Bottle({flavour}: {flavour:number}) {
  const b=blends[flavour], uid=useId().replace(/:/g,"");
  const ref=(name:string)=>`url(#${uid}-${name})`;
  const body="M55 34Q55 48 47 55Q32 68 32 92V245Q32 259 46 260H122Q136 260 136 244V92Q136 68 121 55Q112 48 112 34Z";
  return <div className="le-bottle">
    <svg viewBox="0 0 170 280" aria-label={b.name+" smoothie bottle"} role="img">
      <defs>
        <linearGradient id={uid+"-glass"}><stop stopColor={b.dark}/><stop offset=".055" stopColor={b.drink}/><stop offset=".19" stopColor={b.light}/><stop offset=".36" stopColor={b.drink}/><stop offset=".67" stopColor={b.light}/><stop offset=".89" stopColor={b.drink}/><stop offset="1" stopColor={b.dark}/></linearGradient>
        <linearGradient id={uid+"-lid"}><stop stopColor={b.dark}/><stop offset=".35" stopColor={b.light}/><stop offset=".8" stopColor={b.drink}/><stop offset="1" stopColor={b.dark}/></linearGradient>
        <linearGradient id={uid+"-label"}><stop stopColor="#d4cabb"/><stop offset=".14" stopColor="#f5f0e5"/><stop offset=".55" stopColor="#fffaf4"/><stop offset=".9" stopColor="#f6f1e9"/><stop offset="1" stopColor="#cbc1b2"/></linearGradient>
        <clipPath id={uid+"-contour"}><path d={body}/></clipPath>
      </defs>
      <ellipse cx="86" cy="260" rx="48" ry="4" fill="#4b4c35" opacity=".23"/>
      <Leaf x={34} y={259} turn={-124} scale={1.1}/><Leaf x={37} y={246} turn={-88} scale={1.05}/><Leaf x={125} y={61} turn={-10} scale={1.22}/>
      <path d={body} fill={ref("glass")} stroke={b.dark} strokeOpacity=".55" strokeWidth="1.6"/>
      <g clipPath={ref("contour")}>{Array.from({length:240},(_,i)=><ellipse key={i} cx={32+(i*61%104)} cy={45+(i*73%214)} rx={.35+i%3*.16} ry={.5+i%4*.19} fill={b.dark} opacity={.2+i%5*.055}/>)}
        <path d="M43 88Q41 134 43 216" stroke="white" opacity=".29" strokeWidth="4" fill="none"/></g>
      <rect x="47" y="16" width="73" height="23" rx="6" fill={ref("lid")}/>
      {Array.from({length:22},(_,i)=><path key={i} d={`M${50+i*3.1} 19v16`} stroke={b.dark} opacity=".46" strokeWidth="1"/>)}
      <rect x="48" y="37" width="71" height="4" rx="1.5" fill={b.dark} opacity=".64"/>
      <rect x="41" y="80" width="85" height="139" rx="29" fill={ref("label")} stroke="#958d75" strokeOpacity=".48"/>
      <svg data-label="" x="41" y="80" width="85" height="139" viewBox="0 0 85 139">
        <rect width="85" height="139" rx="29" fill="#fffaf2"/>
        <g textAnchor="middle" fontFamily="Arial, sans-serif" fill={b.dark}>
          <text x="42.5" y="26" fontSize="19" fontWeight="900" letterSpacing="1.2">IRIS</text>
          <text x="42.5" y="36" fontSize="5" letterSpacing="1.25">SMOOTHIE</text>
          <text x="42.5" y="44" fontSize="3.4" letterSpacing=".5">COLOUR STUDY · 0{flavour+1}</text>
          <text x="42.5" y="106" fontFamily="Georgia, serif" fontStyle="italic" fontSize="13">{b.name}</text>
          <text x="42.5" y="117" fontSize="3.6" letterSpacing=".4">{b.ingredient}</text>
          <text x="42.5" y="129" fontSize="4">250 ml</text>
        </g>
        <svg x="18" y="46" width="49" height="48"><Fruit flavour={flavour} variation={1}/></svg>
      </svg>
    </svg>
  </div>;
}
