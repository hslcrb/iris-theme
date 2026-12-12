# Third portfolio source evidence

Prepared on 1 December 2026, Asia/Seoul. This record supports the Sejong and Hetras case studies and the owner's portrait. It distinguishes original case evidence from teaching references and separates planning intent from implemented or measured results.

## Published asset inventory

| Public path | Dimensions | Bytes | Source and transformation |
| --- | --- | ---: | --- |
| `/third-portfolio/sejong/user-journeys.webp` | 2400 × 1350 | 80,504 | Original Sejong analysis PDF, page 43, rendered at 2.5× and converted to WebP. |
| `/third-portfolio/sejong/information-architecture.webp` | 3200 × 1008 | 165,018 | Exact SVG embedded on PPTX slide 44, rasterized without changing its labels or relationships. |
| `/third-portfolio/hetras/01-product.webp` | 860 × 1300 | 116,402 | Exact copy of existing Figma node `3203:595` export. |
| `/third-portfolio/hetras/02-scent-notes.webp` | 860 × 660 | 12,374 | Exact copy of existing Figma node `3203:610` export. |
| `/third-portfolio/hetras/03-use.webp` | 860 × 1087 | 67,832 | Exact copy of existing Figma node `3203:668` export. |
| `/third-portfolio/profile/rhee-hose.webp` | 413 × 531 | 46,972 | The exact requested portrait converted to WebP, without retouching or upscaling. |

The six published images total 489,102 bytes. Ordered asset manifests, bilingual captions, alt text and checksums are in the [Hetras README](../public/third-portfolio/hetras/README.md) and [Sejong README](../public/third-portfolio/sejong/README.md). The existing images under `public/images/portfolio/` are preserved.

## Sejong: source document and supported decisions

The source is the owner's `세종문화회관_분석-www.sejongpac.or.kr-한봄고등학교-이호세.pptx`. The requested private source was acquired read-only and verified against Git blob SHA `166eaa0ca82cee4c1ad49c13da533774279985a4`. Its companion, same-basename PDF was verified against `1c60c5ae3402ae1e5a4b9623359b36a7131be68f`. The raw files and private retrieval URLs are not published.

All 62 slides were read, including visual review of the diagrams and screen concepts. Slide order was checked against the PPTX relationships. There are no substantive speaker-note bodies. The PPTX creator metadata identifies 이호세; creation and modification metadata are 25 August and 23 September 2026 respectively. These metadata values do not independently establish the dates of the entire project.

| Source pages | Supported statement | Boundary |
| --- | --- | --- |
| 5–7 | General spectators, group organizers and venue-rental organizers have different responsibilities; site user, applicant and attendee are not always the same person. | A planning distinction, not a demographic or user-study result. |
| 22–24 | Different purposes and equal visual emphasis can obscure the next action. The critique concerns hierarchy and purpose. | Do not state that measured conversion or task time improved. |
| 34–38 | Reference analysis leads to clearer information groups, a focal hero, separate comparison and distinct user routes. GNB is treated as part of the overall IA. | Reference principles do not establish authorship of the reference sites. |
| 43 | Spectator and rental routes are separate, with common information accessible independently. | The journey is a proposed structure, not a completed feature checklist. |
| 44 and 48 | Five main groups organize Program, Rental, Visit guide, News and benefits, and institutional information. | The image is the actual slide-embedded IA, not the separately archived SVG. |
| 46–47 | Six homepage roles connect content to a next action. Quick booking serves people ready to attend; programme exploration serves people still choosing. | The proposals must be compared with current code before making implementation claims. |

The standalone journey SVG clips peripheral labels in independent rendering, so the faithful original PDF page was selected. The published IA comes from `ppt/media/image37.svg` on slide 44; the separately archived SVG is not substituted for it. The final exported images were visually checked for intact text and relationships.

Slide 49 includes two screen concepts, but their production method and individual authorship are not unambiguously documented. They are not published as current screenshots or verified Figma wireframes. Later slides contain interaction references such as WebGL and Liquid Glass; those references alone do not prove implementation or proficiency. Slide 39 includes an IA-assistance prompt, which supports describing the planning workflow as AI-assisted rather than claiming an entirely unaided process.

Useful public destinations:

