# Third Portfolio language and content foundation

Research and implementation checkpoint: 1 December 2026, Asia/Seoul. This is supporting evidence for the canonical development journal, not a replacement journal or a release-acceptance record.

## Starting state and scope

The complete canonical journal and repository instructions were read before these edits. The active Third Portfolio rendered the same English hero at the neutral, English and Korean addresses. `locale.ts`, the language-link component, an older bilingual artwork dictionary and a small locally hosted Pretendard subset remained in source, but the active edition no longer used them. Both locale paths were already statically generated. The new request therefore needs real localized content and metadata, not another routing library or a server-only language redirect on a static host.

The change in this contribution is limited to content, language helpers and a dedicated Korean font. The root contributor owns the actual composition, hero integration, final browser checks and publication. The previous unresolved headline observation remains a separate acceptance issue; none of these data or typography changes claims to repair it.

## Content hierarchy and factual boundaries

The 2026 flagship order is Sejong Center followed by Hetras. The earlier [repository research](../portfolio-repository-research.md), [Figma evidence](../portfolio-figma-research.md) and [presentation data](../../lib/portfolio-show-data.ts) establish these as substantive cases within the owner's exact 2026 employment-linked collection. FrontendLab appears first in the supporting work because it also belongs to that course collection. HANBOM DATA, pka2xml and LabelStudio then connect the portfolio to the wider public practice already described in [the portal source record](../content-sources.md).

`portfolio-content.ts` stores localized visible text alongside stable identifiers, real destinations and original image dimensions. Sejong's rationale separates visitor and venue-rental journeys, places date and venue beside the featured work, and connects program discovery to practical visit information. It preserves the boundary between a booking demonstration and a real issued ticket. Hetras identifies No.17 Fig as the representative fragrance and 50 mL as the capacity, preserves the fact that top/middle/base notes already existed, and describes the redesign's contribution as order and space. Its original implementation is HTML, CSS and JavaScript, not Next.js merely because this portfolio uses Next.js.

Descriptions do not claim a brand commission, commercial improvement, audited user-study result, client endorsement or sole manual authorship of every source line. The content avoids invented competency percentages and repeated decorative punctuation on headings. The new first-person introduction is editorial portfolio copy grounded in the demonstrated research/design/implementation process; it is not a quotation from a school report.

The source contributor verified the school and department in the owner's supplied résumé repository: 한봄고등학교 and 빅데이터정보과. The English rendering “Hanbom High School / Big Data Information Department” is a translation for this portfolio, not a claim that the department publishes that exact official English name. The supplied portrait is referenced at its source dimensions, 413 × 531. Other personal school-record fields are not copied into this content module. The user's own brief establishes Suwon as the place where they live. The contact email comes from the existing public content source, not a private resume address.

Capabilities are described through work that can be inspected: analyzing a source site and preparing wireframes; building responsive HTML and application states; using AI for alternatives, implementation and imagery while retaining review; and keeping source, commits, a development account and deployment together. Figma, FigJam, PowerPoint, frontend technologies, ChatGPT, Codex, Magnific, Git, GitHub and Cloudflare appear as tools used in those activities. No unsupported Photoshop/Illustrator proficiency, seniority, certification or external AI service integration is inferred from the presence of an unrelated template.

## Qualification records and translation

The four personal awards are transcribed from the image supplied in the current request. Public issuer pages confirm the qualification names and categories; they do not independently verify the owner's award record. No certificate number, fabricated verification badge or registry-backed personal verification claim is added.

| Source wording | Date in the supplied image | Grade | English display |
| --- | --- | --- | --- |
| 정보기기운용기능사 | 2026.07 | No separate grade supplied | Craftsman Information Equipment Operation |
| 정보기술자격(ITQ) 한글파워포인트(한쇼) | 2024.08 | B | ITQ PowerPoint / Hanshow |
| 정보기술자격(ITQ) 한글엑셀(한셀) | 2024.08 | C | ITQ Excel / Hancell |
| 정보기술자격(ITQ) 아래한글 | 2024.06 | A | ITQ Hangul |

