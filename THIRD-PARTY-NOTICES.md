# Third-party notices

## Current journal blog

The journal blog uses Next.js, React, Marked, he and Sharp under their respective package licenses. The existing Cormorant Garamond and Manrope families are provided through Next's font build integration. Wanted Sans remains self-hosted with its [SIL Open Font License and copyright notice](public/fonts/wanted-sans/OFL.txt) and [source record](public/fonts/wanted-sans/SOURCES.md).

Historical screenshots, artwork and source evidence remain under `docs/` for the complete development journal. The code license does not transfer rights in third-party images, brand marks or captured interfaces.

## Historical notices before the blog conversion

The following notices describe earlier portfolio releases. Their application routes, dependencies, reference packages and public assets were removed in the journal-only conversion of 12 December 2026; these paragraphs are retained as provenance for the historical record. Removed paths can be inspected in the [pre-blog source tree](https://github.com/hslcrb/iris-theme/tree/b346d8b2dd27405d4935f70c194716965811bbee). They do not describe the current blog runtime.

## fullPage.js 4.0.41

Portfolio Shows uses fullPage.js by Alvaro Trigo under GNU GPL version 3. The application source is published under GPL-3.0-only. Its original JavaScript and stylesheet distributions are served unchanged from `/vendor/fullpage/` so their license comments remain intact. The build preparation script copies these files from the pinned dependency. The presentation displays fullPage.js attribution, and a copy of the license is served at `/licenses/fullpage-js.txt`.

Source: https://github.com/alvarotrigo/fullPage.js

## Images and project evidence

The code license does not grant rights to third-party photography, product artwork, venue imagery, brand marks, or screenshots. Existing image provenance remains in `public/images/SOURCES.md`. Portfolio screenshot provenance is in `docs/portfolio-figma-research.md`; the captures document the user's project work and retain their original content.

## Supplied Lemonade reference package

The complete supplied package is preserved under `lemonade-skills-main/lemonade-skills-main/`. Its core retains the MIT license and Leonxlnx copyright notice, and its collected sources retain their individual notices, including MIT, Apache 2.0, and font licenses. The supplied limsflex import has no separate license file; its historical provenance is preserved without assigning it MIT or GPL terms. See the package's [LICENSE](lemonade-skills-main/lemonade-skills-main/LICENSE), [NOTICE](lemonade-skills-main/lemonade-skills-main/NOTICE.md), and [the preservation record](docs/lemonade-provenance.md). Inclusion in this repository does not relicense the collected material. The package is not part of the deployed website runtime.

## Supplied Contribution Skyline

The third portfolio adapts the owner's supplied Contribution Skyline by `kedhareswer`, published on 21st.dev as [GitHub Contribution Graph 3D Heatmap](https://21st.dev/@kedhareswer/components/contribution-skyline). The full component and demonstration are retained in `docs/references/contribution-skyline.component.txt` and `docs/references/contribution-skyline.demo.txt`. A direct connector retrieval of demo 33926 matches the supplied source after line-ending and boundary-whitespace normalization. The [provenance record](docs/references/contribution-skyline-source.json) identifies the retrieved source, separate earlier same-name lookup, file hashes and adapted palette. The owner's actual GitHub data, localized controls, interaction fixes and portfolio styling are integration changes; generated sample activity is not presented as the owner's record. No separate license declaration appeared in the supplied code or retrieved bundle, so this note does not assign new licensing terms to that source.

## Other dependencies

The current Third Portfolio's Into the World scene uses Three.js 0.187.0 under the MIT license. Its original notice is retained in the installed package. Source: https://github.com/mrdoob/three.js.

The type-and-rise interaction was researched using SmoothUI Typewriter Text by Eduardo Calvo (21st.dev demo 18768, MIT, Copyright (c) 2024 Eduardo Calvo; https://github.com/educlopez/smoothui/blob/main/LICENSE) and Magic UI Word Rotate (21st.dev demo 1483, MIT; https://magicui.design/docs/components/word-rotate). The portfolio's grapheme-aware timeline, shared pause clock and HTML integration are independently implemented; these retrieved examples are reference material, not new entries in the preserved thirteen original demos. The Blender geometry, procedural sky shaders and landscape render are original work for this portfolio, with reproducible source in `scripts/create-magic-hour-meadow.py` and `docs/artwork/into-the-world/`. Film and Comet references inform mood and composition only; no soundtrack or third-party still is distributed.

The development journal is rendered at build time with Marked 18.3.0, under the MIT license. Marked's copyright and license remain in its installed `LICENSE` file. Source: https://github.com/markedjs/marked. Its parser is not included in browser JavaScript.

Next.js, React, GSAP, Lucide, and their dependencies retain their respective licenses. Their package notices remain with the installed source. The GPL declaration for this application's code does not replace a dependency's original attribution or terms.

## IRIS Portfolio Sans

The Korean edition includes a renamed Pretendard subset under the SIL Open Font License 1.1. The [license and copyright notice](public/fonts/iris-portfolio/OFL.txt) accompany the distributed WOFF2 file.

## Pretendard GOV

The current Third Portfolio self-hosts the unmodified Pretendard GOV Variable WOFF2 from [orioncactus/pretendard](https://github.com/orioncactus/pretendard/tree/main/packages/pretendard-gov). Copyright and SIL Open Font License 1.1 are preserved in `public/fonts/pretendard-gov/LICENSE.txt`. Upstream Git blob `39432c2b9c752fc342653742627026ad44904cae`; file SHA-256 `a2f477842d55918053db560007dd615ab44eab848d3aa09dd61e96b4da76210e`. Font-family enforcement is scoped to the Third Portfolio layout.

## Hanbom reference trees

The seasonal scene reuses Poly Haven Tree Small 02 by Rico Cilliers and Pine Sapling Medium, both CC0, as already used in the owner-provided Hanbom project. Their untouched original GLBs, source identities, textures and attribution are preserved in `docs/artwork/hanbom-trees/`. Separately generated web derivatives are `public/third-portfolio/seasons/hanbom-tree.glb` and `hanbom-pine.glb`; see the per-asset manifest and CC0 license for exact provenance and modifications. [Poly Haven licensing](https://polyhaven.com/license). The new fictional palace and world are not survey replicas of Bulguksa, the Silla bell pavilion or Manwoldae.

## Third Portfolio shader arrival

The current portfolio adapts the shader mathematics of [Shader Animation by designali-in](https://21st.dev/@designali-in/components/shader-animation) (21st.dev demo 5625, Three.js reference) and [ATC Shader by xordev](https://21st.dev/@xordev/components/atc-shader) (demo 6769, WebGL2 reference), retrieved through the 21st.dev connector on 4 December 2026. The local single-pass GLSL ES 3.00 implementation, iris mask, playback clock, bounds, resource cleanup and controls are integration changes. Neither retrieved component bundle stated a separate license; this attribution does not assign a new license to the original material or establish additional redistribution rights. The site does not embed the reference demos or call their registry at runtime.
