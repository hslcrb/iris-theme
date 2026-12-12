# Profile photograph

The owner explicitly supplied this photograph for the Third Portfolio on 1 December 2026.

- File: `rhee-hose.png`
- Original: `hslcrb/my_FormsandResumes`, `증명사진(프로필사진)/2026-1_KakaoTalk_20260522_171942204.png`
- Git blob: `5e519445b5ed1c0eb6573238b7d3861f2b7a3804`
- Dimensions: 413 × 531, RGBA PNG
- Processing: none. Downloaded bytes match the original Git blob. The original white background and the person's appearance remain unchanged.

Permission to use this portrait comes from the owner's explicit request. No unrelated résumé, school record, contact details or raw private document is bundled with it.

## Hanbom High School wordmark

The owner supplied `hb.svg` directly on 2 December 2026 and asked to use it on the Third Portfolio main page.

- File: `hanbom.svg`
- Original attachment: `hb.svg`
- SHA-256: `162c4d680759c3cb254d9052ef0c2afae0bd75537e916fe892cfe8c52708a60d`
- Dimensions: `viewBox="0.00 0.00 1979.00 539.00"`
- Processing: none. The repository asset is byte-identical to the attachment. The full wordmark, emblem, original `#a62052` color and proportions are retained.
- Presentation: a compact neutral-light backing keeps the supplied magenta vector readable on the black portfolio surface. School text remains available separately to assistive technology.
- Inspection: parsed the SVG structure (no scripts, foreign objects or external references) and inspected a raster render of the supplied vector before integration.

## Monochrome identity update — 2 December 2026

The owner subsequently supplied a crest-only Hanbom mark, a Suwon city emblem, a replacement Codex mark and the Rhee signature, and explicitly requested white monochrome vectors on the dark page. This supersedes the preceding full-wordmark presentation; its original asset remains as historical source. All path geometry is preserved. Hanbom and Codex fills become white. Suwon's white rectangular backing is removed and the two blue fills become white, preserving the negative-space drawing. Rhee's blue rounded rectangle is removed while its two original white signature paths remain. No raster tracing, substitute text or generated brand mark is used.

GitHub uses the existing Octocat vector at `public/images/third-portfolio/tools/github.svg`, changing its single dark fill to white. The 21st logo search returned a temporary error. LinkedIn was therefore read from the underlying public SVG library at https://raw.githubusercontent.com/pheralb/svgl/main/static/library/linkedin.svg and its blue fill changed to white. These brand marks identify their respective services; they are not claimed as original artwork. The LinkedIn destination, https://linkedin.com/in/rheehose, was observed on the owner's https://rheehose.com/contact page. Codex points to the portfolio's own tool section, not to a fabricated personal profile.

| Asset | Supplied/source SHA-256 | Rendered asset SHA-256 |
| --- | --- | --- |
| `hanbom-crest-white.svg` | `6f4cb5dad4e4c613b009b985b957edae741b9a22394c029935dddcdd4d94ecda` | `3b45020f48262c448659fc53c0c63e00a468f7c8a328113f4ad1e03956fb66a8` |
| `suwon-emblem-white.svg` | `41d77567629092f76d3d3edb0f6ce84441329126bab45e04d3b33b81a237cc34` | `82de0509e958ddd5baf6d5c382a7a6a7fdca9259bebce0e8990b227c396c9594` |
| `codex-white.svg` | `210e68441abc6340a33e03b454d1af6d0278e1567d52cd589784531246c7098d` | `6a6c606bd35de294caac792e5ab79dad35cd504b10cba23f0d596a56ef0b7c54` |
| `rhee-white.svg` | `e90fe89b5795a23577ed0cd879c37dc1f0ae07b0466869bd8eb5f26aedb43f27` | `025a2f6a388dbd3390d50c33bad2868a5ea9a3e97b594d60d0352cc9fe713c8f` |
| `github-white.svg` | `45262793de6292206a895ed63593cdb1eaed82074173f7f4b5bdb3e427ca805a` | `f01f99872a9d4c3770f11c3931bfa2b4d2c350fbc7c302313abef4800c26b036` |
| `linkedin-white.svg` | `ac8c9e0426de08e1f0ae7ca0d4f7551c89a011071c6dfe2ff926fa6b7dfd0942` | `cb05bc61655811d7764070a224f5f190f5ae627b791a750799af5831d64ac305` |

The portrait uses the already verified original photograph with a CSS grayscale presentation. Its stored pixels and original background are unchanged.

## CyberGuardians department emblem: 2 December 2026

The owner supplied `image(20261202-041246).webp`, identified it as the CyberGuardians emblem and requested a white foreground on transparency beside the department. The source is retained as `cyberguardians-source.webp`, a 182 by 182 RGBA image with SHA-256 `0180c28d8ad09e60067495ee8bf4c2dc140f69b9a4d565b2bfbf815b79a8417d`. Its corners were already transparent; the pale disk behind the four marks was opaque.

The first built-in image-edit attempt produced stray pixels around the marks and was rejected for use on the site. The owner's requested SVG form was then built from the source's four connected foreground silhouettes. The source analysis excluded transparent pixels and the pale background, retained the observed outline and negative-space boundaries, and assigned white fill to the resulting native vector paths. This traced SVG is `cyberguardians-white.svg`; it is not claimed to be an official vector master.

The PNG used by the page is `cyberguardians-white.png`, rendered at 512 by 512 from that SVG using the project's installed Sharp renderer. The system SVG conversion command could not run its missing delegate; no security setting was changed. The successful PNG inspection found a transparent background and pure `#ffffff` RGB on every pixel with nonzero alpha. It contains the original four marks without the pale disk, generated speckles, new text or an added backing. The page displays it at 36 by 36 next to the department, with the CyberGuardians name as alternative text.