- [Sejong source repository](https://github.com/hslcrb/resejongnewpac-himedia)
- [Sejong project root](https://renewsejongpac.rhee.life/)
- [Supplied Sejong FigJam board](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/)

The historical `/v5/` link in older presentation material should not be substituted for the current root. The project is an educational redesign; the source does not establish an official institutional commission. The journey and IA do not prove real ticket issuance or payment processing.

## Hetras: actual case evidence in reading order

The source Figma file is [01BomXur70DtiulVWCT0mE](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/). The three selected images were originally exported directly from Figma during the source review recorded on 30 November 2026. They were visually re-inspected for this task and copied byte-for-byte into the ordered case-study folder. No new Figma export or live-site revalidation is claimed for these copies.

| Order | Actual project evidence | Why it belongs in this sequence |
| --- | --- | --- |
| 1 | [Product hero, node 3203:595](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-595) | Establish the product, 50 mL size and representative No.17 fig scent. |
| 2 | [Scent notes, node 3203:610](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-610) | Explain the first, middle and base-note progression in an individual, legible section. |
| 3 | [Usage, node 3203:668](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-668) | Connect an application scene to the three practical actions. |

The [full final design frame, node 3203:594](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594), supplies the surrounding context. These three files are complete selected sections, not a reconstruction of the whole page. The source cream and brown palette and Korean image text remain intact inside the portfolio's dark surrounding interface.

The existing source review also records these exact comparison and explanation references:

| Node | Role |
| --- | --- |
| [2498:191](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2498-191) | Older store-first opening. |
| [2503:201](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2503-201) | Older paired scent cards that already contained first, middle and base notes. |
| [3262:27](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3262-27) | Product-first and retained brand-colour explanation. |
| [3263:42](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3263-42) | Scent-information hierarchy explanation. |
| [3263:21](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3263-21) | Section plan and the three-step usage sequence. |

The source supports a change in hierarchy and visibility. It does not support a claim that scent notes were first invented during the redesign, that the product smells of mango, or that sales or measured usability increased. Mango seed butter belongs to the product name/ingredient description; fig is the selected representative scent. The tube in the application photograph reads Flower Park, so the usage image should not be described as a No.17-specific product photograph.

Useful public destinations:

- [Hetras repository](https://github.com/hslcrb/hifive-himedia-sangse)
- [Hetras detail page](https://first.sangse.rhee.life/detail)
- [Projectbook](https://first.sangse.rhee.life/project)
- [Archive](https://first.sangse.rhee.life/archive)

The prior implementation review identifies native HTML, CSS and JavaScript for this project. Do not infer a Next.js implementation from the stack used by the surrounding IRIS portfolio. The fuller historical record is in [portfolio-figma-research.md](portfolio-figma-research.md).

## Project reasoning and teaching references

The supplied teaching/reference nodes help organize the explanation. They are not substitutes for the owner's actual artifacts. Two same-named Figma copies must be distinguished by their file keys: the retained Hetras exports and their `3203` nodes belong to `01BomXur70DtiulVWCT0mE`, while the supplied teaching references below belong to `i1fKtaHkoXQwtaNsCxhgBm`. A node number alone does not identify the correct file. The teacher file was read directly during this task; its references must not be rewritten to the other copy merely because the visible document names match.

| Reference | Intended use | Not evidence of |
| --- | --- | --- |
| [Teacher example, node 2330:66](https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2330-66) | Case-study structure and the order of explanation. | The owner's Hetras product, artwork, authorship or results. |
| [Hose's Sejong reasoning, node 2697:724](https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2697-724) | The actual `이호세-세종문화회관` frame connecting this project's problem, references, structure and design decisions. | Current implementation completeness or measured improvement. |

Actual Sejong evidence is the owner's selected analysis document pages and repository-verified project behavior. Actual Hetras image evidence is the explicit `3203` project-node sequence above. Do not copy an unrelated product from the teacher's template into the case study or describe a teaching example as the owner's completed project.

## Portrait provenance

The integrated profile's school and department wording also uses the preserved contributor's [education source record](research/2026-12-01-portfolio-source-evidence.md#identity-and-education). That record explicitly transcribes Hanbom High School and 빅데이터정보과 from a named school-record file and identifies its Git blob. The English department name is a translation, not a claimed official English title. This is inherited research evidence; the integrating session did not independently retrieve that private record, and did not retry its rejected resume-origin read. No graduation date, current enrollment status or unrelated personal fields are added.

The owner explicitly requested `2026-1_KakaoTalk_20260522_171942204.png`. The source Git blob SHA is `5e519445b5ed1c0eb6573238b7d3861f2b7a3804`. The acquired source matched the requested image exactly and measured 413 × 531 pixels. The public WebP retains those dimensions and was produced without retouching or upscaling; it has SHA-256 `6a15bf8def2bcdc17b892cc68bcd164c5b92987dbd4ce130247cff8b49ffae18`.

Suggested alt text: “Portrait of Rhee Hose” in English and “이호세 프로필 사진” in Korean. The photograph is not evidence for additional personal facts such as current grade, graduation date or qualifications. No private contact fields or certificate numbers are included in these assets.

## Verification performed for this asset integration

The six images decode successfully at the dimensions listed above. Each published file's SHA-256 matches its prepared source or existing Figma export. The Hetras original files remain unchanged, and the new numbered sequence preserves their complete image boundaries. Source captions and alt descriptions were written against the inspected images. No original PPTX, PDF, school document, private workspace link or retrieval token was copied into the public project folders.

These are source and asset checks. Responsive display, interaction behavior, production export, public deployment and live route checks belong to the parent implementation task and are not claimed by this asset record.
