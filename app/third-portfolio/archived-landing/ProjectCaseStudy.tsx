"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { LanguageLinks, PortfolioDocumentLanguage } from "./locale-links";
import type { PortfolioLocale } from "./locale";
import { featuredProjects, localize, portfolioCopy, type FeaturedProject, type LocalizedText } from "./portfolio-content";
import { ProjectPreview } from "./ProjectPreview";
import styles from "./ProjectCaseStudy.module.css";

type ProjectId = FeaturedProject["id"];
type EvidenceImage = {
    id: string;
    src: string;
    width: number;
    height: number;
    title: LocalizedText;
    description: LocalizedText;
    source: string;
};

const phrase = (locale: PortfolioLocale, en: string, ko: string) => locale === "ko" ? ko : en;
const ease = [0.22, 1, 0.36, 1] as const;
const hetrasFigma = "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/";
const teacherSource = "https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2697-724";
const analysisFolder = "웹콘텐츠 실무양성(웹서비스 기획 디자인-퍼블리싱)_이호세/Renewal Project/";
const analysisStem = "세종문화회관_분석-www.sejongpac.or.kr-한봄고등학교-이호세";
const analysisUrl = (extension: "pdf" | "pptx") =>
    "https://github.com/hslcrb/himedia-73days-academy-web_rheehose-allclassfile-private_last/blob/main/" +
    (analysisFolder + analysisStem + "." + extension).split("/").map(encodeURIComponent).join("/");

const evidence: Record<ProjectId, EvidenceImage[]> = {
    sejong: [
        {
            id: "home",
            src: "/old-third-portfolio/projects/sejong/03-home.webp",
            width: 1440,
            height: 1000,
            title: { en: "The first performance", ko: "처음 만나는 공연" },
            description: {
                en: "Ilmu leads the opening with its performance details and booking entry. Capture of the live renewal, 30 November 2026.",
                ko: "일무 공연과 공연 정보, 예매 진입점을 함께 배치한 첫 화면입니다. 2026년 11월 30일 실제 리뉴얼 사이트를 캡처했습니다.",
            },
            source: "https://renewsejongpac.rhee.life/",
        },
        {
            id: "programs",
            src: "/old-third-portfolio/projects/sejong/04-programs.webp",
            width: 1440,
            height: 1000,
            title: { en: "Finding a program", ko: "프로그램 찾기" },
            description: {
                en: "Categories and search give the catalog a practical starting point. The repeated auditorium images belong to the captured site.",
                ko: "분류와 검색으로 프로그램을 찾는 화면입니다. 반복되는 객석 이미지는 캡처 당시 실제 사이트의 구성입니다.",
            },
            source: "https://renewsejongpac.rhee.life/programs/",
        },
        {
            id: "visit",
            src: "/old-third-portfolio/projects/sejong/05-visit.webp",
            width: 1440,
            height: 1000,
            title: { en: "Planning the visit", ko: "방문 준비하기" },
            description: {
                en: "Arrival, access and practical information continue the journey beyond choosing a program. Live-site capture, 30 November 2026.",
                ko: "프로그램 선택 이후의 여정을 교통과 접근성, 실제 방문 정보로 이어갑니다. 2026년 11월 30일 실제 사이트 화면입니다.",
            },
            source: "https://renewsejongpac.rhee.life/visit/",
        },
    ],
    hetras: [
        {
            id: "product",
            src: "/old-third-portfolio/projects/hetras/01-product.webp",
            width: 860,
            height: 1300,
            title: { en: "Product first", ko: "제품부터" },
            description: {
                en: "The tube, Mango Seed Butter Perfume Hand Cream, No.17 Fig and 50 mL establish what the reader is choosing.",
                ko: "튜브와 망고씨드버터 퍼퓸 핸드크림, No.17 Fig, 50 mL를 먼저 보여줍니다. 무엇을 고르는 페이지인지 첫 화면에서 알 수 있도록 했습니다.",
            },
            source: hetrasFigma + "?node-id=3203-595",
        },
        {
            id: "notes",
            src: "/old-third-portfolio/projects/hetras/02-scent-notes.webp",
            width: 860,
            height: 660,
            title: { en: "A scent in three stages", ko: "세 단계로 읽는 향" },
            description: {
                en: "The existing first, middle and base notes gain their own space. The change is in visibility and sequence.",
                ko: "기존의 톱·미들·베이스 노트에 독립된 공간을 주었습니다. 정보를 더하기보다, 보이는 크기와 순서를 바꿨습니다.",
            },
            source: hetrasFigma + "?node-id=3203-610",
        },
        {
            id: "application",
            src: "/old-third-portfolio/projects/hetras/03-application.webp",
            width: 860,
            height: 1087,
            title: { en: "Take, spread, massage", ko: "덜고, 펴 바르고, 마사지하기" },
            description: {
                en: "A large application photograph anchors three short steps. The section plan and wireframe keep the same reading order.",
                ko: "큰 사용 사진 아래 세 단계의 안내를 배치했습니다. 섹션 기획과 와이어프레임에서 정한 읽기 순서를 최종 화면까지 유지했습니다.",
            },
            source: hetrasFigma + "?node-id=3203-668",
        },
        {
            id: "catalogue",
            src: "/old-third-portfolio/projects/hetras/04-scent-catalogue.webp",
            width: 860,
            height: 5702,
            title: { en: "Room to compare", ko: "비교할 수 있는 여유" },
            description: {
                en: "The complete scent catalog continues vertically. Open the image to read the full design without a crop.",
                ko: "전체 향 카탈로그는 세로로 이어집니다. 이미지를 열면 잘리지 않은 전체 디자인을 볼 수 있습니다.",
            },
            source: hetrasFigma + "?node-id=3203-775",
        },
    ],
};

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noreferrer" className={styles["source-link"]}>
            {children}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
    );
}

