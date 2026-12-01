"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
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

export default function Demo({ variant = "violet" }: { variant?: string }) {
  const section = useRef<HTMLElement>(null);
  const pathname = usePathname();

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
      // The review measures its scroll track after hydration; observe the whole
      // preceding composition so every earlier section's height is accounted for.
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
      lang="en"
      aria-labelledby="glass-tiles-title"
      className="glass-tiles-demo h-screen w-full"
    >
      <GlassTiles
        palette={P[variant] ?? P.violet}
        className="h-full min-h-full w-full"
      >
        <div className="pointer-events-none flex h-full flex-col items-start justify-end bg-[linear-gradient(to_top,rgb(0_0_0/0.7),transparent_50%)] p-6 sm:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
            Vitrine · Glassworks
          </p>
          <h2
            id="glass-tiles-title"
            className="mt-2 max-w-[16ch] text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
          >
            Light, caught in the glass.
          </h2>
        </div>
      </GlassTiles>
    </section>
  );
}
