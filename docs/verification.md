# Verification

## Current integrated portfolio — 1 December 2026

**Status: accepted within the recorded desktop interaction, exact-pixel and export-verification scope.** Published source [`294e27b4a76285245831c358bfd221902b638d3b`](https://github.com/hslcrb/iris-theme/commit/294e27b4a76285245831c358bfd221902b638d3b), tree `117bf4a63e9b87b221a41ecc1f0bebdf086d8502`, is active at 100% as Worker version `ea6f5f7a-855f-450d-9dde-568196ec2290` through deployment `1388827a-846c-405c-adbb-89bf46611ccd`. Fresh public-response and native-browser results follow. PR 1 is ready for review and unmerged, confirmed by GitHub at `2026-12-01T10:19:52Z`. [Deployment](deployment.md) records publication timing, assets and the separate PR 1/PR 2 histories. The [structured release record](evidence/third-portfolio-integrated-release-2026-12-01.json) preserves the machine-readable results and their scope.

### Fresh source checks and complete export

The final application passed the full `npm run lint` check and all 27 existing tests: twelve hero model cases, four locale-navigation cases, six presentation/static-segment cases and five journal cases. The final change after those checks corrected evidence prose. The five journal tests and `npm run build` were then repeated on the frozen final text; the build passed TypeScript and generated all fifteen static routes. Earlier candidate runs are not counted as fresh runs of later journal revisions.

The hero tests cover the narrative boundaries, exact role cadence, complete reading holds, overlapping handoff continuity and geometric separation, reduced-motion output, skip behavior, paused/delayed/invalid clock inputs and measured canvas scheduling. The locale tests cover edition choice and route/fragment preservation. Journal tests cover complete rendering, resolved source/image URLs, unique fragments, the raw-HTML guard and complete date/task indexing. Presentation/static-segment tests protect their own existing routes. These modeled contracts complement browser review; they do not certify a browser frame rate or every possible animation frame.

The source-bound local check at `2026-12-01T10:15:24.386Z` confirmed:

| Frozen source/export measure | Result |
| --- | --- |
| Canonical Markdown | 413,565 bytes |
| Canonical SHA-256 | `1572c948a359342e3e739d940f4e098d88c31de3ae50f279a7519927dd78e360` |
| Complete rendered article | 450,978 HTML-string characters, present verbatim in `/development/index.html` |
| Headings and task index | 184 headings; 170 tasks in date groups of 6, 33 and 131 |
| Local contents destinations | 13, all resolving |
| Journal image elements | 47, with their referenced local files present in the export |
| Localized landmark pages | Six landing/case pages, each with one main landmark and one h1 |
| Static export | 213 files, 22,981,385 bytes |

The count of rendered HTML characters differs intentionally from earlier normalized browser-text measurements. The image-element count includes repeated uses of a file. A file-presence check is not a claim that all 47 images were freshly scrolled into view and decoded in the final browser session.

### Fresh final publication and native input

At `2026-12-01T10:16:49.014Z`, all twelve selected public responses returned HTTP 200 and matched their frozen local files exactly: `/`, the neutral portfolio route, English and Korean landing routes, four localized Sejong/Hetras case routes, `/development/`, and three restored-source journal JPGs. The live journal response is 1,047,298 bytes with SHA-256 `2d1bdf8428e3e1fbf7f718c2382bd5bcf630adb1a16ee8eadda59cbd2fcd9ffc`; it contains the complete rendered canonical article verbatim. Every route's byte count and SHA-256 is retained in the structured record. An immediate first root fetch after activation differed. The Worker deployment readback did not change, a later root/English/journal diagnostic sample matched, and the complete twelve-response check then passed. This chronology is retained without treating the first attempt as successful or proving a particular propagation mechanism.

Cloud Chrome freshly reloaded the final `294e27b4` source. Its inner viewport measured 1363 × 936, document width 1359, and the header transform was `none`. In each edition, native Skip was followed by field clicks at `(286, 218)`, `(702, 341)`, `(1111, 423)` and `(1136, 678)`, then a separate saved capture. The English frame retains both identity lines and A-HumanResource; the Korean frame retains both identity lines and Publisher. English-to-Korean and Korean-to-English navigation both retained `#work`. The final English Work frame was captured at scroll position 816. These checks used the actual page with its ordinary controls and no diagnostic DOM helpers.

| Final-source original capture | Saved surface | Scope |
| --- | --- | --- |
| [English identity](evidence/third-portfolio-release-2026-12-01/third-portfolio-release-en-294e27b.jpg) | 1359 × 933 JPEG | Native repeated field input; complete identity and A-HumanResource |
| [Korean identity](evidence/third-portfolio-release-2026-12-01/third-portfolio-release-ko-294e27b.jpg) | 1359 × 933 JPEG | Native repeated field input; complete Korean identity and Publisher |
| [English work section](evidence/third-portfolio-release-2026-12-01/third-portfolio-release-work-294e27b.jpg) | 1359 × 933 JPEG | Actual integrated work layout at scroll position 816 |

Each final English/Korean capture was compared with the corresponding complete `72b6d0c` reference in six fixed text regions: wordmark, three navigation labels and both language labels. All twelve regional equality checks passed. The former decorative-arrow region is blank by the final source's design. The original JPEG files and digests are retained in the release evidence. They were captured after the application/journal freeze and belong to the receipt-only publication; the three JPGs in the HTTP export sample above are the distinct restored-source journal images already included in `294e27b4`.

### Version-bound integrated native review

The fresh integration review used source `6b3e30927be807324cadcd4c45e0aad86d2389ac`, version `74ccf6e5-3079-4999-bd60-84a9dbdc1177`, in cloud Chrome at inner dimensions 1363 × 936 and document width 1359. The connected local browser was unavailable. The real portfolio route was reloaded before the following native actions:

- Skip reached the live identity. A four-click field sequence and a separate two-click continuation were each followed by later screenshots retaining both headline lines, including the Partner role. A later resumed state showed A-HumanResource.
- Pause held the identity transform at `matrix(1, 0, 0, 1, 0, 1.43858)` after further field input. Resume changed the transform and continued the role sequence. The paused frame establishes clock persistence, not a complete reading hold for every role.
- The project rail's Next control moved its scroll position from 56 to 431 and paused automatic travel.
- Sejong opened as the actual remote website inside the parent preview. Native Programs navigation reached its catalogue. The explicit parent Close removed both dialog and iframe and returned focus to the originating trigger.
- English-to-Korean navigation retained `#work` and set the document language to Korean. Further native input retained the Korean identity and Partner role.

These are integrated functional observations, preserved after the final change to only the decorative home wordmark and evidence text. They are not a new narrow-width test of that later source. The earlier main completion review's 360/390-pixel layouts, sticky preview controls, 44-pixel mobile targets, 14-pixel preview instructions and 1024-pixel Hetras comparison remain tied to their recorded Part XI candidates. The earlier Part X 390 × 844 headline review belongs to `8bcc6a2`, not to the final combined whole page.

### Evidence correction: original pixels supersede omission interpretations

The initial Part XII header review interpreted inline views, and later even independently opened images, as omitting particular labels or the arrow. Exact decoded-pixel analysis contradicted those interpretations. The [public capture audit](evidence/third-portfolio-header-capture-audit-2026-12-01.json) records nine original JPEG hashes, 63 fixed RGB-region hashes/counts and ten equality comparisons. A second contributor recomputed every stored value successfully without editing an image.

The SVG-arrow rectangle `[97, 26, 120, 50]` has exactly the same RGB bytes in the opaque-header, layer, opaque-link, restored English, restored Korean and restored Work captures: SHA-256 `07f3f329032329e145da0d2bb6202b2feafb653fc758d67729f2bb9328690df0`. Each contains 66 pixels with a channel greater than 80. Their wordmark regions also match. All three English navigation regions match across the integrated English, opaque-header, restored English and Work captures; the Korean regions match across the integrated Korean, layer, opaque-link, shared-clock and restored Korean captures. The alleged saved-image omissions are therefore not supported. The English integrated Unicode-glyph observation is a separate earlier issue and is not conflated with these SVG comparisons.

The misleading historical filenames remain stable, with corrected captions and an explicit retraction in Part XII. Neither the filenames nor the discarded interpretation is an outstanding current-source defect. The final wordmark arrow removal is a deliberate simplification; it is not claimed to repair an omission disproved by the pixels. No browser, GPU, canvas or capture-system cause is established by this audit.

### Rendering and accessibility boundaries

The live artwork uses two detached glow surfaces, each bounded to 400,000 pixels, with batches of at most eight circles. Narrative layers release after the 13.2-second reveal and can be recreated on replay. Canvas drawing follows the measured cost budget while HTML roles use the shared elapsed clock. The identity is a normal HTML h1 using the existing Motion value for a two-pixel, six-second drift; Pause, reduced motion and offscreen suspension apply. The final source contains no experimental vector font generator, visible canvas headline, cutout, whole-frame buffer or header animation.

The earlier `@napi-rs/canvas` comparisons are explicitly software diagnostics: warm compound-path timing changed from 413.79 to 216.15 ms, and a separate detached-blur comparison from 206.31 to 164.70 ms. The baselines differ; the percentages are not added or converted to browser FPS. Counterintuitive paused browser RAF samples prevent a reliable frame-rate attribution. No physical mobile, Safari, OS-level reduced-motion switching, JavaScript-disabled session, assistive-technology session, text-zoom certification or device-power result is claimed.

The earlier real iframe review also found that Escape originating inside a cross-origin project does not reliably reach the parent. Explicit Close was verified and restores focus; Escape from a parent control worked in the recorded case. This is not described as universal Escape propagation through embedded sites. The final twelve-response HTTP check verifies its selected responses, not every exported asset or every hydrated reader-index interaction. No outstanding post-SVG header-omission finding is carried forward from the disproved image interpretations.

## Suwon interaction stop checkpoint — 1 December 2026

*Historical Part IX checkpoint, superseded by the resumed implementation, main integration and version-bound results above. The statements below describe the stop-time source rather than the current publication.*

**Status: draft, not visually accepted.** The owner requested an end to development and deployment. The retained single-canvas application candidate previously passed lint, TypeScript, 12 hero tests and the production build. Earlier task runs also passed five journal tests and six presentation/static-segment tests. The final stop entry and receipt edits were not rebuilt or deployed, and those earlier journal checks are not claimed as fresh checks of this closing text.

Connected Chrome established the requested scene progression, pointer response, role transitions and native playback controls. Final canvas-headline inspection confirmed the stable semantic h1, active canvas-headline class, transparent heading backing, decoded role images and no horizontal overflow. Initial and first pointer-response frames showed the complete title. A later capture after clicks at 650,730 and 1690,550 showed Developer and the moving field without the title. The repeated visual failure remains unresolved. Paused Skip still reached the live state with pause preserved.

The proposed complete-frame buffer change failed production TypeScript with TS18047 for possibly-null `visibleContext` in the nested paint function. It was never uploaded and was reversed during stop cleanup. No successful final verification is inferred from its separate recording-context checks. No reliable browser FPS, physical-mobile, Safari, OS-level reduced-motion or JavaScript-disabled certification is claimed. Earlier 320/390-pixel captures remain historical for the final headline architecture.

The detailed sequence, unsuccessful corrections, policy-blocked review methods and the owner's stop instruction are preserved in Part IX and the structured evidence. The latest public candidate is version `9c751047-118a-45db-9522-cbdc23de782d`, deployment `df7af037-27dc-43d4-b73f-f213c7830328`. The feature branch is intended for a draft PR into main, with no merge or further deployment after the stop request.


## Complete illustrated development journal — 1 December 2026

Published source: [cf982886df1abab242355d5a99f7931033052ebd](https://github.com/hslcrb/iris-theme/commit/cf982886df1abab242355d5a99f7931033052ebd). The [change from the preceding receipt](https://github.com/hslcrb/iris-theme/compare/1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2...cf982886df1abab242355d5a99f7931033052ebd) contains only README, canonical-journal, and development-evidence changes. The exact Git tree is `f0d7470fb8dc17f6c97514230d78674b008ed9c0`. Release identifiers and source-publication procedure are in [Deployment](deployment.md).

### Reconstructing and reviewing the development account

The renderer, asset, code-review, and design-review contributors independently reconstructed their actual work or inspected the fixed implementation and retained evidence. One writer integrated their notes into Part VIII before the existing ledger. The chapter explains the overlapping timeline, Canvas/HTML division, city geometry and dot caching, lifecycle and controls, generated-image prompts and alpha preparation, the renderer's ESM/TypeScript inspection failures, the keyboard skip correction, blocked preview paths, real responsive-frame inspection, and the GitHub/Cloudflare publication chain. Failed HTTP results and unmeasured behaviors retain their actual limits.

The assembled chapter then received separate technical and evidence audits. Three narrative corrections were applied: actual mobile icon dimensions replaced an unqualified art-direction size range; city hashing was distinguished from index-based roof/window rules; and pending documentation-release checks were framed as requirements until observed. The evidence review recomputed ten figure and four role-asset fingerprints and dimensions, checked six retained offline sources, verified fixed source links, and reconciled the historical release and failed HTTP totals. Neither reviewer reported a remaining blocker. No application change followed these narrative corrections.

### Fresh source and export checks

The first draft exported successfully. After review corrections, the journal suite and production build were run again on the exact source subsequently published:

- `npm run test:journal`: 5 passed, 0 failed. The tests cover complete source rendering, source/image URL resolution, unique fragments, the raw-HTML guard, and complete date/task indexing.
- `npm run build`: passed with Next.js 16.4.6; TypeScript completed and all 11 reported static outputs generated. The postbuild normalized 0 segment filenames.
- `git diff --check`: passed after restoring the preparation step's unrelated fullPage license/CSS line-ending changes.
- Earlier dated prose and the original commit ledger: compared against the pre-edit source and preserved byte-for-byte.
- Local Markdown destinations: 34 distinct source paths checked; 13 distinct immutable GitHub source paths verified with the referenced Git object. All article fragments resolve and all generated IDs are unique.
- Complete export: the canonical renderer's entire HTML appears verbatim in `out/development/index.html`. Every referenced evidence file is byte-identical to its canonical source in the export.
- Evidence inventory: the ten figure and four role-asset SHA-256 values match their actual files; the six retained offline-source hashes match, and the paired comparison copy is byte-identical to its earlier repository source.

The canonical Markdown SHA-256 is `04b2c8b7b3e7742d0b321dd092f2437cfbc69d1b539bca7d09a4354681855552`. It contains 25,116 whitespace-delimited words; the new part contains 9,644 words, 31 procedure headings, and ten figures. The full article has 88 headings, 78 tasks in three date groups (6, 33, 39), and 15 image elements referencing 12 unique files. The frozen export contains 124 files totaling 10,652,769 bytes. These are fresh documentation-release measurements, not the preceding hero release's 122-file/56-heading figures.

The npm `http-proxy` environment warning and Node's module-type warning remained visible in the test/build tools. They did not fail the checks. The unchanged hero and presentation test suites were not rerun for this documentation-only change; their earlier results remain in their dated sections below.

### Actual production-reader verification

After the Cloudflare API confirmed the new version at 100% traffic, the connected Chrome browser opened the public Development Journal. The article's complete `textContent`, with whitespace collapsed and outer whitespace trimmed, matched the text extracted from the full canonical HTML: **170,636 characters, no first difference**. This comparison covered the entire article and preserved ledger, not selected excerpts. The structured [release evidence](evidence/development-journal-release-2026-12-01.json) records the normalized-text fingerprint and result.

The DOM exposed the expected 88 headings. All fragment links had an existing destination. The December disclosure showed 39 tasks; native activation of the new chapter link updated the fragment and focused `1-december-2026-expanding-the-account-into-a-record-another-contributor-can-follow`. The task index retained ordinary collapsible date groups. Immediate measurements during the page's smooth scrolling did not describe its final resting position, so the subsequent visible state was used to inspect the destination and captures.

The long document initially left distant lazy images undecoded. Native task navigation and scrolling brought the renderer studies, desktop roles, responsive captures, comparison, and older portal evidence into loading range. The final image observation found **all 15 elements loaded**, covering all 12 unique sources, with the natural dimensions recorded in the evidence JSON. The desktop/city/partner/talent sources decoded at 1916 × 917; mobile at 390 × 844; narrow at 320 × 740; tablet at 768 × 1024; reference-sized capture at 1024 × 663; comparison at 2048 × 703; renderer montage at 1440 × 1446; and both earlier PNGs at 1440 × 1000. The measured page did not overflow horizontally.

At the console checkpoint, five `SyntaxError: Identifier 'pickerOverlay' has already been declared` entries came from the browser extension's `content.js`. No site-origin warning or error was recorded. This is a scoped observation, not an empty-console claim. The useful live tab was left on the new chapter for review.

The following is a fresh screenshot of the published reader. Its central illustration is the explicitly labeled offline montage; the screenshot establishes how that evidence appears in the actual journal, not a new browser execution of the city renderer.

![The published Development Journal, with its task index and labeled renderer studies](evidence/development-journal-2026-12-01.jpg)

### Publication boundary and remaining limits

GitHub's source tree matched the reviewed local index; the branch update used a fresh expected parent and no force. Cloudflare's deployment read confirmed the stated Worker version at 100% traffic. The browser checks establish full article text, functioning native navigation, loaded evidence, and the inspected desktop layout. They do not certify every public HTTP response byte, every cache, a physical mobile browser, Safari, assistive technology, or measured rendering performance.

The earlier non-browser HTTP verification path had returned 121 blocked responses and a mismatched `robots.txt`. It was not repeated for this documentation release, and no security setting was changed to make it pass. No GitHub Actions workflow was used. The receipt, fresh reader screenshot, and structured release evidence are outside the canonical rendered source; their separate publication leaves the already verified website export unchanged.

## English AI-native Third Portfolio — 1 December 2026

Application source: [0c40a47](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234). The local staged tree and GitHub tree both equal `6363f02108fb708db83673d6fd351f93326c0e25`; all 14 binary publication objects matched their local Git blob digests. The deployed version and timestamp are in [Deployment](deployment.md).

### Build and content verification

- `npm run lint` and `npm run typecheck`: passed.
- `npm run test:hero`: 4/4 passed, covering ordered scene boundaries, all four role cycles, stable reduced-motion output, and paused/delayed clock behavior.
- `npm run test:journal`: 5/5 passed after the complete new narrative and screenshot references were added.
- `npm run test:presentation`: 6/6 passed for the existing timeline and static-segment contracts.
- `npm run build`: passed, exporting the portal, journal, presentation, transcript, and all three Third Portfolio entrances.
- `git diff --check`: passed. Unrelated generated vendor line-ending changes were restored before publication.

An independent export check found the complete rendered canonical journal HTML verbatim inside `out/development/index.html`, including 56 headings and all five referenced image files. The source journal SHA-256 is `bef86232bbd9f7773dfa883367f4eb59634f7ec0019be7def1099430196e2217`. English initial copy was present in the neutral, English and legacy Korean static entrances. The temporary QA helper was excluded from the final export.

### Browser and visual verification

The connected Chrome release-candidate session exercised the ASCII infrastructure scene, all four complete typed roles and decoded clay images, replay, pause, resume, and skip. Keyboard activation of “Skip to introduction” advanced to the live phase and made the heading's parent fully opaque. A desktop measurement confirmed the icon's approximately 51.8-pixel height beside 74-pixel text, matching the requested `0.7em` sizing. No desktop page-level horizontal overflow, warning, or error was recorded.

Native browser screenshots at 320 × 740, 390 × 844, 768 × 1024, and 1024 × 663 CSS pixels came from the actual route in unscaled same-origin iframes. This method was used because the browser viewport override left the measured desktop width unchanged. The 320-pixel capture shows the complete `A-HumanResource` role and star within the viewport. Mobile and tablet captures show readable hierarchy and reachable controls. The 663-pixel-tall view intentionally scrolls through the taller hero. The exact source and implementation were placed together in [the normalized comparison](design/ai-native-hero-comparison.jpg); [design-qa.md](../design-qa.md) records a passing result with no actionable P0/P1/P2 finding. These are rendered browser images, not offline scene renders.

The iframe session recorded duplicate `pickerOverlay` declarations from a `chrome-extension://` source. They are distinguished from site application errors. Some iframe locator waits timed out during capture; the completed roles and final dimensions were confirmed through observed screenshots and DOM measurements rather than treating those waits as successful checks.

After the final deployment, the original public hero was reloaded and observed in the live phase, unpaused, with the Developer asset decoded and no desktop console warnings/errors. The public journal contained the new Part VII account and 56 headings. On scrolling to the new evidence, the city and desktop images decoded at 1916 × 917 and the narrow image at 320 × 740. Earlier images remained lazily unloaded while far outside the viewport; no failure claim is made about those unrequested loads. The removed verification helper displayed the site's 404 page.

### Verification limits

The bulk non-browser HTTP script did not verify production bytes. Most requests returned HTTP 403 with `error code: 1010`, while `robots.txt` returned differing content. The 122-file export count is a build/deployment manifest count, not a count of passing live HTTP checks. No WAF or other access controls were weakened in response. Final production confirmation uses the working browser surface and Cloudflare's 100% deployment record.

Reduced-motion, no-script fallback, hidden-tab cleanup, and the existing Deep-mode trigger received the documented source/model coverage; this pass does not claim fresh physical-device, Safari, assistive-technology, browser text-zoom, or measured performance certification. The unrelated shared appearance/gesture implementation was preserved. The later commit updating this receipt and the completion checklist changes no rendered source and requires no rebuild.

## Third Portfolio, full journal and production stylesheet recovery — 1 December 2026

Built with the locked Next.js 16.4.6 dependencies. TypeScript and ESLint passed. The journal suite passed 5 tests, the ASCII/locale suite passed 3 tests, and the presentation/static-path suite passed 6 tests. The exported reader contains the exact rendered journal body, both evidence images, and 41 indexed tasks in three date groups (6, 33, and 2). Existing heading IDs were preserved.

Local Chromium at viewport widths 320, 390 and 1360 checked the Korean browser-language redirect, the explicit English path, a distinct ASCII still, native gallery arrow navigation and zoom, Escape and opener focus restoration, and journal task link focus. The no-script checks confirmed that the ASCII still, original image link and date disclosure remain available. Headline and section content were not replaced with a static mockup.

The first production probes did not agree across URLs during rollout. Following a user report of broken CSS, the correction was a purge limited to the affected IRIS pages and selected assets, not a rebuild of an unrelated site. On the unmodified public URLs, 30 rechecked HTML and asset files returned HTTP 200 and matched the frozen export byte-for-byte; all six stylesheets had `text/css`. This confirms the tested edge responses, not the state of every previously cached browser. See [deployment receipt](deployment.md).

## Mobile logo acknowledgment — 30 November 2026

The initial second quick tap now gives the iris lettering a 240ms inward pulse. Only the inner lettering scales, so the link's touch area stays fixed. Reduced Motion and Pause Motion use a brief static dim. A timer removes the feedback, and interrupted gestures and unmounting clear it. No new controls or copy are added. The theme still changes only on the fifth tap, with the existing 300ms single-tap and 700ms continuation timing.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge mobile touch checks confirmed the second-tap feedback, its cleanup, an unchanged link rectangle, and no change in visible text or control count. Theme and saved preference remained unchanged before the fifth tap, and continuous ten taps toggled twice without replaying the acknowledgment at tap seven. Reduced-motion, paused-motion, and interrupted feedback checks passed. The navigation regression suite measured about 302ms for single-tap navigation and verified enable/disable with later gaps of 632–650ms, unchanged scroll coordinates and URL, expiration, incomplete and extra taps, cancellation, and immediate native mouse/keyboard navigation. No JavaScript errors were observed.

Local evidence: `.lemonade/verify-logo-feedback.cjs`, `.lemonade/logo-feedback-verification.json`, `.lemonade/logo-feedback-pulse.png`, and `.lemonade/logo-navigation-verification.json`.

## Easier five-tap gesture — 30 November 2026

An isolated tap still navigates after 300ms. Completing the first two taps within that initial window switches the active burst to a 700ms continuation window. The same phase-aware timing is used for touch-start validation and the quiet-period timer, including extra taps after a completed toggle. An expired or interrupted burst resets to the initial 300ms window. Compatibility-click suppression remains independent at 1000ms.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge measured about 308ms for single-tap navigation. Actual touch input with later gaps of 632–650ms successfully enabled and disabled deep mode without changing scroll coordinates or the URL, under both automatic palettes and with animations enabled. An 850ms interruption expired an incomplete burst without retaining stale taps. Incomplete bursts, an extra sixth tap 600ms later, continuous ten taps, held contacts spanning either deadline, cancellation, and native mouse/keyboard navigation passed. No JavaScript errors were observed.

Evidence: `.lemonade/verify-logo-navigation.cjs` and `.lemonade/logo-navigation-verification.json`.

## Faster mobile logo response — 30 November 2026

Historical timing; the continuation window is superseded by the update above. At this stage, both the single-tap wait and rapid-tap gap were 300ms. Five rapid taps toggled the persisted deep mode in place. Compatibility-click suppression has its own 1000ms grace so delayed mobile clicks cannot escape after the shorter gesture window closes; this does not delay normal navigation.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge measured 301.5ms from touch release to the single-tap link activation. The full navigation suite verified unchanged scroll coordinates and URL after each tap and after the quiet period, under light/dark preferences and with animations enabled. Incomplete bursts, extra taps, interrupted gestures, and native mouse/keyboard navigation passed. Synthetic legacy clicks delayed by 400ms and 550ms remained suppressed, while later real mouse navigation worked. No JavaScript errors were observed.

Evidence: `.lemonade/logo-navigation-verification.json` and `.lemonade/verify-legacy-logo-clicks.cjs`.

## In-place mobile theme gesture — 30 November 2026

Touch-generated wordmark clicks are now intercepted while the gesture is classified. An isolated tap follows the original link after 700ms of quiet. A second tap cancels that navigation; incomplete two-to-four-tap bursts do nothing, and five taps toggle deep mode without changing scroll position or the URL. Extra burst taps cannot cause a delayed jump. Mouse clicks and keyboard activation still navigate immediately. Starting another touch cancels the timer before finger-up; interrupted gestures, other interactions, and unmounting clear pending work.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge mobile touch tests compared scroll coordinates and the full URL after every tap and after a quiet period longer than the timer. Five-tap enable/disable preserved both under light and dark preferences, including with page animations enabled. Two-to-four taps, an extra sixth tap, and continuous ten taps behaved correctly. A second touch held across the original navigation deadline prevented the pending jump. Outside touch, keyboard input, blur, visibility changes, and wheel input canceled pending navigation. Isolated touch, mouse, and keyboard link navigation passed. The existing touch suite also passed persistence, automatic-theme restoration, keyboard interoperability, invalid-gesture guards, and blocked-storage checks. No JavaScript errors were observed.

Local evidence: `.lemonade/verify-logo-navigation.cjs`, `.lemonade/logo-navigation-verification.json`, `.lemonade/logo-taps-verification.json`, and `.lemonade/verify-legacy-logo-clicks.cjs`. A synthetic batch of delayed legacy mouse compatibility clicks reproduced a second-click navigation leak; retaining the recent-touch marker through its expiry prevents that leak while a subsequent real mouse click still navigates normally.

## Mobile logo Easter egg — 30 November 2026

Historical release; its per-tap navigation is superseded by the in-place gesture above. Five quick taps on the existing iris wordmark toggle the same persisted deep mode as Alt + D E E P. The gesture counts completed primary touch taps with gaps of at most 700ms. It adds no visible control and shares the existing storage, browser-metadata, and automatic-theme restoration behavior. The wordmark uses `touch-action: manipulation` so repeated taps do not invoke double-tap zoom while panning and pinch zoom remain available.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge mobile emulation, Playwright touchscreen input, and CDP touch streams verified: four taps do not activate; the fifth enables deep; reload preserves it; five more taps (including on the logo's child dot) clear the saved override and restore automatic light/dark appearance. One tap from a scrolled section still navigates to the beginning. Slow gaps, touches elsewhere, blur, visibility changes, mouse clicks, keyboard link activation, long presses, drag-away-and-back, cancellation, and multi-touch do not trigger the Easter egg. Touch and keyboard shortcuts can enable or disable each other's state, and touch toggling still works with browser storage blocked. Existing selection/wipe, keyboard, mobile-gallery, and 404 checks also passed. No JavaScript errors were observed. These checks do not substitute for a physical-device Safari test.

Local evidence: `.lemonade/verify-logo-taps.cjs`, `.lemonade/logo-taps-verification.json`, and `.lemonade/deep-verification.json`.

## Persistent deep mode and custom scrollbars — 30 November 2026

Deep mode now persists in the browser's `iris-color-mode` local-storage entry. Alt + D E E P removes that entry when disabling the mode, restoring the current automatic light/dark scheme. A synchronous head script restores the page palette before the body paints; browser theme-color metadata updates after hydration to avoid duplicate metadata. Open tabs on the same origin synchronize changes. Blocked browser storage leaves the in-page shortcut functional.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge verified persistence across reloads under light and dark preferences, return visits in another tab, removal of the saved override, restoration of automatic appearance and browser chrome, cross-tab updates, and the blocked-storage fallback. With all Next.js JavaScript chunks blocked, the first observed body and animation frame already used deep mode. No hydration or JavaScript errors were observed, and metadata remained a single light/dark pair.

All page, chapter-dialog, and native-gallery scrollbars have transparent tracks and surface-aware monochrome thumbs. Chromium screenshots with its default scrollbar-hiding flag disabled confirmed a 4px thickness, a minimum 112px vertical thumb, and a subtle 28% foreground tint. Standard scrollbar styling supplies a native thin fallback; actual thumb sizing and overlay visibility remain browser-dependent. The native gallery still advances one full panel, short-screen dialog scrolling works, forced-color thumbs remain visible, and mobile has no page-level horizontal overflow. Text selection and scroll-wipe inversion also passed the existing keyboard/theme regression checks.

Local evidence: `.lemonade/verify-persistence.cjs`, `.lemonade/persistence-verification.json`, `.lemonade/persistent-*.png`, and the updated `.lemonade/verify-deep.cjs`.

## Hidden second black mode — 30 November 2026

Historical release; persistence is superseded by the update above. Automatic appearance uses the original light edition and its inverse black edition. Holding Alt and typing D E E P toggles a separate deep edition; repeating the sequence returns to the current browser preference. At this stage, reloading cleared the override and there was no stored preference or visible theme control.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge through Playwright verified actual keyboard events for activation and return, including inside the chapter dialog. Ordinary typing, releasing Alt midway, wrong keys, held-key repeats, a three-second timeout, blur, visibility changes, text editors, composition, and Ctrl/Meta/AltGraph combinations do not activate the mode. Synthetic Korean-layout event characters with the same physical key codes also activate it; this is not a native IME certification.

All section, project, About, and dialog surfaces resolve to black or `#080808` in deep mode. Browser theme-color metadata becomes black and restores correctly. Automatic preference changes preserve scroll position; deep stays active until explicitly toggled off. Automatic inverse dark rendering also works with JavaScript disabled. The built-in 404 honors deep mode.

Actual mouse drag selection and screenshot inspection confirmed white selection with black letters on dark paragraphs. Completed white text wipes invert to black selection with white letters, preserving the existing difference-blend effect. Wipes were inspected at 0%, 50%, and 100%; dialog keyboard focus remains visible. At 390px there is no horizontal overflow, the native gallery still advances, and no theme controls appear. No JavaScript page errors were observed.

Local evidence: `.lemonade/verify-deep.cjs`, `.lemonade/deep-verification.json`, and `.lemonade/deep-*.png`. These checks do not certify every browser or operating-system shortcut configuration.

## Fully dark backgrounds — 30 November 2026

Historical release, superseded by the hidden second black mode above. At this stage, OS dark mode used `#000`, section/panel/dialog surfaces used `#080808`, and focus/selection/text-wipe fills used `#242424`. Text remained light and the About flower kept its original dark backdrop.

The production build, ESLint, and TypeScript checks passed. A browser check inspected every section and all project, About, and dialog surfaces and found only dark backgrounds. Dialog backdrops, keyboard focus, text selection, and wipe fills at 0%, 50%, and 100% were also verified dark. Screenshots confirmed legible light text. Desktop and 390px mobile checks found no JavaScript errors or horizontal overflow, and the mobile gallery still advances correctly. Live OS appearance changes preserve scroll position, the original light palette still renders correctly, and JavaScript-disabled dark rendering works. No theme controls were added.

Local evidence: `.lemonade/all-dark-verification.json` and `.lemonade/all-dark-*.png`.

## Automatic black edition — 30 November 2026

The production build, ESLint, and TypeScript checks passed after the theme update. Headless Edge checks at 1440 × 1000 and 390 × 844 verified:

- Light/dark browser preferences produce opposite page, inverse-section, gallery, project, and dialog foreground/background pairs.
- Hero and closing artwork use the appropriate multiply/screen blend; the About artwork is inverted separately.
- Text wipes remain legible at 0%, 50%, and 100% in both schemes.
- Keyboard-visible focus in the chapter dialog uses the correct opposite color pair.
- Live preference changes work without reloading or changing the scroll position.
- Initial dark rendering works with JavaScript disabled.
- No theme controls or storage overrides exist.
- Color photographs keep their existing filters and original colors.
- Desktop gallery navigation and the mobile gallery advance correctly in dark mode.
- No JavaScript page errors or page-level horizontal overflow were observed.

Screenshots and results are retained locally as `.lemonade/theme-*.png` and `.lemonade/theme-verification.json`.

Verified on 29 November 2026, Asia/Seoul, against the production Next.js export.

## Build

- `npm run build`: passed; `/`, `/404`, `/robots.txt`, and `/sitemap.xml` exported.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- TypeScript 6 is used because the installed ESLint integration does not support TypeScript 7.

## Browser checks

Automated interaction and screenshot inspection used local headless Microsoft Edge through Playwright. The in-app browser connection timed out, so no successful in-app preview is claimed.

- Desktop 1440 × 1000, tablet 768 × 1024, mobile 390 × 844: no page-level horizontal overflow.
- Desktop 1280 × 600: no horizontal overflow after the short-viewport gallery adjustment.
- No JavaScript page errors or missing loaded images.
- Chapter index opens; Escape closes it and returns focus to its trigger.
- About anchor navigates to the correct fragment and settles below the fixed navigation.
- Pinned gallery entry from the index begins at 01 / 03; Next moves to 02 / 03.
- Gallery heading and controls clear the fixed site navigation.
- Pause Motion restores native gallery scrolling.
- A dispatched mobile touch swipe advances the gallery by 390px to 02 / 03.
- Reduced-motion mode has visible headings and a native scroll gallery.
- With JavaScript disabled at 320px, the main heading remains visible and no page-level horizontal overflow occurs.
- IDs are unique; project and portal controls use actual public destinations.

Screenshots and machine-readable reports are retained locally under `.lemonade/` and excluded from the public repository. Checks cover the interactions above; they are not a full assistive-technology or cross-browser certification.

## Visual and content constraints

The original landing page uses black and white surfaces, with color confined to photography and the brief RGB artwork accent. Source inspection found no hover, shadow, visible border, or text-stroke rules. Authored site copy is English. Original art and source photographs are documented in `public/images/SOURCES.md`; factual content sources are in `docs/content-sources.md`. Portfolio Shows adds genuine project screenshots with their original Korean UI; all new presentation copy and captions are English.

## Portfolio Shows — 30 November 2026

Local Google Chrome verified the production export at 1440 × 1000, 390 × 844 and 320 × 640. All eight scenes and 18 claims render; real fullPage.js locks the viewport while GSAP reveals the next argument. Arrow reversal, focused buttons, wheel momentum, native touch input, restart during movement, route teardown/remount, reduced motion, no-JavaScript reading, persisted logo deep mode and absence of horizontal overflow passed. Short mobile reading panes follow the latest argument. The final run had no page errors, failed HTTP requests or missing images.

A separate return-to-portal regression verified restored document scrolling, the new presentation entry points, and the existing main page at widths 1440, 1024, 768 and 390 without horizontal overflow or page errors.

Native timed playback traversed all 30 cue states in 180006.3ms, ending at 0:00 with playback stopped and physical section index 7. The model duration is exactly 180000ms. Pause/resume and manual-input pause passed. Hidden-tab pause remains unverified in the native headless test because the browser did not become hidden; no simulated visibility result is claimed.

`npm run lint`, `npm run typecheck`, `npm run build` and all six `npm run test:presentation` cases passed. Build output retains upstream fullPage license notices. A postbuild correction for Next's Windows static segment filenames was verified through actual client route navigation. Screenshots and detailed machine reports remain under the ignored `.lemonade/` directory. Repository-source tests were read for evidence but were not executed as part of this site's checks.

The complete interaction suite also passed against `https://iristheme.rhee.life/portfolio-shows/`, with no JavaScript page errors or failed requests. Final desktop and mobile screenshots were captured from that live origin. On both the custom domain and Workers preview, the landing page, presentation, transcript and two nested route payloads returned HTTP 200; all 39 checked JavaScript, CSS and image assets matched the frozen production export, and an unknown route returned 404. The deployed application commit is `e4b5b8ffa1ce52927e292ab0786bcc409f31d2c7`; subsequent commits only record research and verification.

## Production

The initial landing-page release returned HTTP 200 at `https://iristheme.rhee.life/`. Its live-browser check verified the title, loaded hero image, no JavaScript page errors, and no horizontal overflow at 1440px. Sixteen assets matched that release's build hashes. The Portfolio Shows release is covered above; the current deployment record is in `docs/deployment.md`.

## Development journal and Lemonade publication — 30 November 2026

This source-only update expands the development journal from the original portal through the current presentation, and includes the complete supplied Lemonade package. The application files and frozen production export are unchanged. The previously recorded application checks are historical results, not new runs for this documentation update.

The supplied source-preservation verifier passed for 2,078 preserved files, 54 guides, both ZIP archives and their manifests. A separate Git-index comparison verified all 2,152 files in the full package against their filesystem bytes and audited SHA-256 values: 72,469,814 bytes, no omitted or extra archive paths, and no line-ending conversion. The package's original notices remain intact. Authored documentation receives separate local-link, commit-reference and whitespace checks; inherited source formatting is preserved rather than rewritten to satisfy a new style check.

## On-site development journal — 30 November 2026

The `/development/` reader renders the entire canonical `docs/portfolio-development-log.md` at build time. Its first production-export browser check used a frozen pre-reader-chapter copy of the source. Local Google Chrome compared all 257 text blocks in order, all 39 headings, 57 article links, 104 inline-code literals, 24 table body rows and both evidence images. The same content comparison passed at desktop width, at 320px, and with JavaScript disabled. Source-image bytes matched the published files. These initial counts describe that frozen snapshot, not the later expanded journal.

Native contents open/close, every contents target, URL fragments, keyboard focus, sticky-header clearance, and table-only horizontal scrolling passed. No page-level overflow occurred at 1440 or 320px. Automatic light and dark appearance, persistent Deep mode, article/footer selection contrast, pre-hydration reload restoration, and in-page operation with blocked storage passed. Native mobile touch input exercised the initial double-tap acknowledgement, the 300/700ms sequence, fifth-tap-only enable/disable without changing scroll position or URL, and normal home navigation after an isolated tap.

Both main-page journal entry points worked. Journal → presentation → portal → journal navigation restored native document scrolling, including an exit 100ms into a fullPage movement. Returning to the presentation left exactly one active instance. The run recorded no JavaScript page errors or failed local requests. Full reports and screenshots are retained in `.lemonade/development-verification.json`, `development-*.png` and `verify-development.cjs`; these private working artifacts are not deployed.

`npm run lint`, `npm run typecheck`, `npm run build`, all three `npm run test:journal` cases and all six `npm run test:presentation` cases passed. The parser checks cover the current source's complete heading/table structure, original anchors, image references, source-relative URL resolution, duplicate heading fragments, and failure on unsupported raw HTML. Postbuild normalized four Windows route segment filenames. These checks do not claim a complete assistive-technology or multi-browser audit.

The final expanded journal contains 12,545 whitespace-delimited words in 454 lines. Its SHA-256 is `c627d6eeff3951a77268e684602278cf311055027b0ec404a1f3b1ebe8705fb7`. After rebuilding, an independent comparison matched all 287 text blocks, 45 headings, 62 links, 117 inline-code literals, 25 table body rows and two images in hydrated desktop, 320px and JavaScript-disabled views. Every contents target resolved and received focus below the header; no duplicate IDs, unresolved fragments or page overflow were found. The served HTML and 16 referenced local JavaScript, CSS and image files matched the final export hashes. Image bytes also matched their canonical sources. No page errors or failed requests were recorded. This final report is retained separately as `.lemonade/development-final-verification.json`, preserving the earlier interaction evidence.

Production publication completed at `2026-11-30T02:42:22.141581Z` under deployment `436d90ef-710a-4c68-ae87-543485dbccb0`, Worker version `7565825e-a1a2-493e-8624-b1b5b824ff02`. On both `https://iristheme.rhee.life` and `https://iris-theme.dlghtp581.workers.dev`, the landing page, `/development/`, presentation and transcript returned 200 and matched the frozen HTML hashes. Five page payloads (four corrected nested filenames and the root payload) and all 58 checked JavaScript, CSS, image and font assets also matched, including the two journal PNGs. Unknown routes returned 404. The release contains 93 files and 5,771,982 bytes; no private research directories or credential files appear in its manifest. Temporary upload credentials were removed. The public application source is `f2a199de71bd0991e0c086f00a8e34fdfffe9e50`; its source tree is identical to the locally verified build commit `c9a198b3277d822a8d7e5834efa3aa726d8b6a56`.

An independent live Chrome check followed the main index link into the reader and matched all 287 source text blocks, 45 headings, 62 links, 117 inline-code literals, 25 table rows and two decoded images. Alt+DEEP persisted through reload and cleared back to automatic appearance with two theme metadata entries. Desktop and 390px mobile views had no page-level overflow, JavaScript errors or failed requests. The production report is `.lemonade/development-live-smoke.json`.

## Mandatory journal and delivery workflow — 30 November 2026

The owner requested a standing rule in `AGENTS.md` for detailed journal entries, site deployment and GitHub publication after every repository-changing task. Independent review confirmed the four required narrative areas, preservation of earlier accounts and the canonical source, observed rather than invented evidence, explicit handling of real blockers, and a release-receipt procedure that avoids a self-referential rebuild cycle. The generated Next.js instructions remain unchanged. This task changes repository instructions and journal content; it does not change application behavior.

All three `npm run test:journal` cases passed. The documentation checker resolved 56 local references, verified 48 commit references and confirmed both evidence images against their original bytes. `git diff --check` and the production build passed; the build included TypeScript checking and normalized four Windows route payload filenames. Standalone lint and the theme/gesture/fullPage regression suite were not rerun for this text-only update. Their earlier results remain historical.

The frozen journal contains 13,482 whitespace-delimited words in 476 lines and 97,666 bytes, with SHA-256 `e3af421653fffa8ba6e4c2845c65b861d247bc9b5a8ef1e6a6b6080c8ab0b0bf`. Independent Chrome comparison matched all 303 text blocks, 46 headings, 67 links, 123 inline-code literals, 27 commit-table body rows and two images in hydrated desktop, 320px and JavaScript-disabled views. All contents fragments received focus below the header, with no duplicate IDs, missing targets or page-level overflow. Served HTML and all 16 referenced local assets matched the frozen export; both image files also matched their canonical sources. There were no page errors or failed requests. The report and screenshots use the separate `.lemonade/journal-workflow-*` prefix so earlier verification evidence is retained.

Source `3fe0a70b18242d76ac0ada93ad12bf74f85b82fe` was published at `2026-11-30T03:12:55.270256Z` under deployment `ac0e6538-ec64-4d13-aaf3-7151544bfb58`, Worker version `aedbdb2b-898b-4404-99c4-999d67dcc946` at 100% traffic. Both public HTTPS origins returned 200 for the landing page, journal, presentation and transcript with exact frozen-HTML hash matches. The new heading “Making the journal and publication part of every task” was present on both. All five page payloads and 58 JavaScript, CSS, image and font assets matched their build hashes, including both journal PNGs; unknown routes returned 404. The manifest contains 93 files and 5,814,910 bytes, with no private research or credential paths. Temporary upload credentials were removed. The separate production report is `.cloudflare/iris-assets/rules-release-verification.json`; the preceding release reports remain intact.
