export const INTRO_DURATION = 6500;
export const ROLE_START = 5650;
export const ROLE_DURATION = 4200;

export const HERO_ROLES = [
    { text: "Publisher", image: "publisher", width: 130, description: "Ideas, made visible." },
    { text: "Developer", image: "developer", width: 274, description: "Possibility, made real." },
    { text: "(your) Partner", image: "partner", width: 262, description: "Better things, built together." },
    { text: "A-HumanResource", image: "talent", width: 165, description: "Human at heart. AI at hand." },
] as const;

export type HeroPhase = "build" | "connect" | "collapse" | "reveal" | "live";

export function clamp(value: number, minimum = 0, maximum = 1) {
    return Math.min(maximum, Math.max(minimum, value));
}

export function heroFrame(elapsed: number, reducedMotion = false) {
    const time = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;
    const final = reducedMotion;
    const phase: HeroPhase = final || time >= INTRO_DURATION ? "live"
        : time < 2600 ? "build" : time < 4100 ? "connect"
            : time < 4800 ? "collapse" : "reveal";
    const roleElapsed = Math.max(0, time - ROLE_START);
    const roleIndex = final ? 0 : Math.floor(roleElapsed / ROLE_DURATION) % HERO_ROLES.length;
    const role = HERO_ROLES[roleIndex];
    const local = final ? 1500 : roleElapsed % ROLE_DURATION;
    const typedUntil = 340 + role.text.length * 44;
    const eraseStart = 3040;
    const eraseEnd = eraseStart + role.text.length * 23;
    const letters = final ? role.text.length : local < typedUntil
        ? Math.floor(clamp((local - 260) / (typedUntil - 260)) * role.text.length)
        : local < eraseStart ? role.text.length
            : Math.ceil((1 - clamp((local - eraseStart) / (eraseEnd - eraseStart))) * role.text.length);
    const entrance = final ? 1 : clamp(local / 420);
    const exit = final ? 0 : clamp((local - eraseStart) / 840);
    const presence = final ? 1 : clamp((time - ROLE_START) / 450);
    const headline = final ? 1 : clamp((time - 4750) / 800);

    return {
        phase,
        progress: final ? 1 : clamp(time / INTRO_DURATION),
        headline,
        pretitle: final ? "A new-generation" : "A new-generation".slice(0, Math.floor(clamp((time - 4800) / 580) * 16)),
        title: final ? "AI native." : "AI native.".slice(0, Math.floor(clamp((time - 5150) / 580) * 10)),
        roleIndex,
        role,
        text: role.text.slice(0, letters),
        roleOpacity: entrance * (1 - exit) * presence,
        roleY: (1 - entrance) * 24 + exit * 25,
        captionOpacity: final ? 1 : clamp((local - typedUntil) / 350) * (1 - exit) * presence,
        caretVisible: !final && local < eraseEnd && Math.floor(local / 460) % 2 === 0,
    };
}

/** Resume from the last displayed instant; background-tab time never skips scenes. */
export function advanceHeroTime(elapsed: number, delta: number, paused: boolean) {
    if (paused || !Number.isFinite(delta) || delta < 0) return elapsed;
    return elapsed + Math.min(delta, 100);
}
