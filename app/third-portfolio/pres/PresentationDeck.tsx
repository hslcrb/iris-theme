"use client";

import {
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent,
    type TouchEvent,
} from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Layers3 } from "lucide-react";
import Link from "next/link";
import styles from "./PresentationDeck.module.css";

const ex = (text: string | number) => `Ex: ${text}`;
const sourceUrl = "https://www.figma.com/design/90QrsoSCW2J9PLhK66lyQy/?node-id=2328-57";

const chapters = [
    { id: "cover", label: "The opening", stage: "Introduction", title: "Made for the moment.", note: "Introduce the product and the design question. This is an example study, ready to be replaced with your own work.", time: "10 seconds" },
    { id: "overview", label: "The question", stage: "Problem", title: "Information is not a reason.", note: "Explain the existing problem, then the intended change. Keep the product, problem and design goal connected.", time: "30 seconds" },
    { id: "research", label: "The insight", stage: "Research", title: "Keep the brand. Find the feeling.", note: "Explain the brand decision. Read the opening and empathy lines aloud, and describe why each belongs here.", time: "40 seconds" },
    { id: "references", label: "The reference", stage: "Research", title: "Borrow the logic. Make it yours.", note: "Choose two useful patterns from the reference. Explain the relationship you are adapting, rather than reading every row.", time: "40 seconds" },
    { id: "structure", label: "The structure", stage: "Strategy", title: "A story, before a screen.", note: "Trace the opening, empathy and evidence through the plan and into the wireframe. Select a section to show its place.", time: "40 seconds" },
    { id: "comparison", label: "The change", stage: "Outcome", title: "Make the first screen matter.", note: "Move the comparison control. Explain what changed and why it helps the visitor; the visuals here are wireframe examples.", time: "40 seconds" },
    { id: "final", label: "The result", stage: "Outcome", title: "One considered experience.", note: "Show the full story and close with one lesson. Replace example previews with your final design before presenting the actual project.", time: "20 seconds" },
] as const;

const referencePatterns = [
    { label: "Hook", observation: "A single occasion leads the first screen.", adaptation: "Lead with the holiday table, then introduce the cake.", reason: "Give the product a place in the visitor’s life." },
    { label: "Empathy", observation: "The copy answers a familiar concern.", adaptation: "Acknowledge the gathering date before discussing delivery.", reason: "Resolve a question at the moment it arises." },
    { label: "Evidence", observation: "Close-up details support the main promise.", adaptation: "Use a clear cross-section to explain the layers and texture.", reason: "Let the image substantiate the description." },
    { label: "Information", observation: "Practical details follow the product story.", adaptation: "Group size, contents, delivery and thawing into readable sections.", reason: "Make the information easy to compare and revisit." },
    { label: "Conversion", observation: "The ending offers an understandable next step.", adaptation: "Separate gifting from buying for your own gathering.", reason: "Make the next decision feel specific and simple." },
] as const;

const pageSections = [
    { title: "Hook", copy: "The centerpiece of your holiday table." },
    { title: "Empathy", copy: "The date is set. Prepare the cake." },
    { title: "Product evidence", copy: "Four layers, one considered bite." },
    { title: "Brand confidence", copy: "A familiar chocolate, made to share." },
    { title: "Customer reviews", copy: "Read the experiences of other buyers." },
    { title: "Serving & size", copy: "Find the right fit for your gathering." },
    { title: "Gift contents", copy: "See what arrives in the box." },
    { title: "Frozen delivery", copy: "Packed to preserve the experience." },
    { title: "Order to table", copy: "Plan delivery, thawing and serving." },
    { title: "Useful details", copy: "A final check before you choose." },
    { title: "The next step", copy: "Choose a gift, or a moment for yourself." },
] as const;

type PreviewVariant = "hero" | "before" | "story" | "proof" | "action";

