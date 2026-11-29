# Verification

## Fully dark backgrounds — 30 November 2026

This replaces the inverse dark palette described below. In OS dark mode, the page uses `#000`, section/panel/dialog surfaces use `#080808`, and focus/selection/text-wipe fills use `#242424`. Text remains light; the About flower keeps its original dark backdrop.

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

The page uses black and white surfaces, with color confined to photography and the brief RGB artwork accent. Source inspection found no hover, shadow, visible border, or text-stroke rules. Authored site copy is English. Korean-language project screenshots were researched but excluded from the published assets. Original art and source photographs are documented in `public/images/SOURCES.md`; factual content sources are in `docs/content-sources.md`.

## Production

`https://iristheme.rhee.life/` returned HTTP 200. A fresh live-browser check verified the title, loaded hero image, no JavaScript page errors, and no horizontal overflow at 1440px. Sixteen live JavaScript, CSS, and image assets matched the final build hashes; missing routes returned 404. The deployment record is in `docs/deployment.md`.
