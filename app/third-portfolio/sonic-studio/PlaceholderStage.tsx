"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { damp, pointerTarget } from "./stage-motion.mjs";
import styles from "./studio.module.css";

export default function PlaceholderStage() {
    const host = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const element = host.current, surface = canvas.current;
        if (!element || !surface) return;
        let renderer: THREE.WebGLRenderer;
        try { renderer = new THREE.WebGLRenderer({canvas:surface,alpha:true,antialias:true,powerPreference:"low-power"}); }
        catch { return; }
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34,1,.1,50);
        camera.position.set(0,0,8.8);
        // The single box is intentionally temporary. Replace this group with the licensed model later.
        const subject = new THREE.Group();
        const geometry = new THREE.BoxGeometry(2.45,2.8,1.1);
        const material = new THREE.MeshStandardMaterial({color:0xe1cd25,roughness:.35,metalness:.12});
        const box = new THREE.Mesh(geometry,material);
        subject.add(box); scene.add(subject);
        scene.add(new THREE.HemisphereLight(0xfffbd0,0x4c3800,2.5));
        const key = new THREE.DirectionalLight(0xfff9cc,3.3); key.position.set(-3,4,5); scene.add(key);
        const rim = new THREE.DirectionalLight(0xffe54c,2.2); rim.position.set(4,0,-2); scene.add(rim);
        renderer.setClearColor(0,0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let targetX=0,targetY=0,x=0,y=0,raf=0,last=0,visible=true,contextLost=false;
        const draw = () => {
            subject.rotation.set(.12+y*.32,-.48+x*.53,-.13+x*.10);
            subject.position.set(x*.34,-y*.24,0);
            renderer.render(scene,camera);
        };
        const resize = () => {
            const w=Math.max(1,element.clientWidth), h=Math.max(1,element.clientHeight);
            camera.aspect=w/h; camera.updateProjectionMatrix();
            renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1500000/(w*h))));
            renderer.setSize(w,h,false); if (!contextLost) draw();
        };
        const stop = () => { cancelAnimationFrame(raf); raf=0; last=0; };
        const tick = (now:number) => {
            raf=0;
            if (!visible || motion.matches || document.hidden || contextLost) return;
            const dt=last ? (now-last)/1000 : 1/60; last=now;
            x=damp(x,targetX,dt); y=damp(y,targetY,dt);
            draw(); raf=requestAnimationFrame(tick);
        };
        const start = () => {
            stop();
            if (contextLost) return;
            if (motion.matches) { x=0;y=0;draw(); }
            else if (visible && !document.hidden) raf=requestAnimationFrame(tick);
        };
        const hero = element.closest("header");
        const pointer = (event:PointerEvent) => {
            if (!hero || event.pointerType==="touch" || motion.matches) return;
            [targetX,targetY]=pointerTarget(event.clientX,event.clientY,hero.getBoundingClientRect());
        };
        const reset = () => { targetX=0;targetY=0; };
        const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start();});
        const sizeObserver = new ResizeObserver(resize);
        const lose = (event:Event) => {event.preventDefault();contextLost=true;stop();delete element.dataset.ready;};
        const restore = () => {contextLost=false;resize();element.dataset.ready="true";start();};
        surface.addEventListener("webglcontextlost",lose);
        surface.addEventListener("webglcontextrestored",restore);
        hero?.addEventListener("pointermove",pointer as EventListener);
        hero?.addEventListener("pointerleave",reset);
        motion.addEventListener("change",start);
        document.addEventListener("visibilitychange",start);
        resize(); element.dataset.ready="true";
        observer.observe(element); sizeObserver.observe(element); start();
        return () => {
            stop();observer.disconnect();sizeObserver.disconnect();
            hero?.removeEventListener("pointermove",pointer as EventListener);
            hero?.removeEventListener("pointerleave",reset);
            motion.removeEventListener("change",start);
            document.removeEventListener("visibilitychange",start);
            surface.removeEventListener("webglcontextlost",lose);
            surface.removeEventListener("webglcontextrestored",restore);
            geometry.dispose();material.dispose();renderer.dispose();delete element.dataset.ready;
        };
    },[]);
    return <div className={styles.stage} ref={host} aria-hidden="true"><div className={styles.boxFallback}/><canvas ref={canvas}/></div>;
}
