"use client";

import {
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent,
    type TouchEvent,
} from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
    chapters,
    hetrasArtwork,
    hetrasSources,
    pageSections,
    referencePatterns,
    usageStages,
    type ProjectArtwork,
} from "./presentation-content";
import styles from "./PresentationDeck.module.css";

function SourceLink({ href, children }: { href: string; children: string }) {
    return (
        <a href={href} className={styles["project-link"]}>
            <span>{children}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
        </a>
    );
}

function ProjectVisual({
    artwork,
    portrait = false,
    eager = false,
}: {
    artwork: ProjectArtwork;
    portrait?: boolean;
    eager?: boolean;
}) {
    return (
        <figure className={`${styles["project-visual"]} ${styles[portrait ? "project-visual-portrait" : "project-visual-wide"]}`}>
            <a href={artwork.href} aria-label={`${artwork.title} 디자인 원본 보기`}>
                <Image
                    className={styles["project-image"]}
                    src={artwork.src}
                    alt={artwork.alt}
                    width={artwork.width}
                    height={artwork.height}
                    loading={eager ? "eager" : "lazy"}
                    unoptimized
                />
            </a>
            <figcaption className={styles["project-visual-caption"]}>
                <strong>{artwork.title}</strong>
                <span>{artwork.caption}</span>
            </figcaption>
        </figure>
    );
}

function CoverSlide() {
    return (
        <div className={styles["cover-layout"]}>
            <div className={styles["cover-copy"]}>
                <p className={styles["eyebrow"]}>헤트라스 상세페이지 리디자인</p>
                <h2>보이지 않는 향을<br />고를 수 있도록</h2>
                <p className={styles["lede"]}>
                    망고씨드버터 퍼퓸 핸드크림.<br />
                    제품과 향, 사용법을 하나의 읽기 순서로 연결했습니다.
                </p>
                <dl className={styles["project-facts"]}>
                    {[
                        ["제작", "이호세"],
                        ["범위", "개인 상세페이지 리디자인"],
                        ["담당", "분석 · 기획 · 디자인 · 웹 구현"],
                        ["도구", "피그마 · 웹 표준 기술"],
                    ].map(([label, value]) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasSources.live}>실제 상세페이지</SourceLink>
                    <SourceLink href={hetrasSources.design}>최종 디자인 원본</SourceLink>
                </div>
            </div>
            <div className={styles["cover-art"]}>
                <div className={styles["cover-projects"]}>
                    <ProjectVisual artwork={hetrasArtwork.product} portrait eager />
                    <ProjectVisual artwork={hetrasArtwork.application} portrait eager />
                </div>
            </div>
        </div>
    );
}

function OverviewSlide() {
    return (
        <div className={styles["overview-layout"]}>
            <div className={styles["original-figure"]}>
                <ProjectVisual artwork={hetrasArtwork.beforeOpening} portrait />
            </div>
            <div className={styles["problem-stack"]}>
                <article className={styles["quiet-panel"]}>
                    <h3>제품</h3>
                    <p>헤트라스 망고씨드버터 퍼퓸 핸드크림. 첫 화면에는 17번 무화과와 50밀리리터를 대표 정보로 골랐습니다.</p>
                </article>
                <article className={styles["question-panel"]}>
                    <h3>기존 화면의 문제</h3>
                    <p>핸드크림을 보러 왔는데,<br />매장 사진이 먼저 보였습니다.</p>
                    <span>순위와 포장 안내를 지나야 제품이 나타났습니다. 제품을 확인하는 순서가 뒤로 밀려 있었습니다.</span>
                </article>
                <article className={styles["goal-panel"]}>
                    <ArrowDownRight size={30} aria-hidden="true" />
                    <div>
                        <h3>디자인 목표</h3>
                        <p>튜브 사진과 대표 향, 용량을 맨 앞으로. 첫 화면에서 어떤 제품을 고르는지 확인하도록 했습니다.</p>
                    </div>
                </article>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasArtwork.beforeOpening.href}>기존 첫 화면</SourceLink>
                    <SourceLink href={hetrasArtwork.product.href}>변경한 첫 화면</SourceLink>
                </div>
            </div>
        </div>
    );
}

