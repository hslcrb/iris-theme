"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Expand, FileText, GitBranch, Layers3, Network, Play, Radio } from "lucide-react";
import { useEffect, useState } from "react";
import AiNativeHero from "./AiNativeHero";
import { LanguageLinks } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import { hetrasDecisions, moreProjects, profile, sejongDecisions, textFor } from "./portfolio-data";
import { CapabilityList, CredentialCards, JourneyExplorer, ProjectRail, ProjectViewer, Reveal, type ViewerItem } from "./PortfolioInteractions";
import styles from "./PortfolioExperience.module.css";

const sejongSite = "https://renewsejongpac.rhee.life/";
const hetrasSite = "https://first.sangse.rhee.life/detail";
const sejongBoard = "https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=0-1";
const hetrasDesign = "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594";
const sourceDeck = "https://github.com/hslcrb/himedia-73days-academy-web_rheehose-allclassfile-private_last/blob/main/" + encodeURI("웹콘텐츠 실무양성(웹서비스 기획 디자인-퍼블리싱)_이호세/Renewal Project/세종문화회관_분석-www.sejongpac.or.kr-한봄고등학교-이호세.pptx");

const artSequence = [
    {
        src: "/third-portfolio/hetras/01-product.webp", width: 860, height: 1300,
        title: { en: "Meet the product", ko: "제품과 만나는 첫 화면" },
        alt: { en: "Original Hetras product opening with cream and brown typography, a hand cream tube, No.17 Fig and 50 mL", ko: "크림색과 갈색의 헤트라스 제품 첫 화면. 핸드크림 튜브, No.17 무화과, 50 mL 표기" },
    },
    {
        src: "/third-portfolio/hetras/02-scent-notes.webp", width: 860, height: 660,
        title: { en: "Follow the scent", ko: "향이 이어지는 순서" },
        alt: { en: "Original Fig scent section showing coconut, lily of the valley and wood as first, middle and base notes", ko: "코코넛, 은방울꽃, 우디 향을 첫 향·중간 향·잔향으로 보여주는 원본 피그 향 노트" },
    },
    {
        src: "/third-portfolio/hetras/03-use.webp", width: 860, height: 1087,
        title: { en: "Make it part of the day", ko: "일상에서 사용하는 방법" },
        alt: { en: "Hetras application photograph and three steps for taking, spreading and massaging hand cream", ko: "헤트라스 핸드크림 사용 사진과 덜기, 펴 바르기, 마사지하기의 세 단계" },
    },
] as const;

