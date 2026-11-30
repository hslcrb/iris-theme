# Portfolio show — Figma and screen evidence

Research date: 2026-11-30, Asia/Seoul. This record supports the three-minute English portfolio presentation. Original Korean UI remains unchanged inside source screenshots; captions and narration should be English. No screenshots have been translated, generated, or reconstructed.

## Confirmed source and scope

- [Figma presentation, version 2](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3245-723): 13 existing 1920 × 1080 slides. The two presented projects are Sejong Center and Hetras Mango Seed Butter Perfume Hand Cream.
- The file also contains Cover, Research, Moodboard, Wireframe, Design, Export, Assets, an older research archive, and earlier presentation pages. This is evidence of the available structure, not a claim that every layer in every archive was reviewed.
- Read-only inspection covered the presentation frames, their visible text and speaker notes, current Hetras hero/notes/scents/use frames, and older comparison frames. The Figma file was not modified.
- [Current Sejong repository](https://github.com/hslcrb/resejongnewpac-himedia) describes a single root application. The [current live root](https://renewsejongpac.rhee.life/) returned HTTP 200 without redirect. Its title identifies performances, exhibitions and education.
- [Current Hetras detail](https://first.sangse.rhee.life/detail) returned HTTP 200 at the same path. Its content matches the current Figma product-first hero, scent timeline, three-step use section, and scent catalogue.

## Important version distinction

The existing Figma presentation's closing slide, node `3266:186`, still links to `https://renewsejongpac.rhee.life/v5/`. Its embedded Sejong screenshots, nodes `3265:147` and `3265:149`, are historical evidence. They are saved only under `.lemonade/portfolio-research/` and must not be represented as screenshots of the current root deployment.

## Sejong: source-grounded story

The existing Figma slides describe a site for finding performances, exhibitions and classes, preparing a visit, and keeping a viewing record. The home highlights a performance and booking entry; the programme list provides categories and search. Source: [overview frame](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3266-146), [key screens frame](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3266-155).

The current repository and rendered root extend that journey through programmes, visits, account functions, and an administration/design-system surface. The root's observed content includes featured performances, details/booking actions, ticket-opening times, and a calendar. These are verified information architecture and UI facts; they do not establish that live payment, authenticated booking, or every backend integration was exercised.

Suggested English narration, framed as design intent rather than measured research results:

> I wanted visitors to move from discovering an event to preparing for it. The homepage establishes the programme, the catalogue helps narrow the choice, and the visit information supports the next step.

Do not claim quantified conversion improvements, user-testing outcomes, client commissioning, or official affiliation without additional evidence. The repository describes an educational renewal project.

## Hetras: verified design decisions

1. **Product before store.** The earlier opening emphasised an offline store. The redesign puts the tube, product name, 50 mL size, and representative No.17 fig scent in the first screen. Mango seed butter is the product ingredient/name; the selected scent is fig. These must not be conflated.
2. **Preserve brand cues.** Existing cream and brown are retained. The planning questions were what the scent would be like and how the cream would feel. Source: frame `3262:27` and speaker note `3262:41`.
3. **Connect scent names to a scene.** The reference analysis compares a numbered scent list with an individual peach image. Hetras applies that sequence through Hotel Wood imagery followed by scent notes. Source: frame `3263:2` and note `3263:20`.
4. **Expose existing information.** The older paired fig/santal cards already contained first, middle and base notes in small text. The redesign gives No.17 its own screen and reads the same progression from left to right. Source: frame `3263:42`, note `3263:56`, current node `3203:610`, older node `2503:201`.
5. **One step per unit.** The section plan's take → spread → massage sequence became three wireframe cells. The final design uses one large application photo with the same three steps below. Source: frame `3263:21`, note `3263:41`, current node `3203:668`.

Suggested English narration:

> You cannot smell a product through a screen. I brought the product, size and representative scent forward, then made the existing scent notes easier to scan. The change was in the hierarchy, not in adding more claims.

The source presentation's own lesson is that existing information should become visible before more explanation is added. Do not invent sales increases or usability-study statistics.

## Exported Figma evidence

All Figma assets were exported directly with the Figma screenshot tool. PNG originals remain in `.lemonade/portfolio-research/`; WebP files are format conversions only.

| Public file | Exact Figma node | Meaning |
| --- | --- | --- |
| `public/images/portfolio/figma-hetras-hero.webp` | `3203:595` | Current product-first hero, 860 × 1300 |
| `public/images/portfolio/figma-hetras-notes.webp` | `3203:610` | Current three-stage No.17 scent timeline, 860 × 660 |
| `public/images/portfolio/figma-hetras-usage.webp` | `3203:668` | Current application image and three steps, 860 × 1087 |
| `public/images/portfolio/figma-hetras-before.webp` | `2498:191` | Older store-first opening, 800 × 1787 |
| `public/images/portfolio/figma-hetras-before-cards.webp` | `2503:201` | Older paired scent cards, 800 × 1600 |
| `public/images/portfolio/figma-hetras-scents-full.webp` | `3203:775` | Current full scent catalogue, 860 × 5702 |

The smaller `figma-hetras-scents.webp` is a review preview, not a full-resolution evidence image. Prefer the full file or the individual note/hero frames for a legible presentation.

## Live Chrome screenshot evidence

The following files were captured from the live public sites in headless Google Chrome on 2026-11-30. Each returned HTTP 200 without changing the requested URL. All six were visually inspected: no loading overlay, browser error, or missing primary image was present. Only screenshot stabilisation (`animations: disabled`) and WebP format conversion were used; the UI and text were not altered.

| Public file | Viewport | Source |
| --- | --- | --- |
| `public/images/portfolio/sejong-home.webp` | 1440 × 1000 | `https://renewsejongpac.rhee.life/` — current root; exhibition slide selected by the live rotating carousel |
| `public/images/portfolio/sejong-home-ilmu.webp` | 1440 × 1000 | `https://renewsejongpac.rhee.life/` — current root; the existing carousel was selected through its live UI to show Seoul Metropolitan Dance Theatre’s Ilmu, slide 1 of 3. This is the Sejong WHY scene’s main image; original capture: `.lemonade/portfolio-research/figma-sejong-home-ilmu-live.png`. |
| `public/images/portfolio/sejong-programs.webp` | 1440 × 1000 | `https://renewsejongpac.rhee.life/programs/` — categories, programme search and catalogue |
| `public/images/portfolio/sejong-visit.webp` | 1440 × 1000 | `https://renewsejongpac.rhee.life/visit/` — practical arrival, access and visit information |
| `public/images/portfolio/hetras-desktop.webp` | 1440 × 1000 | `https://first.sangse.rhee.life/detail` — desktop product-first page |
| `public/images/portfolio/hetras-mobile.webp` | 430 × 932 | `https://first.sangse.rhee.life/detail` — mobile hero and beginning of scent notes |

The current Sejong programme screenshot repeats an auditorium image across the visible catalogue cards. This is the actual rendered result and should not be described as a set of individually designed programme posters. The live site's footer still includes an all-versions comparison link despite the repository README describing a root-only app. The current route was verified; equivalence to a particular Git commit was not established by these captures.

Raw screenshot PNGs and response/text records are in `.lemonade/portfolio-research/figma-*-live.png` and `figma-live-captures.json`. Source Korean UI and timestamps remain visible as genuine evidence. All presentation captions and narrative can remain English.

## Tool and art capability audit

Figma account access was confirmed, including the Sejong team. General file listing is not exposed in the connector. Native Windows Figma launch and CUA calls timed out; a supplied, verified file URL enabled normal connector inspection. No native UI edits occurred.

Magnific is connected on its Free plan and reported 18 free image generations remaining during this research. It can make/edit still images and SVG; video generation and Move motion graphics require a paid plan. Higgsfield exposes image, editing, GIF and SVG capability through its image model catalogue, but no free generation grants were available. No paid generation, image edit, or art-generation job was started for this presentation. Real project evidence is the appropriate material here.

Full read-only source metadata and rationale are recorded in `.lemonade/portfolio-research/figma-source-evidence.json`. That local research file is not a public asset.