function ResearchSlide() {
    return (
        <div className={styles["research-layout"]}>
            <article className={styles["brand-panel"]}>
                <p className={styles["eyebrow"]}>브랜드 판단</p>
                <h3>익숙한 색은 남기고,<br />읽는 순서를 바꿨습니다.</h3>
                <ul className={styles["brand-checks"]}>
                    {[
                        "기존 제품과 상세페이지의 크림색·갈색 유지",
                        "패키지와 튜브가 가진 제품 인상 유지",
                        "제품에서 향, 사용법으로 이어지는 정보 위계 정리",
                    ].map((item) => (
                        <li key={item}>
                            <Check size={16} aria-hidden="true" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
                <p className={styles["brand-conclusion"]}>내 취향의 향,<br />손안의 50밀리리터</p>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasSources.research}>브랜드 판단 원본</SourceLink>
                    <SourceLink href={hetrasSources.hook}>첫 문구 기획시트</SourceLink>
                </div>
            </article>
            <div className={styles["message-pair"]}>
                <article>
                    <span>첫 번째 질문</span>
                    <h3>어떤 향일까?</h3>
                    <p>향 이름만으로는 고르기 어렵습니다. 대표 장면과 첫 향, 중간 향, 잔향을 이어서 읽도록 구성했습니다.</p>
                </article>
                <article>
                    <span>두 번째 질문</span>
                    <h3>사용감은 어떨까?</h3>
                    <p>튜브 사진만으로는 짐작하기 어렵습니다. 손등에 바르는 장면과 세 동작을 함께 보여 주기로 했습니다.</p>
                </article>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasSources.empathy}>질문과 공감 문구 원본</SourceLink>
                </div>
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
                <p className={styles["section-caption"]}>딥퍼랑스 해부표에서 헤트라스 호텔우드까지</p>
                <div className={styles["pattern-list"]} aria-label="레퍼런스 관찰과 적용">
                    {referencePatterns.map((item, index) => (
                        <button
                            key={item.label}
                            type="button"
                            className={selected === index ? styles["is-selected"] : ""}
                            aria-pressed={selected === index}
                            aria-controls="reference-detail"
                            onClick={() => setSelected(index)}
                        >
                            <span>{String(index + 1).padStart(2, "0")} · {item.label}</span>
                            <ArrowUpRight size={21} aria-hidden="true" />
                        </button>
                    ))}
                </div>
                <p className={styles["interaction-hint"]}>항목을 선택하면 관찰한 점과 적용한 판단을 확인할 수 있습니다.</p>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasSources.reference}>레퍼런스 해부표 전체</SourceLink>
                </div>
            </div>
            <article id="reference-detail" className={styles["reference-detail"]} aria-live="polite" aria-atomic="true">
                <p className={styles["eyebrow"]}>{pattern.label}</p>
                <h3>{pattern.reason}</h3>
                <div className={styles["decision-block"]}>
                    <h4>관찰한 점</h4>
                    <p>{pattern.observation}</p>
                </div>
                <div className={styles["decision-block"]}>
                    <h4>헤트라스에 적용한 점</h4>
                    <p>{pattern.adaptation}</p>
                </div>
                <div className={styles["project-links"]}>
                    <SourceLink href={pattern.source}>{pattern.sourceLabel}</SourceLink>
                </div>
            </article>
        </div>
    );
}

function StructureSlide() {
    const [selected, setSelected] = useState(0);
    const stage = usageStages[selected];

    return (
        <div className={styles["structure-layout"]}>
            <div>
                <p className={styles["section-caption"]}>구성표 05번 · 사용법을 보여 주는 순서</p>
                <p className={styles["structure-intro"]}>덜기 → 펴 바르기 → 마사지하기</p>
                <div className={styles["structure-list"]} aria-label="사용법 디자인 과정">
                    {usageStages.map((item, index) => (
                        <button
                            type="button"
                            key={item.title}
                            className={selected === index ? styles["is-selected"] : ""}
                            aria-pressed={selected === index}
                            aria-controls="structure-preview"
                            onClick={() => setSelected(index)}
                        >
                            <span>{String(index + 1).padStart(2, "0")} · {item.title}</span>
                            <span>{item.copy}</span>
                        </button>
                    ))}
                </div>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasSources.applicationPlan}>사용법 구성표 원본</SourceLink>
                    <SourceLink href={hetrasSources.wireframe}>전체 와이어프레임</SourceLink>
                </div>
                <details className={styles["quiet-panel"]}>
                    <summary>기획 당시 11개 섹션 보기</summary>
                    <p className={styles["interaction-hint"]}>최종 화면으로 다듬기 전의 구성표입니다. 후기, 배송, 가격 항목은 당시 확인할 정보로 정리한 내용입니다.</p>
                    <ol>
                        {pageSections.map((section, index) => (
                            <li key={`${section.title}-${index}`}>
                                <strong>{section.title}</strong> · {section.copy}
                            </li>
                        ))}
                    </ol>
                    <SourceLink href={hetrasSources.plan}>11개 섹션 구성표 원본</SourceLink>
                </details>
            </div>
            <div id="structure-preview" className={styles["structure-preview"]}>
                <div className={styles["structure-intro"]} aria-live="polite" aria-atomic="true">
                    <span>선택한 제작 단계</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                </div>
                <ProjectVisual artwork={stage.artwork} portrait={selected === 1} />
            </div>
        </div>
    );
}

