# Third Portfolio source evidence

Research date: 1 December 2026, Asia/Seoul. This note records the source and asset work for the resumed Third Portfolio completion. It supplements the canonical development journal; it is an evidence ledger rather than a replacement narrative. Other linked repositories were read only. All deliverable changes in this task remain inside `hslcrb/iris-theme`.

## Scope and evidence standard

The owner asked for a project-first portfolio centered on the hiring-linked 2026 work, with a portrait, education, qualifications, authentic project detail images, and an explanation of design choices. The owner also supplied a Sejong analysis deck, two new Figma references and an existing Hetras site. The asset work therefore begins with the material already authored and reviewed, rather than manufacturing new projects or using generic portfolio mockups.

Before extraction, the complete `docs/portfolio-development-log.md` was read, including the previous stop checkpoint and commit ledger. The repository's agent instructions and existing personal, repository and Figma research records were also read. Those records establish a dated baseline. They do not turn a previous live-site capture into a fresh visit, nor do they imply that every current external link was rechecked by this asset worker.

The Presentations skill was consulted for the deck work. The PPTX was read as a ZIP package with XML; text was extracted from all 62 slides in presentation order. The corresponding PDF was read in full as a second representation. Pages 43, 44, 49 and 50 were rendered and visually inspected because they contain the relevant diagrams, historical concept screens and wireframe explanation. This is complete textual coverage of the deck and selective visual coverage, not a claim to have visually reviewed every one of its 62 rendered pages.

## Identity and education

The owner's requested portrait was retrieved from `hslcrb/my_FormsandResumes`, path `증명사진(프로필사진)/2026-1_KakaoTalk_20260522_171942204.png`. The fetched PNG is 413 × 531 with an alpha-capable RGBA format. Its content is a school portrait on a white background. The exact downloaded bytes have Git blob `5e519445b5ed1c0eb6573238b7d3861f2b7a3804`.

The public copy is [rhee-hose.png](../../public/third-portfolio/profile/rhee-hose.png). The portrait was not generated, retouched, recolored or background-replaced. A dark portfolio can frame the real photograph without pretending that its original background was dark. Permission to use this particular photograph follows from the owner's explicit request. Its provenance is also recorded beside the asset in [profile/SOURCES.md](../../public/third-portfolio/profile/SOURCES.md).

The relevant education rows in the same owner's structured school record confirm **한봄고등학교** and **빅데이터정보과**. The department is consistent across the recorded first, second and third school years. The source was `학교생활기록부_이호세.md`, Git blob `fc6bbef6a77bf691d516353e14b33e1249dd6939`. Only the education fields needed for the requested profile were retained as facts. The raw record, address, identification details, contact fields, attendance and unrelated private content were not copied into the repository.

Recommended English display wording is **Hanbom High School · Big Data Information Department**. This is a straightforward translation for the portfolio, not a claim that the school has published that exact official English department name. The Korean locale should retain **한봄고등학교 · 빅데이터정보과**. Neither the filename nor an inferred timeline is sufficient to add a graduation claim; this research does not establish a graduation date or current enrollment status beyond the reviewed record.

## Qualifications supplied by the owner

The owner's attached image is the source for the four qualification entries below. The values were transcribed as shown. The issuer names are part of that supplied evidence; this work did not make independent issuer-registry inquiries.

| Date shown | Original qualification | Grade shown | Issuer shown |
| --- | --- | --- | --- |
| 2026.07 | 정보기기운용기능사 | None shown | 한국산업인력공단 |
| 2024.08 | 정보기술자격(ITQ) 한글파워포인트(한쇼) | B등급 | 한국생산성본부 |
| 2024.08 | 정보기술자격(ITQ) 한글엑셀(한셀) | C등급 | 한국생산성본부 |
| 2024.06 | 정보기술자격(ITQ) 아래한글 | A등급 | 한국생산성본부 |

