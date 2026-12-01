# Deployment

## Current release — Third Portfolio and journal index

- Production: https://iristheme.rhee.life
- Worker: `iris-theme`
- Deployment: `131bce3b-d89a-4ee4-a6ae-68dfbefe82bb`
- Worker version: `2ef8640d-1916-42a9-85b3-f6768d42fc3e` (100% traffic)
- Released: December 1, 2026, approximately 10:58 KST
- Application source: [f5e9245](https://github.com/hslcrb/iris-theme/commit/f5e92458b019bf85e0d7ecbb9beba83260909df8)
- Verified static export: 109 paths.

This release adds the localized Third Portfolio routes, the interactive ASCII sequence, the existing Hetras art in an inspectable gallery, and date/task navigation for the full development journal. The root portal and the existing presentation routes remain in the same Next.js static export.

The first public sample showed a mix of previous and new HTML or a 404 on a new path during rollout. After the report of missing styling, exactly 13 IRIS URLs were purged; no zone-wide purge was performed. A subsequent clean check of the original public URLs returned HTTP 200 and byte-for-byte matches for 30 expected paths, including all six stylesheet URLs, the tested JS bundles, the Korean font and the two journal images. The stylesheets returned `text/css`. The Workers preview hostname was not verified from this environment.

## Previous release — full development journal

- Production: https://iristheme.rhee.life
- Workers preview: https://iris-theme.dlghtp581.workers.dev
- Worker: `iris-theme`
- Deployment ID: `ac0e6538-ec64-4d13-aaf3-7151544bfb58`
- Worker version: `aedbdb2b-898b-4404-99c4-999d67dcc946` (100% traffic)
- Released: November 30, 2026, 12:12:55 Asia/Seoul (`2026-11-30T03:12:55.270256Z`)
- Application source: [3fe0a70](https://github.com/hslcrb/iris-theme/commit/3fe0a70b18242d76ac0ada93ad12bf74f85b82fe)

The release publishes the expanded development journal, including “Making the
journal and publication part of every task,” alongside the mandatory repository
workflow in `AGENTS.md`. The canonical journal now contains 13,482 words and
continues to render in full at `/development/`. Application behavior is unchanged.
The reader retains both evidence images, working contents links, automatic
appearance and persistent Deep mode. The three-minute presentation at
`/portfolio-shows/` and its reading edition at `/portfolio-shows/transcript/`
remain available.
The export normalizes four Windows-generated nested RSC segment filenames
for client navigation.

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
assets upload API. It contains 93 files (5,814,910 bytes). Both HTTPS origins
returned 200 with matching build hashes for the landing page, journal,
presentation, transcript, and five page payloads (four corrected nested payloads
plus the root payload). All 58 checked JavaScript, CSS, image and font assets
on each origin matched the frozen export, including both journal PNGs.
An unknown route returned 404 on both origins.
The new journal heading was confirmed in the live HTML on both origins.
Temporary upload and completion token files were removed after deployment.

The public source repository is https://github.com/hslcrb/iris-theme.

## Previous reader release

The initial on-site journal release used source
[f2a199d](https://github.com/hslcrb/iris-theme/commit/f2a199de71bd0991e0c086f00a8e34fdfffe9e50),
deployment `436d90ef-710a-4c68-ae87-543485dbccb0` and Worker version
`7565825e-a1a2-493e-8624-b1b5b824ff02`. It was published at
`2026-11-30T02:42:22.141581Z` with 93 files and 5,771,982 bytes. Its page,
payload and 58-asset checks passed on both origins. The 12,545-word source
fidelity and live theme/navigation checks remain recorded in
`docs/verification.md` as evidence for that earlier release.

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