function ComparisonSlide() {
    const [reveal, setReveal] = useState(58);

    return (
        <div className={styles["comparison-layout"]}>
            <div className={styles["comparison-demo"]} data-no-swipe>
                <div className={styles["comparison-labels"]}>
                    <span>기존 향 카드</span>
                    <span>최종 무화과 화면</span>
                </div>
                <div className={styles["comparison-window"]} style={{ "--reveal": `${reveal}%` } as CSSProperties}>
                    <div className={styles["comparison-before"]}>
                        <Image
                            className={styles["comparison-image"]}
                            src={hetrasArtwork.beforeNotes.src}
                            alt={hetrasArtwork.beforeNotes.alt}
                            fill
                            style={{ objectPosition: "center 30%" }}
                            unoptimized
                        />
                    </div>
                    <div className={styles["comparison-after"]}>
                        <Image
                            className={styles["comparison-image"]}
                            src={hetrasArtwork.notes.src}
                            alt={hetrasArtwork.notes.alt}
                            fill
                            unoptimized
                        />
                    </div>
                    <div className={styles["comparison-divider"]} aria-hidden="true">
                        <span><ArrowLeft size={12} /><ArrowRight size={12} /></span>
                    </div>
                </div>
                <label className={styles["range-label"]} htmlFor="design-reveal">
                    <span>최종 디자인 표시 비율</span>
                    <span>{reveal}퍼센트</span>
                </label>
                <input
                    id="design-reveal"
                    className={styles["comparison-range"]}
                    type="range"
                    min="0"
                    max="100"
                    value={reveal}
                    onChange={(event) => setReveal(Number(event.target.value))}
                    aria-valuetext={`최종 디자인 ${reveal}퍼센트 표시`}
                />
                <p className={styles["interaction-hint"]}>슬라이더를 끌거나 방향키로 비교하세요. 기존 이미지는 무화과 카드 주변을 잘라 보여 줍니다.</p>
                <div className={styles["project-links"]}>
                    <SourceLink href={hetrasArtwork.beforeNotes.href}>기존 카드 원본 전체</SourceLink>
                    <SourceLink href={hetrasArtwork.notes.href}>최종 향 화면 원본</SourceLink>
                </div>
            </div>
            <div className={styles["comparison-reasons"]}>
                <article>
                    <h3>원래 있던 세 줄</h3>
                    <p>기존 카드에도 첫 향부터 잔향까지 적혀 있었습니다. 무화과와 상탈프레쉬가 나란히 놓이면서 향 설명은 작은 영역에 모여 있었습니다.</p>
                </article>
                <article>
                    <h3>한 화면으로 펼친 순서</h3>
                    <p>무화과 하나에 화면을 쓰고, 코코넛에서 은방울꽃, 우드로 이어지는 순서를 왼쪽에서 오른쪽으로 펼쳤습니다.</p>
                </article>
                <article>
                    <h3>이 작업에서 배운 점</h3>
                    <p>설명을 더 쓰기 전에, 이미 있는 정보가 눈에 들어오는지부터 확인했습니다.</p>
                </article>
            </div>
        </div>
    );
}

