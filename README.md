# IRIS

A personal universe, in bloom. An English-language art portal for **Rhee Creative**, built with Next.js, React, TypeScript, and GSAP.

Black and white typography, an animated sculptural iris, scroll-controlled text wipes, a color interlude, a horizontal photographic essay, selected projects, writing, and doors to the wider personal site. The interface has no borders, shadows, emoji, or text-hover effects.

The browser's `prefers-color-scheme` setting selects the original light edition or its inverse black edition automatically, including live appearance changes. This automatic behavior works without JavaScript. There is no visible theme switch. Color photographs keep their original color and contrast.

A hidden **second black mode** is available while the page has keyboard focus: hold **Alt** and type **D E E P**, then release Alt. It is saved in local browser storage and restored before the first body paint, so it survives reloads and return visits. Repeat the shortcut to remove the saved override and return to the current browser preference; open tabs on the same origin follow the change. This deep edition uses black or charcoal for every page, section, project panel, and dialog surface. Text selection and scroll-controlled text wipes retain their contrasting black/white inversion, and browser chrome follows the mode. Type each letter separately, with no more than three seconds between letters. Text fields, composition, Ctrl/Meta/AltGraph combinations, held-key repeats, and interrupted sequences do not activate it. If the browser blocks local storage, the shortcut still works for the current page.

On touch devices, **tap the existing iris logo five times** to toggle the same saved mode at the current scroll position, without changing the URL. Start with two quick taps within 300ms; subsequent taps may be up to 700ms apart. Five more taps remove the override and restore automatic appearance. A single tap still waits 300ms, then follows the logo's destination: the beginning on the portal, or home from the journal. Further taps cancel that navigation: an incomplete two-to-four-tap burst does nothing, and extra taps after a completed gesture cannot cause a delayed jump. The longer window lasts until the burst ends or is interrupted. Mouse clicks and keyboard link activation still navigate immediately. Long presses, drags, multi-touch gestures, and interrupted sequences cancel pending touch actions. No extra control is shown; panning and pinch zoom remain available.

The initial second tap acknowledges the gesture with a brief 240ms inward pulse of the iris lettering; the link's touch area stays fixed. Reduced Motion and Pause Motion use a brief static dim instead. This acknowledgment does not change the theme: only the fifth tap does. No button, hint text, border, shadow, or hover effect is added.

## Portfolio Shows

The three-minute English presentation is at `/portfolio-shows/`, with its complete script and evidence at `/portfolio-shows/transcript/`. It covers the current Sejong Center renewal and Hetras, with three WHY, three HOW, and three WHAT arguments per project. Left/right arrows, wheel gestures, swipes, and the previous/next controls reveal one argument at a time before fullPage.js moves to the next scene. Space toggles timed playback; Home restarts. Manual input and hidden tabs pause playback. The eight scenes total exactly 180 seconds.

IRIS is also a stage name for Rhee. The presentation extends the existing visual language and appearance settings. The [complete development journal](docs/portfolio-development-log.md) follows the project from its original brief through the portal, theme revisions, mobile gestures, presentation, research, verification, and publication. It records the problems and corrections alongside the implementation decisions. [Repository research](docs/portfolio-repository-research.md), [Figma evidence](docs/portfolio-figma-research.md), and [personal-source research](docs/portfolio-personal-research.md) provide the detailed source trail and review boundaries.

The application code is open source under GPL-3.0-only, including its use of fullPage.js. See [LICENSE](LICENSE) and [third-party notices](THIRD-PARTY-NOTICES.md). Screenshots and artwork retain their original rights.

Run `npm run test:presentation` to verify cue navigation and the authored 180-second schedule. Run `npm run notes:presentation` to regenerate [the speaker script](docs/portfolio-script.md) from the same content model.

## Run locally

Requires Node.js 22.18 or newer for the TypeScript-based presentation tools. This release was built with Node.js 24.

```sh
npm ci
npm run dev
```