function ProductDrawing({ small = false }: { small?: boolean }) {
    return (
        <svg
            className={`${styles["product-drawing"]} ${small ? styles["is-small"] : ""}`}
            viewBox="0 0 320 230"
            fill="none"
            aria-hidden="true"
            focusable="false"
        >
            <ellipse cx="163" cy="180" rx="126" ry="24" stroke="currentColor" strokeOpacity=".25" />
            <ellipse cx="163" cy="172" rx="116" ry="21" stroke="currentColor" strokeOpacity=".45" />
            <path d="M91 101 211 65C238 57 264 72 264 100V127C264 149 248 164 229 168L111 197" stroke="currentColor" strokeWidth="1.4" />
            <ellipse cx="109" cy="148" rx="46" ry="51" transform="rotate(-14 109 148)" fill="currentColor" fillOpacity=".025" stroke="currentColor" strokeWidth="1.8" />
            <ellipse cx="109" cy="148" rx="34" ry="39" transform="rotate(-14 109 148)" stroke="currentColor" strokeOpacity=".6" />
            <path d="M111 176C79 175 76 133 101 126C126 119 139 154 119 162C104 168 94 149 107 144C115 141 121 151 115 154" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <path d="m150 111 111-32M157 125 107-30M160 142l103-29M159 158l101-27M152 176l102-28" stroke="currentColor" strokeOpacity=".2" />
            <path d="m164 81-10-22m25 14-2-24m15 21 10-20" stroke="currentColor" strokeOpacity=".55" strokeLinecap="round" />
            <circle cx="92" cy="87" r="3" fill="currentColor" fillOpacity=".55" />
            <path d="M53 109h12m-6-6v12M266 52h10m-5-5v10" stroke="currentColor" strokeOpacity=".5" />
        </svg>
    );
}

function WirePreview({ variant = "hero", compact = false }: { variant?: PreviewVariant; compact?: boolean }) {
    const before = variant === "before";
    const title = before ? "Chocolate roll cake" : variant === "proof" ? "A closer look." : variant === "action" ? "Ready to share." : "Gather around.";

    return (
        <div className={`${styles["wire-preview"]} ${styles[`preview-${variant}`]} ${compact ? styles["is-compact"] : ""}`}>
            <div className={styles["browser-bar"]}>
                <div className={styles["browser-dots"]} aria-hidden="true"><i /><i /><i /></div>
                <span>{ex(before ? "Original concept" : "Design concept")}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
            </div>
            <div className={styles["preview-body"]}>
                <p className={styles["preview-label"]}>{ex(before ? "Product details" : "A holiday collection")}</p>
                <p className={styles["preview-title"]}>{ex(title)}</p>
                <div className={styles["preview-art"]}>
                    <ProductDrawing small={compact} />
                    <span>{ex("Product visual")}</span>
                </div>
                {before ? (
                    <div className={styles["spec-lines"]} aria-hidden="true"><i /><i /><i /><i /></div>
                ) : (
                    <>
                        <div className={styles["preview-caption"]}>
                            <span>{ex(variant === "proof" ? "Texture, layer by layer." : variant === "action" ? "A gift. A gathering. A moment." : "A little anticipation.")}</span>
                            <ArrowDownRight size={18} aria-hidden="true" />
                        </div>
                        <div className={styles["preview-blocks"]} aria-hidden="true"><i /><i /><i /></div>
                    </>
                )}
            </div>
        </div>
    );
}

function CoverSlide() {
    return (
        <div className={styles["cover-layout"]}>
            <div className={styles["cover-copy"]}>
                <p className={styles["eyebrow"]}>{ex("Detail-page redesign")}</p>
                <h2>{ex("Made for the moment.")}</h2>
                <p className={styles["lede"]}>{ex("A holiday cake, a familiar brand, and a product page worth staying for.")}</p>
                <dl className={styles["project-facts"]}>
                    {[
                        ["Designer", "Your name"],
                        ["Duration", "A four-week study"],
                        ["Role", "Research, copy & design"],
                        ["Tools", "Figma & Photoshop"],
                        ["Channel", "Online storefront"],
                    ].map(([label, value]) => (
                        <div key={label}><dt>{ex(label)}</dt><dd>{ex(value)}</dd></div>
                    ))}
                </dl>
            </div>
            <div className={styles["cover-art"]}>
                <div className={styles["stack-back"]} aria-hidden="true"><i /><i /><i /></div>
                <div className={styles["stack-middle"]} aria-hidden="true"><i /><i /><i /></div>
                <div className={styles["stack-front"]}><WirePreview /></div>
                <div className={styles["floating-caption"]}>
                    <span className={styles["caption-icon"]}><Layers3 size={17} aria-hidden="true" /></span>
                    <div><p>{ex("From a page to a feeling.")}</p><span>{ex("Concept preview")}</span></div>
                </div>
            </div>
        </div>
    );
}