export default function PortfolioExperience({ locale }: { locale: PortfolioLocale }) {
    const [viewer, setViewer] = useState<ViewerItem | null>(null);
    const reduced = useReducedMotion();
    const headerY = useMotionValue(0);
    const l = (en: string, ko: string) => locale === "en" ? en : ko;

    useEffect(() => {
        const previous = document.documentElement.lang;
        document.documentElement.lang = locale;
        return () => { document.documentElement.lang = previous; };
    }, [locale]);

    function openSite(title: string, href: string) {
        setViewer({ kind: "site", title, href });
    }

    return (
        <MotionConfig reducedMotion="user">
            <div className={styles.portfolio} lang={locale}>
                <a href="#work" className={styles["skip-link"]}>{l("Skip to selected work", "프로젝트로 바로 가기")}</a>
                <motion.header className={styles["site-header"]} style={{ y: headerY }} initial={false}>
                    <Link href="/" className={styles.wordmark} data-deep-mode-trigger="logo" aria-label={l("IRIS home", "IRIS 홈")}>iris<span aria-hidden="true"><ArrowUpRight size="1em" /></span></Link>
                    <nav aria-label={l("Portfolio navigation", "포트폴리오 메뉴")}>
                        <a href="#work">{l("Work", "프로젝트")}</a>
                        <a href="#about">{l("About", "소개")}</a>
                        <a href="/development/">{l("Journal", "개발기")}</a>
                    </nav>
                    <div className={styles["language-switch"]} role="group" aria-label={l("Language", "언어")}><LanguageLinks locale={locale} /></div>
                </motion.header>

                <main>
                    <AiNativeHero locale={locale} headerY={headerY} />

                    <section id="work" className={styles["work-section"]} aria-labelledby="work-title">
                        <div className={styles.container}>
                            <Reveal className={styles["section-heading"]}>
                                <div>
                                    <p className={styles.eyebrow}>{l("2026 Employment-linked portfolio", "2026 채용연계 포트폴리오")}</p>
                                    <h2 id="work-title">{l("Thought through", "생각을 끝까지,")}<br /><span>{l("Made real", "화면을 현실로")}</span></h2>
                                </div>
                                <p className={styles["section-intro"]}>{l("Two projects from school to the browser. Open the work, try it, and follow the decisions that shaped it.", "학교에서 시작해 브라우저까지 옮긴 두 프로젝트입니다. 직접 살펴보고, 움직여 보고, 화면을 만든 판단까지 따라가 보세요.")}</p>
                            </Reveal>
                        </div>
                        <ProjectRail locale={locale} />
                        <div className={`${styles.container} ${styles["work-index"]}`}>
                            <a href="#sejong"><span>Sejong Center</span><span>{l("Website renewal", "웹사이트 리뉴얼")}<ArrowDown aria-hidden="true" size={18} /></span></a>
                            <a href="#hetras"><span>hetras</span><span>{l("Product detail design", "상세 페이지 디자인")}<ArrowDown aria-hidden="true" size={18} /></span></a>
                        </div>
                    </section>

                    <section id="sejong" className={`${styles["case-study"]} ${styles["sejong-case"]}`} aria-labelledby="sejong-title">
                        <div className={styles.container}>
                            <Reveal className={styles["case-heading"]}>
                                <div><p className={styles.eyebrow}>{l("Website renewal · 2026 coursework", "웹사이트 리뉴얼 · 2026 교과 프로젝트")}</p><h2 id="sejong-title">Sejong<br />Center</h2></div>
                                <div className={styles["case-intro"]}>
                                    <h3>{l("More culture, a clearer way in", "더 많은 문화, 더 명확한 시작")}</h3>
                                    <p>{l("Four equally prominent performances competed for attention. I reorganized the experience around what people came to do: find a performance or hire a venue.", "같은 크기의 공연 네 개가 첫 화면의 시선을 나눠 갖고 있었습니다. 공연을 찾는 사람과 공간을 빌리는 사람, 두 목적을 기준으로 경험의 순서를 다시 잡았습니다.")}</p>
                                    <ul className={styles["role-list"]} aria-label={l("My contribution", "담당 작업")}>
                                        <li>{l("Research & information architecture", "리서치·정보구조 설계")}</li><li>{l("UI design & development", "UI 디자인·웹 구현")}</li>
                                    </ul>
                                </div>
                            </Reveal>

                            <Reveal className={styles["website-stage"]}>
                                <div className={styles["browser-bar"]}><span><Radio size={14} aria-hidden="true" />renewsejongpac.rhee.life</span><a href={sejongSite}>{l("Open website", "사이트 열기")}<ArrowUpRight aria-hidden="true" size={17} /></a></div>
                                <button type="button" className={styles["website-cover"]} onClick={() => openSite(l("Sejong Center — live project", "세종문화회관 — 실제 프로젝트"), sejongSite)} aria-label={l("Try the Sejong Center website in a live preview", "세종문화회관 실제 사이트 미리보기 열기")}>
                                    <Image src="/images/portfolio/sejong-home-ilmu.webp" alt={l("Sejong Center renewal featuring the Ilmu performance and ticket information", "일무 공연과 티켓 정보를 보여주는 세종문화회관 리뉴얼 화면")} width={1440} height={1000} sizes="(max-width: 740px) 94vw, 90vw" />
                                    <span className={styles["preview-prompt"]}><Play size={18} fill="currentColor" aria-hidden="true" />{l("Try the live website", "실제 사이트 둘러보기")}</span>
                                </button>
                            </Reveal>

                            <div className={styles["case-links"]}>
                                <Link href={`/third-portfolio/${locale}/work/sejong/`}><ArrowRight size={18} aria-hidden="true" />{l("Read the full case study", "전체 프로젝트 상세 보기")}</Link>
                                <a href={sejongBoard}><Layers3 size={18} aria-hidden="true" />{l("Wireframe & FigJam", "와이어프레임·FigJam")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href={sourceDeck} title={l("Access depends on the source repository's permissions", "원본 저장소의 접근 권한이 적용됩니다")}><FileText size={18} aria-hidden="true" />{l("PPTX · source access", "PPTX · 원본 접근 권한 필요")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href={sourceDeck.replace(/\.pptx$/, ".pdf")} title={l("Access depends on the source repository's permissions", "원본 저장소의 접근 권한이 적용됩니다")}><FileText size={18} aria-hidden="true" />{l("PDF · source access", "PDF · 원본 접근 권한 필요")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href="/portfolio-shows/"><Play size={18} aria-hidden="true" />{l("Watch the presentation", "발표 보기")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href="https://github.com/hslcrb/resejongnewpac-himedia"><GitBranch size={18} aria-hidden="true" />{l("Source code", "소스 코드")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                            </div>

                            <div id="sejong-structure" className={styles["structure-section"]}>
                                <div className={styles["structure-copy"]}>
                                    <p className={styles.eyebrow}>{l("The design decision", "디자인 판단")}</p>
                                    <h3>{l("Different intentions", "목적이 다르면,")}<br /><span>{l("Different paths", "출발점도 다르게")}</span></h3>
                                    <p>{l("The problem was the order, not the amount of content. I gave each audience its own route and kept practical visit information accessible to both.", "콘텐츠의 양보다 순서의 문제였습니다. 이용자마다 자기 경로를 찾게 하고, 방문에 필요한 공통 정보는 어느 쪽에서도 접근하도록 했습니다.")}</p>
                                    <p>{l("Choose a journey and step through the structure I planned.", "목적을 고른 뒤 각 단계를 눌러 설계한 흐름을 확인해 보세요.")}</p>
                                    <button className={styles["text-button"]} type="button" onClick={() => setViewer({ kind: "image", title: l("Original user journeys · analysis slide 43", "원본 이용자 여정 · 분석 자료 43쪽"), src: "/third-portfolio/sejong/user-journeys.webp", alt: l("Original analysis separating the audience booking journey and venue-hire journey", "관람객의 예매 경로와 대관 담당자의 이용 경로를 분리한 원본 분석"), width: 2400, height: 1350 })}>{l("Inspect the original journeys", "원본 이용자 여정 보기")}<Expand size={17} aria-hidden="true" /></button>
                                    <button className={styles["text-button"]} type="button" onClick={() => setViewer({ kind: "image", title: l("Original information architecture · analysis slide 44", "원본 정보구조도 · 분석 자료 44쪽"), src: "/third-portfolio/sejong/information-architecture.webp", alt: l("Original five-group Sejong Center information architecture", "다섯 메뉴 그룹으로 정리한 세종문화회관 원본 정보구조도"), width: 3200, height: 1008 })}>{l("Inspect the original architecture", "원본 정보구조도 보기")}<Expand size={17} aria-hidden="true" /></button>
                                </div>
                                <JourneyExplorer locale={locale} />
                            </div>

                            <div className={styles["decision-grid"]}>
                                {sejongDecisions.map(item => <Reveal key={item.title.en} className={styles["decision-item"]}><h3>{textFor(item.title, locale)}</h3><p>{textFor(item.detail, locale)}</p><a href={item.source}>{l("See the evidence", "근거 자료 보기")}<ArrowUpRight size={16} aria-hidden="true" /></a></Reveal>)}
                            </div>
                            <a className={styles["project-exit"]} href="https://live.renewsejongpac.rhee.life/"><span>{l("Explore the live digital twin", "라이브 디지털 트윈 살펴보기")}</span><ArrowUpRight aria-hidden="true" /></a>
                        </div>
                    </section>

                    <section id="hetras" className={`${styles["case-study"]} ${styles["hetras-case"]}`} aria-labelledby="hetras-title">
                        <div className={styles.container}>
                            <Reveal className={styles["case-heading"]}>
                                <div><p className={styles.eyebrow}>{l("Product detail design · 2026 coursework", "상세 페이지 디자인 · 2026 교과 프로젝트")}</p><h2 id="hetras-title" className={styles["hetras-name"]}>hetras</h2></div>
                                <div className={styles["case-intro"]}>
                                    <h3>{l("First the product, then the feeling", "제품을 먼저, 그다음 향의 감각을")}</h3>
                                    <p>{l("The original opening led with the store. I moved the product forward, gave its scent room to unfold, and turned usage into three clear steps.", "기존 첫 화면은 매장 이야기부터 시작했습니다. 제품을 앞으로 옮기고, 향을 설명할 공간을 넓히고, 사용법은 세 단계로 정리했습니다.")}</p>
                                    <ul className={styles["role-list"]} aria-label={l("My contribution", "담당 작업")}><li>{l("Content planning & visual design", "콘텐츠 기획·시각 디자인")}</li><li>HTML · CSS · JavaScript</li></ul>
                                </div>
                            </Reveal>

                            <div id="hetras-artwork" className={styles["artwork-section"]}>
                                <div className={styles["artwork-heading"]}><p>{l("A story in three moments", "세 장면으로 이어지는 이야기")}</p><span>{l("Select an image to inspect", "이미지를 누르면 자세히 볼 수 있어요")}<Expand size={16} aria-hidden="true" /></span></div>
                                <ol className={styles["artwork-sequence"]}>
                                    {artSequence.map((item, index) => <motion.li key={item.src} whileHover={reduced ? {} : { y: -12, rotate: index === 0 ? -1 : 1 }} transition={{ type: "spring", stiffness: 180, damping: 22 }}>
                                        <button type="button" onClick={() => setViewer({ kind: "image", ...item, title: textFor(item.title, locale), alt: textFor(item.alt, locale) })} aria-label={`${l("Inspect", "자세히 보기")}: ${textFor(item.title, locale)}`}>
                                            <Image src={item.src} width={item.width} height={item.height} alt={textFor(item.alt, locale)} sizes="(max-width: 740px) 80vw, 30vw" />
                                            <span className={styles["art-expand"]}><Expand size={20} aria-hidden="true" /></span>
                                        </button>
                                        <div><span>{String(index + 1).padStart(2, "0")}</span><h3>{textFor(item.title, locale)}</h3></div>
                                    </motion.li>)}
                                </ol>
                            </div>

                            <div className={styles["hetras-actions"]}>
                                <button type="button" className={styles["primary-button"]} onClick={() => openSite(l("Hetras — live detail page", "헤트라스 — 실제 상세 페이지"), hetrasSite)}><Play size={17} aria-hidden="true" />{l("Try the detail page", "상세 페이지 둘러보기")}</button>
                                <a href={hetrasSite}>{l("Open full website", "전체 사이트 열기")}<ArrowUpRight size={18} aria-hidden="true" /></a>
                            </div>

                            <div className={styles["decision-grid"]}>
                                {hetrasDecisions.map(item => <Reveal key={item.title.en} className={styles["decision-item"]}><h3>{textFor(item.title, locale)}</h3><p>{textFor(item.detail, locale)}</p><a href={item.source}>{l("See the evidence", "근거 자료 보기")}<ArrowUpRight size={16} aria-hidden="true" /></a></Reveal>)}
                            </div>
                            <div className={styles["case-links"]}>
                                <Link href={`/third-portfolio/${locale}/work/hetras/`}><ArrowRight size={18} aria-hidden="true" />{l("Read the full case study", "전체 프로젝트 상세 보기")}</Link>
                                <a href={hetrasDesign}><Layers3 size={18} aria-hidden="true" />{l("Original Figma design", "Figma 디자인 원본")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href="https://first.sangse.rhee.life/project"><FileText size={18} aria-hidden="true" />{l("Project book", "프로젝트 북")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href="https://github.com/hslcrb/hifive-himedia-sangse"><GitBranch size={18} aria-hidden="true" />{l("Source code", "소스 코드")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                                <a href="https://github.com/hslcrb/iris-theme/tree/main/public/third-portfolio/hetras"><Layers3 size={18} aria-hidden="true" />{l("Ordered design images", "순서대로 정리한 이미지")}<ArrowUpRight size={16} aria-hidden="true" /></a>
                            </div>
                        </div>
                    </section>

                    <section id="about" className={styles["about-section"]} aria-labelledby="about-title">
                        <div className={styles.container}>
                            <Reveal className={styles["about-layout"]}>
                                <div className={styles["portrait-block"]}>
                                    <div className={styles["portrait-frame"]}><Image src="/third-portfolio/profile/rhee-hose.webp" width={413} height={531} alt={l("Portrait of Hose Rhee", "이호세 프로필 사진")} sizes="(max-width: 740px) 70vw, 340px" /></div>
                                    <p className={styles["profile-name"]}>{textFor(profile.name, locale)}</p>
                                    <p>{textFor(profile.school, locale)}<br />{textFor(profile.department, locale)}</p>
                                </div>
                                <div className={styles["about-copy"]}>
                                    <p className={styles.eyebrow}>{l("The person behind the work", "이 작업을 만든 사람")}</p>
                                    <h2 id="about-title">{l("From a brief", "생각의 시작부터")}<br /><span>{l("to a browser", "실제 동작까지")}</span></h2>
                                    <p className={styles["profile-intro"]}>{textFor(profile.intro, locale)}</p>
                                    <p>{textFor(profile.statement, locale)}</p>
                                    <div className={styles["about-links"]}><a href="https://github.com/hslcrb">GitHub<ArrowUpRight size={18} aria-hidden="true" /></a><Link href="/">{l("My world, beyond this portfolio", "포트폴리오 밖의 나의 세계")}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
                                </div>
                            </Reveal>

                            <div id="capabilities" className={styles["capabilities-section"]}>
                                <div><p className={styles.eyebrow}>{l("Tools meet judgement", "도구와 판단을 함께")}</p><h3>{l("What I bring", "함께 일할 때의 강점")}</h3><p>{l("I use the tool that helps the work move forward. The decisions stay mine.", "작업을 앞으로 움직이는 도구를 씁니다. 최종 판단은 직접 합니다.")}</p><a href="/development/" className={styles["text-link"]}>{l("Read how I work", "실제 작업 과정 읽기")}<ArrowRight size={18} aria-hidden="true" /></a></div>
                                <CapabilityList locale={locale} />
                            </div>
                        </div>
                    </section>

                    <section id="credentials" className={styles["credentials-section"]} aria-labelledby="credentials-title">
                        <div className={styles.container}>
                            <Reveal className={styles["section-heading"]}>
                                <div><p className={styles.eyebrow}>{l("Qualifications", "자격 사항")}</p><h2 id="credentials-title">{l("Learning,", "배움을 쌓고,")}<br /><span>{l("put into practice", "실무로 연결합니다")}</span></h2></div>
                                <p className={styles["section-intro"]}>{l("A foundation in information equipment, presentations, spreadsheets, and documents. The dates and grades are part of the record.", "정보기기 운용부터 프레젠테이션, 스프레드시트, 문서 작성까지. 취득 시기와 등급을 함께 기록했습니다.")}</p>
                            </Reveal>
                            <CredentialCards locale={locale} />
                        </div>
                    </section>

                    <section id="more-work" className={styles["more-section"]} aria-labelledby="more-title">
                        <div className={styles.container}>
                            <div className={styles["more-heading"]}><h2 id="more-title">{l("Still curious", "호기심은 계속,")}<br /><span>{l("Still making", "만드는 일도 계속")}</span></h2><a href="https://github.com/hslcrb">{l("All projects on GitHub", "GitHub의 모든 프로젝트")}<ArrowUpRight aria-hidden="true" size={20} /></a></div>
                            <ul className={styles["more-grid"]}>
                                {moreProjects.map((item, index) => <li key={item.id} className={styles["more-card"]}>
                                    <a href={item.href}>
                                        <div className={styles["project-emblem"]} data-project={item.id} aria-hidden="true">
                                            {index === 0 ? <Layers3 size={65} strokeWidth={1} /> : index === 1 ? <Braces size={65} strokeWidth={1} /> : index === 2 ? <Network size={65} strokeWidth={1} /> : <span>BLUE</span>}
                                        </div>
                                        <div className={styles["more-card-copy"]}><p>{textFor(item.category, locale)}</p><h3>{item.name}<ArrowUpRight aria-hidden="true" size={24} /></h3><p className={styles["more-description"]}>{textFor(item.description, locale)}</p></div>
                                    </a>
                                    {item.repo !== item.href && <a href={item.repo} className={styles["repository-link"]}>GitHub<ArrowUpRight aria-hidden="true" size={15} /></a>}
                                </li>)}
                            </ul>
                        </div>
                    </section>
                </main>

                <footer id="contact" className={styles["site-footer"]}>
                    <div className={styles.container}>
                        <p>{l("A good next chapter starts with a conversation", "다음 이야기는, 대화에서 시작됩니다")}</p>
                        <a className={styles["contact-link"]} href="https://rheehose.com">{l("Let's make it real", "함께 현실로 만들어요")}<ArrowUpRight aria-hidden="true" /></a>
                        <div className={styles["footer-meta"]}><span>Hose Rhee · IRIS · 2026</span><div><a href="/development/">{l("Development journal", "개발기")}</a><a href="https://github.com/hslcrb/iris-theme">{l("This site's source", "이 사이트의 소스")}</a><a href="#introduction">{l("Back to top", "처음으로")}</a></div></div>
                    </div>
                </footer>
                <ProjectViewer item={viewer} locale={locale} onClose={() => setViewer(null)} />
            </div>
        </MotionConfig>
    );
}