Working directory: `C:/Users/user/Documents/iris-theme`.
Open `http://localhost:3000`. Stop the server with Ctrl+C in its terminal.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The production build exports to `out/`. It is a real Next.js application with client-side interactions; it does not require a database or a server to render the editorial content. See [deployment instructions](docs/deployment.md) for Cloudflare Workers Static Assets and the custom domain `iristheme.rhee.life`.

`npm start` serves that export at `http://localhost:3000`. [Verification notes](docs/verification.md) record the build, browser, gesture, and reduced-motion checks.

## Content and art

- Edit projects and chapter labels in `lib/content.ts`.
- Edit the editorial composition in `components/iris-experience.tsx`.
- The visible prose is English. Reflective statements are original editorial copy based on the owner's brief; factual claims use the public personal site and project repositories.
- The writing section links to the actual blog and to the [complete development journal](https://iristheme.rhee.life/development/). No blog posts or excerpts have been invented.
- [Image provenance and licenses](public/images/SOURCES.md): one Magnific-generated iris and four Unsplash photographs, locally optimized as WebP.
- The supplied `lemonade-skills-main/` reference archive is included in Git. It informed implementation and remains outside the website runtime and deployed export.

## Included Lemonade skill

The complete supplied package is preserved at [lemonade-skills-main/lemonade-skills-main](lemonade-skills-main/lemonade-skills-main/README.md), including its [active skill](lemonade-skills-main/lemonade-skills-main/SKILL.md), references, tools, manifests, readable original sources, and original-path ZIP files. The nested directory is the supplied layout. Git preserves its original bytes and line endings.

Read [the provenance record](docs/lemonade-provenance.md) and the package's [LICENSE](lemonade-skills-main/lemonade-skills-main/LICENSE) and [NOTICE](lemonade-skills-main/lemonade-skills-main/NOTICE.md). This application's GPL declaration does not replace the archive's individual licenses or assign a new license to material supplied without one.

The package's source-preservation check can be run without installing its optional tools:

```sh
python -B lemonade-skills-main/lemonade-skills-main/scripts/verify_sources.py --json
```

`.lemonade/` is a separate, ignored directory containing local browser reports and private research work. It is not the skill package. Build output, dependencies, environment files, and raw research remain outside the public source.

## Development journal

The full record is readable at [`/development/`](https://iristheme.rhee.life/development/) and linked from the main page's writing section and chapter index. Edit `docs/portfolio-development-log.md`; the build renders that entire Markdown file into the server page, including its original fragments, evidence images, inline code, links and commit table. Repository-relative source links resolve against `docs/` and open their GitHub file. Build preparation copies the canonical evidence images from `docs/images/development/` into the generated public image directory.

For the English Third Portfolio, start with [the complete implementation and release account](docs/portfolio-development-log.md#ai-native-hero-complete-account), also available [in the on-site reader](https://iristheme.rhee.life/development/#ai-native-hero-complete-account). It follows the city renderer, shared animation clock, clay-icon generation and preparation, integration failures and corrections, browser checks, exact source publication, and deployment. The chapter includes eight browser captures, the reference comparison, and a labeled montage of offline renderer studies. Its code links are fixed to [implementation commit `0c40a472`](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234); [receipt commit `1bcd078f`](https://github.com/hslcrb/iris-theme/commit/1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2), [visual QA](design-qa.md), and the [machine-readable evidence inventory](docs/evidence/ai-native-hero-2026-12-01.json) preserve the corresponding release facts and verification limits. Later documentation deployments are recorded in [Deployment](docs/deployment.md) and [Verification](docs/verification.md).

The reader uses normal document scrolling, native contents links and a collapsible contents list. Its appearance comes from the same automatic and persistent Deep-mode tokens as the portal; the logo retains the hidden five-tap gesture. No separate theme state or visible switch is introduced. The Markdown parser runs during the build and is not sent to the browser. Run `npm run test:journal` for source structure, link resolution, fragment uniqueness and raw-HTML guard checks.

## Interaction and accessibility

The chapter index is a native dialog with keyboard focus handling and Escape dismissal. Every navigation control has a real destination. Mobile uses native horizontal swipe and explicit gallery controls; desktop uses scroll-driven pinning. The Pause Motion control disables animations and restores the native gallery. `prefers-reduced-motion` also preserves all content without animated reveals. Contrasting background fills indicate focus without outlines. Deep mode uses charcoal focus fills on ordinary surfaces and preserves the fixed navigation's difference-blended focus treatment.

Page, dialog, and native gallery scrollbars use transparent tracks and subtle monochrome thumbs matched to their own surface. WebKit-compatible scrollbars are 4px wide with a 112px minimum vertical thumb; other browsers use the native thin variant. Platform overlay behavior and available scroll space can affect the final dimensions. Scrollbars keep native dragging and keyboard behavior, with system colors in forced-color mode.

## Publication

Production target: `https://iristheme.rhee.life`.
Public source: [hslcrb/iris-theme](https://github.com/hslcrb/iris-theme). No secrets are included in source or assets.

## Updating the development journal

Edit only [the canonical Markdown](docs/portfolio-development-log.md) for new narrative. Place actual screenshots and diagrams in `docs/images/development/` and link them with standard Markdown syntax. Dated level-three headings (for example, `### 4 December 2026: Implementation and verification`) automatically appear in the reader's task index. The historical Korean translation catalog is reused by exact source-fragment identity. For new content, author a complete English block followed by its matching Korean block in the same Markdown, separated by standalone `<!-- journal:en -->`, `<!-- journal:ko -->`, and `<!-- journal:end -->` marker lines. The compiler checks structure, links, image destinations and code, renders separate language editions, and refuses missing translations. No separate JSON or TSX edits are needed.

`npm run prepare:journal` prepares images and compiles both reader editions to an ignored artifact. `npm run build` automatically runs the journal test suite, renders the existing TSX reader into three static pages, verifies the complete export and prepares it for the existing Cloudflare native main-branch deployment. Do not commit the generated artifact or edit TSX for individual journal entries. See [the architecture account](docs/portfolio-development-log.md#markdown-journal-pipeline).


## Repository documents / 저장소 문서

The [document archive](https://iristheme.rhee.life/docs/) lists eligible public documents at the deployed Git commit. The existing [development journal](https://iristheme.rhee.life/development/ko/) remains its dedicated bilingual edition. The Lemonade skill distribution (`lemonade-skills-main/`) is deliberately excluded, including all nested imports and documentation. Markdown headings determine titles and a document-specific table of contents; plain-text files and licenses retain their original bytes. Binary document formats, when present, link to GitHub rather than being interpreted as HTML.

`npm run prepare:docs` reads the committed Git tree and unique blobs in one batch, hashes their exact bytes using SHA-256, and writes an ignored static catalogue, content-addressed text files and a commit-pinned `history-<commit>.json` index. The index uses one Git history traversal over eligible paths and records commit identifiers, dates, subjects and blob SHA-1 values, including changes on reachable merged branches. It does not download historical document bodies. Run `npm run test:docs` for the isolated fixture tests. The normal build uses `npm run prepare:docs -- --complete-history`; if its checkout is shallow, this attempts a single filtered Git history fetch with a 45-second timeout, and explicitly marks incomplete history if full history cannot be obtained. The static export validates the catalogue, text assets and history index. Commit documentation changes before building a pinned document snapshot.

Read a document at `/docs/read/?doc=docs%2Fportfolio-development-log.md`; add `&rev=<40-character-commit-SHA>` to inspect an older version and `#heading` to navigate to a heading. Revision lists use the site's own static Git history index; pagination is local and no GitHub REST API requests or credentials are required. Older document bodies are fetched on demand from the commit-pinned public Raw URL. The displayed SHA-256 is calculated from the original bytes; the deployed snapshot is checked against the build catalogue, and indexed historical bytes are checked against the recorded Git blob SHA-1. A mismatch blocks rendering; a missing index or unindexed manually entered commit is labelled unverified. This is an integrity check, not a digital signature. GitHub Raw, web history and optional API metadata links remain available. The Raw host still needs to be reachable for historical bodies. Historical renames are not automatically followed, and deleted paths not in the deployed catalogue are not listed.