[Q-Net's official qualification page](https://www.q-net.or.kr/crf005.do?id=crf00503&jmCd=6892) displays “Craftsman Information Equipment Operation,” the Korean original and 한국산업인력공단. [The official private-qualification record](https://www.pqi.or.kr/inf/qul/infQulBasDetail.do?qulId=325) expands ITQ as “Information Technology Qualification” and identifies 한국생산성본부. [KPC's ITQ introduction](https://license.kpc.or.kr/nasec/qlfint/qlfint/selectItqinfotchnlgyqc.do) names the subject pairs 아래한글/MS워드, 한글엑셀/한셀 and 한글파워포인트/한쇼. The English subject labels are readable translations; the exact Korean originals remain in the structured records. B and C are retained exactly rather than hidden or promoted to A.

Dates are stored as year-month strings because the attachment supplies no day. `formatQualificationDate` formats the first day internally in an explicit UTC timezone, then displays only month and year. This produces “July 2026” and “2026년 7월” without claiming a specific award day or letting the local timezone move a month backward.

## English default and a real Korean edition

`portfolio-metadata.ts` produces distinct English and Korean titles, descriptions, canonical addresses and Open Graph locales. Both metadata sets advertise `en`, `ko` and an English `x-default`. The neutral entrance should continue to render English; the old browser-language chooser need not be remounted because the owner requested English as the starting edition with Korean available explicitly.

`LanguageLinks` retains actual anchor destinations and the existing stored preference. It reads the current route through `usePathname`, subscribes to native hash/popstate changes with `useSyncExternalStore`, and carries the current fragment into the other language address. The pure URL helper preserves an existing nested project suffix as well. Server rendering uses an empty fragment because URL hashes are never part of the server request; the client snapshot adds it after hydration. No scroll position is inferred from an unrelated viewport. The links preserve native modifier/new-tab behavior.

The page wrapper must declare `lang={locale}` so its Korean content has correct language semantics even before hydration. The existing shared root layout declares English for the other IRIS pages and cannot read this deeper route parameter directly. `PortfolioDocumentLanguage` therefore synchronizes the document language while this edition is mounted and restores the preceding language on cleanup. This helper does not replace the server-rendered subtree language attribute and does not justify claiming a Korean root HTML attribute before JavaScript.

## Selecting a Korean face without changing the Latin design

The supplied [Noonnu index](https://noonnu.cc/index) led to [Wanted Sans](https://noonnu.cc/font_page/1269). Its official [Wanted Lab repository](https://github.com/wanteddev/wanted-sans) describes geometric construction with readable forms and provides seven standard weights plus a variable version. The choice for this page is a design inference: its open, comparatively geometric Hangul can accompany the existing Manrope hierarchy while remaining clear at paragraph size. It was selected for the actual dark portfolio, not because the two fonts are metrically identical.

The authoritative upstream revision is `02c9b822349c188ada95f9e2d90c2ed18f853235`. The complete variable WOFF2 and original OFL notice were downloaded from that immutable revision, and each file's Git blob digest was compared with the GitHub API response before writing it into `public/fonts/wanted-sans/`. [The font provenance record](../../public/fonts/wanted-sans/SOURCES.md) includes exact bytes, source paths and hashes. No font outline, name or metric table was modified. The local CSS family alias merely gives this page an explicit face reference.

The `@font-face` declares only Hangul blocks in `unicode-range`: `1100–11FF`, `3130–318F`, `A960–A97F`, `AC00–D7A3` and `D7B0–D7FF`. Latin letters, numerals, spaces and ASCII punctuation remain in Manrope. The `portfolio-language` class exposes `--font-portfolio`, with the Hangul face before the existing `--font-sans`; elements that override the font family should use that variable if their own labels are translated. Korean text uses `word-break: keep-all` with a long-token fallback, while the actual layout owns line height and paragraph width.

The full upstream font is 1,289,292 bytes. A text-specific subset would be smaller but would require regeneration whenever a new Korean syllable enters the portfolio. Keeping the complete modern syllable set avoids silently changing later copy into a mixed-font fallback. The font uses same-origin delivery and `font-display: swap`, with no runtime request to Noonnu or a CDN. This is an explicit byte-cost tradeoff, not a performance benchmark. The existing earlier Pretendard file remains untouched for historical components.

## Observed problems and checks

The first GitHub recursive-tree request ended with “Transport closed.” Reading the needed directory through the ordinary contents endpoint then succeeded; there was no permission workaround. The first Python font inspection failed because this runtime's FontTools installation lacked its Brotli extension. The system `fc-scan` could read the WOFF2 directly, so no dependency was added to the application or runtime just for that inspection.

The local font scan reported 12,032 encoded codepoints, including all 11,172 modern precomposed Hangul syllables. All 306 distinct Hangul syllables in the newly authored content and metadata were present. A separate check confirmed that the CSS Unicode ranges admit those syllables and exclude every printable ASCII character. Those checks establish file and CSS coverage. They do not establish that the browser has fetched the font, that every rendered glyph uses it, or that every intermediate-width line break is good.

Scoped ESLint passed for the content, locale, language-link and metadata modules. The full project `npm run typecheck` also passed at this contribution's checkpoint. A direct Node assertion run checked matching English/Korean dictionary keys, preservation of a qualification fragment and nested project path across language changes, rejection of an unsupported locale, the exact four supplied award dates and grades, English/Korean month formatting, Sejong/Hetras ordering, and canonical/hreflang destinations. The presentation fragment targets were checked against the existing transcript's `scene.id` sections. The commands emitted the existing npm proxy and Node module-type warnings; no new package setting was changed solely to suppress them.

These are source and data checks. The integrated page still needs the root contributor's production build and browser review, including Korean line breaks, language switching, focus and native navigation, the actual loaded font, narrow cards and preview behavior. No live deployment, final responsive approval or previous headline fix is claimed by this contribution.
