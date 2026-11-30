# Portfolio Shows — development record

## 30 November 2026 — brief and source investigation

IRIS is now an additional stage name for Rhee. The new `/portfolio-shows/` route is an English presentation of selected portfolio work, with a total running time of 180 seconds. The current Sejong Center renewal is mandatory. The user clarified that “채용연계 2026” is a GitHub star list and delegated project selection and implementation decisions.

Research began with the exact star list, rather than treating all repositories as completed portfolio work. Its public entries are `firstclass`, `frontend-lecture_hslcrb`, `hifive-himedia-sangse`, `himedia-73days-academy-web`, and `resejongnewpac-himedia`. Related private lists are being checked. Repository coverage, Figma evidence, and personal-source research are recorded separately. Unread or inaccessible material must remain explicitly identified.

The existing Next.js export, monochrome typography, GSAP, automatic appearance, and persistent deep mode are the baseline. The main page remains a portal; the new route uses actual fullPage.js section locking and a separate cue controller. Left/right inputs reveal or reverse one argument before moving to the next section. A timed run must total exactly 180 seconds; manual presentation remains available.

Real project screenshots are required. Generated art cannot stand in for evidence of a product. Claims must distinguish implemented behavior, a design proposal, and a measured result. Private source documents and correspondence stay outside the published repository; only necessary, verified portfolio facts and approved project imagery enter the presentation.

The user requested direct execution, so design and implementation decisions are documented without another approval gate. A reviewer will check the final implementation and evidence.

## 30 November 2026 — presentation structure and interaction

The existing project presentation establishes Sejong Center and Hetras as the two major cases. The new show uses eight scenes: introduction 12s, Sejong WHY/HOW/WHAT 30s each, Hetras WHY/HOW/WHAT 22s each, and closing 12s. This totals 180s. Each project has nine arguments. Current Sejong screenshots are separated from historical Figma `/v5` material.

The original 62-page Sejong analysis and a 10-page Studio Kyle analysis were recovered and read. Their observations are design judgments, not measured conversion evidence. The speech and reading edition preserve that distinction. Hetras' eleven-section plan is a process artifact; it is not described as eleven live sections.

Installed fullPage.js 4.0.41 after verifying its current API and open-source terms. GPLv3 licensing and attribution are recorded with the public source. A pure timing model has boundary, reverse-navigation, invalid-data, and 180-second tests. The client controller owns cue input, section transitions, timed playback, pause/resume, hidden-tab handling, and reduced motion. Keyboard and touch controls remain separate from native links and focused controls.

Figma exported actual Hetras evidence. The Computer Use service and Chrome browser connection timed out; local Chrome automation captured the current Sejong and Hetras implementations. Original Korean screenshots are preserved as evidence while all presentation copy and narration are English.

## 30 November 2026 — review and verification

The final script contains 384 words, about 128 words per minute. Sejong's third WHAT argument now names the implemented sample booking states: seat holds and unpaid reservations. The speech explicitly calls this a demonstration without real ticket issuance. Hetras' eleven sections are consistently described as a plan, rather than the live page's section count.

Chrome interaction checks passed for all eight scenes, 18 claims, forward/reverse cue order, wheel bursts, touch swipes, focused controls, restart during a section transition, route teardown/remount, reduced motion, and the persisted mobile deep-mode gesture. A 320 × 640 reading pane follows the newly revealed claim without moving the outer page. Desktop and mobile screenshots were captured and reviewed.

A real, uninterrupted animation-frame run finished at 180006.3ms: the scheduled 180000ms plus 6.3ms of frame/render delay. All 30 scene/cue states were observed, with logical and physical sections synchronized and playback stopped at 0:00. The native hidden-tab check was inconclusive because headless Chrome kept its visibility state visible; the visibility listener is implemented but is not claimed as a successful native test.

Review caught a Windows Next.js static-export issue: nested route segments were emitted with directory separators although the router requests dotted filenames. The postbuild normalizer adds the expected filenames, preserves original payloads, and rejects conflicting content. The regression fixture and a fresh Chrome route round-trip passed; the final browser run reported no page errors or failed requests. Upstream issue: https://github.com/vercel/next.js/issues/92339.

fullPage.js is served as its unmodified pinned distribution with its license comments, attribution, and GPL text. The presentation timing and exported filename behavior have six automated tests. Lint, type checking, and the production build passed. Source review remains separate from runtime verification of the projects being presented; reading their tests does not mean those tests were executed.

## 30 November 2026 — publication

Application commit `e4b5b8ffa1ce52927e292ab0786bcc409f31d2c7` was pushed to the public `hslcrb/iris-theme` repository and published to Cloudflare deployment `3df2b26dcc8c407788388b2d1c331bcb`. The frozen export contains 84 files and 4,698,212 bytes. The full browser interaction suite passed again on `https://iristheme.rhee.life/portfolio-shows/`, and final desktop/mobile screenshots were captured there. Both public origins served the pages and nested route payloads correctly; 39 checked assets per origin matched local hashes.

Returning from the show restores the main portal's document scrolling. The existing automatic appearance and persistent deep mode remain available, including the logo gesture. The transcript contains the complete English narration, all 18 arguments, and their evidence. Later documentation commits do not change the deployed application.

## 30 November 2026 — source review closeout

The exact five-repository star list contains 11,581 tracked paths. Its 1,187 current text/code paths resolve to 690 distinct blobs, all accounted for in the review ledgers. Methods distinguish full source reads, complete deltas against reviewed bases, exact duplicate inheritance, and generated-record structure and source lineage. Sejong accounts for 454 complete source reads and three generated-record reviews. Hetras' generated Figma catalogue was parsed and its deduplicated text read in full, alongside the authored project files.

All 1,101 commit messages were also read, with changed paths indexed separately. Upstream and merged history is not attributed wholesale to Rhee. The final claims remain grounded in the original Sejong rationale, current source, Figma frames and live screenshots. Earlier plans and retained implementations are labelled as historical. Repository inventory does not mean every binary image was visually inspected or every past file version reread. The precise scope and counts are in `docs/portfolio-repository-research.md`; raw research stays outside the public repository.
