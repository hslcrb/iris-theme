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
