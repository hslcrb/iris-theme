export type PresentationWheelGesture = {
    lastAt: number;
    direction: -1 | 0 | 1;
    distance: number;
    consumed: boolean;
    native: boolean;
};

export function createPresentationWheelGesture(): PresentationWheelGesture {
    return { lastAt: Number.NEGATIVE_INFINITY, direction: 0, distance: 0, consumed: false, native: false };
}

export function readPresentationWheelGesture(
    gesture: PresentationWheelGesture,
    { time, delta, native = false, ready = true }: { time: number; delta: number; native?: boolean; ready?: boolean },
): -1 | 0 | 1 {
    // Quiet time ends a gesture; elapsed time since its first step does not.
    if (time - gesture.lastAt >= 400) {
        gesture.direction = 0;
        gesture.distance = 0;
        gesture.consumed = false;
        gesture.native = false;
    }
    gesture.lastAt = time;

    if (native) {
        gesture.native = true;
        gesture.distance = 0;
    }
    if (gesture.native || !Number.isFinite(delta) || Math.abs(delta) < 0.5) return 0;

    const direction = delta > 0 ? 1 : -1;
    if (gesture.consumed) {
        if (direction === gesture.direction) {
            gesture.distance = 0;
            return 0;
        }
        // An intentional reverse needs the same travel as a fresh gesture.
        gesture.distance += Math.abs(delta);
    } else {
        if (direction !== gesture.direction) gesture.distance = 0;
        gesture.direction = direction;
        gesture.distance += Math.abs(delta);
    }

    if (gesture.distance < 56 || !ready) return 0;
    gesture.direction = direction;
    gesture.distance = 0;
    gesture.consumed = true;
    return direction;
}
