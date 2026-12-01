# Suwon narrative implementation plan

> **For agentic workers:** Use the established parallel file ownership below. Keep independent code and final review separate.

**Goal:** Make the existing Third Portfolio tell a Suwon construction-to-flight story that resolves into a responsive, living dot field and continuous faster roles.

**Architecture:** Keep Canvas 2D artwork separate from semantic React content. A shared elapsed clock drives pure role state, the cached Suwon scene and the cached interactive dot lattice. The full canonical journal remains the source of the web reader.

**Tech stack:** Existing Next.js 16.4.6 / React 19.3.1 / TypeScript 6.0.3, Canvas 2D, CSS modules, native browser inputs.

**Spec:** `docs/superpowers/specs/2026-12-01-suwon-narrative-design.md`.

## Global constraints

- Only `hslcrb/iris-theme`; preserve the existing English hero composition and other routes.
- 13200ms intro, 2800ms role cadence, four existing role labels and assets.
- No additional animation dependency, bitmap/video intro, or GitHub Actions.
- Reduced motion, pause, skip, replay, visibility, resize and readable SSR remain functional.
- Append detailed chronological journal and evidence; publish PR and existing Worker release.

## Review focus

- A fast role boundary must not produce an empty slot, a position jump or multiple readable captions over one another.
- A pointer leaving the stage, touch scroll or rapid replay must not leave a stuck distortion or start multiple frame loops.
- A 320px canvas must show recognizable landmarks and fit the longest role and native controls.
- A paused or reduced-motion page must not change through pointer input; resize must preserve logical progress.
- Fireworks and the final lattice must share their transition geometry rather than snap between unrelated images.

## Task 1 — narrative artwork

- [x] Add `app/third-portfolio/suwon-scene.ts` with `drawSuwonScene(context,width,height,elapsedMs)` and `getSuwonSpark(index,width,height)`.
- [x] Construct town, restored gate/ramparts, scaffolding, cranes, buildings, station, balloon and celebratory bursts in the agreed time windows.
- [x] Inspect deterministic wide/narrow scene studies, correct readability issues and report actual process to the journal writer.

## Task 2 — living field and continuity

- [x] Update `hero-scene.ts` to consume the new narrative and shared spark positions, preserving the regular lattice and dark reading pocket.
- [x] Implement luminance/focus/color waves, smoothed pointer displacement and press ripples with bounded cached work.
- [x] Check reproducible still output, active motion/input changes and viewport-bound resource use.

## Task 3 — role and lifecycle

- [x] Update `hero-timeline.ts`, `AiNativeHero.tsx` and its stylesheet with the agreed phases and overlapping 2800ms roles.
- [x] Separate DOM cadence from canvas throttling, preserve native controls and handle the shared optional pointer ripple `{x,y,time}`.
- [x] Update meaningful timeline tests and verify stage boundaries, stable reduced motion, continuous role handoff and clock guards.

## Task 4 — review, record and deliver

- [x] Run repository checks and inspect actual desktop/mobile/browser behavior, with a fresh independent source review.
- [x] Complete Part IX, canonical evidence figures, design QA and structured test inventory without changing previous narrative.
- [ ] Build and compare the complete exported journal; freeze and publish source on the feature branch and open a detailed PR.
- [ ] Deploy the frozen export to the established Worker, check live hero/journal, publish deployment/verification receipts and report PR plus live result.
