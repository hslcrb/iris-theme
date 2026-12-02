# Deeperence analysis as semantic HTML

## Read sources

The live Hetras reference chapter reconstructs the owner's existing analysis as selectable HTML. It does not run a new product review or turn the observations into efficacy, awareness or conversion claims.

- The attached `image(20261202-040720).webp` is 1143 × 809 pixels and shows rows 12–18, three strengths and two limitations. Its SHA-256 is `fb71183e0500ee2b6ba5ef669f0d52e8fa8c1bf2a36d2d1630c75b593dbc0823`.
- The existing `public/third-portfolio/projects/hetras/presentation/reference-deeperence.png` is the complete 1540 × 2173 Figma analysis capture, node `2444:16` in the owner's Hetras file. Its SHA-256 is `a087c0c536bd7cd858e6fb279b32f3cce1f995f966a215d76c4494aa0caaa228`. The asset's original acquisition record remains in its adjacent `SOURCES.md`.
- The complete capture identifies the observed product detail as <https://deeperence.com/24/?idx=185> and dates the observation to 13 November 2026. This implementation transcribes that dated evidence; it does not claim a fresh inspection of the current external product page.
- Teacher guidance in `docs/research/2026-12-01-figma-reading.md` places reference analysis between research/planning and the section plan. The presentation's reference chapter, manuscript notes and ordering are unchanged.

## Content and visual fidelity

`deeperence-analysis-data.ts` contains all eighteen source rows, their five fields, the original scope/classification statements, three strengths, two limitations, the source's Hetras applications and its final qualification. It adds no brand, row or commercial claim. The table's sequence values and cited section numbers identify source content; they are not slide-navigation counters.

The uploaded screenshot's dominant flat background pixels are RGB 247/246/240 (`#f7f6f0`) for the paper surface and 241/241/232 (`#f1f1e8`) for alternate rows, with white for the remaining rows. These are the live CSS colors. The complete, uncompressed original supplies the table header RGB 227/219/207 (`#e3dbcf`) and text RGB 48/40/35 (`#302823`). The PNG's paper/stripe colors differ slightly from the uploaded WebP; the explicitly supplied screenshot takes priority for those visible surfaces. No dark-theme inversion is applied to this document.

The extra “open original board” link and its decorative arrow from the earlier capture are not recreated. The meaningful dated scope, actual observations and product source remain. The screenshot is preserved as evidence but is not the live table's background or content.

## Markup and interaction

`DeeperenceAnalysis.tsx` renders a labelled article, stable section IDs, a real table with caption, column headers and row headers, two ordered observation lists, and a source footer. The real Korean text remains selectable. The surrounding presentation provides the slide-level heading; this component continues with headings at levels three through five.

The article uses its allotted slide height and an ordinary focusable scroll area. Only the table receives a contained horizontal scroll area at narrow widths; prose reflows within the article. Both scroll regions retain a visible dark focus outline on the cream surface. The presentation's existing overflow guards can preserve native keyboard, wheel and touch scrolling because no unconditional `data-native-deck` override is added. No translated, scaled or looping text motion is introduced.

The installed Limsflex source, code contract, baseline CSS and acceptance scenarios were read. Existing application base styles remain in their existing entrypoint; the component adds only scoped document styling with four-space indentation and kebab-case CSS names. No separate reset, component library or dependency is introduced.

## Verification limits

Both supplied images were opened for visual transcription. Pixel sampling established the palette and file hashes above. Source and rendered-markup checks verify row counts, order, IDs, header associations and full observation text. Browser layout, narrow-screen scrolling and assistive-technology interaction remain unobserved because repository instructions prohibit browser operation for this task; static checks are not reported as a browser pass.