function ChoiceGroup({ choices, selected, onChange, label }: {
    choices: { id: string; title: string }[];
    selected: string;
    onChange: (id: string) => void;
    label: string;
}) {
    const groupId = useId();
    return (
        <LayoutGroup id={groupId}>
            <div className={styles["choice-group"]} role="group" aria-label={label}>
                {choices.map(choice => (
                    <button
                        type="button"
                        key={choice.id}
                        aria-pressed={selected === choice.id}
                        onClick={() => onChange(choice.id)}
                        className={styles["choice-button"]}
                    >
                        {selected === choice.id && (
                            <motion.span
                                layoutId="selection"
                                className={styles["choice-selection"]}
                                transition={{ type: "spring", stiffness: 420, damping: 38 }}
                            />
                        )}
                        <span className={styles["choice-label"]}>{choice.title}</span>
                    </button>
                ))}
            </div>
        </LayoutGroup>
    );
}

function SejongJourneys({ locale }: { locale: PortfolioLocale }) {
    const [audience, setAudience] = useState("visitor");
    const reducedMotion = useReducedMotion();
    const visitor = audience === "visitor";
    const steps = visitor ? [
        { title: phrase(locale, "Find a program", "프로그램 찾기"), detail: phrase(locale, "Performances, exhibitions, education", "공연, 전시, 교육") },
        { title: phrase(locale, "Read the details", "상세정보 확인"), detail: phrase(locale, "The program, the place, the date", "프로그램, 장소, 날짜") },
        { title: phrase(locale, "Book or apply", "예매 또는 신청"), detail: phrase(locale, "Continue with the selected program", "선택한 프로그램으로 이어가기") },
    ] : [
        { title: phrase(locale, "Overview", "대관 안내"), detail: phrase(locale, "Who can apply and how it works", "대상과 기본 안내") },
        { title: phrase(locale, "Facilities", "시설 확인"), detail: phrase(locale, "Space, scale and equipment", "공간, 규모, 장비") },
        { title: phrase(locale, "Dates", "일정 확인"), detail: phrase(locale, "Available dates", "대관 가능한 날짜") },
        { title: phrase(locale, "Procedure", "절차 확인"), detail: phrase(locale, "Documents and review criteria", "서류와 심사 기준") },
        { title: phrase(locale, "Apply", "대관 신청"), detail: phrase(locale, "Prepare and submit an application", "신청서 작성과 제출") },
    ];

    return (
        <div className={styles["journey-diagram"]}>
            <div className={styles["diagram-heading"]}>
                <h3>{phrase(locale, "One place, two reasons to visit", "같은 공간, 서로 다른 방문 목적")}</h3>
                <ChoiceGroup
                    label={phrase(locale, "Choose a user journey", "사용자 여정 선택")}
                    choices={[
                        { id: "visitor", title: phrase(locale, "Visitor", "관람객") },
                        { id: "organizer", title: phrase(locale, "Venue organizer", "대관 이용자") },
                    ]}
                    selected={audience}
                    onChange={setAudience}
                />
            </div>
            <p className={styles["diagram-entry"]}>{phrase(locale, "From the homepage", "홈에서 시작")}</p>
            <AnimatePresence mode="wait" initial={false}>
                <motion.ol
                    key={audience}
                    className={styles["journey-steps"]}
                    data-journey={audience}
                    aria-label={phrase(locale, "Selected journey steps", "선택한 여정의 단계")}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
                    transition={{ duration: reducedMotion ? 0 : 0.22, ease }}
                >
                    {steps.map((step, index) => (
                        <li key={step.title}>
                            <span className={styles["step-number"]} aria-hidden="true">{index + 1}</span>
                            <strong>{step.title}</strong>
                            <span>{step.detail}</span>
                            {index < steps.length - 1 && <ArrowRight className={styles["step-arrow"]} size={18} aria-hidden="true" />}
                        </li>
                    ))}
                </motion.ol>
            </AnimatePresence>
            <div className={styles["shared-routes"]}>
                <p>{phrase(locale, "Available throughout both journeys", "어느 여정에서도 바로 접근")}</p>
                <ul>
                    <li>{phrase(locale, "Visitor information", "이용안내")}</li>
                    <li>{phrase(locale, "News and benefits", "소식과 혜택")}</li>
                    <li>{phrase(locale, "About Sejong Center", "세종문화회관")}</li>
                </ul>
            </div>
            <div className={styles["source-row"]}>
                <p>{phrase(locale, "Adapted from the original journey analysis", "원본 사용자 여정 분석을 바탕으로 재구성")}</p>
                <SourceLink href="/old-third-portfolio/projects/sejong/01-visitor-journeys.webp">
                    {phrase(locale, "View the source diagram", "원본 도식 보기")}
                </SourceLink>
            </div>
        </div>
    );
}

