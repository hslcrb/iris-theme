"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolioTools, portfolioToolColors } from "./tool-catalog";
import { localizeToolDetails } from "./tool-localization";
import type { PortfolioLocale } from "./locale";
import {
    GlassTiles,
    type GlassTilesPalette,
} from "@/components/ui/glass-tiles";
import "./glass-tiles-demo.css";

const P: Record<string, GlassTilesPalette> = {
    violet: { glow: "#c25cff", deep: "#3a1a8a", ground: "#07040e" },
    ice: { glow: "#7fd8ff", deep: "#12406b", ground: "#03070d" },
    ember: { glow: "#ff8a3d", deep: "#6b2410", ground: "#0c0503" },
};

export default function Demo({ variant = "violet", locale = "en" }: { variant?: string; locale?: PortfolioLocale }) {
    const section = useRef<HTMLElement>(null);
    const pathname = usePathname();
    const [toolOffset, setToolOffset] = useState(0);
    const selectedTool = portfolioTools[toolOffset];
    const selectedDetails = localizeToolDetails(selectedTool, locale);
    const t = (en: string, ko: string) => locale === "en" ? en : ko;
    // Keep the first selected marks above the caption on desktop and mobile.
    const paletteOffset = (toolOffset + portfolioTools.length - 16) % portfolioTools.length;

    useEffect(() => {
        let endArrival: (() => void) | undefined;
        const arrive = () => {
            endArrival?.();
            endArrival = undefined;
            const target = section.current;
            const preceding = document.getElementById("portfolio-before-glass") ?? document.getElementById("work");
            if (window.location.hash !== "#glass-tiles" || !target || !preceding) return;

            let active = true, raf = 0;
            const stop = () => {
                active = false;
                cancelAnimationFrame(raf);
                observer.disconnect();
                window.removeEventListener("wheel", stop, true);
                window.removeEventListener("touchstart", stop, true);
                window.removeEventListener("pointerdown", stop, true);
                window.removeEventListener("keydown", onKey, true);
            };
            const onKey = (event: KeyboardEvent) => {
                if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) stop();
            };
            const align = () => {
                raf = 0;
                if (!active) return;
                if (window.location.hash !== "#glass-tiles") return stop();
                // The wall fills one viewport; end alignment avoids the shell's top scroll margin.
                target.scrollIntoView({ block: "end", behavior: "instant" });
            };
            const schedule = () => {
                if (active && !raf) raf = requestAnimationFrame(align);
            };
            // Observe the complete preceding portfolio so layout changes are accounted for.
            const observer = new ResizeObserver(schedule);
            observer.observe(preceding);
            window.addEventListener("wheel", stop, { passive: true, capture: true });
            window.addEventListener("touchstart", stop, { passive: true, capture: true });
            window.addEventListener("pointerdown", stop, { passive: true, capture: true });
            window.addEventListener("keydown", onKey, true);
            endArrival = stop;
            schedule();
        };

        arrive();
        window.addEventListener("hashchange", arrive);
        window.addEventListener("popstate", arrive);
        return () => {
            endArrival?.();
            window.removeEventListener("hashchange", arrive);
            window.removeEventListener("popstate", arrive);
        };
    }, [pathname]);

    return (
        <section
            ref={section}
            id="glass-tiles"
            lang={locale}
            aria-labelledby="glass-tiles-title"
            className="glass-tiles-demo"
        >
            <GlassTiles
                palette={P[variant] ?? P.violet}
                className="glass-tools-wall"
                tileColors={portfolioToolColors}
                tileOffset={paletteOffset}
                renderTile={tile => {
                    const tool = portfolioTools[(tile.index + paletteOffset) % portfolioTools.length];
                    return (
                        <span className="glass-tool" data-tool-id={tool.id}>
                            <Image
                                className={`glass-tool-mark${tool.monochrome ? " glass-tool-monochrome" : ""}`}
                                src={tool.logo}
                                alt=""
                                width={96}
                                height={96}
                                unoptimized
                            />
                            <span className="glass-tool-name">{tool.id === "hancom" ? "Hancom Office" : tool.name}</span>
                        </span>
                    );
                }}
            >
                <div className="glass-tools-caption">
                    <div className="glass-tools-heading">
                        <p className="glass-tools-eyebrow">{t("My toolkit", "사용하는 도구")}</p>
                        <h2 id="glass-tiles-title">{t("The tools behind the work.", "작업을 만드는 도구들.")}</h2>
                    </div>
                    <div className="glass-tool-picker">
                        <label htmlFor="glass-tool-select">{t(`Explore all ${portfolioTools.length} tools`, `${portfolioTools.length}가지 도구 둘러보기`)}</label>
                        <select
                            id="glass-tool-select"
                            value={toolOffset}
                            onChange={event => setToolOffset(Number(event.target.value))}
                        >
                            {portfolioTools.map((tool, index) => (
                                <option key={tool.id} value={index}>{tool.name}</option>
                            ))}
                        </select>
                        <p className="glass-tool-detail" role="status">
                            <span>{selectedDetails.category}</span>
                            {selectedDetails.detail}
                        </p>
                    </div>
                </div>
            </GlassTiles>
        </section>
    );
}
