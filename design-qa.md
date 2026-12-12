# Third Portfolio AI-native hero — design QA

Date: 1 December 2026 (Asia/Seoul)

## Findings

No actionable P0, P1, or P2 findings remain in the inspected release candidate. The browser-rendered implementation preserves the reference's defining relationship: an edge-to-edge regular colored-dot field surrounding an irregular black center with clear white typography. The new city introduction, portfolio identity, rotating roles, and clay icons implement the owner's requested adaptation.

The judgment is based on opening the exact source, the combined source/implementation comparison, and every implementation screenshot listed below. It is not inferred from compilation, source code, file paths, or a deployment response.

### Accepted differences

| Difference from the supplied image | Classification and reason |
| --- | --- |
| IRIS branding, portfolio identity, and two real navigation destinations replace the source site's logo and menu. | Intentional product adaptation. The source site's brand and copy were not requested. |
| The center contains the AI-native headline, a rotating role, clay icon, short role description, and progression dots. | Explicit requested identity and interaction. The larger protected center accommodates this content without dot interference. |
| The header is taller and the stage continues below a 663-pixel-tall viewport. | Intentional tall hero, with a minimum stage height and ordinary document scrolling. It is still one hero, not a restored gallery or sequence of unrelated sections. At 1024 × 663 the composition is viewed at the top of that taller document, not scaled to fit the whole page. |
| The procedural color shapes are smoother and less fragmented than the reference. | Acceptable adaptation of an animated field. Lattice density, black center, cool upper palette, and bright lower palette remain recognizable. Exact individual dot coordinates are not the target. |
| The ASCII city and dots are drawn with Canvas 2D. | Explicit user-requested procedural artwork. This is not a placeholder substituting for an intended photographic or illustrative asset. The role illustrations are actual generated transparent image assets. |

## Evidence and normalization

**Source visual truth:** [docs/design/ai-native-hero-reference.webp](docs/design/ai-native-hero-reference.webp), 1024 × 663 pixels. The reference is a dark desktop hero with static white copy and colorful circular dots. Its original CSS viewport and device scale factor are not independently available; the supplied image dimensions are the comparison target.

