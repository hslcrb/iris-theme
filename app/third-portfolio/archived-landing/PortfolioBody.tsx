"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
    AnimatePresence,
    MotionConfig,
    animate,
    motion,
    useAnimationFrame,
    useInView,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Check,
    Code2,
    Compass,
    GitBranch,
    Mail,
    Pause,
    Play,
    Plus,
    Sparkles,
} from "lucide-react";
import {
    capabilities,
    featuredProjects,
    formatQualificationDate,
    localize,
    portfolioCopy,
    profile,
    qualifications,
    supportingProjects,
    type FeaturedProject,
} from "./portfolio-content";
import type { PortfolioLocale } from "./locale";
import { LanguageLinks } from "./locale-links";
import { ProjectPreview } from "./ProjectPreview";
import styles from "./PortfolioBody.module.css";

function ProjectCard({ project, locale }: { project: FeaturedProject; locale: PortfolioLocale }) {
    const reduced = useReducedMotion();
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const rx = useSpring(useTransform(pointerY, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 170, damping: 24 });
    const ry = useSpring(useTransform(pointerX, [-0.5, 0.5], [-3, 3]), { stiffness: 170, damping: 24 });
    const move = (event: PointerEvent<HTMLElement>) => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
        pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
    };
    const copy = portfolioCopy[locale];
    return (
        <article
            className={styles.project}
            data-project={project.id}
            onPointerMove={move}
            onPointerLeave={() => {
                pointerX.set(0);
                pointerY.set(0);
            }}
        >
            <Link
                href={`/old-third-portfolio/${locale}/work/${project.id}/`}
                className={styles.projectVisual}
                aria-label={`${copy.viewProject}: ${localize(project.title, locale)}`}
            >
                <motion.div
                    className={styles.projectImage}
                    style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry }}
                >
                    <Image
                        src={project.image.src}
                        width={project.image.width}
                        height={project.image.height}
                        alt={localize(project.image.alt, locale)}
                        sizes="(max-width: 760px) 94vw, 60vw"
                    />
                </motion.div>
                <span className={styles.projectOpen}>
                    <ArrowUpRight size={28} aria-hidden="true" />
                </span>
            </Link>
            <div className={styles.projectHeading}>
                <div>
                    <p>{localize(project.category, locale)}</p>
                    <h3>
                        <Link href={`/old-third-portfolio/${locale}/work/${project.id}/`}>
                            {localize(project.title, locale)}
                        </Link>
                    </h3>
                </div>
                <span className={styles.projectYear}>2026</span>
            </div>
            <p className={styles.projectSummary}>{localize(project.summary, locale)}</p>
            <div className={styles.projectActions}>
                <Link href={`/old-third-portfolio/${locale}/work/${project.id}/`} className={styles.textLink}>
                    {copy.viewProject}
                    <ArrowRight size={19} aria-hidden="true" />
                </Link>
                <ProjectPreview projectId={project.id} locale={locale} />
            </div>
        </article>
    );
}

