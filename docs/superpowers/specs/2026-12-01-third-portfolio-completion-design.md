# Third Portfolio 2026 completion

## Intent

The owner asked to complete the Third Portfolio in `hslcrb/iris-theme`, with the 2026 employment-linked coursework as the first substantial work visitors see. The existing opening is followed by a long, dark, interactive page. English is the default; Korean is an explicitly selectable edition. The supplied Framer screenshots and live references establish the visual target. This is an implementation request with detailed direction, not a request to choose among speculative concepts.

The page must let a recruiter inspect a result, understand why it was designed that way, and follow the evidence into a live site, source, wireframe, or presentation. It must also identify Hose Rhee and Hanbom High School; show the supplied portrait; accurately list four supplied credentials; and explain software and AI-assisted working practice without invented proficiency percentages. The initial proposed department label was not substantiated by the reviewed sources. The current profile uses the documented 2026 Web Content Production program and leaves the school department for owner confirmation.

## Existing state and scope

Remote main was `99aa1670b614722d2617df6442df5e73b87a713f`. The previous session preserved a separate Suwon branch at `9ca117c`. Its detailed journal records a repeated-input headline disappearance and revoked visual acceptance. This task starts in an isolated branch from that checkpoint to preserve its source and narrative. The previous candidate is not treated as a verified baseline. The root portal, existing presentation and complete development reader remain in this repository.

The page currently renders only `AiNativeHero`; the Korean route also renders English. Existing screenshots, original Hetras designs and the requested portrait already exist in the repository. The application is Next.js App Router with static export, React, CSS Modules and an existing canvas introduction.

## Chosen composition

1. Keep the recognizable AI-native entrance, but keep essential identity as readable DOM text. No text hidden solely because a canvas claims to have painted it. Provide direct access to the work and a way to skip/replay or pause the introduction.
2. Present selected 2026 work with large screenshots, a restrained editorial heading, and a moving project strip that pauses for interaction. Use actual project images, not sample marketing graphics.
3. Give Sejong Center a full-width case study: live website preview on explicit activation, its visitor-versus-hirer journey, five-group information architecture, selected original diagrams, and original presentation links. Explain each design decision in both locales.
4. Give Hetras a different composition: ordered detail artwork, a selected-image inspector, scent sequence, live detail link, and design/source links. Put numbered source cuts into the repository in reading order.
5. Add a profile with the supplied photo, school/department, a short practical introduction, and capabilities grouped by what the person can do. Explain AI use through brief → draft → review → verify, with human ownership of decisions.
6. Show four credential cards, with date, exact source qualification, issuer and grade. Do not infer additional certificates from memory.
7. End with a browsable set of other projects and direct contact/process destinations. Coursework remains first. Concept reproductions are labelled as studies rather than implied client commissions.

## Approaches considered

An iframe-only gallery would preserve real applications but load too much third-party content and give little explanation. A screenshot-only gallery would load efficiently but miss the explicitly requested hands-on interactions. The selected approach combines locally hosted project evidence, native case-study controls, and one on-demand live preview at a time. External projects open in the same tab when visitors choose the full site. Embeds keep an honest loading/fallback state and do not claim that a cross-origin load event proves a usable page.

A complete hero rewrite would discard the earlier Suwon work; copying the latest hero unchanged would ship a recorded defect. Retain the scene and timing functions where useful, remove the fragile canvas-owned headline path from the active experience, and separately verify sustained identity visibility during real input.

## Visual system

Black and charcoal are the only page surfaces, regardless of operating-system appearance. Off-white headlines, gray body text and a controlled blue/lilac accent support project imagery. Existing Manrope remains the Latin family. A Korean family selected through Noonnu is hosted locally with its license and restricted to Hangul Unicode ranges; Latin and numerals retain the English design. Long Korean phrases wrap at word boundaries. Essential labels stay readable; no decorative microcopy, arbitrary counters, skill percentages or gratuitous full stops.

Motion uses Framer Motion for entrance, hover/focus feedback, layout changes, case-study transitions and scroll-linked composition. Native document scrolling remains. Reduced motion preserves all content and actions in a stable layout. Movement pauses when a user is inspecting a moving target. Small screens get a straightforward reading order and equivalent tap controls.

## Source boundaries

Figma design nodes `2697:724` and `2330:66` in `i1fKtaHkoXQwtaNsCxhgBm` contain teacher guidance; read via browser if the connector incorrectly requires edit access. The FigJam board `zfSYLSrl68L2yzff3rveZG` includes unrelated fragments and placeholders. Selected journeys and IA are evidence; placeholder event names, dates and unrelated brand headers are not current facts. The original PPTX/PDF and relevant SVGs can substantiate the case study. The supplied profile photo is authorized for the portfolio. Private research and unrelated resume fields are excluded.

## Delivery and acceptance

Publish reviewable microcommits and a PR with English plain-text commit messages. Keep the full chronological development journal and its live reader synchronized. Preserve all earlier journal entries and explicit failed-verification history. Improve only the maintained Lemonade guidance; keep the bundled original sources unchanged.

Acceptance includes lint, type checking, meaningful behavior tests, production static export, existing journal and presentation contracts, desktop/mobile visual inspection, keyboard/touch-equivalent actions, both locales, image/fragment checks, and sustained hero identity during repeated interaction. Source checks do not substitute for the actual browser. Deployment follows the existing Cloudflare Worker procedure without GitHub Actions.
