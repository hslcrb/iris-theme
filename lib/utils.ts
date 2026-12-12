import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Host support for the unchanged 21st component imports. */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
