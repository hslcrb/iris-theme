import type { OriginalDemoId } from "./generated/registry";

/** These exact sources own a main landmark and therefore get their own document. */
export const isolatedOriginalIds = [
    "jatin-yadav05-skills-showcase",
    "olovajs-orbiting-skills",
    "jatin-yadav05-project-showcase",
] as const satisfies readonly OriginalDemoId[];

export type IsolatedOriginalId = typeof isolatedOriginalIds[number];

export function isIsolatedOriginal(id: string): id is IsolatedOriginalId {
    return isolatedOriginalIds.some((candidate) => candidate === id);
}

export const previewResizeMessage = "iris:original-preview:resize";
export const previewInteractionMessage = "iris:original-preview:interaction";
