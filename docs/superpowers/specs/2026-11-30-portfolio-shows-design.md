# IRIS Portfolio Shows

## Intent

Introduce IRIS through selected work in a three-minute English presentation. The hiring reviewer should understand the problem, the choices, and the delivered result of each project. The current Sejong Center renewal is essential. Read the exact “채용연계 2026” GitHub star list and relevant Figma/source records before finalizing claims.

## Design

Extend the existing IRIS visual language: oversized editorial titles, black and white surfaces, generous empty space, and color confined to actual screenshots and existing iris artwork. Do not add outlines, shadows, text-hover effects, or character emoji. Use screenshot crops at a readable scale and diagrams that explain real relationships. Preserve the existing light, automatic dark, and deep palettes.

Each selected project has nine concise, evidenced claims: three WHY, three HOW, and three WHAT. Group them into three readable scenes. The exact project set and time allocation follow the research; all scene durations must sum to 180 seconds. Include an introduction and a closing invitation. Maintain a complete English rehearsal script with cue timing.

## Interaction

Use fullPage.js, not CSS scroll snapping presented as that library. Lock sections to the viewport on desktop and mobile. Own the keyboard/wheel/swipe input layer so one intentional input advances one cue. After the final cue, the next input moves to the following fullPage section. Left reverses cues, then returns to the previous section. Suppress repeated-key and trackpad momentum skipping. Buttons expose equivalent actions. Native links and focused controls retain their expected input behavior.

Offer an explicit 3:00 timed run, pause/resume, restart, and keyboard shortcuts. Manual input pauses timed playback. Pause when the page becomes hidden. Derive cue positions from elapsed time to avoid cumulative timer drift. Reduced motion keeps the same content and cue sequence with immediate state changes. A readable document/transcript remains available for review and printing.

## Implementation boundaries

Keep the existing Next.js App Router and static Cloudflare export. Load fullPage only in a client effect; destroy its DOM changes and all GSAP timelines/listeners on unmount. Keep controls outside the fullPage wrapper. Scope presentation CSS and preserve home-page scroll behavior. Expose the new route in the main portal and sitemap; update identity text to acknowledge IRIS.

Use real project screenshots with provenance. Do not publish credentials, raw private correspondence, or unrelated local folders. Publish only the final verified site and intended source files. Honor the library's open-source license and visible attribution.

## Alternatives considered

An ordinary scrolling article would read well but would not satisfy the requested forced presentation. A slide deck embedded in the page would separate the presentation from the site's motion and theme system. The selected approach is a native Next.js route with fullPage.js for section movement and GSAP for argument-level motion. This choice is delegated to the builder by the user's instruction to handle the work directly.

## Acceptance

Verify all 180 seconds and every cue boundary, reverse navigation, wheel momentum, touch, focus, reduced motion, resizing, theme restoration, reload, direct links, and route cleanup. Inspect desktop, tablet, and mobile screenshots. Confirm that every project has exactly three claims in each WHY/HOW/WHAT group and every claim has a source. Confirm no invented performance metrics or ownership claims. Build, lint, typecheck, and deployed asset verification must pass.
