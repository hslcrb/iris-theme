# Sejong presentation source record

Recorded on 2 December 2026 (Korea Standard Time). This directory contains authentic Figma and FigJam exports used by the Sejong presentation. The authored presentation text is Korean. This provenance record is English for maintainers.

## Narrative authority

The authoritative narrative is the **`#SEJONG` section of the repository-root `script.md`** in [`hslcrb/hifive-himedia-sangse`](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/script.md), freshly read for this revision. The root document contains both Hetras and Sejong. Earlier presentation scripts and the older combined Figma deck do not replace this source.

The current script explicitly calls its information-architecture section **GNB**. It describes five menus: 프로그램, 대관, 이용안내, 소식과 혜택, 세종문화회관. No `.glb` or other 3D asset was established by the script, the inspected FigJam source, or the Sejong repository tree. The presentation therefore uses the actual information-architecture and journey diagrams, without inventing a 3D diagram.

Its sequence is: four equally weighted performances in the previous first screen; visitors and venue-hire users; lessons from three reference institutions; five menu groups; one leading performance and ticket-opening information; three purpose-based shortcuts; date-led booking and program-type tabs; visit planning; AI-assisted review; organizing information by audience instead of deleting it. It does not specify an elapsed presentation duration or measured usability improvement.

## Authentic FigJam exports

All four PNGs below were returned directly by the official Figma connector's `get_screenshot` operation and saved byte-for-byte from its inline PNG content. The execution environment restricts direct outbound asset downloads, so inline export bytes were used. No image generation, redraw, retouching, raster cropping, color replacement, or content substitution was applied. Temporary asset URLs are intentionally not recorded or used at runtime.

| Local asset | Exact FigJam source | Rendered dimensions | What it proves |
| --- | --- | --- | --- |
| `01-figjam-visitor-journeys.png` | [Board `zfSYLSrl68L2yzff3rveZG`, node `13:3633`](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=13-3633) | 2400 × 1322 | The authored split between visitor discovery/detail/booking and venue-hire overview/facilities/calendar/procedure/application. |
| `02-figjam-information-architecture.png` | [Same board, node `73:1092`](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=73-1092) | 4800 × 1441 | The five real menu groups and their subordinate information, including list/calendar consolidation and shared visitor support. |
| `03-figjam-wireframe-navigation.png` | [Same board, node `280:1599`](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=280-1599) | 1012 × 46 | The five-menu navigation actually placed in the author's wireframe. This is a selected native node, not a reconstruction. |
| `04-figjam-wireframe-hover.png` | [Same board, node `280:1690`](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=280-1690) | 441 × 463 | The original stacked hover-card planning fragment, including its original Korean annotation. This is a design-process artifact, not a finished production card. |

SHA-256 values:

```text
19cbdcb0b416d872128da43318381ff3c4d1217c59f47a3586e3db0dd6f1b550  01-figjam-visitor-journeys.png
ca2c9bee6edee0ee891fa9610690840a12d5a04d85e30fef4bc4c01eabc79f4d  02-figjam-information-architecture.png
362e29fb7b48e8e1c459507481fda142104baf3c9c7858738e2bf73bec5a56a5  03-figjam-wireframe-navigation.png
f90a593ee6345fbc98d19f389c108357d2847fb5b68dacdf132a592f8857ab78  04-figjam-wireframe-hover.png
```

The journey and IA images preserve the source's terminology. Some source annotations still say 소식과 참여, whereas the actual fourth IA column and the current root script say 소식과 혜택. Authored presentation copy consistently follows the current script. Peripheral annotation boundaries in these native group exports are also preserved; they are not silently repaired. The earlier complete PDF-page visitor diagram and embedded PPTX IA SVG remain available in the parent directory, with their separate provenance.

## Selection boundaries

The whole board root `0:1` was read through the connector to identify relevant groups. The complete historical wireframe section [`299:1656`](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=299-1656) contains retained template fragments, provisional event titles, an impossible date, and filler copy. It also contains connectors at distant coordinates that expand whole-section exports far beyond the useful screen. The isolated screenshot option did not correct those native export bounds. Neither failed whole-section export was added to this directory.

Instead, the two clean, genuine native child nodes above are included. The tall planning-note group [`299:1657`](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=299-1657) was read as supporting process context, but its unfinished placeholder sections were not exported. The unrelated stock wireframe/template nodes and third-party reference boards were not presented as the author's finished Sejong screens.

The reference institutions in the current script are 모두예술극장, 서울아트마켓, and 강진군문화관광재단. The presentation's reference-decision chapter shows **the owner's Sejong application of those principles**, not screenshots falsely attributed to those institutions.

## Existing production-screen evidence reused

The presentation reuses these files without duplicating or changing their bytes:

| Asset relative to this directory | Meaning and scope |
| --- | --- |
| `../03-home.webp` | Existing 1440 × 1000 capture of the owner's Sejong renewal home, recorded on 30 November 2026. |
| `../04-programs.webp` | Existing 1440 × 1000 capture of the program catalog, recorded on 30 November 2026. Repeated auditorium imagery is part of that capture, not evidence of unique poster designs. |
| `../05-visit.webp` | Existing 1440 × 1000 capture of visitor information, recorded on 30 November 2026. |

