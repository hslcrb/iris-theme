export type SceneTiming = {
    id: string;
    durationMs: number;
    cueTimesMs: readonly number[];
};

export type CuePosition = { scene: number; cue: number };

export function createPresentationTimeline(scenes: readonly SceneTiming[]) {
    if (scenes.length === 0) throw new Error("A presentation needs at least one scene.");

    const starts: number[] = [];
    const ids = new Set<string>();
    let durationMs = 0;

    for (const scene of scenes) {
        if (ids.has(scene.id)) throw new Error(`Duplicate scene: ${scene.id}`);
        ids.add(scene.id);
        if (!Number.isFinite(scene.durationMs) || scene.durationMs <= 0) {
            throw new Error(`Invalid duration: ${scene.id}`);
        }
        if (scene.cueTimesMs[0] !== 0) throw new Error(`The first cue must start at zero: ${scene.id}`);
        scene.cueTimesMs.forEach((time, index) => {
            if (!Number.isFinite(time) || time < 0 || time >= scene.durationMs || (index > 0 && time <= scene.cueTimesMs[index - 1])) {
                throw new Error(`Invalid cue order: ${scene.id}`);
            }
        });
        starts.push(durationMs);
        durationMs += scene.durationMs;
    }

    function at(elapsedMs: number): CuePosition {
        const elapsed = Math.max(0, Math.min(Number.isFinite(elapsedMs) ? elapsedMs : 0, durationMs));
        let scene = scenes.length - 1;
        for (let index = 1; index < starts.length; index += 1) {
            if (elapsed < starts[index]) {
                scene = index - 1;
                break;
            }
        }
        const local = elapsed - starts[scene];
        let cue = 0;
        scenes[scene].cueTimesMs.forEach((time, index) => {
            if (time <= local) cue = index;
        });
        return { scene, cue };
    }

    function timeFor(position: CuePosition) {
        return starts[position.scene] + scenes[position.scene].cueTimesMs[position.cue];
    }

    function step(position: CuePosition, direction: -1 | 1): CuePosition {
        const { scene, cue } = position;
        if (direction > 0) {
            if (cue < scenes[scene].cueTimesMs.length - 1) return { scene, cue: cue + 1 };
            if (scene < scenes.length - 1) return { scene: scene + 1, cue: 0 };
        } else {
            if (cue > 0) return { scene, cue: cue - 1 };
            if (scene > 0) return { scene: scene - 1, cue: scenes[scene - 1].cueTimesMs.length - 1 };
        }
        return position;
    }

    return { starts, durationMs, at, timeFor, step };
}

export function formatPresentationTime(milliseconds: number) {
    const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
