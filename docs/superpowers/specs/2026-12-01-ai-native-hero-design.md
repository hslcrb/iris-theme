# AI-native Third Portfolio hero

## Intent and approved brief

The owner requested a complete replacement of the Third Portfolio with an English-only, hero-only landing experience at `/third-portfolio/en/`. The supplied 1024 × 663 reference establishes a slim black header, edge-to-edge dense colored dot lattice, irregular black central space, and readable centered white typography. Existing gallery panels, language selectors, and the inset Big Bang player leave this experience. Other IRIS routes remain their existing products.

The entrance builds an ASCII city, lights its AI infrastructure in electric blue, collapses the construction into a point, then opens into the colored dot composition. The centered identity introduces a new-generation AI native and cycles `Publisher`, `Developer`, `(your) Partner`, and `A-HumanResource`. Each role types, holds, erases, moves down, then re-enters upward with opacity. Each has a transparent clay-style icon immediately to its right, visually about 70% of the role text height, vertically centered.

## Implementation decisions

Keep the existing Next.js App Router, React, TypeScript, CSS modules and static export. Use Canvas 2D for the explicitly requested procedural ASCII construction and dot lattice; actual HTML carries all meaningful copy and controls. A video would lose pointer response and a WebGL dependency is unnecessary for a sampled dot grid. Use a single elapsed-time model for scene phases and role cycles so pause, resume, replay, skip and tab visibility remain coherent. No additional site sections or invented metrics.

Use black `#000000`, white `#f8f8f5`, electric blue `#2355ff`, cyan `#89f0ef`, lime `#b7fb63`, and yellow `#ffe36c`; violet and warm orange are secondary field accents. Retain the project's Manrope sans-serif. Header and quiet peripheral information frame the center without competing with it. The hero is generously tall, at least the viewport, with natural overflow on short screens; it is one section rather than an artificial long series of empty blocks.

The neutral and legacy Korean Third Portfolio entries resolve to this English edition and canonical metadata points to `/third-portfolio/en/`. Keep existing main portal and journal links usable. Motion controls have English names and visible focus. Reduced motion immediately exposes a still final composition and static role text. Hidden tabs suspend work; render resolution and dot count are bounded; resizing preserves elapsed time. No-JavaScript HTML retains identity and links.

## Verification and delivery

Verify the timeline model at phase boundaries, role progression, pause/resume, replay and reduced motion. Build and inspect real desktop, tablet and mobile states, including the longest role and working links. Check browser console, keyboard controls, overflow, readable center and consistent icon sizing. Record visual comparison in `design-qa.md` and complete the mandatory English development journal. Publish source only to `hslcrb/iris-theme`, use no GitHub Actions, deploy the verified export to the existing Cloudflare Worker, and record actual release verification.
