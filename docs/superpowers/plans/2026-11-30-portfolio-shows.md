# IRIS Portfolio Shows Implementation Plan

> **For agentic workers:** Use the existing research agents for independent evidence collection, then implement and review the integrated route in this session. The user explicitly delegated execution and decisions.

**Goal:** Publish a source-grounded, 180-second English portfolio presentation with real screenshots and sequential fullPage.js / GSAP cues.

**Architecture:** A typed presentation model owns claims, evidence, cue durations, and narration. A client controller connects the model to fullPage.js section movement and GSAP reveals. Server-rendered content and a transcript preserve a readable fallback.

**Tech Stack:** Existing Next.js, React, TypeScript, GSAP; fullPage.js; Cloudflare Workers Static Assets.

**Spec:** `docs/superpowers/specs/2026-11-30-portfolio-shows-design.md`.

## Global constraints

- English throughout; 180 seconds total; current Sejong Center renewal included.
- Three WHY, three HOW, and three WHAT claims per selected project.
- Real screenshots and source-grounded claims; research coverage recorded honestly.
- No borders, shadows, text-hover effects, or character emoji.
- Existing main-page behavior and deep-mode persistence preserved.

## Review focus

- Repeated input and opposing input during section movement must not skip cues.
- Keyboard focus on controls must not trigger a simultaneous slide action.
- Hidden tabs and manual input must pause timed playback without losing elapsed time.
- Narrow or short viewports must keep text and controls reachable.
- Returning to the main page must remove fullPage DOM and scroll locks.

## Tasks

- [ ] Read the exact star-list repositories, history, project documents, Figma, and relevant personal records; record per-source coverage and exclusions.
- [ ] Select major projects; write nine evidenced claims per project, an English rehearsal script, and a 180-second cue schedule.
- [ ] Add the typed model and test its cue boundaries, forward/backward movement, and total duration independently of the UI.
- [ ] Build the fullPage route, GSAP cues, screenshots, diagrams, timer, controls, transcript, metadata, and main-page entry.
- [ ] Review content and visual composition; exercise keyboard, wheel, touch, themes, reduced motion, resize, focus, and lifecycle behavior.
- [ ] Run build/lint/type checks, capture final screenshots, commit explicit paths, publish, and verify the live route and assets.
