"use client";
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { sample, smoothStep } from './motion.mjs';
import { photos, order, imageUrl } from './photos';
import Camera from './Camera';
import { createCloudPass } from './cloud-shader';
import s from './scene.module.css';

const headline='Shoreline Motion';
const symbols=['✦','◈','⛵','✧','◉','♒','◇'];
export default function ShorelineExperience(){
 const track=useRef<HTMLElement>(null), stage=useRef<HTMLDivElement>(null), canvas=useRef<HTMLCanvasElement>(null);
 const jump=(frame:number)=>{
  const t=track.current,v=stage.current;if(!t||!v)return;
  const start=window.scrollY+t.getBoundingClientRect().top-(parseFloat(getComputedStyle(v).top)||0);
  window.scrollTo({top:start+(t.offsetHeight-v.offsetHeight)*frame/209,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 useEffect(()=>{
  const t=track.current,v=stage.current,c=canvas.current;if(!t||!v||!c)return;
  const cards=Array.from(v.querySelectorAll<HTMLElement>('[data-motion-card]'));
  const letters=Array.from(v.querySelectorAll<HTMLElement>('[data-letter]'));
  const headlineEl=v.querySelector<HTMLElement>('[data-headline]')!,pitch=v.querySelector<HTMLElement>('[data-pitch]')!,panel=v.querySelector<HTMLElement>('[data-panel]')!,camera=v.querySelector<HTMLElement>('[data-camera]')!,marquee=v.querySelector<HTMLElement>('[data-marquee]')!,top=v.querySelector<HTMLElement>('[data-top-copy]')!,bottom=v.querySelector<HTMLElement>('[data-bottom-copy]')!,black=v.querySelector<HTMLElement>('[data-black]')!;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  let current=0,target=0,raf=0,last=0,disposed=false,dirty=true,active=true;
  let cloud:ReturnType<typeof createCloudPass>=null;
  const draw=(p:number)=>{
   const q=sample(p), width=v.clientWidth, height=v.clientHeight;
   cards.forEach((el,i)=>{
    const pose=q.cards[i];
    el.style.left='0';el.style.top='0';
    el.style.transform='translate3d('+(pose.x*width/100)+'px,'+(pose.y*height/100)+'px,'+pose.z+'px) translate(-50%,-50%) rotateZ('+pose.angle+'deg) rotateY('+(-pose.angle*.32)+'deg) scale('+pose.scale+')';
    el.style.opacity=String(pose.opacity);
    (el.children[1] as HTMLElement).style.opacity=String(q.reorder);
   });
   headlineEl.style.opacity=String(q.title);headlineEl.style.transform='translate(-50%,-50%) translateY('+(-18*(1-q.title))+'px)';
   letters.forEach((el,i)=>{
    const cut=q.letters*headline.length-i;
    const show=cut>=.7;
    (el.children[0] as HTMLElement).style.opacity=show?'1':'0';
    (el.children[1] as HTMLElement).style.opacity=!show&&cut>-6?'1':'0';
    (el.children[1] as HTMLElement).style.transform='translate(-50%,-50%) rotate('+((1-q.letters)*22+i*7)+'deg)';
   });
   pitch.style.opacity=String(q.pitch);pitch.style.filter='blur('+((1-q.pitch)*7)+'px)';pitch.style.visibility=q.pitch>.06?'visible':'hidden';
   pitch.style.transform='translate(-50%,-50%) translateY('+((1-q.pitch)*14)+'px)';
   panel.style.visibility=q.panel>.005?'visible':'hidden';panel.style.transform='translate(-50%,-50%) scale('+(.2+.8*q.panel)+')';panel.style.opacity=String(Math.min(1,q.panel*6));
   panel.style.borderRadius=(1-q.panel)*9+'px';
   camera.style.transform='translate(-50%,-50%) scale('+q.lens+') rotate('+(-3+q.panel*1.5)+'deg)';
   camera.style.opacity=String(1-q.dark);
   top.style.opacity=String(q.top*(1-q.dark));bottom.style.opacity=String(q.bottom*(1-q.dark));
   top.style.transform='translateY('+((1-q.top)*14)+'px)';bottom.style.transform='translateY('+((1-q.bottom)*14)+'px)';
   black.style.opacity=String(q.dark);marquee.style.opacity=String(q.marquee);
   marquee.style.transform='translate3d('+(100-205*q.travel)+'vw,-50%,0)';
   v.dataset.dark=q.dark>.6?'true':'false';
   if(q.panel>.015&&q.dark<1&&cloud){
    c.style.opacity=cloud.draw(q.f/209,width,height)?'1':'0';
   }else c.style.opacity='0';
  };
  const tick=(now:number)=>{
   raf=0;if(disposed||!active||mq.matches)return;
   const dt=last?now-last:16;last=now;
   current=smoothStep(current,target,dt);draw(current);dirty=false;
   if(current!==target)schedule();else last=0;
  };
  function schedule(){if(!raf&&!disposed&&active&&!mq.matches)raf=requestAnimationFrame(tick);}
  const measure=()=>{
   if(mq.matches){v.dataset.motion='static';return;}
   v.dataset.motion='live';
   const rect=t.getBoundingClientRect(),offset=parseFloat(getComputedStyle(v).top)||0;
   const length=Math.max(1,t.offsetHeight-v.offsetHeight);
   target=Math.max(0,Math.min(1,(offset-rect.top)/length));dirty=true;schedule();
  };
  const preference=()=>{
   if(mq.matches){
    if(raf)cancelAnimationFrame(raf);raf=0;last=0;v.dataset.motion='static';
    cards.forEach((el,i)=>{const d=i-2.5;el.style.left=(50+d*16.7)+'%';el.style.top=(91+Math.abs(d)**2*3.4)+'%';el.style.transform='translate(-50%,-50%) rotate('+(d*10.8)+'deg)';el.style.opacity='1';(el.children[1] as HTMLElement).style.opacity='0';});
   }else{
    if(!cloud)cloud=createCloudPass(c,imageUrl(photos[6],1600),()=>{dirty=true;schedule();});
    measure();current=target;draw(current);
   }
  };
  const observer=new IntersectionObserver(entries=>{active=entries[0]?.isIntersecting??true;if(active){measure();if(dirty||current!==target)schedule();}else if(raf){cancelAnimationFrame(raf);raf=0;last=0;}});
  observer.observe(t);
  const resize=new ResizeObserver(measure);resize.observe(v);
  const contextLost=(e:Event)=>{e.preventDefault();c.style.opacity='0';};
  const contextRestored=()=>{cloud?.dispose();cloud=createCloudPass(c,imageUrl(photos[6],1600),()=>{dirty=true;schedule();});schedule();};
  c.addEventListener('webglcontextlost',contextLost);c.addEventListener('webglcontextrestored',contextRestored);
  if(!mq.matches)cloud=createCloudPass(c,imageUrl(photos[6],1600),()=>{dirty=true;schedule();});
  window.addEventListener('scroll',measure,{passive:true});window.addEventListener('resize',measure);mq.addEventListener('change',preference);
  measure();current=target;if(!mq.matches)draw(current);
  return()=>{disposed=true;if(raf)cancelAnimationFrame(raf);observer.disconnect();resize.disconnect();cloud?.dispose();window.removeEventListener('scroll',measure);window.removeEventListener('resize',measure);mq.removeEventListener('change',preference);c.removeEventListener('webglcontextlost',contextLost);c.removeEventListener('webglcontextrestored',contextRestored);};
 },[]);
 return <main className={s.root}>
  <section ref={track} className={s.track} aria-label="Shoreline Motion interactive exhibition">
   <div ref={stage} className={s.stage} data-motion="static" data-dark="false">
    <header className={s.header}>
     <Link className={s.mark} href="/third-portfolio/ko/" prefetch={false} aria-label="Return to the Third Portfolio"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c2 8 5 10 13 14-8 2-11 5-13 14C14 21 10 18 3 16 10 12 14 10 16 2Z" fill="currentColor"/><circle cx="16" cy="16" r="3" fill="#c8b8b3"/></svg></Link>
     <nav aria-label="Scene navigation"><button onClick={()=>jump(0)}>Home</button><button onClick={()=>jump(80)}>Our Team</button><button onClick={()=>jump(113)}>Cases</button><button onClick={()=>jump(155)}>Features</button><button onClick={()=>jump(190)}>Process</button><a href="#shoreline-credits">Contact</a></nav>
     <button className={s.cta} onClick={()=>jump(112)}>View Collection <span aria-hidden="true">↗</span></button>
    </header>
    <h1 className={s.sr}>Shoreline Motion</h1>
    <div className={s.headline} data-headline aria-hidden="true">{Array.from(headline).map((letter,i)=><span key={i} className={s.letter} data-letter><span>{letter===' '?'\u00a0':letter}</span><i>{letter===' '?'':symbols[i%symbols.length]}</i></span>)}</div>
    <div className={s.fan} aria-hidden="true">
     {photos.slice(0,6).map((photo,i)=><div key={photo.title} className={s.card} data-motion-card style={{left:(50+(i-2.5)*16.7)+'%',top:(91+Math.abs(i-2.5)**2*3.4)+'%',transform:'translate(-50%,-50%) rotate('+((i-2.5)*10.8)+'deg)'}}>
      <div className={s.photo} style={{backgroundImage:'url('+imageUrl(photo)+'),url(/images/water.webp)'}}/>
      <div className={s.photo} style={{backgroundImage:'url('+imageUrl(photos[order[i]])+'),url(/images/water.webp)',opacity:0}}/>
     </div>)}
    </div>
    <div className={s.pitch} data-pitch><h2>From shore <span className={s.inlinePhoto} style={{backgroundImage:'url('+imageUrl(photos[0],160)+')'}} aria-hidden="true"/> to product<br/>built through real process</h2><p>Turning moments into meaningful digital experiences.</p><button className={s.cta} onClick={()=>jump(140)}>View the collection <span aria-hidden="true">↗</span></button></div>
    <div className={s.panel} data-panel style={{backgroundImage:'url('+imageUrl(photos[6],1600)+'),radial-gradient(ellipse at 80% 85%,#f8ceae,transparent 58%),linear-gradient(140deg,#aab9d6,#f2d3cc)'}}>
     <canvas ref={canvas} className={s.cloud} aria-hidden="true"/>
     <div className={s.camera} data-camera><Camera/></div>
     <div className={s.topCopy} data-top-copy>Not just <strong>visuals</strong></div>
     <div className={s.bottomCopy} data-bottom-copy>Real <strong>products</strong> that run</div>
    </div>
    <div className={s.black} data-black aria-hidden="true"/>
    <div className={s.marquee} data-marquee aria-hidden="true"><span>Made for people.</span> <b>✺</b> Crafting <em>digital<br/>experiences</em> animation <strong>experiences.</strong> <b>✦</b> The next idea begins here.</div>
   </div>
  </section>
  <footer id="shoreline-credits" className={s.credits}>
   <h2>Image collection</h2><p>Independent motion study by IRIS. Photographs via Unsplash.</p>
   <div className={s.creditGrid}>{photos.map(photo=><a key={photo.title} href={photo.source} target="_blank" rel="noreferrer"><span>{photo.title}</span><small>{photo.author} ↗</small></a>)}</div>
   <Link href="/third-portfolio/ko/" prefetch={false}>Return to the portfolio ↗</Link>
  </footer>
 </main>
}
