# Portfolio repository research

Research snapshot: 30 November 2026. This report supports the English, three-minute presentation at `/portfolio-shows`. Claims describe the work and its design intent; they do not imply measured commercial results, independent user studies, or an official commission from the referenced brands.

## Scope and source selection

The authenticated GitHub inventory contained 776 repositories owned by `hslcrb`. That is an inventory of accessible repositories, not a claim that every repository was read. The user's specific [채용연계 2026 star list](https://github.com/stars/hslcrb/lists/%EC%B1%84%EC%9A%A9%EC%97%B0%EA%B3%84-2026) contained exactly five repositories, confirmed through the authenticated list API with no remaining page:

| Repository | Reviewed HEAD | Purpose in this presentation |
| --- | --- | --- |
| [firstclass](https://github.com/hslcrb/firstclass) | `7cdb90e603dd0efbb79ed97084476666dc96052c` | Course practice, visual variations, analysis notes and a historical Sejong portal. |
| [frontend-lecture_hslcrb](https://github.com/hslcrb/frontend-lecture_hslcrb) | `677cdb626788951289ad09fe1955fba42672cccf` | FrontendLab learning platform and supporting engineering work. |
| [himedia-73days-academy-web](https://github.com/hslcrb/himedia-73days-academy-web) | `dbefd414ba117f2615a6910066526d6bac8fd729` | Early website-analysis exercises and design reasoning. |
| [hifive-himedia-sangse](https://github.com/hslcrb/hifive-himedia-sangse) | `85598d17523a47e8d12673bf3f4126a3514411df` | Hetras research, Figma archive, project book and implemented detail page. |
| [resejongnewpac-himedia](https://github.com/hslcrb/resejongnewpac-himedia) | `5335383b8266796005aa0e24cc17c599aa0a233c` | Current canonical Sejong renovation. |

There is a separate 17-repository private archive list. Its existence and membership were checked to distinguish historical material; private raw documents and repository contents are not republished here. Older presentation notes described seven repositories. That older count is not the current list membership.

Two main projects fit the three-minute core: Sejong and Hetras. They are already paired in the author's [prior presentation flow](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation-flow.md), and both have specific problem-to-decision evidence. The earlier combined script runs five minutes; the separate Hetras script runs three minutes. Neither is the duration of the new combined presentation.

## Sejong: current renovation

Use the current [domain root](https://renewsejongpac.rhee.life/) and [current source](https://github.com/hslcrb/resejongnewpac-himedia). The root was consolidated into one Next.js application on 26 November. Historical `/v5/` screens, diagrams and demos are process evidence, not screenshots of the current root.

The original 62-page Sejong analysis and its accompanying analysis document were reviewed separately as primary rationale. They distinguish visitor and rental tasks, identify competition among first-screen content, connect information to actions, and distinguish information architecture from the global navigation. These are the author's analytical judgments, not quantitative usability results. The [original IA board](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/) is a design artifact.

The following nine claims are presentation-ready paraphrases, with their evidence boundaries preserved.

| Type | Claim | Evidence |
| --- | --- | --- |
| Why 1 | Visitors arrive with different tasks: finding a performance, planning a visit, or arranging a rental. | Original analysis; current [HomePathways](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HomePathways.tsx). |
| Why 2 | A visitor still choosing a performance needs a different route from someone ready to book. | Original analysis p.46; separate detail and booking actions in [HeroSlide](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HeroSlide.tsx). |
| Why 3 | Program discovery needs practical context—date, venue and the next action—alongside the artwork. | Original analysis and current [ProgramCard](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/ProgramCard.tsx). This is a design objective, not a measured reduction in search time. |
| How 1 | Reorganize the entrance around visitor tasks and provide direct program, group-visit and rental paths. | [HomePathways](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HomePathways.tsx). |
| How 2 | Let visitors filter categories and search across titles, genres, venues and descriptions. | [Current program page](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/app/programs/page.tsx). |
| How 3 | Give each featured program readable context and distinct detail and booking actions. | [HeroSlide](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HeroSlide.tsx), [ProgramCard](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/ProgramCard.tsx). |
| What 1 | One coherent Next.js site connects programs, visits, account pages and its design system. | [README](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/README.md), [canonical-root regression](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/tests/canonical-root.test.mjs). |
| What 2 | A published catalog supplies the interface, with explicit refresh failures and static-route boundaries. | [Catalog repository](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/src/catalog/repository.ts), [CatalogProvider](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/src/catalog/CatalogProvider.tsx). |
| What 3 | The reservation experience separates simulation from live data and makes seat-hold states explicit. | [Booking contracts](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/src/booking/contracts.ts), [reservation operations](https://github.com/hslcrb/resejongnewpac-himedia/blob/main/supabase/README-catalog-reservations.md). |

Role wording supported by the artifacts: research, information architecture, interaction and visual design, and implementation of the renovation. Avoid claiming sole manual authorship of every implementation line, a production commission, or ownership of Sejong's original content.

Implementation boundaries matter. The reservation system describes temporary holds and unpaid reservations; payment approval, ticket issuance and refunds are explicitly outside its scope. Program cards offer a booking-available label only for verified future sessions. A browser refresh can update existing exported routes; publishing a new route needs a rebuild. Conversational search code should not be described as an external AI service without separate evidence.

The public [booking demonstration](https://renewsejongpac.rhee.life/booking/experience/) uses an instance-local memory gateway. Its `held` to `reserved_unpaid` transition is a demonstration and does not create a real reservation, payment or issued ticket. The current authenticated booking route uses separate server RPC calls. Test files include both current Next.js regressions and preserved legacy hash-route cases; reading those tests is not a claim that they were rerun or all pass together against the current site.

The source history also shows a meaningful change in data handling. Preserved v4 code includes explicitly fictional local booking, rental-calendar and event records. Current content modules distinguish sourced notices, publication dates, unavailable records and unpaid requests. The checked-in catalog snapshot has no published sessions, and its 15 program records have booking disabled. It must not be presented as evidence of live ticket availability. The design-system registry and generated usage module connect 66 components to product routes; that is a source-analysis result, not 66 independently tested products.

## Hetras: making scent information readable

Use the [live final detail page](https://first.sangse.rhee.life/detail) and [project book](https://first.sangse.rhee.life/project). The implementation is the final frame beneath the number **3**, Figma [`3203:594`](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594). The word `v2` inside that frame's title is a different naming system and does not identify another final screen.

The product is Mango Seed Butter Perfume Hand Cream. The first-screen fragrance is **No.17 Fig**, with **50 mL** capacity; “Mango” is not the selected fragrance name. The final visible page has seven main sections, twelve scents plus an unscented option, and selectable HTML text. Earlier eleven-section planning and hidden Figma alternatives are process evidence rather than additional live sections.

| Type | Claim | Evidence |
| --- | --- | --- |
| Why 1 | The old page introduced the store, rankings and packaging before clearly introducing the product. | [Presentation script](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation-script.md), [old first screen](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2498-191). |
| Why 2 | A first-time buyer cannot smell the product through a screen and needs useful scent and usage cues. | [Research and planning](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation.md), [planning sheet](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2444-2). This is a design premise, not a reported interview result. |
| Why 3 | The old Fig card already contained top, middle and base notes, but small text and a shared layout made them difficult to notice. | [Before/after evidence](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation.md), [old card](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2503-201). |
| How 1 | Put the tube, No.17 Fig and 50 mL at the entrance while retaining the established cream-and-brown character. | [Final hero](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-595), [implemented HTML](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/public/detail.html). |
| How 2 | Give Fig a full section with a left-to-right sequence from first impression through middle notes to the dry-down. | [Final scent section](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-610). Coconut, lily of the valley and wood are representative cues, not the complete ingredient or note lists. |
| How 3 | Explain application in three actions, group scents into families, and provide a direct unscented entry. | [Live usage](https://first.sangse.rhee.life/detail#how-to), [scent index](https://first.sangse.rhee.life/detail#fragrances), [unscented](https://first.sangse.rhee.life/detail#unscented). |
| What 1 | A responsive detail page translates the final Figma composition into real text, images and native document structure. | [HTML](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/public/detail.html), [CSS](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/public/css/detail.css). |
| What 2 | A readable product journey connects introduction, scent, use, comparison, size, gifting and product information. | [Final page](https://first.sangse.rhee.life/detail), [implementation record](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/devlog/2026-11-24-curated-project-book.md). |
| What 3 | A project book preserves the link from research and references through planning, wireframes and the final design. | [Project book](https://first.sangse.rhee.life/project), [source archive](https://first.sangse.rhee.life/archive), [presentation notes](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation.md). |

Role wording supported by the artifacts: product analysis, reference analysis, information hierarchy, wireframes, visual design and frontend implementation. This is a redesign study, not a claim of employment by Hetras or an official brand commission. No conversion lift, sales growth, usability-study sample or customer adoption metric is established by the reviewed sources.

## Supporting work and authorship distinctions

`firstclass` contains repeated brand-interface exercises and multiple style variations. Its 593 extracted text paths resolve to only 97 distinct Git blobs, so those paths must not be represented as hundreds of separate original products. Its portal document is historical and links to an earlier Sejong repository.

`frontend-lecture_hslcrb` documents FrontendLab: a React/Vite frontend, a Cloudflare Worker API, D1 content and quiz storage, teacher editing and role checks. Its README states that 44 original lesson pages were migrated into lesson records, with 19 quiz sets and 243 questions. It also attributes the original course to `JJinMangGo/frontend-lecture`; operating and extending a platform does not transfer authorship of the teacher's course. The repository itself reserves full Google-account and teacher-review validation, so deployment is not proof of classroom adoption.

`himedia-73days-academy-web` preserves concrete analysis of Studio Kyle and Namyang: intended audience, image and color choices, content sequence and the route toward contact or product interest. It also includes a teacher-provided worksheet, which should be distinguished from the author's completed analysis.

## Coverage and limits

Every current tracked path in the exact five-repository list was inventoried, and all 1,187 files classified as text/code were fully extracted into ignored research storage. This includes three frontend configuration files corrected from the initial unclassified inventory. Exact duplicates were mapped, leaving 690 distinct text blobs. Structural indexes record headings, exports, test names and file groups. Extraction and structural indexing are not equivalent to complete semantic reading.

| Repository | Tracked paths | Extracted text/code paths | Distinct text blobs | Commit messages and changed-path records |
| --- | ---: | ---: | ---: | ---: |
| firstclass | 2,585 | 593 | 97 | 202 |
| frontend-lecture_hslcrb | 139 | 102 | 101 | 339 |
| himedia-73days-academy-web | 6 | 4 | 4 | 25 |
| hifive-himedia-sangse | 450 | 31 | 31 | 15 |
| resejongnewpac-himedia | 8,401 | 457 | 457 | 520 |
| Total | 11,581 | 1,187 | 690 | 1,101 |

The remaining 10,394 tracked paths comprise 7,874 vendor/generated files, 2,032 vectors, 387 binaries and 101 empty `.gitkeep` placeholders. Sejong alone accounts for 7,872 vendor/generated files. Binary and vector inventory does not imply that every image was visually inspected; generated bundles, lockfiles and third-party assets were not independently read as authored application source.

All 97 unique `firstclass` text blobs were reviewed through 31 full-source reads, 65 complete delta reviews against covered bases, and one complete template factorization. Its 496 exact duplicates inherit that coverage. All 101 unique frontend text blobs were reviewed through 95 full-source reads and six complete CSS delta reviews; one duplicate inherits coverage. All four text files in the analysis-exercise repository were read fully. These methods are not hundreds of independent full-file reads.

Hetras received 25 full-source reads and five complete HTML reads with only decorative SVG path geometry and asset hashes normalized out. Its generated Figma catalog received complete reading of the deduplicated node-text corpus across all 11 pages and 94 top-level nodes. Reviewer handoffs were checked with overlapping reads. Raw geometry and repeated layers were inventoried rather than independently interpreted as new text. This separates current final content from archived concepts, promotional copy and research hypotheses.

Sejong has 454 complete source-text reads, including the current application, preserved v4 references, styles, tests, migrations, configuration and documentation. Three bulk generated data files received exhaustive record and statement-template analysis rather than independent raw-text reading: the catalog snapshot and two SQL seeds. Every JSON record and SQL line was parsed without execution. The review covered the complete record identities and schemas, all normalized SQL statement templates, and all 188 scalar strings absent from the other source text. Across those three files, 20,326 scalar instances contained 3,273 distinct strings; 3,085 also appeared in the fully read source corpus. That comparison establishes text overlap, not live database state or proof that every generated record equals current source. Generated token CSS and component-usage metadata were read fully but remain generated derivatives.

The 690 distinct text blobs now have complete coverage under the following methods; no classified HEAD text/code path remains pending. The 497 exact duplicate paths inherit their corresponding blob's coverage.

| Method | Distinct blobs |
| --- | ---: |
| Complete source-text reading | 609 |
| Complete normalized HTML reading | 5 |
| Complete delta review against covered bases | 71 |
| Complete template factorization | 1 |
| Complete deduplicated Figma node-text reading | 1 |
| Generated-record and statement-template analysis | 3 |
| Total | 690 |

All 1,101 commit messages, including their bodies, were read across the fetched repository histories. Changed-path records were indexed separately. This includes upstream and merged history and is not a count of commits authored by Rhee. Messages establish chronology and recorded decisions, not independent proof of their test or deployment claims. Every historical version of every blob and every historical diff was not read. The repository applications and their test suites were not executed for this research; the new Iris presentation has separate build and browser verification.

Per-file methods, hashes, duplicate mappings and reviewer provenance are maintained in ignored research ledgers. The label “eclass” did not resolve to an exact repository or file path in the current five-repository list or the inspected main-portfolio tree. Authenticated code search also returned unrelated identifier matches, so it is not treated as evidence of a separate portfolio project.

Raw private materials, temporary research clones, credential-bearing files and unrelated working folders are excluded from publication.