function ProjectRail({ locale }: { locale: PortfolioLocale }) {
    const viewport = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const inView = useInView(viewport, { amount: 0.15 });
    const reduced = useReducedMotion();
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [dragging, setDragging] = useState(false);
    const dragged = useRef(false);
    const [minimum, setMinimum] = useState(0);
    const direction = useRef(-1);
    const x = useMotionValue(0);
    const copy = portfolioCopy[locale];
    useEffect(() => {
        const measure = () => {
            if (!viewport.current || !track.current) return;
            const minimumX = Math.min(0, viewport.current.clientWidth - track.current.scrollWidth);
            setMinimum(minimumX);
            x.set(Math.max(minimumX, Math.min(0, x.get())));
        };
        const observer = new ResizeObserver(measure);
        if (viewport.current) observer.observe(viewport.current);
        if (track.current) observer.observe(track.current);
        measure();
        return () => observer.disconnect();
    }, [x]);
    useAnimationFrame((_time, delta) => {
        if (
            !inView ||
            reduced !== false ||
            paused ||
            hovered ||
            focused ||
            dragging ||
            minimum === 0 ||
            x.isAnimating()
        )
            return;
        let next = x.get() + direction.current * Math.min(delta, 40) * 0.018;
        if (next <= minimum || next >= 0) {
            direction.current *= -1;
            next = Math.max(minimum, Math.min(0, next));
        }
        x.set(next);
    });
    const shift = (amount: number) =>
        animate(
            x,
            Math.max(minimum, Math.min(0, x.get() + amount)),
            reduced ? { duration: 0 } : { type: "spring", stiffness: 110, damping: 25 },
        );
    return (
        <>
            <div className={styles.railTools}>
                <a
                    className={styles.textLink}
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {copy.allRepositories}
                    <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <div className={styles.railButtons}>
                    <button type="button" onClick={() => shift(370)} aria-label={copy.previousProject}>
                        <ArrowLeft size={20} />
                    </button>
                    <button
                        type="button"
                        onClick={() => setPaused(!paused)}
                        aria-label={paused ? copy.resumeGallery : copy.pauseGallery}
                        aria-pressed={paused}
                    >
                        {paused ? <Play size={17} /> : <Pause size={17} />}
                    </button>
                    <button type="button" onClick={() => shift(-370)} aria-label={copy.nextProject}>
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>
            <div
                ref={viewport}
                className={styles.railViewport}
                onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
                onPointerLeave={() => setHovered(false)}
                onFocusCapture={(event) => {
                    setFocused(true);
                    x.stop();
                    const card = (event.target as HTMLElement).closest("article");
                    if (!card || !viewport.current) return;
                    const item = card.getBoundingClientRect();
                    const area = viewport.current.getBoundingClientRect();
                    const correction =
                        item.left < area.left
                            ? area.left - item.left
                            : item.right > area.right
                              ? area.right - item.right
                              : 0;
                    if (correction) x.set(Math.max(minimum, Math.min(0, x.get() + correction)));
                }}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
                }}
                onPointerDownCapture={() => {
                    dragged.current = false;
                }}
                onClickCapture={(event) => {
                    if (dragged.current && event.detail > 0) {
                        event.preventDefault();
                        event.stopPropagation();
                    }
                }}
            >
                <motion.div
                    ref={track}
                    className={styles.rail}
                    style={{ x }}
                    drag={minimum < 0 ? "x" : false}
                    dragConstraints={{ left: minimum, right: 0 }}
                    dragElastic={0.08}
                    onDragStart={() => {
                        dragged.current = true;
                        setDragging(true);
                    }}
                    onDragEnd={() => setDragging(false)}
                >
                    {supportingProjects.map((project) => (
                        <motion.article
                            key={project.id}
                            className={styles.railCard}
                            data-kind={project.id}
                            whileHover={reduced ? undefined : { y: -8 }}
                        >
                            <div className={styles.railArtwork} aria-hidden="true">
                                {project.id === "frontend-lab" ? (
                                    <>
                                        <span className={styles.labBracket}>&lt; / &gt;</span>
                                        <span className={styles.artCaption}>FrontendLab</span>
                                    </>
                                ) : project.id === "hanbom-data" ? (
                                    <>
                                        <span className={styles.dataGrid}>
                                            {Array.from({ length: 32 }, (_, i) => (
                                                <i key={i} />
                                            ))}
                                        </span>
                                        <span className={styles.artCaption}>HANBOM DATA</span>
                                    </>
                                ) : project.id === "pka2xml" ? (
                                    <>
                                        <span className={styles.fileShift}>
                                            .pka
                                            <ArrowRight size={29} />
                                            .xml
                                        </span>
                                        <span className={styles.artCaption}>pka2xml</span>
                                    </>
                                ) : (
                                    <>
                                        <span className={styles.studioLayers}>
                                            <i />
                                            <i />
                                            <i />
                                        </span>
                                        <span className={styles.artCaption}>LabelStudio</span>
                                    </>
                                )}
                            </div>
                            <div className={styles.railText}>
                                <p className={styles.category}>{localize(project.category, locale)}</p>
                                <h3>{project.name}</h3>
                                <p>{localize(project.description, locale)}</p>
                                <a
                                    href={project.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onDragStart={(event) => event.preventDefault()}
                                >
                                    {copy.viewProject}
                                    <ArrowUpRight size={20} aria-hidden="true" />
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </>
    );
}

function Capabilities({ locale }: { locale: PortfolioLocale }) {
    const [active, setActive] = useState<string>("design");
    const reduced = useReducedMotion();
    const icons = { design: Compass, frontend: Code2, ai: Sparkles, delivery: GitBranch };
    return (
        <div className={styles.capabilities}>
            {capabilities.map((capability) => {
                const Icon = icons[capability.id];
                return (
                    <div
                        key={capability.id}
                        className={styles.capability}
                        data-active={active === capability.id}
                    >
                        <h3>
                            <button
                                type="button"
                                onClick={() => setActive(active === capability.id ? "" : capability.id)}
                                aria-expanded={active === capability.id}
                                aria-controls={`capability-${capability.id}`}
                            >
                                <Icon size={24} aria-hidden="true" />
                                <span>{localize(capability.title, locale)}</span>
                                <Plus size={21} className={styles.plus} aria-hidden="true" />
                            </button>
                        </h3>
                        <AnimatePresence initial={false}>
                            {active === capability.id && (
                                <motion.div
                                    id={`capability-${capability.id}`}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: reduced ? 0 : 0.24 }}
                                    className={styles.capabilityDetail}
                                >
                                    <p>{localize(capability.description, locale)}</p>
                                    <ul>
                                        {capability.tools.map((tool) => (
                                            <li key={tool}>{tool}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}

function Qualifications({ locale }: { locale: PortfolioLocale }) {
    const [active, setActive] = useState<string>(qualifications[0].id);
    const reduced = useReducedMotion();
    const copy = portfolioCopy[locale];
    return (
        <div className={styles.qualifications}>
            {qualifications.map((qualification) => (
                <motion.article
                    key={qualification.id}
                    layout={!reduced}
                    className={styles.qualification}
                    data-active={active === qualification.id}
                >
                    <button
                        type="button"
                        className={styles.qualificationButton}
                        onClick={() => setActive(active === qualification.id ? "" : qualification.id)}
                        aria-expanded={active === qualification.id}
                        aria-controls={`qualification-${qualification.id}`}
                    >
                        <span className={styles.qualificationSeal}>
                            {qualification.grade ?? <Check size={27} aria-hidden="true" />}
                        </span>
                        <span>
                            <span className={styles.qualificationDate}>
                                {formatQualificationDate(qualification.awarded, locale)} ·{" "}
                                {qualification.issuerShort}
                            </span>
                            <span className={styles.qualificationTitle}>
                                {localize(qualification.title, locale)}
                            </span>
                        </span>
                        <Plus className={styles.plus} size={22} aria-hidden="true" />
                    </button>
                    <AnimatePresence initial={false}>
                        {active === qualification.id && (
                            <motion.div
                                id={`qualification-${qualification.id}`}
                                className={styles.qualificationDetail}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: reduced ? 0 : 0.22 }}
                            >
                                <p>
                                    {localize(qualification.issuer, locale)}
                                    {qualification.grade
                                        ? ` · ${copy.grade} ${qualification.grade}`
                                        : ` · ${copy.nationalQualification}`}
                                </p>
                                {locale === "en" && <p lang="ko">{qualification.originalTitle}</p>}
                                <a
                                    href={qualification.informationUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {copy.issuerInformation}
                                    <ArrowUpRight size={17} aria-hidden="true" />
                                </a>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.article>
            ))}
        </div>
    );
}

export default function PortfolioBody({ locale }: { locale: PortfolioLocale }) {
    const copy = portfolioCopy[locale];
    return (
        <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 150, damping: 25 }}>
            <div className={styles.body}>
                <section
                    className={`${styles.section} ${styles.work}`}
                    id="work"
                    aria-labelledby="work-heading"
                >
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={styles.eyebrow}>{copy.selectedWork}</p>
                            <h2 id="work-heading">{copy.workHeading}</h2>
                        </div>
                        <p className={styles.sectionIntro}>{copy.workIntroduction}</p>
                    </div>
                    <div className={styles.projectGrid}>
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.id} project={project} locale={locale} />
                        ))}
                    </div>
                </section>
                <section className={`${styles.section} ${styles.more}`} aria-labelledby="more-heading">
                    <div className={styles.sectionHead}>
                        <h2 id="more-heading">{copy.moreWork}</h2>
                        <p className={styles.sectionIntro}>{copy.moreWorkIntroduction}</p>
                    </div>
                    <ProjectRail locale={locale} />
                </section>
                <section
                    className={`${styles.section} ${styles.about}`}
                    id="about"
                    aria-labelledby="about-heading"
                >
                    <div className={styles.aboutCopy}>
                        <p className={styles.eyebrow}>{localize(profile.name, locale)}</p>
                        <h2 id="about-heading">{copy.aboutHeading}</h2>
                        <p className={styles.aboutIntroduction}>{localize(profile.introduction, locale)}</p>
                        <p className={styles.aboutPractice}>{localize(profile.practice, locale)}</p>
                        <dl className={styles.profileFacts}>
                            <div>
                                <dt>{copy.education}</dt>
                                <dd>
                                    {localize(profile.school, locale)}
                                    <br />
                                    {localize(profile.department, locale)}
                                </dd>
                            </div>
                            <div>
                                <dt>{copy.location}</dt>
                                <dd>{localize(profile.location, locale)}</dd>
                            </div>
                        </dl>
                        <a href="#capabilities" className={styles.textLink}>
                            {copy.capabilities}
                            <ArrowDown size={19} aria-hidden="true" />
                        </a>
                    </div>
                    <figure className={styles.portrait}>
                        <div>
                            <Image
                                src={profile.portrait.src}
                                width={profile.portrait.width}
                                height={profile.portrait.height}
                                alt={copy.portraitAlt}
                                sizes="(max-width: 760px) 80vw, 35vw"
                            />
                        </div>
                        <figcaption>
                            {localize(profile.name, locale)}
                            <span>IRIS</span>
                        </figcaption>
                    </figure>
                </section>
                <section
                    className={`${styles.section} ${styles.skillsSection}`}
                    id="capabilities"
                    aria-labelledby="capabilities-heading"
                >
                    <h2 id="capabilities-heading">{copy.capabilities}</h2>
                    <Capabilities locale={locale} />
                </section>
                <section
                    className={`${styles.section} ${styles.credentials}`}
                    id="qualifications"
                    aria-labelledby="qualification-heading"
                >
                    <div>
                        <p className={styles.eyebrow}>{copy.credentials}</p>
                        <h2 id="qualification-heading">{copy.qualificationsHeading}</h2>
                    </div>
                    <Qualifications locale={locale} />
                </section>
                <footer className={`${styles.section} ${styles.contact}`} id="contact">
                    <p className={styles.eyebrow}>{copy.contact}</p>
                    <h2>{copy.contactHeading}</h2>
                    <p className={styles.contactIntroduction}>{copy.contactIntroduction}</p>
                    <a href={`mailto:${profile.email}`} className={styles.email}>
                        <Mail size={25} aria-hidden="true" />
                        {profile.email}
                        <ArrowUpRight size={31} aria-hidden="true" />
                    </a>
                    <div className={styles.footerLinks}>
                        <div>
                            <a href={profile.github} target="_blank" rel="noopener noreferrer">
                                GitHub
                                <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                            <Link href="/">{copy.mainSite}</Link>
                            <Link href="/development/">{copy.journal}</Link>
                        </div>
                        <nav aria-label={copy.language}>
                            <LanguageLinks locale={locale} />
                        </nav>
                    </div>
                </footer>
            </div>
        </MotionConfig>
    );
}
