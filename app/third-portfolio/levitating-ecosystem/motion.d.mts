export function clamp(value: number): number;
export function smooth(start: number, end: number, value: number): number;
export interface EcosystemPose {
    hero: number; transition: number; ground: number; data: number;
    approach: number; end: number; camera: [number, number, number];
    target: [number, number, number]; fov: number; satellites: number; blur: number;
}
export function ecosystemPose(progress: number): EcosystemPose;
