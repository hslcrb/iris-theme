"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { ecosystemPose, clamp } from "./motion.mjs";
import { makeEcosystem, disposeScene } from "./scene";
import styles from "./EcosystemExperience.module.css";

const base = "/third-portfolio/levitating-ecosystem";
const photos = [
    { title:"The living surface", subtitle:"01 / Ground observation", photo:"photo-1755591169837-01288ab3c111", credit:"Riven Moss", source:"https://unsplash.com/photos/moss-covered-rocks-and-ferns-in-a-sunlit-forest-D2MGkerNYDw" },
    { title:"The ecosystem at work", subtitle:"02 / Natural processes", photo:"photo-1698675908112-66f28615431a", credit:"Dave Hoefler", source:"https://unsplash.com/photos/a-rock-covered-in-green-moss-and-leaves-6hkJCFsErmU" },
    { title:"A measurable world", subtitle:"03 / Field instrumentation", photo:"photo-1762535122771-d0730bea1351", credit:"Vladislav Anchuk", source:"https://unsplash.com/photos/weather-station-on-a-grassy-mountain-peak-dWHdH-wixQQ" },
];

function imageUrl(photo:string) {
    return "https://images.unsplash.com/"+photo+"?auto=format&fit=crop&w=1000&q=80";
}

export default function EcosystemExperience() {
    const track=useRef<HTMLDivElement>(null), stage=useRef<HTMLDivElement>(null), canvas=useRef<HTMLCanvasElement>(null);

    useEffect(()=>{
        const t=track.current, s=stage.current, c=canvas.current;
        if(!t||!s||!c)return;
        const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
        let disposed=false, inView=true, frame=0, target=0, current=0, last=0, clock=0;
        let pointerX=0,pointerY=0,offsetX=0,offsetY=0;
        let renderer:THREE.WebGLRenderer|undefined;
        let world:ReturnType<typeof makeEcosystem>|undefined;
        const camera=new THREE.PerspectiveCamera(43,1,.08,130);
        let exported:THREE.Object3D|undefined;
        let exportedSensor:THREE.Object3D|undefined;
        const exportedSatellites:THREE.Object3D[]=[];
        const abort=new AbortController();

        const paint=(p:number)=>{
            const pose=ecosystemPose(p);
            for(const key of ["hero","transition","ground","data","blur"] as const) s.style.setProperty("--"+key,String(pose[key]));
            s.style.setProperty("--camera-blur",reduced.matches?"0px":pose.blur.toFixed(2)+"px");
            s.style.setProperty("--approach",String(pose.approach));
            if(!renderer||!world||!exported)return;
            const {scene,background,main,satellites}=world;
            const drift=reduced.matches?0:clock;
            const floating=(1-pose.approach)*Math.sin(drift*.72)*.065;
            main.position.y=floating;
            if(exportedSensor)exportedSensor.visible=pose.approach>.5;
            main.rotation.y=(1-pose.approach)*Math.sin(drift*.18)*.055;
            exported.position.copy(main.position);exported.rotation.copy(main.rotation);
            satellites.forEach(({group,x,y,z,s:scale,phase},i)=>{
                group.position.set(x+Math.sin(drift*.19+phase)*.12,y+Math.sin(drift*.45+phase)*.11,z);
                group.scale.setScalar(scale*pose.satellites);
                const model=exportedSatellites[i];
                if(model){model.position.copy(group.position);model.scale.copy(group.scale);model.rotation.copy(group.rotation);}
            });
            const mobile=Math.max(0,Math.min(1,1-camera.aspect));
            camera.position.set(pose.camera[0]+offsetX*(1-pose.approach)*.28,pose.camera[1]+offsetY*.16,pose.camera[2]+mobile*4*(1-pose.approach));
            camera.lookAt(pose.target[0],pose.target[1],pose.target[2]);
            const fov=pose.fov+mobile*17;
            if(Math.abs(camera.fov-fov)>.015){camera.fov=fov;camera.updateProjectionMatrix();}
            background.position.copy(camera.position);
            background.material.uniforms.uTime.value=drift;
            renderer.render(scene,camera);
        };

        const measure=()=>{
            const offset=parseFloat(getComputedStyle(s).top)||0;
            target=clamp((offset-t.getBoundingClientRect().top)/Math.max(1,t.offsetHeight-s.clientHeight));
            if(reduced.matches)current=target;
        };
        const resize=()=>{
            const w=Math.max(1,s.clientWidth),h=Math.max(1,s.clientHeight);
            if(renderer){
                renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,w<700?1.3:1.8));
                renderer.setSize(w,h,false);
                camera.aspect=w/h;camera.updateProjectionMatrix();
            }
            measure();paint(current);
        };
        const animate=(now:number)=>{
            frame=0;
            if(disposed||!inView||document.hidden)return;
            const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;clock+=dt;
            current=reduced.matches?target:current+(target-current)*(1-Math.exp(-dt*10));
            if(Math.abs(current-target)<.00015)current=target;
            offsetX+=(pointerX-offsetX)*(1-Math.exp(-dt*4));
            offsetY+=(pointerY-offsetY)*(1-Math.exp(-dt*4));
            paint(current);
            frame=requestAnimationFrame(animate);
        };
        const start=()=>{if(!disposed&&inView&&!document.hidden&&!frame){last=0;frame=requestAnimationFrame(animate);}};
        const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;};
        const scroll=()=>{measure();start();};
        const visibility=()=>{if(document.hidden)stop();else{measure();start();}};
        const pointer=(event:PointerEvent)=>{
            if(reduced.matches||event.pointerType==="touch")return;
            const r=s.getBoundingClientRect();
            pointerX=(event.clientX-r.left)/Math.max(1,r.width)*2-1;
            pointerY=1-(event.clientY-r.top)/Math.max(1,r.height)*2;
        };
        const reset=()=>{pointerX=0;pointerY=0;};

        try {
            renderer=new THREE.WebGLRenderer({canvas:c,alpha:false,antialias:true,powerPreference:"high-performance"});
            renderer.outputColorSpace=THREE.SRGBColorSpace;
            renderer.toneMapping=THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure=1.04;
            world=makeEcosystem();
            // Keep the photographic fallback until all Blender nodes load.
            // No duplicate procedural geometry or reference media is rendered.
            fetch(base+"/scene.json",{signal:abort.signal}).then(res=>res.ok?res.json():null).then(async manifest=>{
                if(disposed||!world)return;
                if(manifest?.model!=="ecosystem.glb")throw new Error("Missing Blender asset manifest");
                const loaded=await new GLTFLoader().loadAsync(base+"/ecosystem.glb");
                if(disposed||!world){disposeScene(loaded.scene);return;}
                // Blender exports named scene groups in Y-up coordinates.
                const model=loaded.scene.getObjectByName("Island");
                if(!model){disposeScene(loaded.scene);throw new Error("Missing Blender island");}
                const models=world.satellites.map((_,i)=>loaded.scene.getObjectByName("Satellite"+i));
                const sensor=loaded.scene.getObjectByName("Field sensor");
                if(models.some(item=>!item)||!sensor){disposeScene(loaded.scene);throw new Error("Incomplete Blender scene");}
                exported=model;
                exportedSensor=sensor;
                for(const item of models) if(item) exportedSatellites.push(item);
                world.scene.add(loaded.scene);
                paint(current);
                if(renderer){s.dataset.graphics="live";s.dataset.modelSource="blender";}
            }).catch(()=>{if(!disposed)s.dataset.graphics="fallback";});
        } catch {
            renderer?.dispose();renderer=undefined;
            if(world){disposeScene(world.scene);world=undefined;}
            s.dataset.graphics="fallback";
        }
        const contextLost=(event:Event)=>{event.preventDefault();stop();renderer?.dispose();renderer=undefined;s.dataset.graphics="fallback";start();};
        c.addEventListener("webglcontextlost",contextLost);
        const observer=new IntersectionObserver(([entry])=>{
            inView=entry.isIntersecting;
            if(inView){measure();start();}else stop();
        },{rootMargin:"100px"});
        observer.observe(s);
        const dimensions=new ResizeObserver(resize);dimensions.observe(s);
        window.addEventListener("scroll",scroll,{passive:true});
        window.addEventListener("resize",resize,{passive:true});
        document.addEventListener("visibilitychange",visibility);
        reduced.addEventListener("change",scroll);
        s.addEventListener("pointermove",pointer,{passive:true});s.addEventListener("pointerleave",reset);
        measure();current=target;resize();start();
        return ()=>{
            disposed=true;abort.abort();stop();observer.disconnect();dimensions.disconnect();
            window.removeEventListener("scroll",scroll);window.removeEventListener("resize",resize);
            document.removeEventListener("visibilitychange",visibility);reduced.removeEventListener("change",scroll);
            s.removeEventListener("pointermove",pointer);s.removeEventListener("pointerleave",reset);
            c.removeEventListener("webglcontextlost",contextLost);
            if(world)disposeScene(world.scene);renderer?.dispose();
        };
    },[]);

    return (
        <main className={styles.experience}>
            <div className={styles.track} ref={track}>
                <div className={styles.stage} ref={stage} data-graphics="loading" data-model-source="none">
                    <div className={styles.backdrop} aria-hidden="true"><div className={styles.fallbackIsland}/><div className={styles.fallbackSatellite}/></div>
                    <canvas className={styles.canvas} ref={canvas} aria-hidden="true"/>
                    <header className={styles.header}>
                        <Link className={styles.brand} href="/third-portfolio/ko/"><span className={styles.mark}/>IRIS / FIELD LAB</Link>
                        <nav aria-label="Ecosystem navigation"><a href="#field">Our field</a><a href="#measure">The measurement</a><a href="#research">Research</a></nav>
                        <a className={styles.index} href="#research">Explore <span>↗</span></a>
                    </header>
                    <div className={styles.hero}>
                        <span className={styles.tag}>ENVIRONMENTAL INTELLIGENCE</span>
                        <h1>Measure the Living Planet</h1>
                    </div>
                    <div className={styles.transition} aria-hidden="true">From data chaos to<br/>science-backed,<br/>actionable insights.</div>
                    <div className={styles.ground}>
                        <p>Our ecosystem-level observations translate complex field signals into verifiable, repeatable evidence.</p>
                        <span>01 / UNDERSTANDING THE LIVING SURFACE</span>
                    </div>
                    <div className={styles.marker} aria-hidden="true"><i/> <span>FIELD OBSERVATION</span></div>
                    <div className={styles.telemetry} aria-hidden="true">
                        <div className={styles.telemetryTitle}><span className={styles.tag}>LIVE FIELD SYSTEM</span><p>Scientific credibility for<br/>meaningful climate action.</p></div>
                        <div className={styles.metric}><span>FIELD CONDITIONS</span><strong>24<sup>°</sup></strong><span className={styles.metricTag}>ILLUSTRATIVE</span><div className={styles.wave}/></div>
                        <div className={styles.report}><div className={styles.reportHeading}>MEASUREMENT OVERVIEW <span>●</span></div>{["Surface temperature","Soil moisture","Atmospheric humidity","Solar radiation"].map((label,i)=><div key={label} className={styles.reportRow}><span><i/> {label}</span><strong>{["24 °C","62 %","71 %","418 W/m²"][i]}</strong></div>)}<small>Simulated data · not live measurements</small></div>
                    </div>
                    <div className={styles.footer}><p><i/> THE LIVING WORLD, IN FOCUS.<br/>A SPATIAL STUDY BY IRIS</p><a href="#field">SCROLL TO EXPLORE <span>↓</span></a></div>
                </div>
                <span className={styles.fieldAnchor} id="field"/>
                <span className={styles.measureAnchor} id="measure"/>
            </div>
            <section className={styles.research} id="research">
                <div className={styles.researchHeading}><div><span className={styles.tag}>FIELD RESEARCH</span><h2>Understanding what the<br/>ecosystem does naturally.</h2></div><p>From a living surface to a measurable environment, a closer look reveals the relationships behind the landscape.</p></div>
                <div className={styles.cards}>{photos.map((photo,i)=><a key={photo.title} href={photo.source} target="_blank" rel="noreferrer" className={styles.card} style={{backgroundImage:"linear-gradient(180deg,transparent 42%,rgba(8,22,12,.82)),url("+imageUrl(photo.photo)+")",backgroundPosition:i===1?"65% 80%":"center"}}><span className={styles.cardIcon}>↗</span><div><small>{photo.subtitle}</small><h3>{photo.title}</h3><small>Photo: {photo.credit} / Unsplash</small></div></a>)}</div>
                <div className={styles.bottom}><span>IRIS — an experiment in interactive spatial storytelling.</span><Link href="/third-portfolio/ko/">Back to portfolio ↗</Link></div>
            </section>
        </main>
    );
}