function FinalSlide() {
    return (
        <>
            <div className={styles["final-previews"]}>
                <ProjectVisual artwork={hetrasArtwork.product} portrait />
                <ProjectVisual artwork={hetrasArtwork.application} portrait />
                <ProjectVisual artwork={hetrasArtwork.catalogue} portrait />
            </div>
            <div className={styles["final-reasons"]}>
                <article>
                    <h3>제품을 먼저</h3>
                    <p>튜브, 대표 향, 용량으로 첫 화면에서 제품을 확인합니다.</p>
                </article>
                <article>
                    <h3>사용 모습을 구체적으로</h3>
                    <p>큰 손등 사진을 보고, 세 동작을 순서대로 읽습니다.</p>
                </article>
                <article>
                    <h3>취향에 맞춰 탐색</h3>
                    <p>향은 계열별로 살피고, 무향은 별도로 확인합니다.</p>
                </article>
            </div>
            <div className={styles["project-links"]}>
                <SourceLink href={hetrasSources.live}>실제 상세페이지 열기</SourceLink>
                <SourceLink href={`${hetrasSources.live}#how-to`}>사용법 바로 보기</SourceLink>
                <SourceLink href={`${hetrasSources.live}#fragrances`}>향 도감 바로 보기</SourceLink>
                <SourceLink href={`${hetrasSources.live}#unscented`}>무향 바로 보기</SourceLink>
            </div>
            <div className={styles["project-links"]}>
                <SourceLink href={hetrasSources.design}>피그마 최종 디자인</SourceLink>
                <SourceLink href={hetrasSources.repository}>깃허브 제작 소스</SourceLink>
                <SourceLink href={hetrasSources.script}>발표 원고</SourceLink>
                <Link href="/development/" className={styles["project-link"]}>
                    <span>포트폴리오 개발기</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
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
        if (event.touches.length !== 1 || target.closest("button, a, input, select, textarea, summary, [data-no-swipe]")) {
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
                lang="ko"
                tabIndex={0}
                onKeyDown={onKeyDown}
                aria-label="헤트라스 상세페이지 디자인 발표"
                aria-describedby="presentation-help"
            >
                <h1 className={styles["sr-only"]}>헤트라스 망고씨드버터 퍼퓸 핸드크림 상세페이지 리디자인</h1>
                <header className={styles["page-header"]}>
                    <Link href="/third-portfolio/ko/" className={styles["back-link"]}>
                        <ArrowLeft size={16} aria-hidden="true" />
                        <span>포트폴리오</span>
                    </Link>
                    <span className={styles["header-title"]}>헤트라스 상세페이지</span>
                    <a href={hetrasSources.design} className={styles["source-link"]}>
                        디자인 원본<ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                </header>

                <div className={styles["deck-layout"]}>
                    <aside className={styles["chapter-rail"]}>
                        <div className={styles["rail-heading"]}>
                            <span className={styles["rail-symbol"]} aria-hidden="true"><i /><i /><i /></span>
                            <p>발표 자료</p>
                            <span>채용연계 2026</span>
                        </div>
                        <nav aria-label="발표 목차">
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
                                            {index === chapterIndex && (
                                                <motion.span
                                                    className={styles["active-chapter"]}
                                                    layoutId="active-presentation-chapter"
                                                    transition={{ duration: reducedMotion ? 0 : 0.25 }}
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <span>{String(chapterIndex + 1).padStart(2, "0")} · {item.label}</span>
                                        </button>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                        <p className={styles["rail-description"]}>기획의 한 줄이<br />실제 화면이 되기까지</p>
                    </aside>

                    <div className={styles["deck-body"]}>
                        <div className={styles["stage-toolbar"]}>
                            <span className={styles["example-badge"]}><i aria-hidden="true" />헤트라스 상세페이지</span>
                            <span>{chapter.stage} · {index + 1} / {chapters.length}</span>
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
                                    aria-label={`${chapter.label}: ${chapter.title}`}
                                >
                                    {index !== 0 && (
                                        <header className={styles["slide-heading"]}>
                                            <p>{chapter.label}</p>
                                            <h2>{chapter.title}</h2>
                                        </header>
                                    )}
                                    <SlideContent index={index} />
                                </motion.section>
                            </AnimatePresence>
                        </div>

                        <div className={styles["deck-controls"]}>
                            <button
                                type="button"
                                className={styles["notes-toggle"]}
                                aria-expanded={notesOpen}
                                aria-controls="presenter-notes"
                                onClick={() => setNotesOpen(!notesOpen)}
                            >
                                발표 노트
                                <ChevronDown size={15} aria-hidden="true" className={notesOpen ? styles["is-open"] : ""} />
                            </button>
                            <div className={styles["navigation-buttons"]}>
                                <button type="button" onClick={() => navigate(index - 1)} disabled={index === 0} aria-label="이전 장">
                                    <ArrowLeft size={17} aria-hidden="true" /><span>이전</span>
                                </button>
                                <button
                                    type="button"
                                    className={styles["next-button"]}
                                    onClick={() => navigate(index + 1)}
                                    disabled={index === chapters.length - 1}
                                    aria-label="다음 장"
                                >
                                    <span>다음</span><ArrowRight size={17} aria-hidden="true" />
                                </button>
                            </div>
                        </div>

                        <div id="presenter-notes" className={styles["presenter-notes"]} hidden={!notesOpen}>
                            <span>{chapter.time}</span><p>{chapter.note}</p>
                        </div>

                        <footer className={styles["deck-footer"]}>
                            <p id="presentation-help">발표 영역에서 좌우 방향키로 이동합니다. 처음·끝 이동 키와 가로 밀기도 지원합니다.</p>
                            <span>실제 작업 화면과 제작 기록</span>
                        </footer>
                        <p className={styles["sr-only"]} aria-live="polite" aria-atomic="true">
                            {chapters.length}장 중 {index + 1}장. {chapter.label}.
                        </p>
                    </div>
                </div>
            </main>
        </MotionConfig>
    );
}
