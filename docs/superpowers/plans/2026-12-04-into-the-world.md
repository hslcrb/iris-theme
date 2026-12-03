# Into the World Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development. The owner's execution request and repository instructions authorize implementation and native publication.

**Goal:** Open the current Third Portfolio with a living Blender meadow and a readable upward-flowing typed introduction.

**Architecture:** Blender exports the mesh and fallback image. A lazy Three.js module owns graphics resources; a React hero owns reading, visibility and user controls. The existing content follows the hero.

**Tech Stack:** Existing Next.js/React/Framer Motion, Blender 4.3.2, Three.js.

**Spec:** ../specs/2026-12-04-into-the-world-design.md

## Global Constraints

- Only the current Third Portfolio; preserve archived edition and existing destinations.
- Exact headline: `into the world`.
- Complete matched English and Korean journal blocks in the canonical Markdown.
- Native Cloudflare main deployment; no GitHub Actions or manual asset deployment.

## Review Focus

- WebGL/model failure leaves a readable image and working navigation.
- Pause, hidden document, offscreen and reduced motion suspend the appropriate work.
- Locale changes do not duplicate loops or retain stale text.
- Compact and landscape layouts keep title, controls and links accessible.
- Disposal releases geometry, materials, renderer, events and animation handles.

### Task 1: Blender landscape

- [x] Create reproducible bpy script, original meshes, compressed blend, GLB, poster and measured manifest.
- [x] Inspect actual render and exported coordinates/size.

### Task 2: Runtime scene

- [x] Implement `createMagicHourScene({canvas,onReady,onError,reducedMotion})` with `setPointer`, `setProgress`, `setPaused`, `resize`, `dispose`.
- [x] Add sky, stars, wind, camera response, bounded pixel density and cleanup.

### Task 3: Hero and integration

- [x] Implement deterministic grapheme-safe typing/rise model and behavior tests.
- [x] Add localized HTML, still fallback, pause control and native work link.
- [x] Replace only current hero import and refine current navigation for artwork.

### Task 4: Review and delivery

- [x] Independently review scene and UI lifecycle, test narrow and desktop rendering.
- [x] Complete detailed bilingual journal with observed evidence.
- [x] Run focused regressions, lint, typecheck and production export.
- [x] Publish using GitHub REST, verify exact native deployment, and add receipts.

## Verified delivery

Source commit `635fa5a11f6e06c70127c6181a6857513c436bc7` passed native build `d054b4e9-c423-476c-a32d-3e3e348bef1e` and activated Worker version `7952b577-80a0-4491-ba19-7189fc2fffa0` at 100 percent. Desktop and compact Korean and English browser checks confirmed a ready GLB scene, working typing/rise, pause/resume, native section navigation and no horizontal overflow or console errors. Original browser captures accompany the canonical journal.

All 77 focused application and journal checks passed. Scoped lint and TypeScript passed. Full-repository lint retains existing unrelated link errors; the local Google font fetch was unavailable, while the actual native production build succeeded. Reduced-motion text behavior has deterministic tests; graphics fallback and lifecycle were reviewed in source. Production device settings and WebGL failures were not forcibly changed or injected. See the canonical journal and deployment receipts for details and exact test limits.
