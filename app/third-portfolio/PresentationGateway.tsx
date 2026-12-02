"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useId, useState, type PointerEvent } from "react";
import type { PortfolioLocale } from "./locale";
import styles from "./PresentationGateway.module.css";

/*
 * Independently implemented after inspecting these 21st.dev source examples:
 * https://21st.dev/@wrapcoders/components/portfolio-projects-showcase
 * Project selection and a corresponding real preview.
 * https://21st.dev/@motiondotdev/components/motion-shared-layout-animation
 * Shared selection continuity and keyed content transitions.
 * https://21st.dev/@aakashmehra/components/scroll-stacking-cards
 * Restrained depth and a static reduced-motion alternative.
 * Demo source, imagery and branding are not imported into this composition.
 */
const presentations = [
    {
        id: "hetras",
        href: "/third-portfolio/pres/",
        name: { en: "Hetras", ko: "헤트라스" },
        type: { en: "Product detail design", ko: "제품 상세페이지 디자인" },
        title: { en: "Hand cream\ndetail page", ko: "핸드크림\n상세페이지 리디자인" },
        description: {
            en: "Product, fragrance and use. Follow the decisions that connect a hand cream to the person choosing it.",
            ko: "제품·향·사용법·구성을 어떤 순서로 보여줄지 정하고 상세페이지로 구현한 과정",
        },
        topics: [
            { en: "Product analysis", ko: "제품 분석" },
            { en: "Content hierarchy", ko: "정보 위계" },
            { en: "Detail design", ko: "상세페이지" },
        ],
        image: {
            src: "/third-portfolio/projects/hetras/01-product.webp",
            width: 860,
            height: 1300,
            alt: { en: "Hetras hand cream detail design with the product and fig", ko: "핸드크림 제품과 무화과를 배치한 헤트라스 상세페이지 디자인" },
        },
    },
    {
        id: "sejong",
        href: "/third-portfolio/pres-2/",
        name: { en: "Sejong Center", ko: "세종문화회관" },
        type: { en: "Website renewal", ko: "웹사이트 리뉴얼" },
        title: { en: "Sejong Center\nwebsite renewal", ko: "세종문화회관\n웹사이트 리뉴얼" },
        description: {
            en: "Follow the visitor’s journey through information architecture, wireframes and the renewed website.",
            ko: "관람·예매·대관의 이용 흐름을 나누고 정보구조와 와이어프레임을 웹사이트로 구현한 과정",
        },
        topics: [
            { en: "Visitor journeys", ko: "관람 동선" },
            { en: "Information architecture", ko: "정보구조" },
            { en: "Website", ko: "웹사이트" },
        ],
        image: {
            src: "/third-portfolio/projects/sejong/03-home.webp",
            width: 1440,
            height: 1000,
            alt: { en: "Sejong Center renewal homepage featuring the Ilmu performance", ko: "일무 공연과 관람 정보를 함께 보여주는 세종문화회관 리뉴얼 첫 화면" },
        },
    },
] as const;

export default function PresentationGateway({ locale }: { locale: PortfolioLocale }) {
    const [selected, setSelected] = useState(0);
    const panelId = useId();
    const selectionId = useId();
    const reduceMotion = useReducedMotion();
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const rotateX = useSpring(pointerY, { stiffness: 260, damping: 28 });
    const rotateY = useSpring(pointerX, { stiffness: 260, damping: 28 });
    const project = presentations[selected];
    const t = (en: string, ko: string) => locale === "en" ? en : ko;

    function resetPreview() {
        pointerX.set(0);
        pointerY.set(0);
    }

    function movePreview(event: PointerEvent<HTMLDivElement>) {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
        pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -5);
    }

    return (
        <div className={styles.gateway} data-presentation-gateway="true">
            <div className={styles["gateway-intro"]}>
                <h3>{t("Design process\nand implementation", "기획부터\n디자인과 구현까지")}</h3>
                <p>{t("Explore the actual designs, diagrams and decisions from each project", "실제 디자인과 도식으로 살펴보는 두 프로젝트의 제작 과정")}</p>
            </div>

            <div className={styles["project-choices"]} role="group" aria-label={t("Choose a presentation", "발표 프로젝트 선택")}>
                {presentations.map((item, index) => (
                    <button
                        key={item.id}
                        type="button"
                        className={styles["project-choice"]}
                        aria-label={t(`Preview ${item.name.en} presentation`, `${item.name.ko} 발표 미리보기`)}
                        aria-pressed={selected === index}
                        aria-controls={panelId}
                        onClick={() => {
                            resetPreview();
                            setSelected(index);
                        }}
                    >
                        {selected === index && (
                            <motion.span
                                className={styles["selection-surface"]}
                                layoutId={selectionId}
                                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                                aria-hidden="true"
                            />
                        )}
                        <span className={styles["choice-name"]}>{item.name[locale]}</span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                ))}
            </div>

            <div id={panelId} className={styles["preview-stage"]}>
                <AnimatePresence initial={false} mode="wait">
                    <motion.article
                        key={project.id}
                        className={styles["project-preview"]}
                        data-project={project.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                        transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                        aria-label={project.name[locale]}
                    >
                        <div
                            className={styles["preview-artwork"]}
                            onPointerMove={movePreview}
                            onPointerLeave={resetPreview}
                            onPointerCancel={resetPreview}
                        >
                            <span className={styles["artwork-label"]}>{t("Project design", "프로젝트 디자인")}</span>
                            <motion.div
                                className={styles["artwork-surface"]}
                                style={{ rotateX: reduceMotion ? 0 : rotateX, rotateY: reduceMotion ? 0 : rotateY }}
                            >
                                <Image
                                    src={project.image.src}
                                    alt={project.image.alt[locale]}
                                    width={project.image.width}
                                    height={project.image.height}
                                    sizes="(max-width: 620px) calc(100vw - 80px), (max-width: 900px) 44vw, 390px"
                                    className={styles["preview-image"]}
                                />
                            </motion.div>
                        </div>

                        <div className={styles["preview-copy"]}>
                            <p className={styles["project-type"]}>{project.name[locale]} · {project.type[locale]}</p>
                            <h4>{project.title[locale]}</h4>
                            <p className={styles["project-description"]}>{project.description[locale]}</p>
                            <ul className={styles["project-topics"]} aria-label={t("Presentation topics", "발표 주제")}>
                                {project.topics.map((topic) => <li key={topic.en}>{topic[locale]}</li>)}
                            </ul>
                            <Link href={project.href} className={styles["launch-link"]}>
                                <span>{t(`Present ${project.name.en}`, `${project.name.ko} 발표 시작`)}</span>
                                <ArrowRight size={20} aria-hidden="true" />
                            </Link>
                        </div>
                    </motion.article>
                </AnimatePresence>
            </div>

            <p className={styles["sequence-note"]}>
                <span className={styles["sequence-line"]} aria-hidden="true" />
                {t("Continue from Hetras to Sejong Center in this tab", "헤트라스 마지막 장에서 세종문화회관 발표로 이동")}
            </p>
            <p className={styles["screen-reader-status"]} role="status" aria-live="polite">
                {t(`${project.name.en} presentation selected`, `${project.name.ko} 발표 선택됨`)}
            </p>
        </div>
    );
}