const architecture = [
    {
        id: "programs",
        title: { en: "Programs", ko: "프로그램" },
        children: { en: ["Performances", "Exhibitions", "Education", "Seasonal programs"], ko: ["공연", "전시", "교육", "기획·시즌 프로그램"] },
        why: {
            en: "A calendar is another way to see the same listings. It belongs with the program, rather than in a separate navigation branch.",
            ko: "캘린더는 같은 목록을 보는 다른 방식입니다. 별도 메뉴로 떨어뜨리지 않고 프로그램 목록 안에서 전환하도록 했습니다.",
        },
    },
    {
        id: "hire",
        title: { en: "Venue hire", ko: "대관" },
        children: { en: ["Overview", "Facilities", "Availability", "Procedure", "Application", "Inquiry"], ko: ["대관안내", "대관시설", "대관일정", "대관절차", "대관신청", "대관문의"] },
        why: {
            en: "The order follows an organizer’s decisions. Inquiry stays available at every step; announcements sit beside availability.",
            ko: "대관 이용자가 판단하는 순서대로 정리했습니다. 문의는 모든 단계에서 접근할 수 있고, 대관 공고는 일정과 함께 확인합니다.",
        },
    },
    {
        id: "visit",
        title: { en: "Visitor information", ko: "이용안내" },
        children: { en: ["Spaces and seating", "Directions and parking", "Amenities", "Accessibility", "Visitor guidance", "Customer support"], ko: ["공간·좌석 안내", "오시는 길·주차", "편의시설", "장애인 이용안내", "관람 유의사항", "고객지원"] },
        why: {
            en: "Planning a visit should not mean searching several unrelated menus. Arrival, seating and access stay together.",
            ko: "방문을 준비하려고 여러 메뉴를 헤매지 않도록, 교통과 좌석, 접근성 정보를 한 흐름으로 모았습니다.",
        },
    },
    {
        id: "news",
        title: { en: "News and benefits", ko: "소식과 혜택" },
        children: { en: ["Notices", "Events", "Newsletter", "Membership"], ko: ["공지사항", "이벤트", "뉴스레터·세종문화N", "멤버십"] },
        why: {
            en: "Ticket openings, event updates and membership information each have a recognizable home.",
            ko: "티켓 오픈 소식, 이벤트 진행과 발표, 멤버십 정보를 각각 찾을 수 있도록 묶었습니다.",
        },
    },
    {
        id: "institution",
        title: { en: "Sejong Center", ko: "세종문화회관" },
        children: { en: ["About the institution", "Seoul arts companies", "ESG", "Disclosure", "Partnerships", "Support"], ko: ["기관소개", "서울시예술단", "ESG", "정보공개", "협력 및 협찬", "후원"] },
        why: {
            en: "The institution’s full story remains accessible, while program discovery keeps its own clear entry point.",
            ko: "기관의 이야기는 온전히 남기면서, 프로그램을 찾는 사람의 출발점은 분명하게 구분했습니다.",
        },
    },
];

function SejongArchitecture({ locale }: { locale: PortfolioLocale }) {
    const [selected, setSelected] = useState("programs");
    const current = architecture.find(item => item.id === selected)!;
    const reducedMotion = useReducedMotion();
    return (
        <div className={styles["architecture-diagram"]}>
            <h3>{phrase(locale, "Five groups, each with a job", "다섯 묶음, 각자의 역할")}</h3>
            <ChoiceGroup
                label={phrase(locale, "Explore the information architecture", "정보구조 살펴보기")}
                choices={architecture.map(item => ({ id: item.id, title: localize(item.title, locale) }))}
                selected={selected}
                onChange={setSelected}
            />
            <div className={styles["architecture-detail"]}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={selected}
                        className={styles["architecture-branch"]}
                        initial={{ opacity: 0, x: reducedMotion ? 0 : 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18 }}
                    >
                        <ul aria-label={localize(current.title, locale)}>
                            {current.children[locale].map(child => <li key={child}>{child}</li>)}
                        </ul>
                        <p>{localize(current.why, locale)}</p>
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className={styles["source-row"]}>
                <p>{phrase(locale, "A reading of the proposed IA, not an inventory of shipped routes", "제안된 정보구조를 설명하는 도식입니다")}</p>
                <SourceLink href="/old-third-portfolio/projects/sejong/02-information-architecture.svg">
                    {phrase(locale, "View the original IA", "원본 정보구조 보기")}
                </SourceLink>
            </div>
        </div>
    );
}

