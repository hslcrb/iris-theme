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

- [ ] Independently review scene and UI lifecycle, test narrow and desktop rendering.
- [ ] Complete detailed bilingual journal with observed evidence.
- [ ] Run focused regressions, lint, typecheck and production export.
- [ ] Publish using GitHub REST, verify exact native deployment, and add receipts.
