# AI-native hero implementation plan

> **For agentic workers:** Follow this scoped plan with independent canvas implementation and asset production, then one integrated code and visual review.

**Goal:** Replace Third Portfolio with the requested English cinematic ASCII-to-dot hero.

**Architecture:** A pure timeline module supplies scene and text state. One canvas renderer produces ASCII city construction, connected infrastructure, collapse and a living dot field. A client hero component owns playback, accessible HTML, generated clay icons and responsive composition.

**Tech Stack:** Existing Next.js, React, TypeScript, CSS modules and Canvas 2D.

**Spec:** `docs/superpowers/specs/2026-12-01-ai-native-hero-design.md`.

## Global constraints

- Only `hslcrb/iris-theme`; no GitHub Actions.
- English-only Third Portfolio; hero only; main portal and reader remain usable.
- Four-space authored code and kebab-case new CSS classes.
- Generated transparent clay icons; actual text and procedural requested ASCII/dots.
- Preserve reduced-motion preference, visibility lifecycle and native keyboard behavior.

## Review focus

- Skip or replay while the intro is moving must not leave invisible text or stale timers.
- The longest role and icon must fit 320px width and enlarged text without clipping.
- Hidden tabs and a paused state must stop animation work and resume coherently.
- Canonical English routing must remove browser-language redirection.
- Canvas or JavaScript failure must leave usable text and navigation.

## Tasks

- [x] Implement pure motion state and test scene boundaries, all four roles, and finite final state.
- [x] Implement `drawHeroScene(context, width, height, elapsedMs, pointer, reducedMotion)` in `hero-scene.ts`, with bounded dot sampling and stable black text space.
- [x] Generate and integrate four transparent clay role icons under `public/images/third-portfolio/`.
- [x] Build the semantic hero, time-driven role line, responsive CSS, native playback controls and English routes.
- [x] Run lint, typecheck, journal and applicable existing tests, production export, and rendered desktop/mobile behavior checks; fix concrete defects.
- [x] Finish the English development account and visual QA, publish source, deploy the frozen export, verify production, and add release receipts.

## Execution ledger

The supplied visual and explicit instruction to work establish the target and authorization. Routine implementation decisions are documented here without an additional design-approval round. Independent subagents own the canvas module and image assets; the primary agent owns integration and release. The initial repository revision is `0bedb777c8ad324e86bf48a832e6606c8e7b9f9e`.

The live release candidate supplied desktop and unscaled 320px, 390px, 768px and 1024px browser evidence. The final export includes the completed journal and screenshots; publication and receipt identifiers are recorded in `docs/deployment.md` and `docs/verification.md`.

Publication completed with source `0c40a472a7bfb303fddf92dca9b4a526cc47b234`, Worker version `66ebd166-5bd7-4edd-b679-d8bcd11886ae`, and deployment `ef7daf0a-d466-4300-933c-d88c69ef62c5`. Browser production verification passed within the recorded scope; the bulk HTTP refetch was blocked and is not counted as a passing gate.
