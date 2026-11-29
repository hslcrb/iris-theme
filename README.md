# IRIS

A personal universe, in bloom. An English-language art portal for **Rhee Creative**, built with Next.js, React, TypeScript, and GSAP.

Black and white typography, an animated sculptural iris, scroll-controlled text wipes, a color interlude, a horizontal photographic essay, selected projects, writing, and doors to the wider personal site. The interface has no borders, shadows, emoji, or text-hover effects.

The browser's `prefers-color-scheme` setting selects the original light edition or a fully dark edition automatically, including live OS appearance changes. There is no theme switch, saved preference, or JavaScript theme initialization. In dark mode, every section, project panel, dialog, focus background, and text wipe stays black or charcoal with light text; no inverse white panels appear. Flowers retain dark backdrops, and color photography keeps its original color and contrast. Browser chrome uses matching light/dark theme metadata.

## Run locally

Requires Node.js 20.9 or newer.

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
- The journal links to the actual blog. No posts or excerpts have been invented.
- [Image provenance and licenses](public/images/SOURCES.md): one Magnific-generated iris and four Unsplash photographs, locally optimized as WebP.
- The local `lemonade-skills-main/` reference archive is intentionally excluded from Git and production. It informed implementation but is not part of the website runtime.

## Interaction and accessibility

The chapter index is a native dialog with keyboard focus handling and Escape dismissal. Every navigation control has a real destination. Mobile uses native horizontal swipe and explicit gallery controls; desktop uses scroll-driven pinning. The Pause Motion control disables animations and restores the native gallery. `prefers-reduced-motion` also preserves all content without animated reveals. Contrasting background fills indicate focus without outlines; these fills stay charcoal in dark mode.

## Publication

Production target: `https://iristheme.rhee.life`.
Public source: [hslcrb/iris-theme](https://github.com/hslcrb/iris-theme). No secrets are included in source or assets.