function OverviewSlide() {
    return (
        <div className={styles["overview-layout"]}>
            <figure className={styles["original-figure"]}>
                <WirePreview variant="before" />
                <figcaption>{ex("A schematic of the original approach")}</figcaption>
            </figure>
            <div className={styles["problem-stack"]}>
                <article className={styles["quiet-panel"]}>
                    <h3>{ex("The product")}</h3>
                    <p>{ex("A Godiva chocolate roll cake, delivered frozen and made to share.")}</p>
                </article>
                <article className={styles["question-panel"]}>
                    <h3>{ex("The missed opportunity")}</h3>
                    <p>{ex("Everything about the cake. Almost nothing about the occasion.")}</p>
                    <span>{ex("Product facts dominate. The holiday feeling and next step are hard to find.")}</span>
                </article>
                <article className={styles["goal-panel"]}>
                    <ArrowDownRight size={30} aria-hidden="true" />
                    <div><h3>{ex("The design goal")}</h3><p>{ex("Help someone picture it on their table, then make the practical choice easy.")}</p></div>
                </article>
            </div>
        </div>
    );
}

function ResearchSlide() {
    return (
        <div className={styles["research-layout"]}>
            <article className={styles["brand-panel"]}>
                <p className={styles["eyebrow"]}>{ex("Brand judgment")}</p>
                <h3>{ex("Recognizable, before the redesign.")}</h3>
                <ul className={styles["brand-checks"]}>
                    {["An established logo and palette", "Consistent packaging and product tone", "A name people already recognize"].map((item) => (
                        <li key={item}><Check size={16} aria-hidden="true" /><span>{ex(item)}</span></li>
                    ))}
                </ul>
                <div className={styles["swatch-strip"]} aria-hidden="true"><i /><i /><i /><i /></div>
                <p className={styles["brand-conclusion"]}>{ex("Keep the premium character. Add a reason to gather.")}</p>
            </article>
            <div className={styles["message-pair"]}>
                <article>
                    <span>{ex("The opening / Hook")}</span>
                    <h3>{ex("The centerpiece of your holiday table.")}</h3>
                    <p>{ex("Introduce the occasion in the first line, so the product already belongs somewhere.")}</p>
                </article>
                <article>
                    <span>{ex("The reassurance / Empathy")}</span>
                    <h3>{ex("The date is set. Let’s prepare the cake.")}</h3>
                    <p>{ex("Answer the timing concern before asking the visitor to make a purchase.")}</p>
                </article>
            </div>
        </div>
    );
}

function ReferenceSlide() {
    const [selected, setSelected] = useState(0);
    const pattern = referencePatterns[selected];

    return (
        <div className={styles["reference-layout"]}>
            <div>
                <p className={styles["section-caption"]}>{ex("A reference reading / Häagen-Dazs cake")}</p>
                <div className={styles["pattern-list"]} aria-label={ex("Reference patterns")}>
                    {referencePatterns.map((item, index) => (
                        <button
                            key={item.label}
                            type="button"
                            className={selected === index ? styles["is-selected"] : ""}
                            aria-pressed={selected === index}
                            aria-controls="reference-detail"
                            onClick={() => setSelected(index)}
                        >
                            <span>{ex(`${String(index + 1).padStart(2, "0")} / ${item.label}`)}</span>
                            <ArrowUpRight size={21} aria-hidden="true" />
                        </button>
                    ))}
                </div>
                <p className={styles["interaction-hint"]}>{ex("Select a pattern to inspect the decision.")}</p>
            </div>
            <article id="reference-detail" className={styles["reference-detail"]} aria-live="polite" aria-atomic="true">
                <div className={styles["detail-mark"]} aria-hidden="true"><span /><span /><span /></div>
                <p className={styles["eyebrow"]}>{ex(pattern.label)}</p>
                <h3>{ex(pattern.reason)}</h3>
                <div className={styles["decision-block"]}><h4>{ex("What the reference does")}</h4><p>{ex(pattern.observation)}</p></div>
                <div className={styles["decision-block"]}><h4>{ex("What this study adapts")}</h4><p>{ex(pattern.adaptation)}</p></div>
            </article>
        </div>
    );
}