See [`../SOURCES.md`](../SOURCES.md) for their original acquisition record. These are retained evidence captures, not a claim that every visible event or date is current on the day someone opens the presentation. The primary site link remains [`https://renewsejongpac.rhee.life/`](https://renewsejongpac.rhee.life/); the obsolete `/v5/` URL is not used.

## Current application cross-checks

Read-only source inspection of [`hslcrb/resejongnewpac-himedia`](https://github.com/hslcrb/resejongnewpac-himedia) corroborated the interaction narrative:

- [`components/HomePathways.tsx`](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HomePathways.tsx) contains the actual shortcuts 일정·예매 → `/programs`, 단체 관람 → `/visit/group`, and 대관 → `/rental`, plus a `/booking/experience/` entry.
- [`components/HomeBookingControls.tsx`](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HomeBookingControls.tsx) filters programs by date and exposes selected date/program state, pointer/focus previews, and availability labels.
- [`README.md`](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/README.md) states that the domain root is the application home and that the old separate version selector/subsites are removed.

No synthetic performance dates, session times, audience counts, seat availability, tickets, or live booking records were created for this presentation. It explains the verified interaction flow and links to the owner's actual site and booking-experience page. AI review is reported as the author's process from the current script; the three review prompts in the presentation are a summary of that process, not a fabricated chat transcript or quantified evaluation.

## Account coverage and access

The connected Figma tool inventory does not expose a general account-wide Design/FigJam file search. The known authentic board above was fully inventoried at its root and its relevant nodes were then inspected. A current read of Design file [`i1fKtaHkoXQwtaNsCxhgBm`, node `2697:724`](https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2697-724) returned an editor-access denial; the identity check confirmed the active connection, but no permissions were changed. Existing research records an earlier authorized browser reading of that frame. A browser fallback attempt in this child agent initially could not acquire the originating browser context.

The main agent subsequently completed the permitted browser fallback in the originating signed-in account. Figma Recents exposed the real file **세종문화회관 본격 사이트 디자인**, [`iCWttXYRyKdNfveOn1iuNw`](https://www.figma.com/design/iCWttXYRyKdNfveOn1iuNw/?node-id=0-1). This is a different file from the denied older file above. The official connector successfully read the newly discovered file's page list, `Page 1`, the actual wireframe group, and the relevant interaction-state page. The browser discovery therefore resolved the missing actual design-file location without modifying account permissions. This record still does not claim that every file in the user's account was searched or opened.

## Newly discovered real design file and interaction states

The new file's `Page 1` contains a color-system frame, complete site captures, a 와이어프레임 section (`130:9`), UI디자인 (`131:1627`), and UI결과물 (`131:2837`). The wireframe is another copy of the same historical draft and retains the provisional content described above; it was not substituted for the clean FigJam source fragments. The UI디자인 section contains an uploaded full-page image (`131:1623`). The final-page booking section (`97:232`) was rendered and inspected as corroborating evidence, but was not saved as an additional redundant asset.

The `04 · 모션 & 흐름` page (`53:5`) was empty when inspected. The `13 · V5 — 인터랙션 상태` page (`75:3`) contains actual authored component-state groups, including HomeHero, Booking, QuickBooking, HomeDiscovery, ProgramCatalog, VisitPreview, and individual control feedback states. These names establish the contents of the design file, not that an animation was executed or that the historical `/v5/` application remains the live route. The presentation continues to link to the current root application.

The QuickBooking group [`88:45734`](https://www.figma.com/design/iCWttXYRyKdNfveOn1iuNw/?node-id=88-45734) has native states named `quick-booking-initial`, `quick-booking-empty`, `quick-booking-next-month`, `quick-booking-past`, `quick-booking-ready`, `quick-booking-selected`, and `quick-booking-time`. The following two genuine component-state exports were visually inspected and added without modification:

| Local asset | Exact Figma source | Rendered dimensions | What it proves |
| --- | --- | --- | --- |
| `05-figma-booking-initial.png` | [Node `81:91748`](https://www.figma.com/design/iCWttXYRyKdNfveOn1iuNw/?node-id=81-91748) | 1321 × 1124 | Date-led program discovery before program selection; session, attendee and booking controls are disabled. |
| `06-figma-booking-selected.png` | [Node `81:97126`](https://www.figma.com/design/iCWttXYRyKdNfveOn1iuNw/?node-id=81-97126) | 1321 × 1124 | The author's selected-program state; the selected program receives a checkmark, with session and attendee values and an enabled booking action. |

```text
3c655ec0e58bd81b481ce2c33009e847baa414840e40a7d6859db668494b3c04  05-figma-booking-initial.png
dab89e9cf3e2542f099ac214908ed0b5d5b7cb0ab1835e6c8305b6f41f9bf688  06-figma-booking-selected.png
```

Their combined size is 157,181 bytes. Figma reports a natural width of 1320 pixels and returns a 1321-pixel PNG because of its rendered bounds; the presentation uses the actual PNG dimensions. The source's October 2026 date, program names, selected session, and attendee value are preserved as historical design-state evidence. They are not current availability claims and were not created for this presentation. The booking chapter now switches between these two originals and the existing program-catalog capture while preserving the nine-chapter narrative based on the current root script.
