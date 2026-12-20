"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Minus, Plus, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapters, projects } from "@/lib/content";
import type { PublicRouteGroup } from "@/lib/public-route-index";

gsap.registerPlugin(ScrollTrigger);

export function IrisExperience({ routeGroups }: { routeGroups: PublicRouteGroup[] }) {
    const root = useRef<HTMLDivElement>(null);
    const menu = useRef<HTMLDialogElement>(null);
    const gallery = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);
    const [chapter, setChapter] = useState("01");
    const [frame, setFrame] = useState(1);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setChapter(entry.target.getAttribute("data-chapter") ?? "01");
                    }
                });
            },
            { rootMargin: "-20% 0px -50% 0px" },
        );
        root.current?.querySelectorAll("[data-chapter]").forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (paused) return;
        const media = gsap.matchMedia();
        const context = gsap.context(() => {
            media.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".cover-title span", {
                    yPercent: 108,
                    duration: 1.4,
                    stagger: 0.08,
                    ease: "power4.out",
                });
                gsap.from(".cover-flower", {
                    opacity: 0,
                    scale: 0.8,
                    rotate: -15,
                    duration: 1.8,
                    ease: "power3.out",
                    delay: 0.3,
                });
                gsap.to(".flower-drift", {
                    rotate: 5,
                    y: -18,
                    duration: 5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });

                gsap.timeline({
                    scrollTrigger: { trigger: ".cover", start: "top top", end: "bottom top", scrub: 1 },
                })
                    .to(".cover-title", { yPercent: 30, scale: 0.94, ease: "none" }, 0)
                    .to(".cover-flower", { yPercent: 18, rotate: 13, scale: 1.2, ease: "none" }, 0)
                    .to(".cover-bottom", { y: -50, opacity: 0, ease: "none" }, 0);

                gsap.to(".reading-progress", {
                    scaleX: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: root.current,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: true,
                    },
                });

                gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
                    gsap.from(element, {
                        y: 65,
                        opacity: 0,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: { trigger: element, start: "top 93%", once: true },
                    });
                });

                gsap.utils.toArray<HTMLElement>(".ink-line").forEach((line) => {
                    gsap.fromTo(
                        line,
                        { "--wipe": "0%" },
                        {
                            "--wipe": "100%",
                            ease: "none",
                            scrollTrigger: { trigger: line, start: "top 85%", end: "top 43%", scrub: 0.5 },
                        },
                    );
                });

                gsap.to(".manifesto-word", {
                    xPercent: -18,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".manifesto",
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1,
                    },
                });
                gsap.fromTo(
                    ".color-photo",
                    { scale: 1.28, filter: "grayscale(1)" },
                    {
                        scale: 1,
                        filter: "grayscale(0)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".color-break",
                            start: "top bottom",
                            end: "center center",
                            scrub: 0.7,
                        },
                    },
                );
                gsap.fromTo(
                    ".color-window",
                    { clipPath: "inset(20% 20% 20% 20%)" },
                    {
                        clipPath: "inset(0% 0% 0% 0%)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".color-break",
                            start: "top 85%",
                            end: "top top",
                            scrub: 0.8,
                        },
                    },
                );
                gsap.fromTo(
                    ".color-title",
                    { xPercent: -12 },
                    {
                        xPercent: 12,
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".color-break",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1,
                        },
                    },
                );

                gsap.utils.toArray<HTMLElement>(".project-word").forEach((word) => {
                    gsap.fromTo(
                        word,
                        { xPercent: -9 },
                        {
                            xPercent: 8,
                            ease: "none",
                            scrollTrigger: {
                                trigger: word.closest("article"),
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1,
                            },
                        },
                    );
                });

                gsap.fromTo(
                    ".about-photo img",
                    { yPercent: -12, scale: 1.2 },
                    {
                        yPercent: 8,
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".about-photo",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1,
                        },
                    },
                );
                gsap.to(".closing-flower", {
                    rotate: 35,
                    yPercent: -15,
                    ease: "none",
                    scrollTrigger: { trigger: ".closing", start: "top bottom", end: "bottom top", scrub: 1 },
                });
            });

            media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
                const track = gallery.current;
                if (!track) return;
                track.scrollLeft = 0;
                const distance = () => track.scrollWidth - track.clientWidth;
                gsap.to(".visual-track", {
                    x: () => -distance(),
                    ease: "none",
                    scrollTrigger: {
                        id: "iris-gallery",
                        trigger: ".visual-essay",
                        start: "top top",
                        end: () => `+=${distance()}`,
                        pin: true,
                        scrub: 0.8,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => setFrame(Math.min(3, Math.floor(self.progress * 3) + 1)),
                    },
                });
            });
        }, root);

        let disposed = false;
        const alignGalleryHash = () => {
            const scene = ScrollTrigger.getById("iris-gallery");
            if (scene && window.location.hash === "#visual-notes") {
                window.scrollTo({ top: scene.start + 1, behavior: "instant" });
            }
        };
        const refresh = () => ScrollTrigger.refresh();
        document.fonts.ready.then(() => {
            if (!disposed) {
                refresh();
                alignGalleryHash();
            }
        });
        window.addEventListener("load", refresh);
        window.addEventListener("hashchange", alignGalleryHash);
        return () => {
            disposed = true;
            window.removeEventListener("load", refresh);
            window.removeEventListener("hashchange", alignGalleryHash);
            media.revert();
            context.revert();
        };
    }, [paused]);

    function moveGallery(direction: number) {
        const track = gallery.current;
        if (!track) return;
        const scene = ScrollTrigger.getById("iris-gallery");
        if (scene) {
            const next = Math.max(0, Math.min(2, frame - 1 + direction));
            window.scrollTo({
                top: scene.start + (scene.end - scene.start) * (next / 2),
                behavior: paused ? "instant" : "smooth",
            });
        } else {
            track.scrollBy({
                left: direction * track.clientWidth,
                behavior:
                    window.matchMedia("(prefers-reduced-motion: reduce)").matches || paused
                        ? "instant"
                        : "smooth",
            });
        }
    }

    function closeMenu() {
        menu.current?.close();
    }

    function navigateChapter(event: MouseEvent<HTMLAnchorElement>, id: string) {
        closeMenu();
        const scene = ScrollTrigger.getById("iris-gallery");
        if (id === "visual-notes" && scene) {
            event.preventDefault();
            window.history.pushState(null, "", "#visual-notes");
            window.scrollTo({ top: scene.start + 1, behavior: "smooth" });
        }
    }

    return (
        <div ref={root} className="iris-site" data-motion={paused ? "paused" : "playing"}>
            <a className="skip-link" href="#perspective">
                Skip to the story
            </a>
            <header className="site-header">
                <a href="#beginning" className="wordmark" aria-label="IRIS, back to beginning" data-deep-mode-trigger="logo">
                    <span className="wordmark-glyph">
                        iris<span className="wordmark-dot">.</span>
                    </span>
                </a>
                <span className="header-caption">THE WORLD OF RHEE</span>
                <nav className="desktop-nav" aria-label="Main navigation">
                    <Link href="/third-portfolio/ko/" prefetch={false}>Third Portfolio</Link>
                    <Link href="/old-third-portfolio/ko/" prefetch={false}>Archived Third Portfolio</Link>
                    <a href="/portfolio-shows/">Portfolio shows</a>
                    <a href="/3d-worlds/">3D Worlds</a>
                    <a href="#selected-work">Selected work</a>
                    <a href="#about">About</a>
                    <a href="#elsewhere">
                        Elsewhere <ArrowUpRight size={14} />
                    </a>
                </nav>
                <button
                    className="index-button"
                    type="button"
                    onClick={() => menu.current?.showModal()}
                    aria-label="Open chapter and page index"
                >
                    Index <Plus size={17} />
                </button>
            </header>
            <div className="reading-progress" aria-hidden="true" />

            <dialog
                ref={menu}
                className="index-dialog"
                aria-label="Chapter and page index"
                onClick={(event) => {
                    if (event.target === menu.current) closeMenu();
                }}
            >
                <div className="index-content">
                    <div className="index-top">
                        <span className="eyebrow">AN UNFOLDING INDEX</span>
                        <button type="button" onClick={closeMenu} aria-label="Close chapter index">
                            <X size={25} />
                        </button>
                    </div>
                    <nav aria-label="Chapter index">
                        {chapters.map((item) => (
                            <a key={item.id} href={`#${item.id}`} onClick={(event) => navigateChapter(event, item.id)}>
                                <span>{item.number}</span>
                                {item.label}
                                <ArrowUpRight />
                            </a>
                        ))}
                    </nav>
                    <nav className="index-route-nav" aria-labelledby="index-route-heading">
                        <a href="/3d-worlds/">3D Worlds · 3D 월드</a>
                        <div className="index-route-heading">
                            <h2 id="index-route-heading">All pages</h2>
                            <span>{routeGroups.reduce((count, group) => count + group.links.length, 0)} links</span>
                        </div>
                        <div className="index-route-groups">
                            {routeGroups.map((group) => (
                                <section className="index-route-group" key={group.title}>
                                    <h3>{group.title}</h3>
                                    <ul>
                                        {group.links.map((route) => (
                                            <li key={route.href}>
                                                <a href={route.href}>
                                                    <span className="index-route-copy">
                                                        <span className="index-route-label">{route.label}</span>
                                                        <span className="index-route-path">{route.href}</span>
                                                    </span>
                                                    <ArrowUpRight aria-hidden="true" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </nav>
                    <div className="index-bottom">
                        <span>RHEE CREATIVE</span>
                        <span>THOUGHT. ART. POSSIBILITY.</span>
                    </div>
                </div>
            </dialog>

            <main>
                <section className="cover" id="beginning" data-chapter="01" aria-labelledby="cover-heading">
                    <div className="cover-kicker">
                        <span>INDEPENDENT IN SPIRIT.</span>
                        <span>CONNECTED BY CURIOSITY.</span>
                    </div>
                    <h1 className="cover-title" id="cover-heading" aria-label="IRIS">
                        <span aria-hidden="true">I</span>
                        <span aria-hidden="true">R</span>
                        <span aria-hidden="true">I</span>
                        <span aria-hidden="true">S</span>
                    </h1>
                    <div className="cover-flower">
                        <div className="flower-drift">
                            <Image
                                src="/images/iris-hero.webp"
                                alt="An iris unfolding, its sculptural petals suspended in space"
                                width={1000}
                                height={1200}
                                priority
                                sizes="(max-width: 700px) 90vw, 45vw"
                            />
                        </div>
                    </div>
                    <span className="cover-side">A PERSONAL UNIVERSE, IN BLOOM</span>
                    <div className="cover-bottom">
                        <p className="cover-intro">
                            A mind in motion.
                            <br />A world <em>in the making.</em>
                        </p>
                        <div className="cover-description">
                            <p>
                                Thinker. Artist. Maker.
                                <br />
                                Many ways of seeing.
                                <br />
                                One continuous becoming.
                            </p>
                            <a href="#perspective" className="scroll-link">
                                SCROLL TO UNFOLD <ArrowDown size={18} />
                            </a>
                        </div>
                    </div>
                    <div className="cover-foot">
                        <span>RHEE CREATIVE</span>
                        <span>SEOUL / SUWON, KR</span>
                        <span>EST. IN CURIOSITY</span>
                    </div>
                </section>

                <section
                    className="manifesto dark-section"
                    id="perspective"
                    data-chapter="02"
                    aria-labelledby="perspective-heading"
                >
                    <div className="section-meta">
                        <span>01 / A WAY OF SEEING</span>
                        <Asterisk size={23} strokeWidth={1} />
                        <span>EVERYTHING IS CONNECTED</span>
                    </div>
                    <div className="manifesto-body">
                        <h2 id="perspective-heading">
                            <span className="ink-line">
                                <span>I think.</span>
                            </span>
                            <br />
                            <span className="ink-line">
                                <span>I feel.</span>
                            </span>
                            <br />
                            <span className="ink-line italic-line">
                                <span>I make.</span>
                            </span>
                        </h2>
                        <div className="manifesto-aside reveal">
                            <span className="eyebrow">
                                THE SAME CURIOSITY.
                                <br />
                                DIFFERENT FORMS.
                            </span>
                            <p>
                                I move between philosophy, art, and technology. A question can become a piece
                                of writing. A feeling can become an image. An idea can become something you
                                can use.
                            </p>
                            <p>
                                I don’t separate the things I love.
                                <br />I let them change each other.
                            </p>
                        </div>
                    </div>
                    <div className="manifesto-bottom">
                        <span className="manifesto-word" aria-hidden="true">
                            NO SINGLE DEFINITION.
                        </span>
                        <p className="eyebrow">A PRACTICE OF PAYING ATTENTION.</p>
                    </div>
                </section>

                <section className="color-break" aria-label="An iris returning to full color">
                    <div className="color-window">
                        <Image
                            className="color-photo"
                            src="/images/iris-color.webp"
                            alt="Saturated violet iris petals, revealing every fold and texture"
                            fill
                            sizes="100vw"
                        />
                        <div className="color-shade" />
                    </div>
                    <div className="color-note">
                        <span>AN INTERRUPTION.</span>
                        <span>LET SOMETHING SURPRISE YOU.</span>
                    </div>
                    <p className="color-title">
                        FEEL <em>everything.</em>
                    </p>
                    <span className="color-caption">SOME THINGS REFUSE TO STAY BLACK & WHITE.</span>
                    <div className="rgb-scratch" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </div>
                </section>

                <section
                    className="visual-essay"
                    id="visual-notes"
                    data-chapter="03"
                    aria-labelledby="visual-heading"
                >
                    <div className="essay-header">
                        <h2 className="eyebrow" id="visual-heading">
                            02 / SMALL OBSERVATIONS, WIDE WORLDS
                        </h2>
                        <div className="gallery-controls">
                            <span aria-live="polite">0{frame} / 03</span>
                            <button
                                type="button"
                                aria-label="Previous visual note"
                                onClick={() => moveGallery(-1)}
                            >
                                <ArrowLeft size={20} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next visual note"
                                onClick={() => moveGallery(1)}
                            >
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                    <div
                        className="visual-gallery"
                        ref={gallery}
                        onScroll={(event) => {
                            if (
                                !ScrollTrigger.getAll().some(
                                    (trigger) => trigger.vars.trigger === ".visual-essay",
                                )
                            )
                                setFrame(
                                    Math.round(
                                        event.currentTarget.scrollLeft / event.currentTarget.clientWidth,
                                    ) + 1,
                                );
                        }}
                    >
                        <div className="visual-track">
                            <article className="visual-panel first-panel">
                                <div className="visual-image">
                                    <Image
                                        src="/images/nature.webp"
                                        alt="An orange poppy opening against a soft green background"
                                        fill
                                        sizes="(max-width: 900px) 90vw, 58vw"
                                    />
                                </div>
                                <div className="visual-copy">
                                    <span className="eyebrow">OBSERVATION 01 / NATURE</span>
                                    <h3>
                                        Nothing grows
                                        <br />
                                        <em>in a straight line.</em>
                                    </h3>
                                    <p>
                                        There is a kind of intelligence in growing slowly. In taking a
                                        different shape.
                                    </p>
                                    <span className="swipe-hint">
                                        SCROLL OR SWIPE TO EXPLORE <ArrowRight size={17} />
                                    </span>
                                </div>
                            </article>
                            <article className="visual-panel second-panel">
                                <div className="visual-image">
                                    <Image
                                        src="/images/architecture.webp"
                                        alt="Architectural forms shaped by light and space"
                                        fill
                                        sizes="(max-width: 900px) 90vw, 58vw"
                                    />
                                </div>
                                <div className="visual-copy">
                                    <span className="eyebrow">OBSERVATION 02 / STRUCTURE</span>
                                    <h3>
                                        Structure can
                                        <br />
                                        <em>hold a feeling.</em>
                                    </h3>
                                    <p>
                                        A space. A sentence. A system. What we build changes how we experience
                                        the world.
                                    </p>
                                </div>
                            </article>
                            <article className="visual-panel third-panel">
                                <div className="visual-image">
                                    <Image
                                        src="/images/water.webp"
                                        alt="Water and light in constant movement"
                                        fill
                                        sizes="(max-width: 900px) 90vw, 58vw"
                                    />
                                </div>
                                <div className="visual-copy">
                                    <span className="eyebrow">OBSERVATION 03 / CHANGE</span>
                                    <h3>
                                        Stay open.
                                        <br />
                                        <em>Keep becoming.</em>
                                    </h3>
                                    <p>
                                        I’m interested in the space between what something is and what it
                                        could be.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                    <span className="essay-footer">
                        PHOTOGRAPHIC NOTES / A WAY TO LOOK, NOT A PLACE TO ARRIVE
                    </span>
                </section>

                <section
                    className="work-section"
                    id="selected-work"
                    data-chapter="04"
                    aria-labelledby="work-heading"
                >
                    <div className="section-meta">
                        <span>03 / SELECTED WORK</span>
                        <span>EXPLORATIONS THAT BECAME REAL</span>
                    </div>
                    <div className="work-heading reveal">
                        <h2 id="work-heading">
                            Ideas,
                            <br />
                            <em>made real.</em>
                        </h2>
                        <p>
                            Curiosity is a beginning.
                            <br />
                            Making is how I follow it through.
                            <br />
                            <Link href="/third-portfolio/ko/" prefetch={false}>
                                THIRD PORTFOLIO / 2026 <ArrowUpRight size={17} />
                            </Link>
                            <br />
                            <a href="/portfolio-shows/">
                                WATCH THE PORTFOLIO / 3:00 <ArrowUpRight size={17} />
                            </a>
                            <br />
                            <a href="https://rheehose.com/projects" target="_blank" rel="noreferrer">
                                VIEW THE FULL PORTFOLIO <ArrowUpRight size={17} />
                            </a>
                        </p>
                    </div>
                    <div className="project-list">
                        {projects.map((project, index) => (
                            <article key={project.name} className={`project project-${index + 1}`}>
                                <div className="project-art" aria-hidden="true">
                                    <span className="project-word">{project.word}</span>
                                    {index === 0 && (
                                        <div className="art-caption">
                                            <span>THOUGHT</span>
                                            <Plus />
                                            <span>FORM</span>
                                        </div>
                                    )}
                                    {index === 1 && (
                                        <div className="code-fragment">
                                            &lt;possibility&gt;
                                            <br />
                                            <span>what’s inside?</span>
                                            <br />
                                            &lt;/possibility&gt;
                                        </div>
                                    )}
                                    {index === 2 && (
                                        <div className="data-fragment">
                                            <span>FOR EVERYONE.</span>
                                            <span>BY DESIGN.</span>
                                        </div>
                                    )}
                                    {index === 3 && (
                                        <div className="feeling-fragment">
                                            a place to <em>belong.</em>
                                        </div>
                                    )}
                                </div>
                                <div className="project-info">
                                    <span className="eyebrow">
                                        {project.number} / {project.category}
                                    </span>
                                    <h3>
                                        <a href={project.href} target="_blank" rel="noreferrer">
                                            {project.name}
                                            <ArrowUpRight aria-hidden="true" />
                                        </a>
                                    </h3>
                                    <p>{project.description}</p>
                                    <a
                                        className="project-link"
                                        href={project.href}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        EXPLORE PROJECT <ArrowUpRight size={17} />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="about-section"
                    id="about"
                    data-chapter="05"
                    aria-labelledby="about-heading"
                >
                    <div className="section-meta">
                        <span>04 / THE PERSON BEHIND THE PRACTICE</span>
                        <span>ALWAYS A WORK IN PROGRESS</span>
                    </div>
                    <h2 className="about-heading reveal" id="about-heading">
                        More than
                        <br />
                        <em>one thing.</em>
                    </h2>
                    <div className="about-grid">
                        <div className="about-photo">
                            <Image
                                src="/images/iris-hero.webp"
                                alt="The intricate overlapping forms of an iris flower"
                                fill
                                sizes="(max-width: 700px) 90vw, 45vw"
                            />
                            <span className="image-caption">IRIS / A STUDY IN POSSIBILITY</span>
                        </div>
                        <div className="about-copy">
                            <span className="eyebrow">I’M RHEE. ALSO KNOWN AS IRIS.</span>
                            <p className="about-lead">
                                A thinker by instinct.
                                <br />
                                An artist by sensibility.
                                <br />A maker by practice.
                            </p>
                            <p>
                                I’m drawn to questions that don’t fit neatly into one discipline. How do we
                                see? What do we value? What happens when an idea becomes an experience?
                            </p>
                            <p>
                                My path has moved through Scratch, physical experiments, and 3D printing, back
                                into coding in 2023, and into an expanding collection of tools and digital
                                spaces.
                            </p>
                            <p>
                                Today, I keep making — and recording the process. The questions, the attempts,
                                the things learned along the way.
                            </p>
                            <a
                                className="text-link"
                                href="https://rheehose.com/about"
                                target="_blank"
                                rel="noreferrer"
                            >
                                A LITTLE MORE ABOUT ME <ArrowUpRight size={18} />
                            </a>
                        </div>
                    </div>
                    <div className="practice-words" aria-label="Thought, art, code, life">
                        <span>THOUGHT</span>
                        <Asterisk />
                        <span>ART</span>
                        <Asterisk />
                        <span>CODE</span>
                        <Asterisk />
                        <em>LIFE</em>
                    </div>
                </section>

                <section
                    className="writing-section dark-section"
                    id="writing"
                    data-chapter="06"
                    aria-labelledby="writing-heading"
                >
                    <div className="section-meta">
                        <span>05 / WORDS & QUESTIONS</span>
                        <span>THINKING, IN THE OPEN</span>
                    </div>
                    <div className="writing-layout">
                        <span className="large-quote" aria-hidden="true">
                            “
                        </span>
                        <h2 id="writing-heading" className="reveal">
                            Not everything
                            <br />
                            needs <em>an answer.</em>
                            <br />
                            Some things need
                            <br />
                            <span className="ink-line">
                                <span>a closer look.</span>
                            </span>
                        </h2>
                        <div className="writing-note reveal">
                            <p>
                                Writing is another way of making.
                                <br />A place for thoughts to take shape,
                                <br />
                                for questions to stay a little longer.
                            </p>
                            <div className="writing-development">
                                <Link className="text-link development-link" href="/third-portfolio/ko/">Third Portfolio</Link>
                                <Link className="text-link development-link" href="/development/">
                                    Development journal <ArrowUpRight size={22} aria-hidden="true" />
                                </Link>
                                <p>The decisions, experiments and checks behind IRIS.</p>
                                <Link className="text-link development-link" href="/docs/" prefetch={false}>Repository documents <ArrowUpRight size={22} aria-hidden="true" /></Link>
                            </div>
                            <a
                                className="text-link"
                                href="https://rheehose.com/blog"
                                target="_blank"
                                rel="noreferrer"
                            >
                                READ THE BLOG <ArrowUpRight size={19} />
                            </a>
                            <a
                                className="text-link archive-link"
                                href="https://rheehose.com/archives"
                                target="_blank"
                                rel="noreferrer"
                            >
                                EXPLORE THE ARCHIVE <ArrowUpRight size={19} />
                            </a>
                        </div>
                    </div>
                    <span className="writing-footnote">THE STORY IS STILL BEING WRITTEN.</span>
                </section>

                <section
                    className="closing"
                    id="elsewhere"
                    data-chapter="07"
                    aria-labelledby="closing-heading"
                >
                    <div className="section-meta">
                        <span>06 / THIS IS ONLY A BEGINNING</span>
                        <span>FOLLOW YOUR CURIOSITY</span>
                    </div>
                    <div className="closing-heading">
                        <h2 id="closing-heading" className="reveal">
                            There’s
                            <br />
                            <em>more to me.</em>
                        </h2>
                        <div className="closing-flower" aria-hidden="true">
                            <Image
                                src="/images/iris-hero.webp"
                                alt=""
                                width={600}
                                height={700}
                                sizes="30vw"
                            />
                        </div>
                    </div>
                    <div className="doors">
                        <a href="https://rheehose.com" target="_blank" rel="noreferrer">
                            <span className="door-number">01</span>
                            <span>
                                My universe<small>THE MAIN SITE</small>
                            </span>
                            <ArrowUpRight />
                        </a>
                        <a href="https://rheehose.com/projects" target="_blank" rel="noreferrer">
                            <span className="door-number">02</span>
                            <span>
                                The work<small>PROJECTS & PORTFOLIO</small>
                            </span>
                            <ArrowUpRight />
                        </a>
                        <a href="https://rheehose.com/blog" target="_blank" rel="noreferrer">
                            <span className="door-number">03</span>
                            <span>
                                The thoughts<small>WRITING & OBSERVATIONS</small>
                            </span>
                            <ArrowUpRight />
                        </a>
                        <a href="https://github.com/hslcrb" target="_blank" rel="noreferrer">
                            <span className="door-number">04</span>
                            <span>
                                The source<small>CODE & EXPERIMENTS</small>
                            </span>
                            <ArrowUpRight />
                        </a>
                    </div>
                    <div className="contact-row">
                        <p>
                            Something on your mind?
                            <br />
                            <em>Let’s see where it leads.</em>
                        </p>
                        <a href="mailto:hee@rheehose.com">
                            hee@rheehose.com <ArrowUpRight size={24} />
                        </a>
                    </div>
                    <div className="footer-word" aria-hidden="true">
                        IRIS
                    </div>
                    <footer className="site-footer">
                        <span>© {new Date().getFullYear()} RHEE CREATIVE</span>
                        <span>MADE OF THOUGHT, FEELING & CODE.</span>
                        <a href="#beginning">
                            BACK TO THE BEGINNING <ArrowUpRight size={14} />
                        </a>
                    </footer>
                </section>
            </main>
            <div className="reading-tools">
                <span>
                    {chapter} <Minus size={12} /> 07
                </span>
                <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>
                    {paused ? "RESUME MOTION" : "PAUSE MOTION"}
                </button>
            </div>
        </div>
    );
}
