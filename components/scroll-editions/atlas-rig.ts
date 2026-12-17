import { gsap } from "gsap";
import type { Group } from "three";

export const frames = {
    cooker: [2.70, 1.70],
    pots: [1.85, 2.30],
    tower: [.60, 4],
    prism: [3.6, 3.6],
    iris: [2.02, 2.02],
    bottle: [1.7, 2.8],
    portrait: [0, 405], // Match the original height while the shoulders fill the available width.
    camera: [2.5, 2.35],
} as const;

export type Subject = keyof typeof frames;
const rad = Math.PI / 180;

// Paused, reversible scores. A seek, a pointer gesture and scrolling all sample
// the same pose. No second clock advances while the reader is standing still.
export function createRig(model: Group, subject: Subject) {
    const score = gsap.timeline({ paused: true, defaults: { ease: "none", lazy: false } });
    const part = (name: string) => {
        const object = model.getObjectByName(name);
        if (!object) throw new Error(`Missing ${subject} part: ${name}`);
        return object;
    };
    const turn = model.rotation;
    switch (subject) {
        case "cooker":
            part("Pots").visible = false;
            score.to(part("Left").rotation, { z: 37 * rad, duration: 1 }, 0)
                .to(part("Right").rotation, { z: -37 * rad, duration: 1 }, 0)
                .fromTo(turn, { y: -.14 }, { y: .12, duration: 1 }, 0);
            break;
        case "pots":
            part("Cooker").visible = false;
            for (let i = 0; i < 4; i++) {
                score.fromTo(part("Pan" + i).position, { y: -.76 + i * .07 }, { y: -.76 + i * .35, duration: 1 }, 0);
            }
            for (let i = 0; i < 2; i++) {
                score.fromTo(part("Lid" + i).position, { y: -.34 + i * .04 }, { y: .61 + i * .16, duration: 1 }, 0);
            }
            break;
        case "tower":
            score.fromTo(turn, { y: -.26 }, { y: .08, duration: 1, ease: "sine.inOut" });
            break;
        case "prism":
            score.fromTo(turn, { x: -.08, y: -.18 }, { x: .09, y: .21, duration: 1 });
            break;
        case "iris":
            score.fromTo(turn, { x: -.3, y: -.4 }, { x: .42, y: 2.2, duration: 1, ease: "sine.inOut" });
            break;
        case "bottle":
            score.fromTo(turn, { y: -.42, z: -.076 }, { y: 0, z: 0, duration: .5, ease: "sine.out" })
                .to(turn, { y: .42, z: .076, duration: .5, ease: "sine.in" });
            break;
        case "portrait": {
            // Preserve all fourteen yaw samples from the original relief.
            const keys = [[0, -52], [30, -48], [58, -33], [81, -19], [105, -7], [132, 6], [158, 16],
                [188, 31], [221, 41], [255, 50], [295, 68], [340, 79], [380, 87], [419, 97]];
            turn.y = keys[0][1] * rad;
            for (let i = 1; i < keys.length; i++) {
                score.to(turn, { y: keys[i][1] * rad, duration: keys[i][0] - keys[i - 1][0] });
            }
            break;
        }
        case "camera": {
            const focus = part("Focus");
            // Straighten the camera before the existing 44× optical dive at frame 172.
            score.fromTo(turn, { x: .16, y: -.41 }, { x: 0, y: 0, duration: 29, ease: "power2.out" })
                .to(focus.rotation, { z: .68, duration: 17, ease: "sine.inOut" }, 16)
                .to(focus.position, { z: focus.position.z + .065, duration: 15, ease: "sine.inOut" }, 21);
            break;
        }
    }
    return score;
}
