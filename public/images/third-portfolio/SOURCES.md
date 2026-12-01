# Third Portfolio identity assets

## Manrope headline outlines

`headline-pretitle.svg` and `headline-title.svg` are vector outlines of the existing English identity, not generated illustrations. They use the exact Manrope Latin font emitted by this project's `next/font/google` build: version 4.505, variable weight range 200–800, 2,000 units per em, SHA-256 `8bd97e6bbbc1f602a8f791530eed1064c9a357d5731bbc76e3fc587fb068728f`. The font's embedded copyright is “Copyright 2019 The Manrope Project Authors (https://github.com/googlefonts/manrope)”. The original typeface is distributed under the SIL Open Font License 1.1; the [upstream license](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) is preserved with the generator input.

The unmodified 24,436-byte source font and its license are in `scripts/assets/manrope/`, outside the website's public export. `scripts/generate-hero-heading.py` reproduces the two public SVGs and rejects any font with a different digest. The generation used FontTools 4.61.1, Brotli 1.2.1 and uharfbuzz 0.57.0. Run `python scripts/generate-hero-heading.py` with those dependencies available; no network access or application build is needed to regenerate the paths.

HarfBuzz shapes the Latin strings with standard kerning and ligatures after the variable font is instanced. “A new-generation” uses weight 500 with the existing desktop tracking of −1.4 px at 42 px. “AI native.” uses weight 600 with −5.2 px at 94 px. FontTools converts the shaped glyphs into paths. The SVGs contain only a title, attribution comment and path geometry, with no script, external resource or runtime font dependency.

The CSS uses the generated em measurements and the original 1.08 line height. The two lines follow their existing responsive font-size clamps; their outline tracking scales proportionally with the artwork. At the desktop reference size, the main line occupies 359.30 px. The existing timeline clips the vector only during its entrance, then leaves the complete image unchanged. The HTML `h1` keeps the full readable identity for assistive technology and server-rendered output; an image error renders a text fallback. These changes establish the rendering arrangement, not a claim that the earlier browser defect has been visually resolved.

## Clay role icons

Created on 1 December 2026 with the built-in OpenAI Imagegen tool for this portfolio. These are generated decorative illustrations, not third-party photographs or evidence of real objects. Four independent image-generation calls produced one icon each with `transparent_background: true`.

## Shared art direction and prompt

Use case: stylized-concept. Asset type: small portfolio role icon. Polished soft 3D plasticine/claymorphism, tactile puffy rounded forms, simple readable silhouette, and subtle surface softness. Three-quarter camera, mild perspective, soft upper-left studio highlights, and subtle self-shadow only. Isolated on a genuinely fully transparent background, with no floor, backing tile, pedestal, text, lettering, watermark, framing, or shadow cast onto a background. Square composition, centered object, intended to fill approximately 84% of the square. A premium playful sculpted icon intended to appear at approximately 48px beside white typography on black. Distinct saturated pastel colors and clear edges. Render one cohesive icon per image.

## Individual subjects

| Website file | Subject used in its generation prompt |
| --- | --- |
| `publisher.webp` | A single puffy blue and cyan document page with a folded corner and three tiny mint layout insets. |
| `developer.webp` | Two chunky lavender and electric-blue code angle brackets enclosing a small mint forward slash, as one cohesive icon. |
| `partner.webp` | Two friendly hands meeting in a handshake, one warm apricot hand and one pastel lavender hand, with short simple cuffs. |
| `talent.webp` | A single butter-yellow puffy five-point star, with one small electric-blue sparkle accent close beside it. |

## Production normalization

Each original was a 1254 × 1254 RGBA PNG. The generated artwork and alpha transparency were preserved through the normal Sharp asset pipeline: transparent outer padding was trimmed with threshold 4 and transparent black as the background; the result was resized within a 290 × 160 pixel box using `fit: inside`, preserving its aspect ratio and preventing enlargement; WebP was encoded at quality 88, alpha quality 100, and effort 6. No creative content changes were made.

The generated source PNGs are retained in the ignored local `.lemonade/hero/source-icons/` directory and are not part of the public website export. All four final WebP files retain an alpha channel. Their decorative use alongside the written role names is redundant, so their HTML alternatives are empty.
