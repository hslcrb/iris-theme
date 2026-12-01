# Third Portfolio clay role icons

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

## Figma logo in the Glass Tiles study

`figma.svg` is the full-color Figma icon from the official [Figma brand resources](https://www.figma.com/using-the-figma-brand/), downloaded on 2 December 2026 from the page's [logo archive](https://static.figma.com/uploads/4fbf4d754dbbc027ba1530205f8747cd97d532e5). The archive member is `Figma Brand Assets/Figma Icon (Full-color)/Figma Icon (Full-color).svg`.

The original SVG's five path/circle elements and their fill colors are preserved verbatim. Only the empty artboard is cropped from 1024 × 1280 to the mark's 400 × 600 bounds, with a translation wrapper carrying `id="figma-logo"` so each glass tile can reuse the same local SVG through `<use>`. The icon retains its original 2:3 proportions. The original SVG SHA-256 is `9798b710e015c7f3fa6101779e323568d6a5a022651d427021262ce850467b07`; the downloaded archive SHA-256 is `79615c11b3a407d978753ce79359a7f1f765cd3332066a61f49ea637031298a0`.

Figma owns the name and logo. This file is a referenced brand asset, not an OpenAI-generated illustration and not a grant of an open-source license to Figma's marks. The [Figma trademark guidelines](https://www.figma.com/using-the-figma-brand/) and [Brand Book](https://static.figma.com/uploads/6645755656177435f83e10b48d9947645b55a033) describe its use. Here it identifies the requested design-tool icon within the owner's portfolio study; it does not indicate Figma sponsorship or endorsement. Repeated marks are decorative and excluded from the accessibility tree.

## Public portrait from the composition outline

`hose-rhee-portrait.png` is the owner's public portrait linked in the [Third Portfolio composition brief](https://github.com/hslcrb/himedia_hifive_writes_museum_archives/blob/main/26.12.02.%EB%B0%9C%ED%91%9C/%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4%20%ED%8E%98%EC%9D%B4%EC%A7%80%20%EA%B5%AC%EC%84%B1/page.md). The owner explicitly requested downloading and mounting this image. It was retrieved on 2 December 2026 (Asia/Seoul) from [the exact linked PNG](https://github.com/hslcrb/my_FormsandResumes/blob/main/2026-1_KakaoTalk_20260522_171942204%20(1).png), using the GitHub connector's base64 file retrieval.

The source repository is `hslcrb/my_FormsandResumes`, and its path is `2026-1_KakaoTalk_20260522_171942204 (1).png`. The fetched tree SHA is `e05dd09c9bafff34f2e91cbb6cd4685a09c2a584`; the portrait's Git blob SHA is `5e519445b5ed1c0eb6573238b7d3861f2b7a3804`. Independent hashing of the downloaded bytes, including Git's blob header, matched that source blob.

The local file preserves all 326,016 original bytes: PNG, RGBA, 413 × 531 pixels. Its SHA-256 is `188cfd301b26452ca178dbc02fdbc992dcfc6722450906b7d23ce2ea0a6ad83d`. Only its local filename changed. No cropping, resizing, recompression, retouching, or image generation was performed. The [composition source snapshot](../../../docs/reference/third-portfolio-page-2026-12-02.md) records the associated outline and linked certificate inventory's provenance.