function StructureSlide() {
    const [selected, setSelected] = useState(0);

    return (
        <div className={styles["structure-layout"]}>
            <div className={styles["structure-list"]} aria-label={ex("Page section plan")}>
                {pageSections.map((section, index) => (
                    <button
                        type="button"
                        key={section.title}
                        className={selected === index ? styles["is-selected"] : ""}
                        aria-pressed={selected === index}
                        aria-controls="structure-preview"
                        onClick={() => setSelected(index)}
                    >
                        <span>{ex(`${String(index + 1).padStart(2, "0")} / ${section.title}`)}</span>
                        <span>{ex(section.copy)}</span>
                    </button>
                ))}
            </div>
            <div id="structure-preview" className={styles["structure-preview"]}>
                <div className={styles["structure-intro"]} aria-live="polite" aria-atomic="true">
                    <span>{ex("Selected section")}</span>
                    <h3>{ex(pageSections[selected].title)}</h3>
                    <p>{ex(pageSections[selected].copy)}</p>
                </div>
                <div className={styles["page-map"]} aria-label={ex("Wireframe sequence")}>
                    {pageSections.map((section, index) => (
                        <div key={section.title} className={index === selected ? styles["is-highlighted"] : ""}>
                            <span>{ex(`${String(index + 1).padStart(2, "0")} / ${section.title}`)}</span>
                            <i aria-hidden="true" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ComparisonSlide() {
    const [reveal, setReveal] = useState(58);

    return (
        <div className={styles["comparison-layout"]}>
            <div className={styles["comparison-demo"]} data-no-swipe>
                <div className={styles["comparison-labels"]}><span>{ex("Before")}</span><span>{ex("After")}</span></div>
                <div className={styles["comparison-window"]} aria-hidden="true" style={{ "--reveal": `${reveal}%` } as CSSProperties}>
                    <div className={styles["comparison-before"]}>
                        <div><p>{ex("Product information")}</p><h3>{ex("Chocolate roll cake")}</h3><div className={styles["comparison-facts"]}><i /><i /><i /></div></div>
                        <ProductDrawing />
                    </div>
                    <div className={styles["comparison-after"]}>
                        <div><p>{ex("A holiday collection")}</p><h3>{ex("Gather around.")}</h3><span>{ex("A little more to look forward to.")}</span></div>
                        <ProductDrawing />
                    </div>
                    <div className={styles["comparison-divider"]}><span><ArrowLeft size={12} /><ArrowRight size={12} /></span></div>
                </div>
                <label className={styles["range-label"]} htmlFor="design-reveal"><span>{ex("Reveal the redesign")}</span><span>{ex(`${reveal}%`)}</span></label>
                <input
                    id="design-reveal"
                    className={styles["comparison-range"]}
                    type="range"
                    min="0"
                    max="100"
                    value={reveal}
                    onChange={(event) => setReveal(Number(event.target.value))}
                    aria-valuetext={ex(`${reveal} percent redesigned view`)}
                />
                <p className={styles["interaction-hint"]}>{ex("Drag the control, or use its arrow keys. Both views are schematic examples.")}</p>
            </div>
            <div className={styles["comparison-reasons"]}>
                <article><h3>{ex("What changes")}</h3><p>{ex("A product-first blue page becomes a warmer, occasion-led opening.")}</p></article>
                <article><h3>{ex("Why it changes")}</h3><p>{ex("A visitor first needs a reason to stay. The practical details can then support that interest.")}</p></article>
            </div>
        </div>
    );
}

function FinalSlide() {
    return (
        <>
            <div className={styles["final-previews"]}>
                {(["story", "proof", "action"] as const).map((variant, index) => (
                    <figure key={variant}>
                        <WirePreview variant={variant} compact />
                        <figcaption>{ex(["First, the feeling.", "Then, the evidence.", "Finally, a clear choice."][index])}</figcaption>
                    </figure>
                ))}
            </div>
            <div className={styles["final-reasons"]}>
                {[
                    ["Attention", "An opening built around the occasion."],
                    ["Confidence", "Useful detail at the right moment."],
                    ["Direction", "A clear way to gift or gather."],
                ].map(([title, description]) => (
                    <article key={title}><h3>{ex(title)}</h3><p>{ex(description)}</p></article>
                ))}
            </div>
        </>
    );
}

function SlideContent({ index }: { index: number }) {
    switch (index) {
        case 0: return <CoverSlide />;
        case 1: return <OverviewSlide />;
        case 2: return <ResearchSlide />;
        case 3: return <ReferenceSlide />;
        case 4: return <StructureSlide />;
        case 5: return <ComparisonSlide />;
        default: return <FinalSlide />;
    }
}

export function PresentationDeck() {
    const [[index, direction], setPosition] = useState<[number, number]>([0, 1]);
    const [notesOpen, setNotesOpen] = useState(false);
    const reducedMotion = useReducedMotion();
    const deckRef = useRef<HTMLElement>(null);
    const touchStart = useRef<{ x: number; y: number; id: number } | null>(null);
    const chapter = chapters[index];

    function navigate(next: number) {
        const bounded = Math.max(0, Math.min(chapters.length - 1, next));
        if (bounded === index) return;

        if (document.activeElement?.closest("[data-slide-content]")) {
            deckRef.current?.focus({ preventScroll: true });
        }
        setPosition([bounded, bounded > index ? 1 : -1]);
    }

    function onKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
        const target = event.target as HTMLElement;
        if (target.closest("input, textarea, select, [contenteditable='true'], [data-native-keys]")) return;

        const destination = event.key === "ArrowRight" ? index + 1
            : event.key === "ArrowLeft" ? index - 1
                : event.key === "Home" ? 0
                    : event.key === "End" ? chapters.length - 1 : null;
        if (destination === null) return;
        event.preventDefault();
        navigate(destination);
    }

    function onTouchStart(event: TouchEvent<HTMLDivElement>) {
        const target = event.target as HTMLElement;
        if (event.touches.length !== 1 || target.closest("button, a, input, select, textarea, [data-no-swipe]")) {
            touchStart.current = null;
            return;
        }
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY, id: touch.identifier };
    }

    function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const end = Array.from(event.changedTouches).find((touch) => touch.identifier === start.id);
        if (!end) return;
        const dx = end.clientX - start.x;
        const dy = end.clientY - start.y;
        const threshold = Math.max(70, event.currentTarget.clientWidth * 0.15);
        if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy) * 1.8) {
            navigate(index + (dx < 0 ? 1 : -1));
        }
    }

    return (
        <MotionConfig reducedMotion="user">
            <main
                ref={deckRef}
                id="presentation"
                className={styles["presentation"]}
                lang="en"
                tabIndex={0}
                onKeyDown={onKeyDown}
                aria-label={ex("Design presentation wireframe")}
                aria-describedby="presentation-help"
            >
                <h1 className={styles["sr-only"]}>{ex("Detail-page redesign presentation")}</h1>
                <header className={styles["page-header"]}>
                    <Link href="/third-portfolio/" className={styles["back-link"]}><ArrowLeft size={16} aria-hidden="true" /><span>{ex("Portfolio")}</span></Link>
                    <span className={styles["header-title"]}>{ex("A design study, in seven chapters")}</span>
                    <a href={sourceUrl} className={styles["source-link"]}>{ex("Figma wireframe")}<ArrowUpRight size={15} aria-hidden="true" /></a>
                </header>

                <div className={styles["deck-layout"]}>
                    <aside className={styles["chapter-rail"]}>
                        <div className={styles["rail-heading"]}><span className={styles["rail-symbol"]} aria-hidden="true"><i /><i /><i /></span><p>{ex("Presentation")}</p><span>{ex("Working wireframe")}</span></div>
                        <nav aria-label={ex("Presentation chapters")}>
                            <ol>
                                {chapters.map((item, chapterIndex) => (
                                    <li key={item.id}>
                                        <button
                                            type="button"
                                            onClick={() => navigate(chapterIndex)}
                                            aria-current={index === chapterIndex ? "step" : undefined}
                                            aria-controls="presentation-stage"
                                            className={index === chapterIndex ? styles["is-current"] : ""}
                                        >
                                            {index === chapterIndex && <motion.span className={styles["active-chapter"]} layoutId="active-presentation-chapter" transition={{ duration: reducedMotion ? 0 : 0.25 }} aria-hidden="true" />}
                                            <span>{ex(`${String(chapterIndex + 1).padStart(2, "0")} / ${item.label}`)}</span>
                                        </button>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                        <p className={styles["rail-description"]}>{ex("From a question to a considered design.")}</p>
                    </aside>

                    <div className={styles["deck-body"]}>
                        <div className={styles["stage-toolbar"]}>
                            <span className={styles["example-badge"]}><i aria-hidden="true" />{ex("Concept only")}</span>
                            <span>{ex(`${chapter.stage} / ${String(index + 1).padStart(2, "0")} of 07`)}</span>
                        </div>
                        <div
                            id="presentation-stage"
                            className={styles["stage"]}
                            onTouchStart={onTouchStart}
                            onTouchEnd={onTouchEnd}
                            onTouchCancel={() => { touchStart.current = null; }}
                        >
                            <AnimatePresence initial={false} mode="wait" custom={direction}>
                                <motion.section
                                    id={`slide-${chapter.id}`}
                                    key={chapter.id}
                                    className={styles["slide"]}
                                    data-slide-content
                                    custom={direction}
                                    variants={{
                                        enter: (travel: number) => ({ opacity: 0, x: reducedMotion ? 0 : travel * 28 }),
                                        center: { opacity: 1, x: 0 },
                                        exit: (travel: number) => ({ opacity: 0, x: reducedMotion ? 0 : travel * -18 }),
                                    }}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                                    aria-label={ex(`${chapter.label}: ${chapter.title}`)}
                                >
                                    {index !== 0 && <header className={styles["slide-heading"]}><p>{ex(chapter.label)}</p><h2>{ex(chapter.title)}</h2></header>}
                                    <SlideContent index={index} />
                                </motion.section>
                            </AnimatePresence>
                        </div>

                        <div className={styles["deck-controls"]}>
                            <button type="button" className={styles["notes-toggle"]} aria-expanded={notesOpen} aria-controls="presenter-notes" onClick={() => setNotesOpen(!notesOpen)}>
                                {ex("Presenter notes")}<ChevronDown size={15} aria-hidden="true" className={notesOpen ? styles["is-open"] : ""} />
                            </button>
                            <div className={styles["navigation-buttons"]}>
                                <button type="button" onClick={() => navigate(index - 1)} disabled={index === 0} aria-label={ex("Previous chapter")}><ArrowLeft size={17} aria-hidden="true" /><span>{ex("Previous")}</span></button>
                                <button type="button" className={styles["next-button"]} onClick={() => navigate(index + 1)} disabled={index === chapters.length - 1} aria-label={ex("Next chapter")}><span>{ex("Next")}</span><ArrowRight size={17} aria-hidden="true" /></button>
                            </div>
                        </div>

                        <div id="presenter-notes" className={styles["presenter-notes"]} hidden={!notesOpen}>
                            <span>{ex(chapter.time)}</span><p>{ex(chapter.note)}</p>
                        </div>

                        <footer className={styles["deck-footer"]}>
                            <p id="presentation-help">{ex("Focus the presentation and use ← →, Home or End. Swipe to change chapters.")}</p>
                            <span>{ex("All content is illustrative.")}</span>
                        </footer>
                        <p className={styles["sr-only"]} aria-live="polite" aria-atomic="true">{ex(`Chapter ${index + 1} of ${chapters.length}. ${chapter.label}.`)}</p>
                    </div>
                </div>
            </main>
        </MotionConfig>
    );
}
