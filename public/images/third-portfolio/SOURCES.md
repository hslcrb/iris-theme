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