**Rendered implementation:** [https://iristheme.rhee.life/third-portfolio/en/](https://iristheme.rhee.life/third-portfolio/en/), the release candidate inspected in the user's connected browser. The screenshots below are actual browser captures. They are not offline canvas exports.

**Full-view paired evidence:** [docs/design/ai-native-hero-comparison.jpg](docs/design/ai-native-hero-comparison.jpg), 2048 × 703 pixels. The source and implementation each occupy an unchanged 1024 × 663 region, with a 40-pixel caption band above them. The left source and right implementation were opened together in this single comparison input. The implementation is in the completed dot-field state with Publisher fully typed; the source contains its static introductory text. The text content differs intentionally, while theme, viewport dimensions, top-of-document position, and overall hero state are aligned.

![Source and release candidate at the reference viewport](docs/design/ai-native-hero-comparison.jpg)

| Browser evidence | CSS viewport | Saved image | Inspected state |
| --- | --- | --- | --- |
| [Reference-size hero](docs/images/development/ai-native-hero-reference-size.jpg) | 1024 × 663 | 1024 × 663 px | Completed dot field, full Publisher role and icon |
| [Desktop](docs/images/development/ai-native-hero-desktop.jpg) | 1920 × 919 | 1916 × 917 px | Full Developer role and icon, complete stage and controls |
| [City](docs/images/development/ai-native-hero-city.jpg) | 1920 × 919 | 1916 × 917 px | Blue ASCII infrastructure, connected towers, server racks, intro controls |
| [Partner](docs/images/development/ai-native-hero-partner.jpg) | 1920 × 919 | 1916 × 917 px | Complete `(your) Partner` role and handshake |
| [Talent](docs/images/development/ai-native-hero-talent.jpg) | 1920 × 919 | 1916 × 917 px | Complete `A-HumanResource` role and star |
| [Mobile](docs/images/development/ai-native-hero-mobile.jpg) | 390 × 844 | 390 × 844 px | Complete longest role, responsive header and controls |
| [Narrow mobile](docs/images/development/ai-native-hero-narrow.jpg) | 320 × 740 | 320 × 740 px | Complete longest role and icon without horizontal clipping |
| [Tablet](docs/images/development/ai-native-hero-tablet.jpg) | 768 × 1024 | 768 × 1024 px | Publisher, expanded black center, complete stage |

The browser's viewport-override operation did not actually change the measured viewport. Responsive captures therefore used a temporary same-origin iframe QA wrapper, with the real route rendered inside measured 1024 × 663, 390 × 844, 320 × 740, and 768 × 1024 CSS viewports. These output images match those CSS dimensions at an effective one image pixel per CSS pixel; they were not simulated by shrinking the desktop screenshot. The temporary wrapper is a verification aid, excluded from the final application/export. The independent device scale factor setting was not retained, so no separate hardware-DPR claim is made.

The 1920 × 919 desktop capture output is slightly reduced/excludes the scrollbar region at 1916 × 917. Those images establish whole-stage layout and interaction states, not exact pixel-to-pixel alignment against the 1024-pixel source. The exact-size image is used for the paired fidelity comparison.

**Focused-detail review:** The original 1024-pixel comparison inputs make the header, center typography, and dot edges readable without enlarged interpolation. The separately opened desktop, Partner, Talent, and native-size 320-pixel captures expose the complete role strings and clay illustrations. No additional paired crop is needed: the reference contains no counterpart for these new role assets, and the header/identity content is intentionally replaced. Inspection of these native evidence images found no cropped glyph, broken asset, opaque icon tile, visible transparency halo, or role/icon collision.

## Required fidelity surfaces

### Fonts and typography

The implementation uses the project's Manrope sans serif. The source has a clean sans-serif appearance, but its exact typeface cannot be established from the attachment alone. No exact-font-identification claim is made. The implementation's supporting line, large AI-native title, role, and smaller description form a readable hierarchy appropriate to the new content. Tight display tracking remains legible in the inspected captures. The longest role fits fully at 320 pixels, and there is no unexpected line break or ellipsis. Small navigation and footer text remain optically subordinate. Raster antialiasing differences between the JPEG captures and the WebP reference are not classified as font defects.

### Spacing and layout rhythm

The dot lattice is full bleed immediately below the header. It is not enclosed in a rounded hero card. The black center gives the animated identity enough clearance, and the role icon is immediately to the right and vertically centered with the text. The browser operator measured the icon height at `0.7em`, matching the requested proportion. The header simplifies on mobile; the longest role, description, and controls do not collide. Reported document widths match the 320-, 390-, and 768-pixel viewports. The taller 1024 × 663 composition is an intentional document-height choice; controls remain reachable through native scrolling rather than hidden behind a fixed clipped frame.

### Colors and visual tokens

Black remains genuinely black in the center and header. White text has a clear reading area. The upper dot field carries blue, cyan, and violet; the lower field introduces lime and yellow while retaining blue/cyan channels. This preserves the reference's cool-to-bright balance. The scene photograph shows recognizable blue/cyan character-built architecture and illuminated infrastructure. The subtle green caret and wordmark accent fit the palette. No unrelated colored card surfaces or gradient panels have entered the composition.

### Image quality and asset fidelity

All four role images decoded in the browser. Their subjects match the roles: a document, code brackets, handshake, and star. They have a consistent soft sculpted appearance, transparent backgrounds, intact silhouettes, and no visible stretch. The narrow/mobile star is small by design, but remains recognizable next to the full role. The dot field is crisp at the inspected viewport densities. The procedural animation is explicitly requested; the reference image is not pasted into a background and represented as interactive output.

### Copy and content

The visible interface is English. “A new-generation” and “AI native.” introduce the intended identity. Publisher, Developer, `(your) Partner`, and `A-HumanResource` match the requested set, with the requested Partner spelling corrected. The final compound is unusual English but is preserved as an explicit identity choice. Descriptions support each role without inventing employers, credentials, metrics, or customers. The process/contact navigation and quiet lower-edge instructions make sense as standalone interface copy. No development instructions or prompt fragments leak into the page.

## Browser behavior and accessibility evidence

The primary browser operator recorded successful inspection of all four fully typed roles and decoded icons, along with skip, pause, resume, and replay. Keyboard activation of the skip link advanced to the live phase with the introductory heading's parent opacity equal to 1. The city screenshot verifies the corrected blue/cyan infrastructure state. The desktop console review found no warnings or errors.

Responsive iframe sessions recorded extension-origin `pickerOverlay` duplicate-declaration messages. These were attributed to a `chrome-extension` source, not the site's application. No site-origin error was reported in those sessions. This report does not silently count extension noise as a clean console or misclassify it as a site defect.

Reduced-motion handling, hidden-tab time management, and the stable initial HTML were checked through source inspection and timeline tests. They were not separately exercised through a reduced-motion browser session or a JavaScript-disabled browser session. The four hero tests and five journal tests passed; these automated results support their stated contracts but do not replace visual evidence.

## Comparison history

1. **Pre-comparison implementation correction:** the initial city was too dim. Blue/cyan windows, palette, and rack details were strengthened. The current [city capture](docs/images/development/ai-native-hero-city.jpg) shows the corrected recognizable skyline and infrastructure. No earlier browser screenshot is claimed.
2. **Pre-comparison source review correction:** the keyboard skip target could remain under an opacity-zero parent during the entrance. The skip link now invokes `skipIntro`; subsequent browser inspection reported the live phase and opacity 1. This is an interaction correction, not an invented screenshot-comparison iteration.
3. **Capture troubleshooting:** local Chrome preview returned `ERR_BLOCKED_BY_CLIENT`; the cloud preview returned HTTP 403 / “Site Unavailable.” Those attempts did not provide visual evidence. The real deployed candidate supplied the browser captures used here. The ineffective viewport override was replaced with the measured iframe method described above. Preview and capture troubleshooting are not counted as visual design iterations.
4. **First normalized source/implementation comparison:** the combined 1024 × 663 input and responsive evidence were opened and reviewed. No actionable P0/P1/P2 difference was found, and no visual code change was made in response to this comparison. The result passes with the scope and limitations recorded here.

## Open questions and remaining limits

- No product decision or missing source blocks the requested hero adaptation.
- Responsive evidence comes from measured browser iframes, not physical phones or tablets. Safari and other rendering engines were not tested.
- Browser text zoom, a screen-reader session, and browser-level reduced-motion/no-JavaScript behavior were not independently verified in this pass.
- No frame-rate, battery-use, or physical-device performance measurement was taken. Rendering caps and caching are implementation provisions, not measured performance results.
- Still captures establish visual states. The reported interaction run establishes control operation; this report does not claim a frame-by-frame recording of every animation transition.

## Implementation checklist

- [x] Open exact source and actual browser-rendered candidate.
- [x] Compare both in one same-size combined input.
- [x] Inspect typography, spacing, color, assets, and copy explicitly.
- [x] Inspect the blue ASCII infrastructure and complete role/icon states.
- [x] Check 320-, 390-, 768-, and 1024-pixel viewport evidence.
- [x] Record primary controls, keyboard skip, console findings, and verification limits.
- [x] Confirm no actionable P0/P1/P2 findings remain.

## Follow-up polish

- **P3, optional palette refinement:** small additional orange/red islands along the lower field could more closely echo the reference's warmer lower-right patch. The current blue/cyan/lime/yellow field is coherent and fulfills the selected direction; this is a later artistic refinement rather than a blocking correction.

final result: passed

---

## 1 December 2026 — Suwon narrative and interactive field follow-up

**Scope of this dated follow-up:** the preceding report and its result are preserved as the historical review of the original AI-native hero. This section records the subsequent Suwon narrative, richer dot interactions, and faster role motion. Earlier screenshots and the earlier four-test result are not presented as verification of this later implementation. The source reviewed here is the third-portfolio hero, its timeline, the Suwon scene, and the scoped styles on `feat/suwon-narrative-interactions`.

The follow-up combines individually opened browser images, the primary browser operator's recorded interactions and measurements, source review, and targeted automated checks. These are separate kinds of evidence. The still images establish their captured appearance; they do not establish an animation frame rate or every intermediate transition.

### Narrative and visual intent

The new opening preserves the original black canvas and blue/cyan character drawing while giving its construction a specific sequence. A small existing town precedes restoration of the fortress wall and gate. Cranes, staggered high-rise construction, the station canopy and converging rails follow. The balloon becomes the camera's focal point as the view moves upward and closer; three differently colored radial bursts then supply the incoming dot field's starting positions. This is a designed interpretation of Suwon landmarks, not a measured architectural reconstruction or a claim about the historical order of actual construction.

The owner's connection to Suwon is expressed through these scenes. The interface does not add an explicit hometown-pride statement. The phase copy remains English and indirect: “The past finds a future,” “A city builds what comes next,” and “A different point of view,” followed by the celebration. The landmark labels `SUWON` and `SUWON STATION` are part of the artwork.

The timeline's authored sequence is recorded below. These are elapsed animation-clock values from the implementation, not measured wall-clock completion times in the browser session.

| Elapsed time | Authored state |
| --- | --- |
| 0–1,600 ms | Existing low-rise town / origin |
| 1,600–4,300 ms | Fortress restoration and scaffolding |
| 4,300–7,000 ms | Staggered towers, station and physical connections |
| 7,000–9,200 ms | Balloon ascent with a moving camera focus and zoom |
| 9,200–10,800 ms | Radial celebration |
| 10,800–13,200 ms | Shared ember positions expand into the living dot field |
| From 13,200 ms | Complete live hero and ongoing role sequence |

The headline begins appearing at 11,000 ms, with the first role starting at 12,200 ms. Their overlap with the field reveal is intentional. The scene and the field share 600 deterministic spark positions; the visual handoff therefore has a spatial relationship rather than merely replacing one unrelated canvas with another.

### Actual browser evidence opened for this follow-up

The following files were opened individually at their saved sizes. The city, ascent and celebration captures preceded the dot-path batching optimization. Their narrative geometry was not changed by that optimization. The intermediate live-field and pointer images document a later candidate, including the heading defect found during review. The two corrected images at the end document the final inspected combination of source changes and isolated browser review conditions; they are the current identity-layout evidence.

| Browser capture | Saved image | What the image directly establishes |
| --- | --- | --- |
| [Suwon city](docs/images/development/suwon-city-browser-2026-12-01.jpg) | 1440 × 834 px | Fortress gate and wall in the foreground, low roofs, individually drawn towers, cranes, balloon and station canopy; the `03 / BUILD` caption is legible. |
| [Balloon ascent](docs/images/development/suwon-ascent-browser-2026-12-01.jpg) | 1440 × 834 px | A larger balloon above the skyline, a closer view of the lower buildings and clear `04 / ASCEND` copy. |
| [Celebration](docs/images/development/suwon-fireworks-browser-2026-12-01.jpg) | 1440 × 834 px | Separate cyan, gold and violet radial bursts around the balloon, with the upper skyline receding toward the lower edge. |
| [Mobile celebration](docs/images/development/suwon-mobile-fireworks-browser-2026-12-01.jpg) | 390 × 844 px | The balloon and celebration remain readable in a narrow composition; the header, lower signature and skip/playback controls are included. |
| [Narrow Partner role](docs/images/development/suwon-narrow-partner-browser-2026-12-01.jpg) | 320 × 740 px | Complete `(your) Partner` text and handshake, complete caption, progression dots and reachable replay/playback controls inside the viewport. |
| [Intermediate live dot field](docs/images/development/suwon-living-dots-browser-2026-12-01.jpg) | 1916 × 917 px | Complete Publisher identity, document icon, center clearance, softened and sharp dot regions, color islands, footer hint and controls in the path-batched candidate. |
| [Intermediate pointer interaction](docs/images/development/suwon-pointer-ripple-browser-2026-12-01.jpg) | 1916 × 917 px | A pronounced lower-left deformation after native pointer movement and a click, with the Partner role and caption readable but the pretitle/main heading absent from the image. This is retained defect evidence. |
| [Corrected desktop identity](docs/images/development/suwon-corrected-desktop-browser-2026-12-01.jpg) | 1916 × 917 px | Complete pretitle and `AI native.` heading above `A-HumanResource`, star, full caption and footer controls; the lower field retains a localized deformation. |
| [Corrected narrow identity](docs/images/development/suwon-corrected-narrow-browser-2026-12-01.jpg) | 320 × 740 px | Complete pretitle, main heading, `(your) Partner`, handshake and caption with visible replay/pause controls in the final narrow running state. |

The three 1440-pixel desktop narrative images are crops of a 1440 × 900 browser view: their saved height is 834 pixels and the lower footer/control area is excluded. They must not be used as evidence that desktop controls are absent or as whole-page captures. The 390 × 844 and 320 × 740 images include the complete visible mobile hero and its controls. The 1916 × 917 measurements are browser screenshot output dimensions; no exact hardware-DPR inference is made from them.

The opened city capture shows a much more specific built scene than the preceding generic infrastructure image. The wall's dark arched opening separates it from the patterned masonry; the layered gate roof reads in front of the taller buildings, and the long station canopy gives the right-hand landmark a different silhouette. The enlarged balloon remains distinguishable from the architecture behind it. In the ascent and celebration images, the increasing balloon scale and lower position of the skyline make the intended camera movement understandable even across stills. The actual smoothness of that movement is a separate question.

In the mobile celebration, some outer spark rays reach the viewport edges, as expected for full-bleed artwork. The balloon, primary sentence and controls remain inside the composition. The narrow Partner image retains the black reading area around the full identity rather than compressing it into the colored lattice. The patched desktop field retains the cool upper palette and brighter lower colors, with visible variation between softer halos and clear dot cores. The interaction image shows a localized bending and spreading of the lattice in its lower-left region; it is not evidence for the exact travel or duration of the ripple at every frame.

The corrected desktop image shows all three identity levels together, including the longest role, with clear separation from the field. Its star and complete description fit the center without collision. The corrected 320-pixel image shows the pretitle, main heading and Partner line together above the caption; neither the handshake nor the lower controls are cropped. These observations directly address the absent-heading image. They do not erase the earlier failure or prove its underlying cause.

### Offline study, explicitly separate from browser QA

[Suwon narrative study](docs/images/development/suwon-narrative-study-2026-12-01.png), 1862 × 1630 pixels, was also opened. Its visible heading says **OFFLINE CANVAS STUDY / SUWON NARRATIVE**, and its subheading states that the renderer frames use injected elapsed times and are not browser screenshots. The montage contains desktop town, restoration, modern construction, tracked ascent, celebration and shared-ember states, plus narrow construction and ascent.

This study helps inspect the small-town-to-fortress progression that is not separately captured in the current browser still set. It contains canvas artwork only. It does not demonstrate the HTML header, identity typography, image loading, controls, browser animation scheduling or real touch behavior. Its explicit labeling is retained; it is not combined with the browser evidence under a shared claim of live playback.

### Responsive layout and controls

The primary browser operator recorded actual Chrome checks at requested viewports of 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 740. The 1024 × 768 check reported a 1020 × 786 document measurement; these two measurements are not silently treated as the same rectangle. No horizontal overflow was reported at the inspected widths. Responsive checks used measured browser surfaces, not a desktop screenshot scaled down to imitate a phone.

All four role images decoded, and the operator observed all four complete role strings: Publisher, Developer, `(your) Partner` and `A-HumanResource`. Skip, replay, pause and resume were exercised. The earlier path-batched candidate pass showed the complete Publisher state, followed by native pointer movement and a click near `(360, 700)`, a 650 ms wait and a keyboard pause. The retained pointer figure shows the resulting visible deformation with Partner. The operator then recorded `data-paused` remaining true while the pointer moved to approximately `(1270, 700)`, and changing to false on keyboard resume. This confirms the inspected control-state sequence; it is not a pixel-by-pixel proof of every paused and resumed frame. That pass reported no error or warning logs; its missing-heading image was nevertheless treated as a visual defect.

In the concluding check, the operator closed the older review iframe, exercised the latest hero through all four roles with pointer input, then performed a fresh reload with one active hero, skipped the introduction and clicked within the field. The heading remained visible through the inspected Publisher-to-Developer handoff. For the final 320 × 740 check, the desktop hero was paused and a new iframe loaded the latest ordinary page, with no diagnostic DOM controls. The full Partner identity remained visible, all four icons decoded and no horizontal overflow was reported. The review iframe was then closed and the main hero resumed. These isolation conditions are part of the evidence, not an assumption that concurrent animated pages can never affect the result.

### Role handoff and paused-pointer corrections

Each role now occupies a 2,800 ms cycle, compared with the previous 4,200 ms: an exact 1.5× change in the authored cadence. All four role and image layers remain mounted in stable slots. The incoming and outgoing layers share a 480 ms eased handoff, with reserved word widths preserving each illustration's relationship to its text. The component evaluates DOM motion on animation frames independently of the canvas drawing interval and avoids redundant React updates during identical frames. These implementation changes remove the former shared low-rate update gate; they are not a measured guarantee of a particular browser frame rate.

The first overlap implementation had a concrete flaw: at the middle of the handoff, half-visible words were only about 5.5 pixels apart and descriptions about 1.65 pixels apart. Checking only their summed opacity missed the resulting ghosted text. The correction uses travel equal to 120% of each line's own height, with clipped role and caption windows and matching smoothstep easing. It therefore adapts to the smaller Talent type and mobile line heights. A new geometric test checks that incoming and outgoing line boxes remain separated while both opacities exceed 0.2; the caption boxes are checked separately. The stable-role screenshots establish readable hold states, while the geometry and continuity tests support the transition contract. No frame-by-frame browser recording of every handoff is claimed.

Independent review also found that ignoring pointer movement while paused could leave the lens following stale coordinates after keyboard resume. The component now records the latest target while paused; the frozen animation clock prevents the renderer's pointer-follow state from advancing. Replay clears pointer and ripple state, reduced motion clears them and shows a complete static Publisher, and pointer movement preserves an existing ripple. The later browser interaction described above exercises the paused-pointer control sequence after this correction.

### Missing-heading investigation and final inspection conditions

The intermediate pointer screenshot retained its role and caption but visibly lost “A new-generation” and “AI native.” The authored timeline keeps both strings complete after their reveal. Live DOM inspection also found the full strings, nonzero bounds, visible styles, opacity 1 and the expected light text color. A fresh screenshot after native pause restored the heading. Correct DOM values and a clean console therefore did not suffice to accept the rendered state.

Several plausible changes failed the subsequent live checks: putting the heading on its own `translateZ(0)` layer; explicitly ordering the canvas and HTML, removing the center's settled transform/opacity styles and permanent `will-change`; and adding a black content-width heading background. A temporary diagnostic harness with an opaque colored heading and outline appeared stable, but that was not the ordinary page. Removing its hidden reserve spans also appeared stable during a diagnostic run, yet the authored candidate with conditional reserves still reproduced the missing heading. Those short-lived successes were not counted as durable fixes. The ineffective dedicated heading transform was removed.

The final renderer draws the blur into two detached glow buffers, each bounded to 400,000 pixels, and places the already blurred result onto the visible canvas without a filter on that canvas. The defensive explicit stacking, settled-style removal, opaque content-width heading backing and conditional headline reserves remain. Completed heading text replaces its reserve without changing the intended wording or line width.

Even this latest candidate initially showed the missing heading while an older review iframe was still animating the preceding renderer. After that old review was closed and the latest hero paused/resumed, the heading persisted through all four roles and pointer interaction. A fresh reload with one active hero then retained the heading through skip, clicks and the inspected Publisher-to-Developer transition. The corrected desktop and latest narrow captures were opened and confirm the complete identity in their saved states. No diagnostic outline or temporary DOM button appears in those final figures.

The concluding result supports the **combined latest code and isolated review conditions**. The change to detached blur, retained HTML defenses and removal of concurrent old-candidate rendering were not isolated from one another in a controlled causal experiment. The underlying browser painting failure is therefore unproven, and no single CSS change or renderer change is presented as its established cause. The earlier failed pointer capture remains linked above so the review history stays inspectable.

### Verification and performance boundaries

The concluding application checks reported by the primary contributor passed lint, TypeScript checking, all **eight hero tests** and the production build, including its 11 generated routes. The earlier complete assembled checkpoint also passed five journal tests and six presentation/static-segment tests. The hero tests cover phase boundaries, exact role cadence, complete reading holds, nonempty text and opacity coverage through repeated handoffs, boundary continuity, responsive geometric separation, static reduced-motion output, skip completion and paused/delayed/invalid clock inputs. These checks establish their modeled and build contracts, rather than replacing browser inspection.

The renderer now splits both dot cores and glow paths into batches of at most eight circles. A local `@napi-rs/canvas` software experiment at 1440 × 850 and DPR 1.75 reported the last-four-frame timing metric changing from 413.79 ms to 216.15 ms, a 47.8% reduction. Geometry, color and opacity calculations were retained; the associated comparison reported a mean RGB difference of approximately 0.169 on a 0–255 scale. These numbers describe that software-rendering comparison. They are not browser FPS, mobile battery measurements or a promise of the same speedup on a GPU-backed canvas.

A separate later software comparison of detached blur reported 206.31 ms changing to 164.70 ms, a 20.2% reduction, and process RSS changing from about 207 MB to 122.7 MB. These samples have their own baseline; their percentages are not added to the earlier path-batching result. Instrumented checks at five sizes retained the geometry contract and verified release of the glow buffers. The two detached buffers' individual 400,000-pixel budgets do not mean that their combined budget is 400,000 pixels, and software process RSS is not a browser-memory measurement.

The actual browser scheduling samples remain inconclusive for performance acceptance. Earlier running samples were approximately 315 ms on desktop and 256 ms on mobile, while a paused baseline also showed approximately 602.4 ms intervals despite verified visible/focused browser state. In the final paired 320-pixel check, host-page RAF intervals averaged 65.43 ms with a 233.6 ms 95th percentile while the hero ran, compared with 729.29 ms average and 1001.1 ms 95th percentile while paused. Those counterintuitive paused baselines prevent attributing all scheduling delay to the active artwork. The later active average is not converted into a claimed hero FPS or described as a device-performance pass. The source's desktop 60 Hz and compact-screen 30 Hz canvas intervals remain drawing targets only. Neither smooth 60 FPS nor a verified device-level performance improvement is claimed in this report.

### Current assessment and remaining scope

The opened captures support the new city, ascent and celebration composition, readable mobile and narrow hold states, and visible pointer deformation. Source and targeted tests support the faster role cadence, separated handoff layers and lifecycle corrections. The concluding browser interaction and corrected desktop/narrow captures show the complete identity under the latest-code and isolated-review conditions described above. The previously pending heading discrepancy is closed for that inspected configuration, with its failed attempts and uncertain cause retained in this report. The original report's older screenshots are not being reused as verification of the final state.

OS-level reduced-motion switching, a JavaScript-disabled browser, physical touch scrolling, physical phones/tablets, Safari, a screen-reader session and text zoom were not independently exercised in this follow-up. Reduced-motion and initial-HTML behavior have source/model evidence; the touch implementation uses passive events and distinguishes a short tap from movement, but that does not constitute a physical touch test. Stills do not prove the absence of temporal artifacts across the entire animation. Browser performance remains an explicitly unresolved measurement limitation.

**Follow-up result:** captured narrative and identity composition, the concluding isolated browser interaction, and the tested motion contracts accepted within the recorded scope. The missing-heading failure did not recur in the concluding inspected configuration; its cause and broader concurrent-page behavior remain unproven. No browser frame-rate certification is made.

## Stop checkpoint — 1 December 2026

The owner requested that work stop. Earlier headline acceptance above is superseded by later live recurrence. Structural separation, an alpha-enabled context, measured canvas scheduling and canvas-owned headline ink did not establish sustained visual acceptance at the primary desktop viewport. The final buffer experiment failed TypeScript and was reversed before this checkpoint; it was not deployed. The retained application candidate previously passed lint, typecheck, twelve hero tests and production build, but its intermittent missing-headline capture remains unresolved.

Current review status is **draft / not accepted**. Earlier narrow screenshots are historical for the final headline architecture; a fresh narrow test could not be completed through the available approved methods. The complete chronology and review-method limits are in Part IX. No further deployment follows the stop instruction.
