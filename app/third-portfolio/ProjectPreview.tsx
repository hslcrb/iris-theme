"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Monitor, Play, Smartphone, X } from "lucide-react";
import { featuredProjects, localize, portfolioCopy } from "./portfolio-content";
import type { PortfolioLocale } from "./locale";
import styles from "./ProjectPreview.module.css";

export function ProjectPreview({
    projectId,
    locale,
    className = "",
}: {
    projectId: "sejong" | "hetras";
    locale: PortfolioLocale;
    className?: string;
}) {
    const project = featuredProjects.find((entry) => entry.id === projectId)!;
    const copy = portfolioCopy[locale];
    const [open, setOpen] = useState(false);
    const [size, setSize] = useState<"desktop" | "mobile">("desktop");
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const element = dialog.current;
        if (!element) return;
        if (!open) {
            if (element.open) element.close();
            return;
        }
        element.showModal();
        const returnTarget = trigger.current;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
            if (element.open) element.close();
            returnTarget?.focus({ preventScroll: true });
        };
    }, [open]);

    return (
        <>
            <button
                ref={trigger}
                type="button"
                className={`${styles.trigger} ${className}`}
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
            >
                <Play size={17} fill="currentColor" aria-hidden="true" />
                {copy.preview}
            </button>
            <dialog
                ref={dialog}
                className={styles.dialog}
                aria-labelledby={`preview-title-${projectId}`}
                onCancel={() => setOpen(false)}
                onClose={() => setOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) setOpen(false);
                }}
            >
                {open && (
                    <motion.div
                        className={styles.content}
                        initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                    >
                        <header className={styles.header}>
                            <div className={styles.identity}>
                                <h2 id={`preview-title-${projectId}`}>{localize(project.title, locale)}</h2>
                                <p>
                                    {locale === "en"
                                        ? "Live project · original interface"
                                        : "실제 프로젝트 · 원본 인터페이스"}
                                </p>
                            </div>
                            <div
                                className={styles.sizes}
                                role="group"
                                aria-label={locale === "en" ? "Preview width" : "미리보기 너비"}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSize("desktop")}
                                    aria-pressed={size === "desktop"}
                                    aria-label={locale === "en" ? "Desktop preview" : "데스크톱 미리보기"}
                                >
                                    <Monitor size={20} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSize("mobile")}
                                    aria-pressed={size === "mobile"}
                                    aria-label={locale === "en" ? "Mobile preview" : "모바일 미리보기"}
                                >
                                    <Smartphone size={20} />
                                </button>
                            </div>
                            <a
                                className={styles.original}
                                href={project.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {copy.openFullSite}
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </a>
                            <button
                                type="button"
                                className={styles.close}
                                onClick={() => setOpen(false)}
                                aria-label={copy.closePreview}
                                autoFocus
                            >
                                <X size={22} />
                            </button>
                        </header>
                        <div className={styles.viewport}>
                            <div className={styles.frame} data-size={size}>
                                <iframe
                                    src={project.links.live}
                                    title={`${localize(project.title, locale)} — ${locale === "en" ? "interactive website" : "인터랙티브 웹사이트"}`}
                                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                />
                            </div>
                        </div>
                        <p className={styles.fallback}>
                            {locale === "en"
                                ? "If the project does not appear, open the full website above."
                                : "프로젝트가 표시되지 않으면 위의 전체 사이트 링크로 열어주세요."}
                        </p>
                    </motion.div>
                )}
            </dialog>
        </>
    );
}

export default ProjectPreview;
