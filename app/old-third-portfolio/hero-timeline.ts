export const INTRO_DURATION = 13200;
export const ROLE_START = 12200;
export const ROLE_DURATION = 2800;
export const ROLE_HANDOFF = 480;
export const ROLE_TRAVEL_PERCENT = 120;

export const HERO_ROLES = [
    { text: "Publisher", image: "publisher", width: 130, description: "Ideas, made visible." },
    { text: "Developer", image: "developer", width: 274, description: "Possibility, made real." },
    { text: "(your) Partner", image: "partner", width: 262, description: "Better things, built together." },
    { text: "A-HumanResource", image: "talent", width: 165, description: "Human at heart. AI at hand." },
] as const;

export type HeroPhase = "build" | "restore" | "connect" | "ascend" | "celebrate" | "reveal" | "live";

export function clamp(value: number, minimum = 0, maximum = 1) {
    return Math.min(maximum, Math.max(minimum, value));
}

function smoothstep(start: number, end: number, value: number) {
    const progress = clamp((value - start) / (end - start));
    return progress * progress * (3 - 2 * progress);
}

/** All role layers remain mounted so the outgoing image can finish its movement. */
export function heroFrame(elapsed: number, reducedMotion = false) {
    const time = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;
    const final = reducedMotion;
    const phase: HeroPhase = final || time >= INTRO_DURATION ? "live"
        : time < 1600 ? "build" : time < 4300 ? "restore"
            : time < 7000 ? "connect" : time < 9200 ? "ascend"
                : time < 10800 ? "celebrate" : "reveal";
    const roleElapsed = Math.max(0, time - ROLE_START);
    const cycle = Math.floor(roleElapsed / ROLE_DURATION);
    const roleIndex = final ? 0 : cycle % HERO_ROLES.length;
    const previousIndex = (roleIndex + HERO_ROLES.length - 1) % HERO_ROLES.length;
    const local = final ? 1000 : roleElapsed % ROLE_DURATION;
    const presence = final ? 1 : smoothstep(ROLE_START, ROLE_START + 360, time);
    const handoff = final ? 1 : smoothstep(0, ROLE_HANDOFF, local);

    const roleLayers = HERO_ROLES.map((role, index) => {
        const incoming = index === roleIndex;
        const outgoing = !final && cycle > 0 && index === previousIndex && local < ROLE_HANDOFF;
        const typedUntil = (340 + role.text.length * 44) / 1.5;
        const letters = final && incoming ? role.text.length
            : incoming ? Math.floor(clamp((local - 70) / (typedUntil - 70)) * role.text.length)
                : outgoing ? Math.ceil((1 - smoothstep(140, 550, local)) * role.text.length) : 0;
        const opacity = incoming ? handoff * presence : outgoing ? (1 - handoff) * presence : 0;
        // Percentages follow each line's own height, including the smaller mobile/talent type.
        const y = incoming ? ROLE_TRAVEL_PERCENT * (1 - handoff)
            : outgoing ? -ROLE_TRAVEL_PERCENT * handoff : 0;
        const captionOpacity = incoming ? (cycle > 0 || final ? handoff : smoothstep(typedUntil, typedUntil + 180, local)) * presence
            : outgoing ? (1 - handoff) * presence : 0;

        return {
            role,
            text: role.text.slice(0, letters),
            opacity,
            y: final || y === 0 ? 0 : y,
            captionOpacity,
            caretVisible: !final && incoming && Math.floor(local / (460 / 1.5)) % 2 === 0,
        };
    });
    const current = roleLayers[roleIndex];

    return {
        phase,
        progress: final ? 1 : clamp(time / INTRO_DURATION),
        headline: final ? 1 : smoothstep(11000, 11850, time),
        pretitle: final ? "A new-generation" : "A new-generation".slice(0, Math.floor(clamp((time - 11100) / 530) * 16)),
        title: final ? "AI native." : "AI native.".slice(0, Math.floor(clamp((time - 11500) / 550) * 10)),
        roleIndex,
        role: current.role,
        text: current.text,
        roleOpacity: current.opacity,
        roleY: current.y,
        captionOpacity: current.captionOpacity,
        caretVisible: current.caretVisible,
        roleLayers,
    };
}

export type HeroFrame = ReturnType<typeof heroFrame>;

/** Resume from the last displayed instant; background-tab time never skips scenes. */
export function advanceHeroTime(elapsed: number, delta: number, paused: boolean) {
    const current = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;
    if (paused || !Number.isFinite(delta) || delta < 0) return current;
    return current + Math.min(delta, 100);
}

export type HeroCanvasSchedule = {
    lastPaint: number;
    readyAt: number;
    yieldFrame: boolean;
};

/** The clock and HTML update before this decision, even when artwork must wait. */
export function chooseHeroCanvasPaint(
    schedule: HeroCanvasSchedule, frameTime: number, wallTime: number, interval: number, force = false,
) {
    if (!force && schedule.yieldFrame) {
        return { paint: false, schedule: { ...schedule, yieldFrame: false } };
    }
    return {
        paint: force || (frameTime - schedule.lastPaint >= interval - 0.5 && wallTime >= schedule.readyAt),
        schedule,
    };
}

/** Expensive synchronous drawing gets an equal recovery window and one canvas-free RAF. */
export function finishHeroCanvasPaint(frameTime: number, startedAt: number, finishedAt: number, interval: number): HeroCanvasSchedule {
    const cost = Math.max(0, finishedAt - startedAt);
    const recovery = cost > interval / 2 ? cost : 0;
    return { lastPaint: frameTime, readyAt: finishedAt + recovery, yieldFrame: recovery > 0 };
}
