"use client";

import { createContext, useContext } from "react";

export const SceneSeekContext = createContext<((fraction: number) => void) | null>(null);

export function useSceneSeek() {
    const seek = useContext(SceneSeekContext);
    if (!seek) throw new Error("Scene navigation requires a chapter");
    return seek;
}
