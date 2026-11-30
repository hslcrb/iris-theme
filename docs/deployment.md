# Deployment

## Current release

- Production: https://iristheme.rhee.life
- Workers preview: https://iris-theme.dlghtp581.workers.dev
- Worker: `iris-theme`
- Deployment ID: `3df2b26dcc8c407788388b2d1c331bcb`
- Released: November 30, 2026 (Asia/Seoul)
- Application source: [e4b5b8f](https://github.com/hslcrb/iris-theme/commit/e4b5b8ffa1ce52927e292ab0786bcc409f31d2c7)

The release adds `/portfolio-shows/`, an English, three-minute presentation of
the current Sejong Center renovation and the Hetras product-detail redesign.
Each project has three Why, three How, and three What claims, with timed
speaker notes and source evidence at `/portfolio-shows/transcript/`. The
export normalizes Windows-generated RSC segment filenames so both routes also
work through client navigation.

This release follows the browser's light or dark appearance automatically,
including changes while the page is open. Automatic dark mode preserves the
alternating, inverted section treatment. The hidden `Alt+DEEP` shortcut or five
touch taps on the iris wordmark toggle the same persistent secondary deep
mode with dark section, panel, and dialog backgrounds. Text
selection and animated text wipes retain their contrasting inversion in deep
mode. The deep preference now survives reloads and is restored before hydration;
using either trigger again clears the override and returns to automatic appearance.
Thin custom scrollbars apply throughout the page and scrollable panels. There is
no visible theme control.

Five logo taps toggle deep mode in place without changing the scroll
position or URL. A single touch tap waits 300 ms before normal logo navigation;
two to four taps neither navigate nor change the theme. The initial second tap
briefly pulses the wordmark to acknowledge the gesture. A new touch or an
interrupted gesture cancels pending navigation. Mouse and keyboard activation
remain immediate.
The first two taps must be within 300 ms; after that initial double tap, each
continuation tap may arrive within 700 ms. Delayed compatibility clicks generated
after touch retain a separate 1,000 ms guard, preventing a completed gesture from
navigating afterward.

The release used the authenticated Cloudflare connector and the direct
assets upload API. It contains 84 files (4,698,212 bytes). Both HTTPS origins
returned 200 for the landing page, presentation, transcript, and both route
segment payloads. All 39 checked JavaScript, CSS, and image files on each origin
matched the built file hashes, and an unknown route returned 404. HTTP also serves the site.
Temporary upload and completion token files were removed after deployment.

The public source repository is https://github.com/hslcrb/iris-theme.

## Architecture

IRIS is a genuine Next.js App Router application. `next build` exports the site to
`out/`; its scroll-driven scenes and pointer interactions run in the browser.
Cloudflare Workers Static Assets serves the generated files globally.

## Build and publish

Use a supported Node.js LTS release. Cloudflare CLI 1.0.0-rc.6 requires Node
22.23+, 24.22+, or 26.12+.

```sh
npm ci
npm run build
npx --yes cf@1.0.0-rc.6 auth login
npx --yes cf@1.0.0-rc.6 deploy ./out
```

The dependency-free `cloudflare.config.ts` file sets the Worker name and the
`iristheme.rhee.life` custom domain. The deployment command uploads only `out/`;
source files and local design references are not served.

The custom domain must belong to an active Cloudflare zone in the configured
account. Cloudflare provisions its DNS record and certificate when attached.

## GitHub

```sh
gh auth status
git push origin main
```

The repository contains the application source, reproducible dependency lockfile,
and the complete supplied `lemonade-skills-main/` reference archive. The archive
is source documentation, not part of the deployed `out/` tree. Its original
notices and bytes are retained; see `docs/lemonade-provenance.md`. Dependencies,
build output, environment files, and the separate `.lemonade/` research directory
remain local and are excluded by `.gitignore`.

For subsequent releases, commit and push the source, rebuild, and run
`npx --yes cf@1.0.0-rc.6 deploy ./out`. GitHub publishing and Cloudflare deployment are independent;
no automatic deployment workflow is enabled by this setup.
