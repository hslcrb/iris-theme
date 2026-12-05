"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import PlaceholderStage from "./PlaceholderStage";
import { clamp, revealProgress } from "./stage-motion.mjs";
import { gallery, services, projects } from "./studio-content";
import styles from "./studio.module.css";

const number = (value:number) => String(value+1).padStart(2,"0");

export default function StudioExperience() {
    const root = useRef<HTMLElement>(null);
    const rail = useRef<HTMLElement>(null);
    useEffect(() => {
        const element=root.current, galleryElement=rail.current;
        if (!element || !galleryElement) return;
        const targets=Array.from(element.querySelectorAll<HTMLElement>("[data-reveal]"));
        const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
        let raf=0;
        const paint=() => {
            raf=0;
            const h=Math.max(1,window.innerHeight);
            for (const target of targets) {
                // Measure the layout position rather than the previous visual reveal offset.
                let top=0;
                for (let node:HTMLElement|null=target;node;node=node.offsetParent as HTMLElement|null) top+=node.offsetTop;
                const value=motion.matches?1:revealProgress(top-window.scrollY,h);
                target.style.setProperty("--reveal",String(value));
            }
            const progress=motion.matches?0:clamp((h-galleryElement.getBoundingClientRect().top)/(h+galleryElement.offsetHeight),0,1);
            galleryElement.style.setProperty("--rail-shift",String((progress-.5)*2));
            element.dataset.enhanced="true";
        };
        const schedule=()=>{if (!raf) raf=requestAnimationFrame(paint);};
        window.addEventListener("scroll",schedule,{passive:true});
        window.addEventListener("resize",schedule);
        motion.addEventListener("change",schedule);
        paint();
        return ()=>{
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll",schedule);
            window.removeEventListener("resize",schedule);
            motion.removeEventListener("change",schedule);
            delete element.dataset.enhanced;
        };
    },[]);

    return (
        <main ref={root} className={styles.studio} lang="ko">
            <header className={styles.hero} id="top">
                <nav className={styles.nav} aria-label="스튜디오 내비게이션">
                    <a href="#about">ABOUT</a><a href="#services">SERVICES</a><a href="#projects">PROJECTS</a><a href="#contact">CONTACT</a>
                </nav>
                <h1 className={styles.heroTitle} lang="en">HI, I&apos;M RHEE</h1>
                <PlaceholderStage/>
                <div className={styles.heroBottom}>
                    <p>디지털 세계를 설계하고<br/>직접 만들어 가는<br/>AI 네이티브 개발자</p>
                    <a className={styles.cta} href="#contact">CONTACT ME</a>
                </div>
            </header>
            <section ref={rail} className={styles.gallery} aria-label="작업 갤러리">
                {gallery.map((row,i)=><div className={styles.rail} key={i}>
                    {row.map(card=><a className={styles.tile} href={card.href} key={card.title} aria-label={card.title}>
                        <Image src={card.image} alt="" fill sizes="(max-width: 600px) 68vw, 30vw"/>
                        <span>{card.title}</span>
                    </a>)}
                </div>)}
            </section>
            <section className={styles.about} id="about">
                <div className={styles.record} aria-hidden="true"/>
                <span className={styles.note} aria-hidden="true">♫</span>
                <div className={styles.aboutBody}>
                    <h2 className={styles.goldTitle} data-reveal lang="en">ABOUT ME</h2>
                    <p className={styles.aboutCopy}>
                        <span data-reveal>기획과 디자인, 그리고 개발을 연결합니다.</span>
                        <span data-reveal>AI와 웹 기술을 활용하여 사용자의 경험을 설계하고,</span>
                        <span data-reveal>정적인 화면을 움직이는 세계로 만들어 갑니다.</span>
                        <span data-reveal>아이디어가 실제 제품이 되는 순간을 탐구합니다.</span>
                    </p>
                    <a className={styles.cta} href="#contact" data-reveal>CONTACT ME</a>
                </div>
                <div className={styles.radio} aria-hidden="true"><i/></div>
                <svg className={styles.cursorArt} viewBox="0 0 100 120" aria-hidden="true"><defs><linearGradient id="sonic-cursor-gold" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ffff91"/><stop offset="1" stopColor="#dd9d00"/></linearGradient></defs><path fill="url(#sonic-cursor-gold)" stroke="#e2ad18" strokeWidth="5" strokeLinejoin="round" d="M14 6L92 69 60 73 79 103 58 115 39 83 17 105Z"/></svg>
            </section>
            <section className={styles.services} id="services">
                <h2 className={styles.inkTitle} data-reveal lang="en">SERVICES</h2>
                <ol className={styles.serviceList}>
                    {services.map(([name,description],i)=><li key={name} data-reveal>
                        <span className={styles.serviceNumber} aria-hidden="true">{number(i)}</span>
                        <div><h3 lang="en">{name}</h3><p>{description}</p></div>
                    </li>)}
                </ol>
            </section>
            <section className={styles.projects} id="projects">
                <h2 className={styles.goldTitle} data-reveal lang="en">PROJECT</h2>
                <div className={styles.projectStack}>
                    {projects.map((project,i)=><article className={styles.projectCard} id={"project-"+(i+1)} key={project.title} style={{zIndex:i+1}}>
                        <header className={styles.projectHeader}>
                            <span className={styles.projectNumber} aria-hidden="true">{number(i)}</span>
                            <div><p>{project.kind}</p><h3>{project.title}</h3></div>
                            <a href={project.href} className={styles.projectLink} target="_blank" rel="noreferrer">VIEW PROJECT ↗</a>
                        </header>
                        <div className={styles.mosaic}>
                            {project.images.map((src,index)=><div key={src} className={styles.mosaicImage}>
                                <Image src={src} alt={project.alt[index]} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 60vw, 55vw"/>
                            </div>)}
                        </div>
                    </article>)}
                </div>
            </section>
            <footer className={styles.footer} id="contact">
                <h2 className={styles.goldTitle} data-reveal>LET&apos;S CREATE</h2>
                <a className={styles.cta} href="https://github.com/hslcrb" target="_blank" rel="noreferrer">GITHUB ↗</a>
                <div className={styles.footerLinks}><Link href="/third-portfolio/ko/">제3 포트폴리오</Link><Link href="/development/">개발기</Link><a href="#top">BACK TO TOP ↑</a></div>
            </footer>
        </main>
    );
}
