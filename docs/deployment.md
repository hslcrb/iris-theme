# Deployment

## Current release

- Production: https://iristheme.rhee.life
- Workers preview: https://iris-theme.dlghtp581.workers.dev
- Worker: `iris-theme`
- Deployment ID: `fc02aad0349548bb90212e57a2ad6c89`
- Released: November 30, 2026 (Asia/Seoul)
- Application source: [698100a](https://github.com/hslcrb/iris-theme/commit/698100a1fa396dac1f9c564b45b3ecd10478dc88)

This release follows the browser's light or dark appearance automatically,
including changes while the page is open. In dark mode, every section, panel,
and dialog uses a dark background with readable light text. Focus, selection,
and wipe effects also stay dark. It has no manual theme toggle.

The release used the authenticated Cloudflare connector and the direct
assets upload API. It contains 47 files (2,733,741 bytes). Both HTTPS origins
returned 200, all 16 checked JavaScript, CSS, and image files matched the built
file hashes, and an unknown route returned 404. HTTP also serves the site.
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

The repository contains the application source and reproducible dependency
lockfile. The supplied `lemonade-skills-main/` reference archive, dependencies,
build output, and environment files remain local and are excluded by `.gitignore`.

For subsequent releases, commit and push the source, rebuild, and run
`npx --yes cf@1.0.0-rc.6 deploy ./out`. GitHub publishing and Cloudflare deployment are independent;
no automatic deployment workflow is enabled by this setup.
