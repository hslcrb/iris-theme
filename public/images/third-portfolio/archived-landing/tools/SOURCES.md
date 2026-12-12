# Third Portfolio tool marks

Downloaded on 2 December 2026 (Asia/Seoul) for the tool catalogue in `app/third-portfolio/tool-catalog.ts`. These are local SVG brand marks, not generated artwork or recreated letter placeholders. All tool names and descriptions remain ordinary portfolio content; the marks identify those tools without implying sponsorship or endorsement.

## Inventory and display

The catalogue contains 28 entries: the 27 files below plus the existing official full-color Figma asset at `../figma.svg`. The Figma brand archive, exact source member, original hashes, and artboard-only crop are documented in [the parent asset record](../SOURCES.md#figma-logo-in-the-glass-tiles-study). Its five original colors and 2:3 proportions remain intact.

Codex uses the product-specific blue/lavender cloud-and-terminal mark supplied by Lobe Icons (`codex-color.svg`); ChatGPT uses the separate OpenAI blossom. Codex is not represented by a duplicate ChatGPT/OpenAI knot. Claude uses its orange asterisk. Blender, VS Code, Figma, Python and other multicolor source marks retain their source colors.

Hancom's official family wordmark identifies the combined Hangul / HanShow / HanCell catalogue entry. The glass tile labels it `Hancom Office`; the full program names are available in the tool selector. This is a family-brand representation, not a claim that each individual application has the same icon. General skills without a distinct mark, such as REST API work, are not assigned invented logos.

Images use `object-fit: contain`, keeping every original silhouette and aspect ratio. The monochrome Cursor, ChatGPT, Magnific, MCP, GitHub and Markdown assets are displayed as white through CSS for the dark wall. The Next.js asset already includes a light N on its black disk and is not inverted. Glass illumination uses one dominant color per tool; it does not recolor multicolor SVG paths.

## Source and license notes

- Lobe Icons assets below come from the [Lobe Icons repository](https://github.com/lobehub/lobe-icons). The collection's MIT notice is retained in `LICENSE-LOBE-ICONS.txt`. This is a community-maintained distribution of the respective product marks, not a claim that the files were downloaded directly from each vendor.
- Devicon assets come from the [Devicon repository](https://github.com/devicons/devicon). Its MIT notice is retained in `LICENSE-DEVICON.txt`.
- Illustrator uses Devicon's `illustrator-original.svg`, retaining separate `#300` background and `#ff9a00` foreground paths. Production visual review found the initial `illustrator-plain.svg` unsuitable: it contained only a dark `#330000` compound path, with the Ai letters cut out as transparent negative space, so the mark disappeared on dark glass. The file was replaced with the upstream full-color original, without redrawing or recoloring its paths.
- PowerPoint and Excel come from [Simple Icons 11.15.0](https://github.com/simple-icons/simple-icons/tree/11.15.0), which still contains these marks. Its CC0 notice is retained in `LICENSE-SIMPLE-ICONS.txt`. Only the root `fill` was set to the corresponding source brand color, `#D24726` and `#217346`; path geometry is unchanged.
- FigJam comes from [Dezigma's FigJam logo page](https://dezigma.com/en/logos/figjam/), which attributes the mark to Figma's official site. It is the purple folded-note mark, not a marketing illustration. This community-hosted brand asset is not presented as an openly licensed original design; Figma owns its mark.
- Magnific comes directly from the [official Magnific press page](https://www.magnific.com/press) and its linked logo file. Its original monochrome geometry is unchanged.
- Hancom comes directly from the [official Hancom CI page](https://www.hancom.com/about/ci) and its linked brand SVG. A root `color="#FFFFFF"` supplies the original `currentColor` paths on the dark wall; the orange path color and all geometry remain unchanged.
- Motion comes directly from the [Motion organization's VS Code extension repository](https://github.com/motiondivision/motion-vscode), using the extension's own `images/logo.svg` mark, with the source file unchanged.

Collection licenses concern the distributed source files and do not grant ownership of, or unrestricted trademark rights to, the underlying brand marks. All product names and marks belong to their respective owners. Official press/CI assets and the FigJam brand asset retain their owners' rights; no blanket MIT/CC0 license is asserted for those files.

## Exact files

The SHA-256 values below describe the **local delivered bytes**, including the documented fill/color adjustments. Files without a noted adjustment are kept as downloaded. All SVGs are stored in this directory and requested locally at runtime; no third-party image CDN is used by the page.

| Local file | Direct source | SHA-256 |
| --- | --- | --- |
| `blender.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/blender/blender-original.svg) | `5bc649b99a194452082c84c5c71ebfb4f3fb15adda65ad703872ca8de0d3ee7a` |
| `chatgpt.svg` | [Source SVG](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/openai.svg) | `a595df6b423920c67a7f8f73c063e4bfb72d415948097b6cac063a2366bb5186` |
| `claude.svg` | [Source SVG](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/claude-color.svg) | `a3101f3047a119aa11825ad9369510f0c472428c8c52d420e31bc62db44a8364` |
| `cloudflare.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/cloudflare/cloudflare-original.svg) | `6bb87edf9d3759ab11efb064a4cbe25271d4761539aa4928e68bcaf795839c63` |
| `codex.svg` | [Source SVG](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/codex-color.svg) | `4a2f43ce46b5b6e3722c95088f88d26ef91e6a8c2e598e70642a1c54367386e4` |
| `cpp.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg) | `7ff8253551235e3a6b002a7c2bd6e3190d85113a64fcb40f2254473caeb025d4` |
| `css.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg) | `36b7d94b657d571d3f94042acbf6a4c86a5301a222f83f4b4583ad2acf6e297d` |
| `cursor.svg` | [Source SVG](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/cursor.svg) | `0cb51bddf264ae108926fd554c063ef40fc1aac3c5c921ddb39ad184e4e5d0ef` |
| `excel.svg` | [Source SVG](https://raw.githubusercontent.com/simple-icons/simple-icons/11.15.0/icons/microsoftexcel.svg) | `3764dfce856ca6a8857ea63fa28c40ce4ef9a5129c878f2d67ec92770f2879db` |
| `figjam.svg` | [Source SVG](https://dezigma.com/files/logos/figjam/icon.svg) | `25dc9aa8f4d253a2310bfd03168955c9f014ced5d52983ee1e08082a45328183` |
| `git.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg) | `717a57ea97bf7e86de721dab3e68afac66332a10676d5c9abce4ae6a5a9c9983` |
| `github.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg) | `45262793de6292206a895ed63593cdb1eaed82074173f7f4b5bdb3e427ca805a` |
| `hancom.svg` | [Source SVG](https://www.hancom.com/images/common/bi-hancom.svg) | `07aa070ebeeb235e4fad35912071196146c670bf70dd65c0e8af66859fb4d323` |
| `html.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg) | `34826e5b3315daadf4fa15f723a3c1d5ba4a89277bfd94e22ac4d7d3d54338c5` |
| `illustrator.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/illustrator/illustrator-original.svg) | `09f05a7af7975a77c5077d86f27ca33746f59cd54d51e85bf374147760dbec75` |
| `javascript.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg) | `0656ff65fc8eeacda5c78d7f9ffe91ec1eb919db64f56e0b7dcd460af4bbd36c` |
| `magnific.svg` | [Source SVG](https://media.magnific.com/landings/press/logos/imagotipo.svg) | `9fa86a8eece22e4b776645a3efd4d4b79530a3cb5a611da90cfc20a470821dcf` |
| `markdown.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/markdown/markdown-original.svg) | `9d0c0aeff8d36500dd4023a50bf9bfd7152541402eab1ae8fcd7b86cdcb91853` |
| `mcp.svg` | [Source SVG](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/mcp.svg) | `8670df38c9558de3cdd98d8b39ee6cbaf1c929377cffc5952e9b02f9bf9429b3` |
| `motion.svg` | [Source SVG](https://raw.githubusercontent.com/motiondivision/motion-vscode/main/images/logo.svg) | `a341fb83255619c51c9e30ad2fe688891eb6bbf60a623dfbf002460ab1c8cf78` |
| `nextjs.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg) | `d9435c4ede7133b376c0173a80226bb3856729366707cd96e9a66e39448d0288` |
| `powerpoint.svg` | [Source SVG](https://raw.githubusercontent.com/simple-icons/simple-icons/11.15.0/icons/microsoftpowerpoint.svg) | `76001a290ad141232dcc8c616af824aa9961a5b2d5a772c64a11069c8b6f0687` |
| `python.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg) | `71493b4a732f0532b3a03a7a95da3ee11a65766367c8303b901ffbe7bf91a3a2` |
| `react.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg) | `5825b649c8c04dec13ecf01d0182401bd0ec71789d2fa06224866d882cd1515f` |
| `typescript.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg) | `c9191199f4049920c2fc19035b8a6664f37f4689fcd9e8434e786097e78863f0` |
| `vscode.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg) | `503d580c442a7071aae180d9b4766e312e4600bf0e9d842b30f56d0e614eceb8` |
| `webassembly.svg` | [Source SVG](https://raw.githubusercontent.com/devicons/devicon/master/icons/wasm/wasm-original.svg) | `c08ba90af97cc980bd3c5c9dc36c723e69f64617ca280a28b3b66e318e8b00c7` |

## Retained collection notices

- [LICENSE-DEVICON.txt](LICENSE-DEVICON.txt) — [upstream notice](https://raw.githubusercontent.com/devicons/devicon/master/LICENSE)
- [LICENSE-LOBE-ICONS.txt](LICENSE-LOBE-ICONS.txt) — [upstream notice](https://raw.githubusercontent.com/lobehub/lobe-icons/master/LICENSE)
- [LICENSE-SIMPLE-ICONS.txt](LICENSE-SIMPLE-ICONS.txt) — [upstream notice](https://raw.githubusercontent.com/simple-icons/simple-icons/11.15.0/LICENSE.md)