The interface may give the most recent qualification first, followed by the two August entries in the supplied order and then June. English labels should remain descriptive, preserve the ITQ level letters, and offer the original Korean name. Do not convert a C or B grade into an invented proficiency percentage, omit the grade to imply a different level, or introduce a certificate identifier not present in the supplied image.

## Hiring-linked 2026 project hierarchy

The existing [repository research](../portfolio-repository-research.md) records the authenticated 30 November inventory of the owner's **채용연계 2026** GitHub star list. That list contained five repositories at that snapshot. This task reused that documented source coverage rather than claiming a new exhaustive GitHub inventory.

| Repository | Portfolio role supported by the record |
| --- | --- |
| [resejongnewpac-himedia](https://github.com/hslcrb/resejongnewpac-himedia) | Main Sejong Center renewal case study |
| [hifive-himedia-sangse](https://github.com/hslcrb/hifive-himedia-sangse) | Main Hetras product-detail case study |
| [frontend-lecture_hslcrb](https://github.com/hslcrb/frontend-lecture_hslcrb) | Supporting FrontendLab implementation and learning platform work |
| [firstclass](https://github.com/hslcrb/firstclass) | Supporting interface practice and process archive |
| [himedia-73days-academy-web](https://github.com/hslcrb/himedia-73days-academy-web) | Supporting website analysis and early design reasoning |

Sejong and Hetras already appear together in the author's prior presentation flow. Both have identifiable problems, decisions, design artifacts and implemented interfaces, so they deserve the first two large project positions. A broad GitHub archive can follow without displacing the work most relevant to the hiring-linked brief. Repository counts do not establish a count of independent finished products.

Use [the Sejong root](https://renewsejongpac.rhee.life/) for the current renewal destination. Historical `/v5/` links in old presentation slides are process history. For Hetras, use [the implemented detail page](https://first.sangse.rhee.life/detail) and [the project book](https://first.sangse.rhee.life/project). The current project names and final-frame details below come from the repository's prior source audit and the newly read deck. Browser interaction with these destinations is a separate implementation-verification task owned by the main worker.

## Sejong deck retrieval and integrity

The owner supplied the analysis at repository `hslcrb/himedia-73days-academy-web_rheehose-allclassfile-private_last`, in directory `웹콘텐츠 실무양성(웹서비스 기획 디자인-퍼블리싱)_이호세/Renewal Project/`.

| Source file | Verified Git blob | Size | Coverage |
| --- | --- | --- | --- |
| `세종문화회관_분석-www.sejongpac.or.kr-한봄고등학교-이호세.pptx` | `166eaa0ca82cee4c1ad49c13da533774279985a4` | 45,026,421 bytes | All 62 slides' text; media inventory; selected visual extraction |
| Matching PDF in the same archive | `1c60c5ae3402ae1e5a4b9623359b36a7131be68f` | 3,993,894 bytes | All 62 pages' text; rendered pages 43, 44, 49 and 50 |

The authenticated GitHub connector could list the files and return their actual download locations. Its ordinary large-file content operation returned no deck bytes, while its text-oriented blob operation failed to decode this binary. The binaries were then downloaded from the locations provided by that authenticated listing and checked against the Git blob hashes. This was a transport correction; it was not a claim that the initial blob call succeeded. Signed download locations were temporary working inputs and are absent from the deliverable files.

The 45 MB deck, full PDF and raw extracts remain ignored working material. They are not bundled into `public/`. The public result contains the two relevant source diagrams and existing interface screenshots. This meets the need to show the design reasoning without publishing the entire private course archive.

## What the analysis actually supports

The early analysis separates the needs of a person looking for a performance from those of an organizer hiring a venue. It questions whether several equally weighted first-screen programs make the intended focal point unclear. Later reference analysis follows how each section gives a visitor a useful next action. These are the author's reasoned observations and proposals. The deck does not establish a measured improvement in booking time, conversion, user satisfaction or sales.

The proposal can be expressed through five concrete decisions:

1. **Start with visitor intent.** Give performance discovery and venue hire different entrances because their required information and next steps differ.
2. **Give the first screen a clear focus.** A featured program can communicate its date, context and action while secondary information has its own position.
3. **Separate ready-to-book from still-exploring behavior.** A quick booking entry serves an already decided visitor; the program catalogue serves selection and comparison.
4. **Keep shared help available across both paths.** Directions, facilities, accessibility information, notices and institutional content should not become captive to one journey.
5. **Connect sections to purposeful destinations.** A content section should lead to the related programme, visit, rental or institutional area rather than function only as a decorative block.

The deck distinguishes a complete information architecture from its visible global navigation. A portfolio explanation should retain that distinction. The five top-level navigation groups are a surface into the content structure; they do not represent every page or every path.

Slide 39 also includes the author's AI prompt asking for a content inventory, groups based on user purpose, separation or consolidation of overlapping areas, and a reasoned one-to-three-level architecture. That supports a specific AI capability claim: using AI to organize and critique a constrained IA proposal. It does not support a claim that AI independently validated users, created a commercial strategy, or delivered an officially commissioned system.

## Selected Sejong diagrams and rejected alternatives

**Slide 43, two user journeys.** The visitor path runs from home to finding a performance or exhibition, checking a detail page, and booking or applying. The hire path runs from home through the hire overview, facility information, availability, procedures, and application. Shared areas remain available through navigation at any point. This is the strongest compact illustration of the different intents that motivate the redesign.

The archive's standalone visitor SVG and the diagram embedded in the deck have a viewBox that clips some peripheral lettering when rendered directly. The PDF page includes complete margins and all relevant annotations. The selected public asset is therefore a faithful full-page rendering of PDF page 43 at 2400 × 1350, encoded losslessly as WebP. No label, color or source mark was edited. Its white source page is documentary evidence; any dark interactive restatement in the portfolio should be presented as an adaptation, with this source available for inspection.

**Slide 44, revised information architecture.** The actual deck's SVG groups the proposal into programs, hire, visit information, news and benefits, and the institution. Programs include performance, exhibition, education and planned or seasonal curation. Hire includes overview, facilities, schedule, procedures, application and an always-available inquiry route. Shared visit information includes accessibility and customer support. This selected SVG comes from `ppt/media/image37.svg` inside the verified PPTX.

The archive also contains a standalone IA export, but it is an earlier variant. Its first heading is different, and sponsorship is grouped differently from the deck's revised diagram. It is not used as if it were identical to slide 44. The actual embedded revised SVG was inspected at 1800 pixels wide and retains all five columns. Its original bytes are preserved in the public copy.

**Slide 49, concept screens.** These are historical layout explorations with example content. One shows a pastel section diagram, while another uses a dark-and-yellow hero concept. Some visible sample program content and dates do not establish current live data. Neither is used as a screenshot of the current root site. They remain process context in the working archive.

**Slide 50, explanatory page.** The slide explains the relationship between navigation and the section flow and includes a video graphic. It does not supply another useful wireframe to promote as a current UI artifact, so it is excluded from the public selected sequence.

The resulting numbered folder is [public/third-portfolio/projects/sejong](../../public/third-portfolio/projects/sejong/SOURCES.md):

| Order | Asset | Dimensions or viewBox | Purpose |
| --- | --- | --- | --- |
| 01 | `01-visitor-journeys.webp` | 2400 × 1350 | Complete source journey from PDF page 43 |
| 02 | `02-information-architecture.svg` | `0 0 12201 3841.55` | Revised IA embedded in PPTX slide 44 |
| 03 | `03-home.webp` | 1440 × 1000 | Previously captured current Sejong home, Ilmu carousel item |
| 04 | `04-programs.webp` | 1440 × 1000 | Previously captured current catalogue |
| 05 | `05-visit.webp` | 1440 × 1000 | Previously captured current visitor-information route |

The last three files are byte-identical copies of existing `public/images/portfolio/` evidence captured on 30 November. They were not newly captured in this task. The original [Figma and screen evidence record](../portfolio-figma-research.md) documents their destinations and method. A current catalogue capture repeats the same auditorium image across visible cards; do not describe that image as newly designed individual programme posters.

## Ordered Hetras details

The Hetras final design is the final frame beneath grouping number 3, Figma node `3203:594`, in the previously reviewed file `01BomXur70DtiulVWCT0mE`. The frame's internal `v2` title is a separate naming system. The new instructor-reference file `i1fKtaHkoXQwtaNsCxhgBm` supplied in the current request is not the source of these older exported images; its review belongs to the separate Figma research note.

The product is **Mango Seed Butter Perfume Hand Cream**. The hero shows **No.17 Fig**, **50 mL**. Mango is not the selected fragrance name. The supported story is a change from store-first material to product-first information, followed by clearer scent notes and practical use guidance. The old design already had top, middle and base notes, so the improvement should be described as their visibility and arrangement rather than their invention.

Four existing exports were copied byte for byte into [public/third-portfolio/projects/hetras](../../public/third-portfolio/projects/hetras/SOURCES.md):

| Order | Asset | Original node | Dimensions |
| --- | --- | --- | --- |
| 01 | `01-product.webp` | `3203:595` | 860 × 1300 |
| 02 | `02-scent-notes.webp` | `3203:610` | 860 × 660 |
| 03 | `03-application.webp` | `3203:668` | 860 × 1087 |
| 04 | `04-scent-catalogue.webp` | `3203:775` | 860 × 5702 |

This is an ordered selection of evidence, not a statement that the live page has four sections. The previously reviewed final implementation has seven main sections, twelve scents and an unscented option. The long catalogue image is kept complete instead of substituting the smaller review preview. These exports retain their original Korean labels and cream-and-brown visual character; translating the surrounding portfolio does not justify silently altering a source image.

## Supported capability wording

The source review supports research, information architecture, interaction and visual design, and implementation for Sejong. Its current implementation is a Next.js application. Hetras supports product and reference analysis, information hierarchy, wireframes, visual design, and frontend implementation using real HTML text, CSS and JavaScript. Both projects have Figma artifacts. The AI prompt in the Sejong deck and the existing IRIS development record support a practical AI-assisted workflow with explicit requirements, review and verification.

These are evidence-based descriptions of work, not proficiency scores or a claim of sole manual authorship of every implementation line. Sejong and Hetras are educational renewal and redesign projects. Their branding, product photography and original artwork remain their respective owners' material. No commission, employment relationship, business result, user-study sample or adoption metric was established by this research.

## Verification and remaining limits

The portrait's bytes and both downloaded document blobs were checked using Git's blob hashing scheme. The final journey WebP has SHA-256 `6ebf72ea5bb8627cf9d73a2d6d57be8fc39ed75344b3822d3ebeadfae69a29ad`. The final IA SVG has SHA-256 `7d8f928fc5bf5fbe4f1f01a0051d1c72d0c604d1e1074e42f06a57e8d4322813` and is byte-identical to the embedded source. The selected SVG was parsed for script elements, foreign objects, event-handler attributes and external references; none were found. It is intended for image rendering, not arbitrary HTML insertion.

An initial attempt to rasterize the standalone SVGs with CairoSVG could not run because that Python module was absent. The installed Sharp renderer was used for visual inspection instead. That inspection revealed the clipping and the earlier IA variant, leading to the revised source selection above. The PDF's full-page journey avoids the observed clipped labels. These were source/rendering findings, not frontend defects or a claim that application behavior was tested by this worker.

A text-search service open of `first.sangse.rhee.life` was unavailable in this worker's environment. The already documented 30 November evidence remains labeled historical, while live interaction and integration verification are handled separately. This worker did not operate a browser, change other repositories, rewrite the source Figma files, publish the private archive, commit, push or deploy. The main implementation worker owns the final app review, journal integration and release verification.