function HetrasSequence({ locale }: { locale: PortfolioLocale }) {
    const [selected, setSelected] = useState("product");
    const current = evidence.hetras.find(item => item.id === selected)!;
    const reducedMotion = useReducedMotion();
    return (
        <div className={styles["reading-sequence"]}>
            <div className={styles["sequence-copy"]}>
                <h3>{phrase(locale, "A reading order you can follow", "읽는 순서가 보이는 설계")}</h3>
                <p>{phrase(locale,
                    "Start with the product. Give the scent its own space. Show how to use it, then leave room to compare. These selected sections trace the decisions through the final design.",
                    "제품부터 소개하고, 향에 한 장면을 내어줍니다. 사용법을 보여준 뒤 비교할 수 있는 공간을 둡니다. 선정한 네 구간에서 기획이 최종 디자인으로 이어지는 과정을 볼 수 있습니다.")}</p>
                <ol className={styles["sequence-controls"]}>
                    {evidence.hetras.map((item, index) => (
                        <li key={item.id}>
                            <button type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
                                <span className={styles["sequence-number"]} aria-hidden="true">{index + 1}</span>
                                <span>{localize(item.title, locale)}</span>
                                <ArrowRight size={18} aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ol>
                <p className={styles["source-caption"]}>{phrase(locale,
                    "Selected sections from the final composition. The live page continues through seven main sections.",
                    "최종 구성에서 선택한 네 구간입니다. 실제 상세페이지는 일곱 개 주요 섹션으로 이어집니다.")}</p>
            </div>
            <div className={styles["sequence-art"]} data-long-image={current.height > current.width * 2}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.figure key={current.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
                        <a href={current.src} target="_blank" rel="noreferrer" aria-label={phrase(locale, "Open full image: ", "전체 이미지 열기: ") + localize(current.title, locale)}>
                            <Image src={current.src} alt={localize(current.description, locale)} width={current.width} height={current.height} sizes="(max-width: 720px) 92vw, 42vw" unoptimized />
                        </a>
                        <figcaption>{localize(current.title, locale)}</figcaption>
                    </motion.figure>
                </AnimatePresence>
            </div>
        </div>
    );
}

function HetrasComparison({ locale }: { locale: PortfolioLocale }) {
    const [selected, setSelected] = useState("opening");
    const opening = selected === "opening";
    const before = opening
        ? { src: "/images/portfolio/figma-hetras-before.webp", width: 800, height: 1787, node: "2498-191" }
        : { src: "/images/portfolio/figma-hetras-before-cards.webp", width: 800, height: 1600, node: "2503-201" };
    const after = evidence.hetras[opening ? 0 : 1];
    return (
        <div className={styles["comparison"]}>
            <ChoiceGroup
                label={phrase(locale, "Choose a design comparison", "비교할 디자인 선택")}
                choices={[
                    { id: "opening", title: phrase(locale, "The opening", "첫 화면") },
                    { id: "notes", title: phrase(locale, "Scent notes", "향 노트") },
                ]}
                selected={selected}
                onChange={setSelected}
            />
            <div className={styles["comparison-grid"]}>
                <figure>
                    <figcaption>
                        <span>{phrase(locale, "Before", "변경 전")}</span>
                        <h3>{opening ? phrase(locale, "The store came first", "매장이 먼저 보이던 화면") : phrase(locale, "The notes were already there", "이미 있었지만 작았던 향 정보")}</h3>
                    </figcaption>
                    <a href={before.src} target="_blank" rel="noreferrer" className={styles["comparison-image"]} aria-label={phrase(locale, "Open the earlier design", "이전 디자인 전체 보기")}>
                        <Image src={before.src} width={before.width} height={before.height} alt={opening ? phrase(locale, "Earlier Hetras opening emphasizing the offline store", "오프라인 매장을 먼저 강조했던 이전 헤트라스 첫 화면") : phrase(locale, "Earlier paired Fig and Santal cards with small scent notes", "향 노트가 작은 글씨로 들어간 이전 피그·상탈 카드")} sizes="(max-width: 720px) 88vw, 42vw" unoptimized />
                    </a>
                    <p>{opening ? phrase(locale, "The reader met the offline store before the hand cream.", "핸드크림을 이해하기 전에 오프라인 매장의 이야기가 먼저 나왔습니다.") : phrase(locale, "First, middle and base notes shared small paired cards.", "톱·미들·베이스 노트가 두 개의 작은 카드 안에 함께 배치되어 있었습니다.")}</p>
                    <SourceLink href={hetrasFigma + "?node-id=" + before.node}>{phrase(locale, "Earlier source", "이전 원본")}</SourceLink>
                </figure>
                <figure>
                    <figcaption>
                        <span>{phrase(locale, "After", "변경 후")}</span>
                        <h3>{opening ? phrase(locale, "The product has the first word", "제품부터 이야기하는 화면") : phrase(locale, "The same notes, easier to read", "같은 정보를 더 잘 읽도록")}</h3>
                    </figcaption>
                    <a href={after.src} target="_blank" rel="noreferrer" className={styles["comparison-image"]} aria-label={phrase(locale, "Open the final design", "최종 디자인 전체 보기")}>
                        <Image src={after.src} width={after.width} height={after.height} alt={localize(after.description, locale)} sizes="(max-width: 720px) 88vw, 42vw" unoptimized />
                    </a>
                    <p>{opening ? phrase(locale, "The tube, size and representative scent establish the product immediately.", "튜브와 용량, 대표 향을 첫 화면에서 바로 확인할 수 있도록 했습니다.") : phrase(locale, "No.17 receives a full-width progression, keeping the existing note information.", "No.17의 기존 향 정보를 유지하며, 넓은 한 장면에서 순서대로 읽을 수 있게 했습니다.")}</p>
                    <SourceLink href={after.source}>{phrase(locale, "Final source", "최종 원본")}</SourceLink>
                </figure>
            </div>
        </div>
    );
}

function SejongComparison({ locale }: { locale: PortfolioLocale }) {
    return (
        <div className={styles["sejong-comparison"]}>
            <div className={styles["comparison-notes"]}>
                <div>
                    <p className={styles["comparison-stage"]}>{phrase(locale, "Before, in the analysis", "분석에서 확인한 기존 구성")}</p>
                    <h3>{phrase(locale, "Four equal starting points", "같은 무게의 네 가지 시작점")}</h3>
                    <div className={styles["equal-starts"]} aria-hidden="true"><span /><span /><span /><span /></div>
                    <p>{phrase(locale, "Four performances competed at the same level. It was difficult to tell where the first choice should begin.", "네 공연이 같은 수준에서 시선을 끌었습니다. 무엇부터 살펴보면 좋을지 첫 선택이 명확하지 않았습니다.")}</p>
                </div>
                <div>
                    <p className={styles["comparison-stage"]}>{phrase(locale, "After, in the renewal", "리뉴얼에서 바꾼 구성")}</p>
                    <h3>{phrase(locale, "One focus, then a clear next step", "하나의 중심, 분명한 다음 행동")}</h3>
                    <div className={styles["focused-start"]} aria-hidden="true"><span /><span /><span /><span /></div>
                    <p>{phrase(locale, "One performance leads each hero view. Its information and booking entry stay close, while the rest of the catalog remains available.", "히어로 한 장면에서는 하나의 공연이 중심을 잡습니다. 공연 정보와 예매 동선을 곁에 두고, 다른 프로그램도 계속 찾아볼 수 있게 했습니다.")}</p>
                </div>
            </div>
            <p className={styles["source-caption"]}>{phrase(locale, "The marks above explain the information hierarchy; they are not screenshots of the earlier site.", "위 표현은 정보 위계를 설명하는 도식이며, 이전 사이트의 화면 캡처가 아닙니다.")}</p>
            <SourceLink href={teacherSource}>{phrase(locale, "Read the source analysis", "분석 원문 보기")}</SourceLink>
        </div>
    );
}

function EvidenceGallery({ projectId, locale }: { projectId: ProjectId; locale: PortfolioLocale }) {
    const images = evidence[projectId];
    const [selected, setSelected] = useState(images[0].id);
    const [opened, setOpened] = useState(false);
    const current = images.find(image => image.id === selected) ?? images[0];
    const dialog = useRef<HTMLDialogElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const opener = useRef<HTMLAnchorElement | null>(null);
    const headingId = useId();
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (opened && dialog.current && !dialog.current.open) {
            dialog.current.showModal();
            closeButton.current?.focus({ preventScroll: true });
        }
    }, [opened]);

    function inspect(event: MouseEvent<HTMLAnchorElement>) {
        if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
            typeof HTMLDialogElement === "undefined" || typeof HTMLDialogElement.prototype.showModal !== "function") return;
        event.preventDefault();
        opener.current = event.currentTarget;
        setOpened(true);
    }

    return (
        <div className={styles["evidence-gallery"]}>
            <div className={styles["evidence-stage"]} data-project={projectId} data-long-image={current.height > current.width * 2}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.a
                        href={current.src}
                        key={current.id}
                        onClick={inspect}
                        className={styles["evidence-open"]}
                        aria-label={phrase(locale, "Inspect the full image: ", "전체 이미지 살펴보기: ") + localize(current.title, locale)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.2 }}
                    >
                        <Image src={current.src} width={current.width} height={current.height} alt={localize(current.description, locale)} sizes="(max-width: 720px) 92vw, 72vw" unoptimized />
                        <span className={styles["inspect-label"]}><Expand size={18} aria-hidden="true" />{phrase(locale, "Inspect image", "이미지 살펴보기")}</span>
                    </motion.a>
                </AnimatePresence>
            </div>
            <div className={styles["evidence-description"]}>
                <div><h3>{localize(current.title, locale)}</h3><p>{localize(current.description, locale)}</p></div>
                <SourceLink href={current.source}>{phrase(locale, "Open source", "출처 열기")}</SourceLink>
            </div>
            <ol className={styles["evidence-thumbnails"]} aria-label={phrase(locale, "Project images in reading order", "읽기 순서대로 정리한 프로젝트 이미지")}>
                {images.map((item, index) => (
                    <li key={item.id}>
                        <button type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
                            <Image src={item.src} alt="" width={item.width} height={item.height} sizes="(max-width: 720px) 42vw, 20vw" unoptimized />
                            <span><span className={styles["thumbnail-number"]} aria-hidden="true">{index + 1}</span>{localize(item.title, locale)}</span>
                        </button>
                    </li>
                ))}
            </ol>
            <dialog
                ref={dialog}
                className={styles["evidence-dialog"]}
                aria-labelledby={headingId}
                onClose={() => {
                    setOpened(false);
                    opener.current?.focus({ preventScroll: true });
                }}
                onClick={event => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                <div className={styles["dialog-toolbar"]}>
                    <h3 id={headingId}>{localize(current.title, locale)}</h3>
                    <button type="button" ref={closeButton} onClick={() => dialog.current?.close()}>
                        <X size={20} aria-hidden="true" />{phrase(locale, "Close", "닫기")}
                    </button>
                </div>
                {opened && <div className={styles["dialog-image"]}><Image src={current.src} width={current.width} height={current.height} alt={localize(current.description, locale)} sizes="90vw" unoptimized /></div>}
            </dialog>
        </div>
    );
}

function Research({ projectId, locale }: { projectId: ProjectId; locale: PortfolioLocale }) {
    const sejong = projectId === "sejong";
    return (
        <>
            <section id="research" className={styles["case-section"]} aria-labelledby="research-title">
                <div className={styles["section-heading"]}>
                    <h2 id="research-title">{sejong ? phrase(locale, "Where does the first choice begin?", "첫 선택은 어디서 시작될까") : phrase(locale, "What does this scent feel like?", "이 향은 어떤 느낌일까")}</h2>
                    <p>{sejong ? phrase(locale,
                        "The analysis began with four equally weighted performances and two audiences with different needs. I reorganized the sequence around those needs, keeping the information rather than simply removing it.",
                        "같은 무게로 제시된 네 공연, 서로 다른 목적을 가진 두 사용자에서 분석을 시작했습니다. 정보를 단순히 덜어내기보다, 사용자의 목적에 맞게 순서를 다시 잡았습니다.") : phrase(locale,
                        "A screen cannot deliver fragrance or texture. The planning therefore begins with two questions: what will it smell like, and how will the cream feel? The answer has to come through the order and scale of the existing information.",
                        "화면은 향과 촉감을 전해주지 못합니다. 어떤 향일지, 크림은 어떤 느낌일지. 두 질문에 답할 수 있도록, 기존 정보의 순서와 크기부터 다시 봤습니다.")}</p>
                </div>
                <div className={styles["research-grid"]}>
                    {(sejong ? [
                        { title: phrase(locale, "Group by purpose", "목적에 따라 묶기"), name: phrase(locale, "Modu Arts Theater", "모두예술극장"), body: phrase(locale, "Use the reason for visiting to organize the menu, then give each audience a recognizable entry.", "방문하는 이유를 메뉴 구성의 기준으로 삼고, 각 사용자에게 자신이 들어갈 길을 보여줍니다.") },
                        { title: phrase(locale, "Give the opening one focus", "첫 화면에 중심 주기"), name: phrase(locale, "Seoul Arts Market", "서울아트마켓"), body: phrase(locale, "A single first focus establishes a hierarchy before the visitor encounters the broader program.", "첫 장면에 하나의 중심을 두어, 전체 프로그램을 둘러보기 전에 시선의 순서를 잡습니다.") },
                        { title: phrase(locale, "Let each section do something", "섹션마다 행동을 분명하게"), name: phrase(locale, "Gangjin Cultural Tourism Foundation", "강진군문화관광재단"), body: phrase(locale, "Each section should offer a clear next action, from finding a program to planning the visit.", "프로그램을 찾고 방문을 준비하는 과정에서, 각 섹션이 다음 행동을 분명하게 제시하도록 합니다.") },
                    ] : [
                        { title: phrase(locale, "Meet the product", "제품과 먼저 만나기"), name: phrase(locale, "Opening analysis", "첫 화면 분석"), body: phrase(locale, "The older page led with the offline store. The redesign brings the tube, size and representative scent to the beginning.", "이전 페이지는 오프라인 매장의 이야기로 시작했습니다. 리디자인에서는 튜브와 용량, 대표 향을 도입부로 가져왔습니다.") },
                        { title: phrase(locale, "Connect a name to a scene", "이름과 장면 연결하기"), name: phrase(locale, "Reference analysis", "레퍼런스 분석"), body: phrase(locale, "The presentation compares a numbered scent list with an individual peach image. The design uses imagery and scent notes to make an abstract choice easier to imagine.", "발표자료에서는 번호로 나열된 향 목록과 개별 복숭아 이미지를 비교했습니다. 향 이미지와 노트를 연결해 추상적인 선택을 상상할 수 있도록 했습니다.") },
                        { title: phrase(locale, "Keep the brand recognizable", "브랜드의 인상 유지하기"), name: phrase(locale, "Visual direction", "시각 방향"), body: phrase(locale, "Cream and brown remain part of Hetras. The portfolio frames those authentic designs on black without rewriting the product’s identity.", "헤트라스의 크림색과 갈색을 유지했습니다. 이 포트폴리오에서는 제품의 정체성을 바꾸지 않고 원본 디자인을 검은 배경 위에 보여줍니다.") },
                    ]).map(item => (
                        <article key={item.title}>
                            <h3>{item.title}</h3><p className={styles["reference-name"]}>{item.name}</p><p>{item.body}</p>
                        </article>
                    ))}
                </div>
                <SourceLink href={sejong ? teacherSource : hetrasFigma + "?node-id=3263-2"}>
                    {phrase(locale, "Reference analysis source", "레퍼런스 분석 원문")}
                </SourceLink>
                {sejong && <p className={styles["ai-process"]}>{phrase(locale,
                    "I used AI to check whether the proposed menu structure still served the intent of the references. The work was in comparing and deciding, as well as making the screen.",
                    "AI는 제안한 메뉴 구조가 레퍼런스의 의도에 맞는지 점검하는 데에도 활용했습니다. 화면을 만드는 과정과 함께, 비교하고 판단하는 과정에 사용했습니다.")}</p>}
            </section>
        </>
    );
}

function Resources({ project, locale }: { project: FeaturedProject; locale: PortfolioLocale }) {
    const copy = portfolioCopy[locale];
    const resources = [
        { label: copy.liveSite, href: project.links.live, detail: phrase(locale, "Explore the implemented website", "구현한 웹사이트 둘러보기") },
        { label: copy.sourceCode, href: project.links.source, detail: phrase(locale, "Repository and implementation", "저장소와 구현 코드") },
        { label: copy.designFile, href: project.links.figma, detail: project.id === "sejong" ? phrase(locale, "Selected journeys and wireframes", "사용자 여정과 와이어프레임") : phrase(locale, "The actual Hetras final design", "헤트라스 최종 디자인 원본") },
        { label: copy.presentation, href: project.links.presentation, detail: phrase(locale, "The project explained in order", "프로젝트를 순서대로 설명한 자료") },
        ...(project.links.projectBook ? [{ label: copy.projectBook, href: project.links.projectBook, detail: phrase(locale, "Research, planning and design process", "조사, 기획, 디자인 과정") }] : []),
        ...(project.id === "sejong" ? [
            { label: phrase(locale, "Analysis PDF", "분석 PDF"), href: analysisUrl("pdf"), detail: phrase(locale, "Original GitHub file · repository access required", "깃허브 원본 파일 · 저장소 접근 권한 필요") },
            { label: phrase(locale, "Analysis PowerPoint", "분석 PowerPoint"), href: analysisUrl("pptx"), detail: phrase(locale, "Original editable deck · repository access required", "편집 가능한 원본 발표자료 · 저장소 접근 권한 필요") },
        ] : []),
    ];
    return (
        <section id="resources" className={styles["case-section"]} aria-labelledby="resources-title">
            <div className={styles["section-heading"]}>
                <h2 id="resources-title">{phrase(locale, "Go further into the work", "작업을 더 깊이 살펴보기")}</h2>
                <p>{phrase(locale, "The designs, the reasoning and the working pages stay connected.", "디자인과 그 이유, 실제 작동하는 화면까지 연결했습니다.")}</p>
            </div>
            <ul className={styles["resource-list"]}>
                {resources.map(resource => (
                    <li key={resource.href}>
                        <a href={resource.href} target="_blank" rel="noreferrer">
                            <span><strong>{resource.label}</strong><span>{resource.detail}</span></span>
                            <ArrowUpRight size={24} aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function ProjectCaseStudy({ projectId, locale }: { projectId: ProjectId; locale: PortfolioLocale }) {
    const project = featuredProjects.find(item => item.id === projectId)!;
    const nextProject = featuredProjects.find(item => item.id !== projectId)!;
    const copy = portfolioCopy[locale];
    const sejong = projectId === "sejong";
    const hero = evidence[projectId][0];
    return (
        <MotionConfig reducedMotion="user">
            <div className={`portfolio-language ${styles["case-shell"]}`} lang={locale} data-project={projectId}>
                <PortfolioDocumentLanguage locale={locale} />
                <a href="#case-content" className={styles["skip-link"]}>{phrase(locale, "Skip to the case study", "프로젝트 본문으로 이동")}</a>
                <header className={styles["case-header"]}>
                    <Link href={`/old-third-portfolio/${locale}/#work`} className={styles["back-link"]}>
                        <ArrowLeft size={19} aria-hidden="true" /><span>{copy.backToWork}</span>
                    </Link>
                    <nav className={styles["language-links"]} aria-label={copy.language}><LanguageLinks locale={locale} /></nav>
                </header>
                <main id="case-content" className={styles["case-main"]}>
                    <section id="overview" className={styles["case-hero"]} aria-labelledby="project-title">
                        <p className={styles["project-category"]}>{localize(project.category, locale)}<span>2026</span></p>
                        <h1 id="project-title">{localize(project.title, locale)}</h1>
                        <div className={styles["hero-summary"]}>
                            <p>{localize(project.summary, locale)}</p>
                            <div className={styles["hero-actions"]} id="case-preview">
                                <ProjectPreview projectId={projectId} locale={locale} />
                                <a href={project.links.live} target="_blank" rel="noreferrer" className={styles["text-action"]}>{copy.liveSite}<ArrowUpRight size={18} aria-hidden="true" /></a>
                            </div>
                        </div>
                        <div className={styles["hero-image"]} data-project={projectId}>
                            <Image src={hero.src} width={hero.width} height={hero.height} alt={localize(hero.description, locale)} sizes="(max-width: 720px) 94vw, 90vw" priority unoptimized />
                            {sejong ? <span className={styles["hero-image-caption"]}>{phrase(locale, "From the live renewal", "실제 리뉴얼 사이트 화면")}</span> : <div className={styles["hetras-hero-note"]}><span>No.17 Fig</span><p>{phrase(locale, "A product you can see. A scent you can imagine.", "눈으로 보는 제품. 그려볼 수 있는 향.")}</p></div>}
                        </div>
                        <dl className={styles["project-facts"]}>
                            <div><dt>{copy.myRole}</dt><dd>{localize(project.contribution, locale)}</dd></div>
                            <div><dt>{phrase(locale, "Context", "작업 성격")}</dt><dd>{localize(project.scope, locale)}</dd></div>
                            <div><dt>{copy.technology}</dt><dd>{project.technology.join(", ")}</dd></div>
                        </dl>
                        <nav className={styles["case-index"]} aria-label={phrase(locale, "Case study sections", "프로젝트 목차")}>
                            <a href="#research">{phrase(locale, "Research", "분석")}</a>
                            <a href="#decisions">{phrase(locale, "Decisions", "설계 이유")}</a>
                            <a href="#structure">{phrase(locale, "Structure", "정보 구조")}</a>
                            <a href="#comparison">{phrase(locale, "Before and after", "변경 전후")}</a>
                            <a href="#final-design">{phrase(locale, "Final design", "최종 디자인")}</a>
                            <a href="#resources">{phrase(locale, "Sources", "자료")}<ArrowDown size={15} aria-hidden="true" /></a>
                        </nav>
                    </section>
                    <Research projectId={projectId} locale={locale} />
                    <section id="decisions" className={styles["case-section"]} aria-labelledby="decisions-title">
                        <div className={styles["section-heading"]}>
                            <h2 id="decisions-title">{copy.designReason}</h2>
                            <p>{sejong ? phrase(locale, "A clearer order gives the existing content a more useful place.", "기존 정보에 더 쓸모 있는 자리를 주는 일부터 시작했습니다.") : phrase(locale, "The information was there. I changed what the reader meets first.", "정보는 이미 있었습니다. 독자가 무엇부터 만나는지를 바꿨습니다.")}</p>
                        </div>
                        <div className={styles["decision-list"]}>
                            {project.decisions.map((decision, index) => <article key={decision.title.en}><span className={styles["decision-marker"]} aria-hidden="true" /><h3>{localize(decision.title, locale)}</h3><p>{localize(decision.description, locale)}</p>{index === 0 && sejong && <div className={styles["quick-routes"]}><span>{phrase(locale, "Booking", "예매")}</span><span>{phrase(locale, "Group visits", "단체관람")}</span><span>{phrase(locale, "Venue hire", "대관")}</span></div>}</article>)}
                        </div>
                    </section>
                    <section id="structure" className={styles["case-section"]} aria-labelledby="structure-title">
                        <div className={styles["section-heading"]}>
                            <h2 id="structure-title">{sejong ? phrase(locale, "The route before the screen", "화면보다 먼저 설계한 길") : phrase(locale, "From the plan to the page", "기획에서 화면까지")}</h2>
                            <p>{sejong ? phrase(locale, "Choose an audience, then explore the groups. These diagrams explain the analysis in the portfolio’s own visual language.", "사용자를 바꿔보고, 메뉴 묶음을 살펴보세요. 원본 분석의 관계를 이 포트폴리오의 시각 언어로 옮겼습니다.") : phrase(locale, "A section has a role before it has a visual. Follow the selected sequence through the actual final artwork.", "섹션은 모습보다 역할이 먼저입니다. 선정한 흐름을 실제 최종 디자인과 함께 살펴볼 수 있습니다.")}</p>
                        </div>
                        {sejong ? <><SejongJourneys locale={locale} /><SejongArchitecture locale={locale} /></> : <HetrasSequence locale={locale} />}
                    </section>
                    <section id="comparison" className={styles["case-section"]} aria-labelledby="comparison-title">
                        <div className={styles["section-heading"]}>
                            <h2 id="comparison-title">{phrase(locale, "What changed, and why", "무엇을, 왜 바꿨는지")}</h2>
                            <p>{sejong ? phrase(locale, "The change begins with the first choice, while preserving access to the wider program.", "전체 프로그램에 대한 접근을 남기면서, 첫 선택의 순서를 정리했습니다.") : phrase(locale, "Compare the actual earlier and final frames. The product story becomes easier to find without adding unsupported claims.", "실제 이전 시안과 최종 시안을 나란히 놓았습니다. 새로운 주장을 덧붙이기보다, 제품의 이야기를 잘 찾을 수 있게 했습니다.")}</p>
                        </div>
                        {sejong ? <SejongComparison locale={locale} /> : <HetrasComparison locale={locale} />}
                    </section>
                    <section id="final-design" className={styles["case-section"]} aria-labelledby="final-title">
                        <div className={styles["section-heading"]}>
                            <h2 id="final-title">{phrase(locale, "The work, up close", "작업을 가까이에서")}</h2>
                            <p>{phrase(locale, "Select a screen. Open it at full size. Follow the source when you want the whole context.", "화면을 선택하고, 원본 크기로 열어보세요. 전체 맥락은 연결된 출처에서 이어집니다.")}</p>
                        </div>
                        <EvidenceGallery projectId={projectId} locale={locale} />
                    </section>
                    <Resources project={project} locale={locale} />
                    <section className={styles["next-project"]} aria-labelledby="next-project-title">
                        <p>{copy.nextProject}</p>
                        <Link href={`/old-third-portfolio/${locale}/work/${nextProject.id}/`}>
                            <h2 id="next-project-title">{localize(nextProject.title, locale)}</h2><ArrowRight aria-hidden="true" />
                        </Link>
                    </section>
                </main>
                <footer className={styles["case-footer"]}>
                    <Link href={`/old-third-portfolio/${locale}/#work`}>IRIS / Hose Rhee</Link>
                    <p>{phrase(locale, "An independent educational study. Original brands and artwork retain their rights.", "개인 교육 프로젝트입니다. 원래의 브랜드와 작품에 대한 권리는 각 권리자에게 있습니다.")}</p>
                    <Link href="/development/">{copy.journal}</Link>
                </footer>
            </div>
        </MotionConfig>
    );
}
