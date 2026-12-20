# Verification

## 3D Worlds index · 20 December 2026

The native Cloudflare production build for [PR #107](https://github.com/hslcrb/iris-theme/pull/107) passed 168 Node tests, TypeScript and 49/49 static page generation. Lint reported zero errors and two warnings. The native build succeeded without the temporary local font fixture used during branch validation. [Deployment receipt](deployment.md#3d-worlds-index--20-december-2026).

Separate production HTTPS requests returned 200 for the homepage and `/3d-worlds/`. Parsed HTML confirmed the homepage index link, the catalog's canonical URL, 24 unique external HTTPS project links, and no invitation paths or query tokens on those links. This verifies the deployed documents, not interactive browser rendering or authorization to each destination.

## Quasar detailed development account · 7 December 2026

The expanded bilingual entry was reviewed on tree `df12ff01cb0c6f4df994966384511b87f543d8f3`, then merged in [PR 90](https://github.com/hslcrb/iris-theme/pull/90) as source `606321690569ec74dc63f44da39e7ff35b3763cb`. The complete local build and the native production build both passed. The earlier Quasar graphics, simulated interaction and font measurements are identified as historical inside the entry; the results here concern the expanded documentation and its publication.

| Gate | Observed result |
| --- | --- |
| Local and native Node tests | 146 passed in each build |
| Journal and announcement tests | 20 passed within each complete build |
| ESLint | Zero errors, two existing warnings |
| TypeScript | Passed |
| Static pages | 48 generated |
| Complete bilingual journal | 528 headings per language; zero source-language fragments in Korean |
| Journal announcements | 514 chapter/task records in each of the three exported journal pages |
| Global announcement | One per page on 47 exported application pages |
| Repository documents | 99 paths, 72 unique text assets and complete snapshot-pinned history validated |
| Automatic directory | 46 destinations validated |
| Source preservation | One announcement-seal replacement and a 343-line entry insertion; earlier journal content preserved |
| Git publication | Uploaded blobs and completed remote trees matched the reviewed local Git object identities |
| Native production build | `4ce183af-a3e9-4bac-8220-3f93d58567d5`, success |

Two review passes compared the English and Korean wording, pinned source links, recovered exploratory command, saved rendering traces and dated release responses. They corrected the translation of the original-recording link, tightened source line links, added the pixel-ratio lower bound and documented premultiplied-alpha poster composition. The source account also corrects the earlier lint scope and distinguishes 7,674 graphics API entries from 214 image markers.

The build's fullPage vendoring step generated line-ending differences in its license and CSS. Comparing both files after CRLF normalization established identical content, and only that generated churn was restored before publication. The final committed diff passed the whitespace check.

Independent HTTPS checks completed at 2026-12-07T03:16:11.881493Z, or 12:16:11.881493 KST.

| Public resource | Observed result |
| --- | --- |
| [Korean journal entry](https://iristheme.rhee.life/development/ko/#quasar-detailed-engineering-record-20261207) | HTTP 200; new entry exactly matches reviewed HTML; 12 subsections, 4 tables, 28 data rows |
| [English journal entry](https://iristheme.rhee.life/development/en/#quasar-detailed-engineering-record-20261207) | HTTP 200; new entry exactly matches reviewed HTML; 12 subsections, 4 tables, 28 data rows |
| [Quasar exhibition](https://iristheme.rhee.life/third-portfolio/quasar/) | HTTP 200; matching canonical, one canvas, six chapter controls and the new journal notice |
| [Route directory](https://iristheme.rhee.life/docs/routes/) | HTTP 200; Quasar destination present |

The content comparison parses the local and live documents, starts at the explicit entry anchor, and serializes its sibling elements through the end of the entry without their trailing whitespace. It therefore compares the complete new article section while allowing the generated Git-history ledger elsewhere on the page to reflect the published commit. The resulting SHA-256 digests were:

- Korean: `c6a646d17309c9a734cb6473d784634d152a8c25223bc7d8dea26b53354aab7c`.
- English: `4f8ab6cfc3afe0516d85a4cb27eca9eecda4af4b06fcb9a624155271277aad5c`.

The initial HTTP helper expected a relative directory link. Inspection showed the generated directory uses the absolute canonical URL. Resolving links against the public origin corrected the helper, after which all four requests passed. The returned journal content already matched on the initial retrieval.

CodeRabbit reported its check as skipped because this repository requires a manual review request. That status is separate from the completed source/evidence review and the build gates above.

The native log's version `b12d9850-0dd2-4921-bdce-6f70386838eb` matched deployment `7a95d425-ddd9-41f1-a8a0-7243b213c66b` at 100% traffic. See the [deployment receipt](deployment.md#quasar-detailed-development-account--7-december-2026) for the source and completion time.

## Quasar scroll exhibition · 7 December 2026

The reviewed tree `9509228ac0256f0ef224eae4e1248f696e827d34` was exported locally together with Motion Atlas. The build passed **146 tests**, compiled TypeScript and generated 48 static pages. Lint reported two existing warnings and zero errors. Postbuild confirmed 512 chapter and task records in each journal edition, one global notice on 47 application pages and all 46 directory destinations.

At fixed ambient time all 211 scroll positions rendered distinct native GLES framebuffers. Returning to the ring reproduced its earlier RGBA bytes. The desktop and portrait checks used 720 × 528 and 390 × 844 framebuffers. Separate React DOM tests exercised 11 groups of behaviors, including reversal, replay, motion preference and WebGL recovery. Font measurements and CSS dimensions were checked at ten viewport sizes, including 320 × 480 and 568 × 320. The [journal figure](images/development/quasar-framebuffer.webp) shows the actual shader output. Browser-composited pixels and physical-device touch latency were outside these measurements.

The native build `718eea30-e559-424e-8e4c-fa8ef9c264b0` deployed [the merged source](https://github.com/hslcrb/iris-theme/commit/544fc75b159e644139c5b9f30fc203a22ef12375). Independent HTTPS requests checked the following production resources.

| Resource | Observation |
| --- | --- |
| [Quasar](https://iristheme.rhee.life/third-portfolio/quasar/) | HTTP 200, matching canonical, one canvas, six numbered chapter controls, artist recording link |
| [Korean journal](https://iristheme.rhee.life/development/ko/#quasar-tide-scroll-study) | HTTP 200, exhibition anchor present |
| [Public route directory](https://iristheme.rhee.life/docs/routes/) | HTTP 200, Quasar destination present |
| [Motion Atlas](https://iristheme.rhee.life/third-portfolio/motion-atlas/) | HTTP 200, original canonical address retained |
| Landscape and portrait finale posters | HTTP 200, each SHA-256 matched its tracked WebP |

At readback the production Worker routed 100% to version `2d83a742-f042-4706-9883-2a5fc4f44944` in deployment `5e287159-98ce-434f-b2eb-6f506483b78c`. The [deployment receipt](deployment.md#quasar-scroll-exhibition--7-december-2026) records the corresponding source and completion time.

## Parallel scroll studies and complete PR ancestry verification · 5 December 2026

The final integrated source `88b34605a86577129bab4c5a879fce25b49e05fc` passed native build `98e3f5a7-2d80-4679-9ca1-ec352759f940`. The first two integrated builds failed at lint and TypeScript respectively; PR 69 renamed the test module holder and PR 70 preserved guarded DOM references in the scroll callback. Neither correction disabled a verification gate. PR 71 retained the superseded PR 22 ancestry without reinstating obsolete files.

| Verification gate | Observed result |
| --- | --- |
| Integrated history tests | 4/4 |
| Development journal tests | 20/20 |
| Portfolio tests | 39/39 |
| Hero tests | 26/26 |
| Presentation tests | 17/17 |
| Third Portfolio integration tests | 18/18 |
| Repository document tests | 4/4 |
| Total native Node tests | 128/128 |
| ESLint | 0 errors, 2 existing warnings |
| Production compilation and TypeScript | Passed |
| Static page generation | 42/42 |
| Bilingual journal | 502 headings per language, zero untranslated Korean fragments |
| Announcements | 33 managed entries, 500 record notices per journal, one global notice on 41 exported Next pages |
| Export verification | All three complete journals, 16 required entry routes, 98 document paths and 71 text assets verified |
| Document revision history | 572 revisions, complete Git checkout |
| Original PR ancestry | 63/63 heads reachable among 346 commits; zero open PRs and ordinary issues at readback |
| Deployment | Version 06d73e69-7e46-42f9-aac2-9ff2dbf91116, 100% active traffic |

The final native log reports successful deployment and the independently queried active deployment matches its version. See [deployment receipt](deployment.md) for the failed and successful build IDs and [canonical development account](portfolio-development-log.md#superseded-journal-ancestry-20261205) for the preserved history and exact integration decisions. The source/tree and native checks establish integration and static export, not pixel-identical reproduction of the private references. A separate live browser/GPU, physical-device interaction, remote imagery and independent automated review remain unverified. Existing review discussions and original commits are retained. No new screenshots are claimed.

## Coastal Gallery native scroll-driven WebGL verification · 5 December 2026

The source under test was main `5481537607b9bc07a8c9f41f120bba3bf77daa84`, produced by PR [64](https://github.com/hslcrb/iris-theme/pull/64). Cloudflare build `402b1219-ffd8-40f4-a161-1597e5a1bd73` completed successfully at 16:26:16.908 KST. This supersedes the pre-merge limitation about not having run the locked native build; it does not retroactively claim local or browser tests.

| Check | Observed result |
| --- | --- |
| Coastal gallery Node tests | 4/4 pass |
| Third Portfolio integration suite | 12/12 pass, including the four gallery tests |
| Camera model | 5,005 deterministic finite samples at five aspect ratios; five station alignments |
| Repository document tests | 2/2 pass |
| ESLint | 0 errors, 2 pre-existing warnings in diagonal-review-drift.tsx |
| Next.js build and export | success; coastal-gallery route exported |
| Journal postbuild | full compiled article, task links and local images verified in all three readers |
| Global announcement | one on each of 39 exported Next pages |
| Record announcements | 493 on each of three readers |
| Repository documents | 98 paths and 71 unique assets verified |
| Worker deployment | successful, version 92db600e-96e8-46c1-842b-6a066cfce408 at 100% |

The source review and pure model tests establish scroll mapping, reversibility, responsive bounds, shader and renderer contract, and absence of autoplay and the illustrated visitor. They do not establish visual fidelity, actual GPU shader compilation, frame rates, remote texture availability, or touch behavior on physical devices. The local Git DNS attempt failed, remote devices were offline, and browser operation was not authorized. The ordinary public URL retrieval tool also returned inaccessible; the confirmed active Cloudflare version and exported route are release evidence, not a public browser screenshot. No fabricated capture or independent approval was reported.


## Final reference-audit and evidence-recovery verification - 5 December 2026

PR 57 and PR 58 both passed their native Cloudflare builds. The latest checkpoint below was reread from the native build log during final gate preparation. The following figures apply to the identified commits only.

| Gate | 27196016 | 920652e |
| --- | --- | --- |
| Node tests | 107/107 | 107/107 |
| Lint | 0 errors, 2 existing warnings | 0 errors, 2 existing warnings |
| TypeScript | pass | pass |
| Static pages | 38/38 | 38/38 |
| Headings per language | 476 | 485 |
| Korean untranslated fragments | 0 | 0 |
| Chapter/task notices per reader | 474 | 483 |
| Global announcement pages | 37 | 37 |
| Deployment | success, 100% traffic at readback | success, 100% traffic at readback |

The PR 58 compiler reported canonical journal SHA-256 `0dc103185c0d345d60aec344ec5f2c4752629fe184de8fbf93d1647ae51616c2`. The two original demo lint warnings remain intentionally unsuppressed; the supplied source is retained. The [reference audit evidence](evidence/reference-audit-reverification-2026-12-05.json) separates Toss navigation success, POSCO localized destination access with unverified menu activation, and JAKOMO swatch selection and drag delivery with inconclusive rendered change. Issue 28 was closed with these limitations explicitly recorded. See [deployment](deployment.md) for exact build and version identities. The eleven previously unwired regression tests and expanded required-route checks are a separate candidate; this table does not claim their execution.

## Integrated Third Portfolio native verification - 5 December 2026

Source f18d0a57aa74277813ff661c66cc8c57f56573a8; native Cloudflare build 104812ee-040f-42c0-88d1-300cbd479273; outcome success.

| Observed gate | Result |
| --- | --- |
| Integrated history | 4/4 |
| Canonical journal | 20/20 |
| Portfolio | 28/28 |
| Hero | 26/26 |
| Presentation | 17/17 |
| Integration | 12/12 |
| Total real Node tests | 107/107 |
| Lint | 0 errors, 2 existing warnings |
| TypeScript | Successful |
| Static generation | 38/38 |
| Canonical journal images | 125 |
| English and Korean headings | 473 each |
| Korean untranslated fragments | 0 |
| Latest managed entries | 18 |
| Chapter/task announcements | 471 per journal export |
| Global announcement | One per 37 exported Next pages |
| Journal SHA-256 reported by compiler | `c95d4ec049fc921561b7ac65fee1d2d629310d2fc3e184f1095cf6cbaa240746` |
| Journal export | Default, English and Korean: complete article, task links and local images verified |
| Native deployment | Success; version 4bdd9fc4-7816-4fa8-8905-3cf7514ccb91 active at 100% |

The six suites executed in the actual native environment, not merely by connector-side model execution. Initial build 26f340d3-63c1-40d6-8467-d76a8b347426 failed on a stale assertion; second build f18f18b4-873f-4761-8523-7eb1d05054a0 passed all 107 tests but failed lint. Corrective PRs 55 and 56 preserve the accepted prelude navigation and renderer lifetime. The two remaining pre-existing lint warnings are not suppressed. Production custom-domain association was checked via API; no fresh external browser interaction, responsive screenshot or byte-for-byte public HTTP comparison is claimed. Issue 41 was closed after the successful deployment readback. Issue 28 remains open for explicitly identified external interaction gaps; the current browser restriction prevents fresh verification. The archived PR 1 evidence is historical, not fresh acceptance. See [deployment](deployment.md) and [recovery manifest](evidence/third-portfolio-release-2026-12-01/README.md).

## AI-native reveal visual evidence verification - 4 December 2026

### Source inspection and visual-evidence integrity

The continued documentation branch preserves the preceding Part XLII prose and introduces Part XLIII as a separate bilingual entry, including the owner's follow-up, the source-derived diagram design, the integration process and its limits. The original application behavior was not changed. The three SVG files under `docs/images/development/` use the declarations from the inspected prelude component and CSS rather than invented browser measurements.

| Evidence | Verified content |
| --- | --- |
| `2026-12-04-ai-native-reveal-timeline.svg` | Three 850 ms line transitions, delayed by 0, 160 and 320 ms; nominal ends at 850, 1010 and 1170 ms. |
| `2026-12-04-ai-native-reveal-properties.svg` | Opacity 8% to 100%, blur 12 px to none, translation 12 px to zero, and the transition timing function. |
| `2026-12-04-ai-native-reveal-layers.svg` | IntersectionObserver and the React visibility state control CSS transitions of the three spans, with Scanline Bloom represented separately as a decorative WebGL layer. |

The canonical Markdown seal was computed from the normalized Git blob, and a fresh retrieval of the committed journal reproduced revision `0c7d7b6a36c759c321ec003417dc57a23aba024e`. Both localized blocks reference the same three evidence paths with localized alternative text and descriptive context. The reviewed branch commit was `684781a656b58df1419f1fd131a88f6c00c36731`. The expected-head merge of PR #47 produced `a450b95bbf3b316bff18398da488635d0bbffc5d`; a separate query confirmed that main head and an empty open-PR list. No forced ref update or generated-reader hand editing was used.

### Native compilation and production deployment

Cloudflare's build record identified the merged source exactly, the existing GitHub main push trigger and a successful outcome. The following results are from native build `87ec3dbd-54ff-4dc5-9da3-ac00a0e1e1f6`, not carried forward from a previous release:

- Prepared 123 journal images with intrinsic dimensions.
- Compiled canonical Markdown SHA-256 `0744028cebb73e86c3363bfb630843ecf59187debb778afb00f095e79be9ecb2`; 432 headings per language, zero untranslated Korean fragments.
- Journal and announcement tests: 18 passed, 0 failed, 0 skipped.
- Next.js 16.4.6 production compilation and TypeScript succeeded, and all 35 static pages were generated.
- Postbuild verified the complete article, task links and local images for development/index.html, development/en/index.html and development/ko/index.html.
- Postbuild verified a single global announcement on 34 exported Next.js pages.
- Asset deployment explicitly listed all three reveal SVGs and completed 132 uploads, with 661 files already uploaded.

The build completed at 2026-12-04T07:05:03.039Z (16:05:03 KST). Its logged version `562e213b-cdfe-49ee-a8a9-1181f963a0f9` was confirmed independently at 100% traffic under deployment `bdb6fedc-37f6-44d2-a12a-9b1208890165`. A further Worker domain API query confirmed `iristheme.rhee.life` routes to `iris-theme` in production. See [deployment](deployment.md#part-xliixliii-reveal-diagrams-and-journal-production-release---4-december-2026).

### Verification boundary and warnings

The original CSS transition declarations remain unchanged. The figures show source-derived nominal timing, not measured frame-by-frame performance. No browser playback, screenshot, GPU capture, physical-device observation or direct HTTP rendering probe was performed. The build issued non-fatal warnings about typeless package modules, disabled build cache and the installed deprecated ESLint version; none caused the compilation, validation or deployment to fail. The existing portfolio-specific regression and shader-layout concerns recorded in earlier receipts remain outside this journal-only change. No new application tests are claimed. The receipt branch changes only the non-rendered deployment and verification documents so it does not invalidate the verified journal content.

## AI-native text effect and Part XLI release verification - 4 December 2026

The source inspection pinned `5bc9108b35dbe669fccb738f0822a9665abba9e7`. Thirteen direct assertions matched: initial false visibility state, IntersectionObserver threshold and actual isIntersecting callback, separate line spans, data-visible binding, three-property CSS transition, inactive property values, second and third delays, reduced-motion override, statement entry link, absence of a text-motion library import, and the Pretendard GOV font scope. CSS duration and delay arithmetic establishes nominal intervals of 0–850, 160–1010 and 320–1170 ms, not measured browser timing. No application code was modified. Actual browser playback, computed typography, physical-device timing and GPU behavior were not inspected.

The previously authorized PR #46 native build `a612ee15-fcec-4f18-92fc-6fbb98ad6406` compiled and validated the journal but failed the deployment-stage Worker-name validation. The native same-commit retry `6dc25928-f394-40b8-a012-00d66122f2c8` succeeded at 2026-12-04T06:31:04.464Z. Logs showed 423 headings in each language, zero untranslated Korean fragments, 18 passing journal tests, 35 static pages, three verified journal exports and 34 single-announcement page checks. The logged version `9235c94b-b423-448e-ac5c-34555573f0ac` was confirmed independently at 100% traffic under deployment `72994ca5-a7b9-4a5f-adb2-ff8f66627657`. See [deployment](deployment.md#part-xli-journal-deployment-recovery---4-december-2026). The new explanatory chapter remains in an isolated branch; its full compilation and release have not yet occurred.

## Scanline Bloom integration verification - 4 December 2026

### Concurrent integration and journal preservation

GitHub showed [PR #45](https://github.com/hslcrb/iris-theme/pull/45) merged as `50bc6acb7b48f442e93ce43569488473bf2e313f` at 14:54:14 KST, then [PR #44](https://github.com/hslcrb/iris-theme/pull/44) merged as `622479b7e56669be302924d15d3dca76bf7ec335` at 14:55:46 KST after reconciliation commit `d2b96830f40d81a42df48ed297979d041695c45d`. The checking agent rejected its stale integration candidate and did not publish competing code or overwrite another branch. Both PRs were closed and merged, and the open PR list was empty before this documentation task. The final journal preserves Part XXXIX and Part XL with their distinct bilingual entries and announcements. The independently recalculated normalized Git blob digest matched `b671b428e2808ca3de678354f29132bf18766606`.

### Direct source assertions and outstanding regression findings

Twelve source-level assertions against the exact merged source passed: prelude composition, solid black arrival, no arrival gradient, no placeholder markup, updated statement link, corresponding statement anchor, exact Korean text, native-scroll options, visibility-gated Bloom mounting, reduced-motion styling, registry attribution and the fullPage cleanup call. The previous portfolio-specific test file still expects a direct ShaderArrival-to-SeasonsJourney composition and a direct seasons-world link. Both old assertion patterns were compared against the actual merged source and failed to match. The full Node portfolio test suite was not executed. The native build's journal tests are a separate test scope.

Scanline Bloom's imported canvas markup depends on absolute-position and full-size utility classes. The inspected global stylesheet contains no general Tailwind import, and the prelude stylesheet lacks an explicit scoped canvas-sizing rule. This is a source-supported layout risk, not an observed browser defect. Browser inspection and targeted follow-up work remain necessary. This documentation task does not change application code.

### Build failure and recovery

Native build `5cded29a-cf9a-4cd7-91c4-d27d507d5747` failed for final source `622479b7e56669be302924d15d3dca76bf7ec335` because next/font could not retrieve Cormorant Garamond and Manrope from Google Fonts. Native retry `a20325bc-70cb-458c-b078-76d27c381888` succeeded at 2026-12-04T06:01:18.764Z for the same commit. Its logs establish journal SHA-256 `14857df42c052ef9aefcd3f2ba9c11ab3f67987c7461e5d1a0d69263efd9e3fc`, 416 headings per language, zero untranslated Korean fragments, 18 passing tests, successful Next.js compilation and TypeScript, 35 static pages, three journal exports, 34 single-announcement page checks, and version `11a20a92-900a-494a-8a01-e62020b7b7ed`. A separate deployment query established that exact version at 100% traffic under deployment `0db6b03e-39b7-4e2f-a9b8-065aa8da995c`. The domain mapping was confirmed again in the current documentation task. See [deployment](deployment.md#scanline-bloom-parallel-integration-and-recovery---4-december-2026) and [PR evidence](https://github.com/hslcrb/iris-theme/pull/44#issuecomment-7402996221).

### Verification boundary

No new browser operation, screenshot, direct HTTP request, physical-device test, GPU measurement or full portfolio-specific Node suite was performed. The interrupted verification response was recovered by re-reading main and rerunning the direct source assertions, not by repeating a repository write. The newly authored Part XLI and these receipts are prepared on an isolated branch; their own full compile and deployment have not been observed. Earlier build results are evidence for the already integrated production source, not for this new documentation candidate.

## Final main checkpoint verification - 4 December 2026

The journal completion task re-read the previous final main head `909c4e2afd199149e10d9d52cee38daacfaafb82`, the merged PRs #42 and #43, the open PR list (zero before this task), and compared the last two merge commits. The final merge modified only `docs/deployment.md` and `docs/verification.md`. A fresh source inspection passed 12 checks: solid black stage, absence of gradients and fallback markup, loading state, hidden canvas before readiness, visible ready canvas, resize and draw before readiness, retained entry link, fallback state, unchanged GLSL blob, unchanged timing blob and regression test presence. The base announcement revision was independently checked against its normalized Git blob.

Cloudflare build `e6c9c073-334e-4639-ba57-5d76624f92f9` succeeded for that exact source at 2026-12-04T05:41:09.226Z. The logs reported canonical journal SHA-256 `92dc2544a50213e98fbc4f50522410914993aa74d7a47384f731f482a980e967`, 18 passing tests, 404 headings per language, no untranslated Korean fragments, successful Next.js compilation and TypeScript, 35 generated static pages, three verified journal exports and one global announcement on each of 34 exported Next.js pages. The logged version matched the separately queried active deployment `52e195e5-ea77-4a98-9b70-9d4977a58327`, serving version `3ede83bb-e23a-49d6-940f-ce7bfed9a633` at 100% traffic. The existing domain mapping was confirmed independently. See [deployment](deployment.md#final-main-checkpoint-after-shader-correction-and-receipt-integration---4-december-2026).

The earlier HTTP and visual verification limitations remain; this pass did not conduct browser playback, a fresh direct HTTP request or the full portfolio-specific test suite. The new journal chapter describes observed prior releases and remains an isolated documentation candidate. Full compilation and its own production release require a later explicit integration instruction.

## Solid black shader arrival verification - 4 December 2026

### Integration and journal

Before merging [PR #42](https://github.com/hslcrb/iris-theme/pull/42), the inspected main head was `a540c4a4988b8f647654bdca526a979d5d7af56f`. GitHub reported the PR clean and mergeable; it was the only open PR at the time of inspection. The reviewed head `b2c43a956ab0b1ff6c103e5e3128f2d08fed9720` was supplied as the expected head for the authorized merge. The merged main commit `b983152b92259419f18769ad3a94a33cdb56cc98` and reviewed head share the identical tree `d74657af6386b3f0b5159615f78f51f893c291ca`. The bilingual journal entry and announcement were inspected, and the normalized Git blob digest independently matched the registered revision `491ece1d9a337fdcfbb713e97d2cb710270b1fcd`.

### Source checks

Twelve direct source checks against the exact merged commit passed: solid black background, no gradient, no fallback markup, initial loading state, hidden undrawn canvas, ready-state visibility, resize and draw before ready, retained entry link, fallback state, unchanged shader blob, unchanged timing blob and presence of the new regression case. The full portfolio-specific Node test suite was not run; these are direct source assertions, not runtime rendering tests.

### Native deployment and limitations

The native main-only build `e27cb086-6126-48df-b8bb-c795195d4dd7` succeeded for the merge commit. Its logs confirmed 18 passing journal and announcement tests, zero failures, 404 headings per language, zero untranslated Korean fragments, Next.js compilation, TypeScript, 35 static pages, all three complete journal exports and exactly one announcement on 34 exported Next.js pages. The logged version `25194149-cfbd-41a6-9d8e-c7f2062bfcc1` matches the independent active deployment query (`e8b6bfca-2a89-4c96-9883-25abd1e18c31`, 100% traffic). The production domain API independently confirmed `iristheme.rhee.life` maps to `iris-theme`. See [deployment](deployment.md#solid-black-shader-arrival-native-production-release---4-december-2026).

The public HTTP retrieval facility could not access the portfolio or journal before or after deployment; an isolated curl attempt before deployment reported DNS resolution failures. This does not establish an origin failure. No browser automation was used in accordance with the repository's restriction. The reported purple placeholder was removed at source, but no actual first-paint capture or measured visual playback is claimed. The deployment and source checks are verified separately from this outstanding visual check. The receipt is isolated for review under the new agent governance.

## Dual shader arrival verification - 4 December 2026

### Scope and source

Compared the published commit `e39cfa808a22ea6f55a6c98cd4b953082c0c7801` against `e77c63493770483724fa774485ccee0e19fcfea1`. Ten paths changed: the new current-edition renderer, timing model, shader sources and scoped CSS; current-edition composition; edition regression test; canonical bilingual journal and its conceptual diagram; third-party notice and delivery governance. No source path under the independent old portfolio, presentation or another application route changed. The native global notice intentionally changes site-wide. Verified the previous normalized Git blob revision `39cebd12f6f02fbf96866170c00d8fc661de0a7f` against the original source; the new registered revision is `13702babe1ee097651537e66b4c2816f7489fbea`. Both managed entries and matching bilingual structures were checked before publication; the actual native compiler and registration tests then accepted the sealed canonical source.

### Independent timing and resolution checks

The isolated Node 22.16.0 check used a copy of `app/third-portfolio/entry-shader-timing.ts` whose Git blob hash was verified against the committed blob `530a82172f6a420028adf84b9fad5c03c074da93`. Node with `--experimental-strip-types` successfully imported the exact timing module. Assertions passed for the initial hold, intermediate reveal, end of the transition at 3 seconds, retained ATC state, immediate reduced-motion state, monotonic progress and preservation of aspect ratio under the pixel budget. The tested 390 by 844 viewport at DPR 3 produced a 585 by 1266 drawing buffer; 1920 by 1080 at DPR 2 produced 1264 by 711; 3440 by 1440 at DPR 1 produced 1466 by 613. These are computed drawing-buffer dimensions, not measured frame rates or evidence of physical-device performance. The complete edition regression suite was not run locally because the shell could not resolve GitHub and install the repository dependencies.

### Native production checks

Build `5bb49e9c-c928-491b-958c-38eb6b359eb9` succeeded for the exact published source. Its logs verified journal preparation, 18 passing tests, zero failures, zero untranslated fragments, TypeScript, all 35 static pages, all three journal exports and the single announcement on 34 exported Next.js pages. The deploy command returned version `8b29213d-b309-4eae-a38b-da67fd17f17c`; a separate deployment query confirmed that same version at 100% traffic under deployment `5cc4b824-670e-42e4-b439-d53437dae660`. An independent domain query confirmed the production service `iris-theme` for `iristheme.rhee.life`. See [deployment](deployment.md#dual-shader-arrival-native-production-release---4-december-2026).

### Remaining verification boundary

The live [Korean portfolio](https://iristheme.rhee.life/third-portfolio/ko/) and [journal entry](https://iristheme.rhee.life/development/ko/#third-portfolio-dual-shader-arrival) were requested through the available public HTTP retrieval facility, which reported both URLs inaccessible through that facility. This does not establish an origin failure or success. The repository's prohibition on browser operation was respected. Neither live WebGL shader compilation on the visitor's browser, visual appearance, actual frame rate, nor physical-device input and context loss behavior were observed. The new SVG is a conceptual timing diagram, not a screenshot. The deployment is verified at the Cloudflare control plane, with endpoint response and visual verification explicitly outstanding. No separate license declaration appeared in the retrieved shader bundles; provenance is documented, and no additional license grant has been verified.

## After the winter forest: narrative and coast - 4 December 2026

The release candidate's reviewed tree `6b3b5d5a8369c9ba17ec609d98979cd76eec3dad` equals the published merge tree. Scoped lint and typecheck passed. The 75 source tests comprise 26 hero, 24 portfolio, 17 presentation and 8 showcase/finale cases. Final `npm run build` passed 14 journal checks, compiled 35 pages, and verified the three static journal exports with 372 headings per language and zero English source fragments in the Korean section. The final canonical Markdown digest was `847ba6c95b0478d590af54c8352589b2620518e142cf3412366cfa1fccc5ab59`.

Local static export in Chromium: Korean 1360×900 and 320×720, English 390×844; keyboard wrap and hover selection independence, notes, no positive horizontal overflow, exact GOV face, light/dark and scoped Deep appearance. With JavaScript disabled, the localized skip link, eight HTML notes and six public destinations remained available and the coast retained its still. With WebGL available it fetched the GLB only near the scene; pause, reverse scrolling, resize, replay, reduced motion, forced GLB abort and a separately forced active WebGL context loss were exercised. The last case at 1280×820 retained the poster and both links without page errors. [Review](https://github.com/hslcrb/iris-theme/pull/31#pullrequestreview-6176791287) is an assisted COMMENT, not a human approval. No physical-device FPS measurement is claimed.

The [deployment record](deployment.md) ties the 100% active Worker version to the exact main build. HTTPS verified delivery of the GLB (`934a63f55e851e823e96177d05d4d33e09ab2434a2014de32b9c46d148089a6b`) and the browser evidence screenshot (`d3ae45e982227efbcdbce18e0d6c7f5218c88da6dd148a535e385c85c847b916`). The screenshots in the journal come from the local production export, not from the hosting account's browser.

## Illustrated seasonal journal: final content verification - 4 December 2026

Final content source [f5660af](https://github.com/hslcrb/iris-theme/commit/f5660afbe252785c7aa5ae72ebed7a43a26633a9), tree `da1f97a33822d408fe5723d3493782db9b37346e`, publishes the complete bilingual account and seven actual final production screenshots while retaining the corrected application and scene assets inspected at `dc3eac6`. Native build `1ca80e86-2809-4016-8705-431ae599888f` was created at `2026-12-03T17:18:20.343Z`, began running at `2026-12-03T17:18:54.877Z`, and succeeded at `2026-12-03T17:20:20.760Z`.

The build independently confirmed canonical Markdown SHA-256 `039197dd90fec7d9e25bfcb75a50a82016cee2ca767fef74e8184cec40fc8881`, 116 prepared image assets, 366 headings in each locale, zero untranslated Korean fragments and all 14 journal tests passed. Optimized compilation, TypeScript, all 35 static pages, and exact compiled-article, task-link and local-image checks for all three development pages passed. The upload reported 136 changed assets and 512 reused assets.

The logged Worker version `cc66e510-b607-4f19-b849-ad383579ba39` was independently found at 100% traffic in deployment `e4f1561f-529f-4c54-9fb1-425fc6dbeee7`, created at `2026-12-03T17:20:12.940755Z`. [Deployment](deployment.md) records the full release mapping. The night-mode scene, seasonal scrolling, grounded buildings, font, compact layouts and pause/resume observations below remain valid evidence for the unchanged corrective application. No additional full browser run, day-mode preference change, physical touch test or FPS measurement is claimed for this narrative-only publication. The subsequent two-file receipt commit changes no rendered content and does not replace these exact final-content identifiers.

A focused live reader check then opened `/development/ko/#winter-first-seasonal-journey`. Its chapter anchor occurred once, the corrected-source and final-verification prose were present, and the page explicitly recorded that no separate repository was created. All seven final capture image elements appeared with the expected paths, localized alternative text and intrinsic dimensions, alongside the three earlier candidate captures. This confirms the new article and image markup reached the live reader; it is not an additional complete landscape or lazy-image-loading audit.

## Seasonal world corrections: native verification checkpoint - 4 December 2026

Corrective source [dc3eac6](https://github.com/hslcrb/iris-theme/commit/dc3eac6ca354a637fc533e2c214494a0c9da3122), tree `082da88d9245962743f696d94fc9ffcfe2715cd1`, received native build `dc26ec7d-51db-4c06-934f-e1b1f93abc91`. It was created at `2026-12-03T17:09:13.872Z`, began running at `2026-12-03T17:09:34.668Z`, and completed successfully at `2026-12-03T17:10:38.309Z`. The source addresses the defects observed in the first seasonal candidate; [Part XXXI](portfolio-development-log.md#winter-first-seasonal-journey) retains the implementation and correction chronology, while the earlier receipt below retains the initial defects.

The native log verifies canonical journal SHA-256 `46af51604bb99b37d849df825dc9e6c0c5dfebf37b65b8d2f3534d1e9c3abe15`, 109 prepared image assets, 362 headings per locale, zero untranslated source fragments in Korean, and all 14 journal tests passing. Optimized compilation completed in 9.0 seconds, TypeScript in 6.9 seconds, and 35 static pages were generated. All three development exports passed complete-article, task-link and local-image validation. These are native build durations, not runtime rendering measurements.

The deployment log reports 136 uploaded and 505 reused assets, and prints version `9fe5ba25-492d-43e3-8685-5b13cd40633b`. A separate deployments API read independently matched that version at 100% traffic in deployment `66ea5150-9c29-4cb1-a095-f9c8695b2a49`, created at `2026-12-03T17:10:34.249241Z`. The [deployment receipt](deployment.md) records the full source identity. The native pipeline and existing Worker configuration were unchanged.

### Corrected production journey and actual captures

A fresh night-mode production review exercised the corrective application. In the 1276-by-800 CSS-pixel desktop viewport, autumn at progress approximately 0.744 showed ochre ground, 46 visible trees and a reported render scale of 1.00. Summer at progress 0.5 showed green ground, the palace and grounded rural-house foundations, 82 trees and scale 0.65. Spring at progress 0.26 reported 104 trees and scale 0.65. The ending at approximately 0.999 reached the distant ocean with zero visible trees and scale 0.65. Reverse scrolling and rehydration at a mid-page position were also observed. These actual states establish the observed correction and journey behavior; they do not claim every possible scroll position or camera angle was exhaustively inspected.

The actual captures are [winter](images/development/2026-12-04-seasons-live-winter-final.jpg), [spring](images/development/2026-12-04-seasons-live-spring-final.jpg), [summer and the palace](images/development/2026-12-04-seasons-live-palace-final.jpg), [autumn](images/development/2026-12-04-seasons-live-autumn-final.jpg) and [the ocean ending](images/development/2026-12-04-seasons-live-ocean-final.jpg). These are production browser captures. They remain separate from the Blender comparison renders and initial-candidate failure evidence.

At a 386-by-844 compact viewport, document client width and scroll width were both 386 pixels in the inspected opening and palace layouts. The browser FontFaceSet check returned true for the exact Pretendard GOV face. While the pause control was pressed, the canvas render-progress value remained approximately 0.0001 across two readings; resuming allowed it to advance. The actual compact captures show the [winter opening](images/development/2026-12-04-seasons-live-mobile-winter-final.jpg) and [palace](images/development/2026-12-04-seasons-live-mobile-palace-final.jpg). This was browser viewport verification, not operation of a physical touch device.

The English route retained Lorem placeholder text and exposed English action labels to accessibility inspection. Returning to Korean reconstructed a ready scene at progress zero in the restored 1532-by-742 desktop viewport, with the exact font loaded, 104 trees, render scale 0.85 and no recorded console errors. The normal viewport was restored after the responsive checks. No new browser-control timeout occurred in this pass; the cause of the earlier timeout remains unestablished.

Adaptive pixel resolution was directly observed changing from 1.00 to 0.65, but actual frames per second were not measured. No claim of 60 FPS is made. The manually observed production journey was night mode. Day appearance and reduced-motion handling received source review, but were not manually exercised as hardware/browser preference changes in this pass. Physical touch, explicit WebGL/model-failure injection and every GPU/browser combination remain untested. The corrective application's runtime source did not change during these observations; later illustrated-journal commits must retain their own build identities.

## Winter-first seasonal world: native verification checkpoint - 4 December 2026

Source [2a17a09](https://github.com/hslcrb/iris-theme/commit/2a17a09e6587a8e748c6859773be2f305a05e652), tree `108db203f7a4f8144ca9378e925793c8cf8cdd07`, is the current seasonal-world content checkpoint. The [canonical bilingual journal](portfolio-development-log.md#winter-first-seasonal-journey) records the implementation, Blender work, asset provenance, local tests and the decision to retain all work in the existing repository. The [deployment receipt](deployment.md) identifies the native source-to-production correlation. Earlier magic-hour browser checks do not verify this replacement.

Native build `5b9b9939-7bf9-4eb1-898f-e77497638962` was triggered by the exact main source above at `2026-12-03T16:53:43.855Z`, began running at `2026-12-03T16:54:10.976Z`, and completed successfully at `2026-12-03T16:56:18.059Z`. Its log reports 14 journal tests passed and zero failed, optimized compilation in 17.6 seconds, TypeScript in 17.4 seconds, and 35 generated static pages. The automatic-entry, English and Korean journal exports each passed the complete compiled-article, task-link and local-image checks. These native-build durations do not measure runtime rendering or interaction performance.

The journal compiler used exact Markdown SHA-256 `1a0d1ca1578b31c3cea7f5759d7af3a680f60cfc7fc78cb1cc7db97e8e4bdd87`, prepared 106 image assets and produced 355 headings in each locale with zero untranslated source fragments in Korean. The deployment log reports 146 changed assets uploaded and 492 reused. Its logged Worker version `1d9182cd-d50c-4b48-9af4-3929b1a10178` independently matched deployment `7c20600d-e225-4493-b90e-e1a17217bad8` at 100% traffic, created at `2026-12-03T16:56:11.339454Z`.

### Initial production observations and corrective boundary

The first production night/winter scene reached ready state, and the browser font check confirmed Pretendard GOV loaded. Native scroll progress was observed at approximately 0.332 in spring and 0.751 in autumn. A later pause/resume retry worked. These observations do not close visual verification: seasonal ground incorrectly remained white, and seven rural-house foundations appeared to float because their placement used a centre terrain height rather than an appropriate grounded foundation across the footprint. Runtime seasonal material behavior and Blender terrain/foundation placement are being corrected separately.

An initial screenshot or pause-control attempt timed out. The cause of that browser-control timeout was not established, so it is not attributed to GPU overload. A bounded-rendering change addresses the independently identified cost of rendering every tree batch; its effect and the completed scene still require verification against the corrective source. The first candidate's successful build is retained as history rather than relabelled as proof of the correction. No frame-rate result, physical touch-device test or browser asset-failure exercise is claimed. All earlier magic-hour browser results remain attached to that historical release.

## Into the World: source-build and deployment verification - 4 December 2026

Candidate source [635fa5a](https://github.com/hslcrb/iris-theme/commit/635fa5a11f6e06c70127c6181a6857513c436bc7), tree `08aa5824c2a392ccb320123f873690fd989ef692`, introduces the current Third Portfolio's Blender landscape and interactive introduction. This section reports the independently retrieved native build and activation evidence for that exact source. The [detailed bilingual journal](portfolio-development-log.md#into-the-world-magic-hour) records implementation and local checks; [Deployment](deployment.md) retains the full release correlation. Later captures, documentation changes and source corrections require their own checkpoint rather than inheriting this candidate's identifiers.

Native build `d054b4e9-c423-476c-a32d-3e3e348bef1e` was created by the main-branch push at `2026-12-03T16:01:37.347Z`, began running at `2026-12-03T16:02:26.566Z`, and completed successfully at `2026-12-03T16:03:58.963Z`. Its log reports all 14 journal tests passed, optimized compilation in 16.0 seconds, TypeScript in 12.6 seconds, 35 generated static pages, and successful exact compiled-article, task-link and local-image checks for the automatic-entry, English and Korean development pages. Those durations are native-build observations, not browser performance measurements.

The compiler prepared 100 existing image assets and used canonical Markdown SHA-256 `3f9f5b777f29dcb0c3f24ca08dda4a93a5d29006ad93c609655ba2f517dbd82e`. Both editions contain 337 headings and the Korean edition contains zero untranslated source fragments. The deployment step uploaded 137 new or changed assets and reused 493. It printed Worker version `7952b577-80a0-4491-ba19-7189fc2fffa0`; a separate deployments API read found exactly that version at 100% in deployment `f631c94b-7180-4b39-8f3e-31bcc50d758c`, created at `2026-12-03T16:03:51.490366Z`.

### Production browser observations after candidate activation

After native activation, the production hero reported `data-scene="ready"` with the real GLB loaded. The desktop hero measured 1532 by 700 CSS pixels and its canvas drawing buffer measured 1915 pixels wide. The inspected console contained no warnings or errors. The Korean first and second introduction lines were both observed. During their transition, an incoming line measured `translateY(52.2919%)`; its initially blank typed state subsequently became the second line. These are observed animation states, not a claim of a measured frame rate or a complete visual equivalence between every Blender and WebGL pixel.

The pause control became pressed and retained identical visible text and transform values across a six-second observation interval. Resuming returned its pressed state to false. The native Explore link navigated to `#portfolio-entry-title`; the destination heading settled at 100 CSS pixels from the viewport top. The requested compact viewport was 390 by 844 pixels, with an actual document width of 386.4 pixels accounting for the scrollbar. No horizontal overflow was observed, and the title's measured bounds began at x=58.39 with width 269.61 pixels. This is a responsive browser viewport check, not a physical touch-device exercise.

The English locale link preserved the current fragment. Its client-side navigation reconstructed the scene, which again reached ready state without a recorded console error. A partially typed English line was observed; returning to Korean also produced a ready scene. The first automated English-link click encountered a browser-control timeout, after which a fresh snapshot allowed the check to continue. That control timeout is not reported as an application runtime error. The viewport override was reset to the normal desktop view after verification. No application source correction was needed for these observations.

Reduced-motion and explicit WebGL/model-failure conditions were covered by the source verification described in the journal, but were not manually injected in the production browser. No fresh physical-device result, frame-rate measurement or live fallback exercise is claimed. The pre-activation observation of the preceding hero remains a historical rollout observation rather than a failed post-release check. Earlier release tests are not relabelled as testing this source.

## Verified complete bilingual journal source - 4 December 2026

Source [1a04e73](https://github.com/hslcrb/iris-theme/commit/1a04e73afd404bf078deaf7af6d19e5aa2490e9e) preserves the preceding English journal exactly after removal of new entries and bilingual markers; the existing historical Korean translation catalog is unchanged. The single canonical Markdown now includes paired English and Korean authored blocks for the earlier untranslated compiler account and the new detailed account. The compiler validates marker order, heading levels, block structure, literal evidence and translation coverage, then generates each language independently. Missing or conflicting authored translation is rejected rather than published as a source-language fallback. The durable role-based development workflow is documented in `AGENTS.md`; actual external subagent execution was unavailable, so implementation, writing, verification and release recording were performed as separate passes.

Native build `b6b37e37-5147-4cd6-af9d-934db82c0405` reported all 14 journal tests passed, including the new distinct-edition fixture. It compiled source SHA-256 `6b774cc01b7c32baf5c5f4396e598b6a7d27dc6ced61286937bf2514b627b840`, prepared 100 image assets, emitted 327 English and 327 Korean headings, and reported zero source-language fragments in Korean. Next.js optimized compilation, TypeScript, static generation and the postbuild full-article, task-link and local-image checks passed for `/development/`, `/development/en/` and `/development/ko/`. Cloudflare recorded successful completion at `2026-12-03T15:24:53.412Z`; version `864f8142-cec5-4a08-93e1-c2b9bee0cc16` was independently observed at 100% of deployment `cd50e68b-52a0-46dc-81e4-987355be8f11`. Non-blocking Node module-type warnings were emitted. Browser interaction and independent public HTTP response tests were not performed for this release. No new screenshots were generated for this compiler and documentation change.

## Verified Markdown-only development journal pipeline - 4 December 2026

The source implementation [1f4055b](https://github.com/hslcrb/iris-theme/commit/1f4055b775a59868ccc317210a5a2d68339b685b) passed all thirteen journal tests in native build `38778f2a-83db-4fc1-beb0-8b2891568a6d`. The later production typecheck rejected the JavaScript callback's inferred zero-argument signature. The build failed before deployment; the defect and correction are recorded in the canonical journal rather than omitted. The corrected source [542ad08](https://github.com/hslcrb/iris-theme/commit/542ad0840e92cf72327f89665a58bce9956a8f93) then passed the native prebuild suite (13 passed, 0 failed), optimized compilation, TypeScript check, static generation and all three postbuild export assertions.

The compiler logged Markdown SHA-256 `91943f64b5a76c6a03916bdbe91cbf04813f07124bfae24608fee046654ca781`, 322 headings in each edition, 16 uncached source-language fragments in Korean, and 100 prepared image files. The prepared-image count is an asset inventory, not a claim that every image is referenced. The test suite compared heading IDs, tasks, full localized structure, links, image dimensions, stale-translation rejection, Markdown-only additions and the compiled artifact against the current source renderer. The postbuild script confirmed the exact compiled article was present in `out/development/index.html`, `out/development/en/index.html`, and `out/development/ko/index.html`, with generated task links and targets and referenced local images. The Korean reader includes a source-language disclosure when a historical translation is missing.

Native build `19839432-50ae-4a59-8098-43860e2a5e5d` succeeded, and the logged Worker version `1aefeb66-8a77-4cbd-a95f-2b7ff6619b54` matched active deployment `258664b4-7ebf-4c19-9ac8-05de99e3b9da` at 100% traffic. This is an actual build/export and deployment check, not a new responsive browser or visual regression run. The [architecture diagram](images/development/markdown-journal-pipeline.svg) is an explanatory authored SVG, not a browser screenshot. No live capture or physical-device check is asserted. The previous Korean catalog blob was not modified by either compiler commit; no per-entry TSX edit or new translated JSON is necessary for publishing complete Markdown. See [the full journal account](portfolio-development-log.md#markdown-journal-pipeline) and [deployment receipt](deployment.md).

## Verified illustrated skyline journal publication - 3 December 2026

The final illustrated account was published by [PR 26](https://github.com/hslcrb/iris-theme/pull/26), merge `f4c3480260aaeccdeb5876240dbd3dc29086dc7e`, tree `8cefab6ba883cd4d28b955781299dfbdff83c277`. Its exact-head assisted review is [COMMENT 6162144441](https://github.com/hslcrb/iris-theme/pull/26#pullrequestreview-6162144441). Native build `1477e874-36dc-4605-8b31-1184f83430e6` completed successfully at `2026-12-03T01:33:01.558Z`. The logged Worker version `bc2842b0-0248-4294-a8ed-1ec1314f839e` independently matched deployment `39e8840d-7e02-4ccc-b5fb-849db2487ad3` at 100% traffic. [Deployment](deployment.md) records the full release correlation.

Fresh production-reader inspection found the complete Korean production-observation section and 93 article image elements. The newly published fragment settled at y=125.84375 beneath the 90-pixel fixed header in the 1920-by-855 viewport. All four new journal captures loaded through native scrolling and had natural sizes matching their declared intrinsic sizes: two 1916-by-853 desktop JPEGs and two 386-by-835 compact JPEGs. Document client and scroll widths both measured 1916 pixels. The large initial position during the existing smooth navigation is retained as an intermediate observation, not misreported as the settled destination. These focused live observations supplement the complete English, Korean and automatic-entry export comparisons already recorded below.

The [structured illustrated-journal record](references/contribution-skyline-journal-verification.json) retains both the frozen-source audit and this publication result. The final receipt-only update changes no application implementation, canonical prose, translation or capture bytes. No repeat of the 67 application tests or unperformed physical-device checks is claimed for these non-rendered receipts.

## Verified contribution skyline source, export and production interaction - 3 December 2026

**Status at the PR 25 checkpoint: the source passed the integrated tests, production export and exact native build-to-Worker verification; fresh production observations exercised preview, selection, navigation, emphasis and responsive layout.** The source is [PR 25](https://github.com/hslcrb/iris-theme/pull/25), merged as [`5a441ad82855a600613069923d51c49569571c41`](https://github.com/hslcrb/iris-theme/commit/5a441ad82855a600613069923d51c49569571c41), tree `56e68d727a45e91ea36e4411fba1aa86f19544a3`. [Deployment](deployment.md) records the release identities, and [Part XXVI](portfolio-development-log.md#contribution-skyline) retains the detailed decisions, observed source defects and corrections.

### PR 25 tests and independent frozen-export inspection

| Check | Observed result |
| --- | --- |
| Assisted source review | COMMENT [6161948359](https://github.com/hslcrb/iris-theme/pull/25#pullrequestreview-6161948359) on exact head `f0408c5ffc7194bb341ab4baca63a7ac5f54b1b1`; not human approval |
| Integrated suites | 67 passed: 22 portfolio, 17 hero, 17 presentation and 11 journal checks |
| Portfolio coverage | 4 retained locale tests, 10 contribution model/data/geometry tests and 8 extracted-scene behavior tests |
| Lint and TypeScript | Zero lint errors, two unchanged diagonal-review warnings; typecheck passed |
| Production build | Passed; 23 routes; 422 files totaling 43,968,478 bytes before the illustrated journal update |
| Retained original demonstrations | 13 complete payloads and 35 exact source files verified during preparation |
| Genuine static contribution data | Both locales contain exactly 368 dates and counts from 30 November 2025 through 2 December 2026 |
| Intensity colors | Every cell retains its official GitHub level, mapped to `#171c1a`, `#193d30`, `#2c6d50`, `#58aa7b` and `#a6e3bd` |
| Accessible static alternatives | 368 matching native table rows and 368 fallback SVG cells in each locale; no fabricated dates |
| Server-rendered total | `25,455` in both locales, equal to the sum of the saved records; profile link stays in the same tab |
| Complete journal articles | Exact inclusion of all 813,698 English and 496,567 Korean rendered characters |
| Canonical journal structure | 310 headings; five date groups and 282 tasks; Part XXVI present in both languages |
| Earlier journal destinations | All 305 previous heading IDs and all 330 previous article IDs preserved |
| Korean source coverage | 1,734 of 1,734 current fragments translated; none missing |
| Journal images | 89 occurrences / 86 unique files in each locale; intrinsic dimensions and exported bytes match the canonical assets |
| Native markup and destinations | Both portfolio locales and both explicit journal locales inspected; no duplicate IDs, unresolved ARIA or local fragment targets, nested interactive controls, invalid direct list children or unnamed buttons; local links and images resolve |

The [structured export record](references/contribution-skyline-export-verification.json) was produced from the finished `out/` files with a DOM parser, exact complete-article comparisons and independent image metadata reads. Each portfolio page has one main landmark, one h1, 24 unique IDs, 12 valid ARIA targets and 170 resolved local image elements. Each explicit journal page has one main landmark, one h1, 345 unique IDs, 313 checked local fragments and 89 resolved image elements. This is a focused native markup inspection, not a complete HTML conformance certification.

The contribution tests compare every stored record and official intensity with the adapted model. They cover partial weeks, UTC leap dates, genuine gaps, rejected malformed responses, totals and streaks, first-use Home/End, bounded navigation and polygon hit testing. Camera projection, bar heights and the weekly wave are compared with the archived supplied source. The eight scene tests execute the actual extracted drawing engine against simulated canvas, pointer, keyboard, observer and frame surfaces. They check hover exit, persistent pinning, fresh-data reconnection, legend emphasis, reversible morphs, idle stopping, reduced motion, horizontal orbit, native vertical intent, missing-canvas fallback and teardown. These simulations do not constitute physical touch-device or live-browser observations.

The saved total and 368-day range describe the committed fallback at export time. A successful runtime refresh may legitimately return different dates and a different total. The static audit did not request the public contribution service or inspect external destination availability. It does not replace verification of the live interaction.

### Fresh production interaction observations

The production page was reloaded before inspection so the new canvas initialized. Desktop observations used a measured viewport of 1920 by 855 pixels and a document width of 1916 pixels. The Korean page initially exposed the saved 25,455 total, then changed to the successfully refreshed 25,675 total with 369 records ending on 3 December 2026. The runtime values below belong to that observed response unless another response is explicitly identified.

| Interaction | Observed production result |
| --- | --- |
| Hover the Skyline control | Effective view became `3d`, completed phase `1`; committed view stayed `2d` |
| Leave the preview control | Effective view settled back to `2d`, phase `0` |
| Click the Skyline control | The selected `3d` view remained committed |
| Hover the tallest bar | Tooltip showed 26 October 2026 and 1,900 contributions, matching the native daily table |
| Click that day, then move away | The same date and tooltip remained pinned |
| Escape | The inspected date cleared |
| Home | Selected the first actual date, 30 November 2025, with zero contributions |
| End | Selected 3 December 2026 with 50 contributions in the Korean response |
| ArrowLeft from the final date | Selected 26 November 2026 with 206 contributions |
| ArrowUp from that date | Selected 25 November 2026 with 247 contributions |
| Enter, then pointer exit | The 247-contribution day remained pinned; Escape cleared it afterward |
| Hover intensity level four | Highlight level became `4` while the control's pressed state remained false |
| Click that level, then move away | Highlight level remained `4`, with pressed state true |
| Click the same level again and leave | The retained highlight cleared |
| Native horizontal 110-pixel drag | The skyline visibly rotated; the reset-angle control was exercised afterward |
| English keyboard view selection | Tab from the focused Flat control previewed Skyline while the committed state stayed flat; Enter committed Skyline |

The English page made a separate later request and displayed 25,685 contributions across 369 dates, with 61 on 3 December and the same 1,900-contribution busiest date. Summing that actual native table produced exactly 25,685. The two requests are recorded independently; the difference is not described as an animation error or assumed to affect only the final day's count. The sampled desktop and English error logs were empty. That observation does not establish all browser engines or every session as error-free.

The narrow check used a measured 390-by-844 viewport. Both document client width and scroll width were 386 pixels, so no horizontal document overflow was observed. The chart's width was 346 pixels and its canvas was 346 by 220 pixels, with the 3D view committed. The final-day tooltip showed 3 December and 50 contributions. Its measured rectangle was x=255.70, y=408.68, width=101.64 and height=59.39 pixels, entirely within that viewport. Opening the native Daily records disclosure exposed 369 rows, beginning with zero contributions and ending with 50; it was then closed. The computed canvas `touch-action` was `pan-y pinch-zoom`. A narrow viewport and a computed touch policy are not a physical touch-device test.

The [flat desktop](images/development/contribution-skyline/desktop-flat.jpg), [desktop tooltip](images/development/contribution-skyline/desktop-tooltip.jpg) and [final desktop](images/development/contribution-skyline/desktop-final.jpg) files are actual 1916-by-853 JPEG captures. The [mobile skyline](images/development/contribution-skyline/mobile-skyline.jpg) and [mobile tooltip](images/development/contribution-skyline/mobile-tooltip.jpg) files are 386-by-835 JPEGs. The canonical illustrated account uses the flat desktop, desktop tooltip, mobile skyline and mobile tooltip; the final desktop remains separate receipt evidence. The [structured live record](references/contribution-skyline-live-verification.json) preserves the observations independently of these still images, which alone cannot prove animation or pointer behavior.

The viewport was reset to 1920 by 855. The final retained page was the Korean portfolio with committed `3d` and completed phase `1`, marked for review. Physical touch input, operating-system reduced-motion switching, assistive-technology announcements and a new complete browser pass over unrelated portfolio sections were outside this production review. Reduced-motion, touch intent and teardown are covered by the explicitly identified scene simulations above, not represented as those unperformed browser checks.

### Exact source activation and receipt boundary

Native build `7dd27bc0-fd52-4793-a305-16a928c96c42` built the merged source through the existing main-branch integration. It was created at `2026-12-03T01:09:51.168Z` and stopped successfully at `2026-12-03T01:11:09.322Z` (10:11:09 Asia/Seoul). Its logged Worker version, `9a380071-1a68-40cb-bc77-5f1864fcf83a`, matched the independently observed deployment `a54cdd07-c63c-4941-91ec-513b340697cb`, created at `2026-12-03T01:11:02.960239Z`, at 100% traffic. No manual deployment was used.

The tests, complete-export metrics and live observations in this section identify the PR 25 content checkpoint. A subsequent illustrated journal publication adds this measured account and four production screenshots to the canonical narrative and its corresponding Korean translation, requiring a fresh complete export and native build. These non-rendered receipts and the structured records retain the PR 25 evidence as that later publication proceeds. The separate journal release has its own source and deployment identities; it does not retroactively change the dates, totals or viewports observed here.

### Fresh illustrated-journal export checks

The complete production-observation continuation and four article captures were added after the PR 25 source review. All eleven journal checks passed again on that final source and its complete Korean catalog. The production build passed with twenty-three routes, 427 files and 44,363,061 bytes. The [separate illustrated export record](references/contribution-skyline-journal-verification.json) confirms exact inclusion of the complete 824,100-character English and 502,976-character Korean articles, every one of their 312 headings and 284 tasks, and all 93 image occurrences with correct canonical bytes and actual dimensions. All 310 PR 25 headings and 336 prior article IDs remain available. The current translation contract covers 1,751 of 1,751 fragments; all 1,735 previously accepted catalog entries remain unchanged.

Both journal exports have 347 unique IDs, 315 valid local fragment targets and 93 resolved image elements. The native-markup inspection again found no duplicate IDs, unresolved ARIA references, nested interactive controls, invalid direct list children or unnamed buttons. Both portfolio exports still contain the same 368 genuine saved days and true 25,455 server-rendered total. The source hash is `9431a40c9844767e49a350c9d3e27be9734725d4e378629572d8105feee9faec`. No application code changed after the measured production interaction, so these fresh content gates supplement the recorded sixty-seven source-release tests rather than claiming a repeated full application run.

## Verified journal handoff and fragment positioning - 2 December 2026

**Status: the recovered image-layout correction passed source, export and native deployment checks, and fresh production observations confirmed stable settled fragment positions in the tested Korean and English layouts.** The verified source is [PR 23](https://github.com/hslcrb/iris-theme/pull/23), merged as [`5724bf2b7dc507aa65cda8ad438762d6b72adb99`](https://github.com/hslcrb/iris-theme/commit/5724bf2b7dc507aa65cda8ad438762d6b72adb99), tree `906dbfd0526a5c7bf340521ff5719e57f7291af5`. [Deployment](deployment.md) records its source publication and exact build-to-version correlation. The [structured image-layout record](references/journal-image-layout-verification.json) accompanies the measurements below.

### Fresh local checks and complete export

| Check | Observed result |
| --- | --- |
| Source review | COMMENT review [6146126148](https://github.com/hslcrb/iris-theme/pull/23#pullrequestreview-6146126148) on head `49bc9bb2d1173cfeb4356b3abd644b20402ad10c` |
| Integrated regression suites | 49 passed: 11 journal, 17 presentation, 17 hero and 4 locale checks |
| Final journal repeat | All 11 checks passed after the continuation narrative and Korean translation were complete |
| Lint | 0 errors; the same 2 existing warnings in the untouched diagonal-review component |
| TypeScript and production build | Passed; 23 generated routes |
| Frozen local output | 420 files; 43,487,388 bytes |
| Canonical source | 734,449 UTF-8 bytes; SHA-256 `c9ba2ee9a74e26fd34e606e01e068a2bcaf8aef158fe28b595fe23baddf04658` |
| Complete English article | All 800,883 characters present in the automatic entry and explicit English export |
| Complete Korean article | All 488,943 characters present in the explicit Korean export |
| Current-source translation coverage | 1,714 of 1,714 fragments; zero missing; 1,697 earlier accepted entries unchanged |
| Canonical structure in both languages | 305 headings; 4 date groups with 278 tasks; matching image sequence and destinations |
| Journal image references | 89 occurrences and 86 unique files; local references resolved |
| Image dimension preparation | 92 local assets have generated metadata; emitted images reserve their actual local aspect ratios |
| Native markup audit | Seven exported pages checked without contract errors: both portfolio locales, both nested presentations and all three journal routes |
| Journal export identifiers | 339 unique IDs in each automatic, English and Korean journal page |
| Authored whitespace | Passed |

The local complete-content comparison checked the current source against its actual exported articles, rather than relying on old pass counts. The journal tests compare emitted image dimensions with the real local assets in both languages, reject missing dimensions and retain full translation, heading, table, destination and date contracts. The generated manifest includes assets not currently referenced by the article, so its 92 records are not described as 92 visible journal images. All native-markup audit error arrays were empty for the seven inspected pages.

Source publication used the authorized GitHub connector after HTTPS Git push failed for lack of a username. Every uploaded blob and the final tree matched the verified local bytes. The recovered PR 22 implementation and its two original screenshots matched PR 23; its remaining five-file difference concerned continuation, evidence and receipts. PR 22 was closed only after PR 23 merged, with its branch retained. That comparison protects the interrupted work without counting the older PR as a second newly deployed implementation.

### Fresh production-browser observations

The browser review first reproduced the previous layout limitation. On the PR 21 page, all 86 inspected image elements lacked width and height attributes, and the selected late task target was 11,182.21875 pixels below the viewport. That is the observed pre-release position, not a calculated image-shift total or a measurement of a single image's effect.

After the exact PR 23 version activated, every one of the 89 journal image elements had intrinsic width and height. Fragment navigation was then checked in the following actual layouts. Positions are the target element's settled top relative to the viewport, in CSS pixels.

| Tested page and destination | Measured viewport | Settled target top | Header bottom | Loaded images at the recorded sample |
| --- | --- | ---: | ---: | ---: |
| Korean journal, earlier task fragment | 1920 by 919 | 126.34375, unchanged in two observations | 90 | 10 |
| English journal, the same fragment | 1920 by 919 | 125.703125 | 90 | 26 |
| Korean journal, latest continuation fragment | 390 by 844 requested | 126, unchanged in two observations | 108 | 25 |
| Korean journal, continuation after restoring desktop | 1920 by 919 | 126.15625 | 90 | Not recorded for this final sample |

The English check also observed document language `en`. The Korean mobile document measured 386 pixels wide and showed no horizontal overflow. The desktop observations likewise showed no horizontal overflow. The targets remained below their respective fixed headers. Immediate intermediate samples taken while the existing smooth scroll was still moving are not used as final destination positions; the repeated settled observations support the reported result.

The saved [desktop image](images/development/semantic-motion/journal-anchor-after-desktop.jpg) is a 1916-by-917 JPEG, and the [mobile image](images/development/semantic-motion/journal-anchor-after-mobile.jpg) is a 386-by-835 JPEG. These are dimensions read from the actual saved files, separately from the browser viewport measurements. They depict the live corrected reader after PR 23, while the earlier `journal-korean-desktop.jpg` and `journal-korean-mobile.jpg` remain evidence of the PR 21 layout before image geometry was reserved.

Four observed `pickerOverlay` SyntaxErrors originated in extension `content.js`; no application error was observed in this focused review. This identifies the inspected error source and does not claim a clean console across every session. The viewport override was reset after inspection and the relevant live journal tab was retained as the review deliverable.

### Exact source activation and coverage limits

Native build `d7c460e2-6087-4ea4-ae63-e07d10a11521` was created by a `main / push_event` for exact merge `5724bf2b7dc507aa65cda8ad438762d6b72adb99` at `2026-12-02T07:02:47.903Z` and stopped successfully at `2026-12-02T07:04:09.157Z` (16:04:09 Asia/Seoul). Its log reports Worker version `54fac85d-51f7-44a6-80f3-fb2a7c92faa3`. An independent deployment read identified `96de0481-4678-42eb-9a94-51c27e69e30a`, created at `2026-12-02T07:04:05.029512Z`, with 100% traffic on that same version. The native build generated 23 routes, compiled in 6.3 seconds, completed TypeScript in 5.9 seconds and uploaded 85 files while reusing 335. Automatic builds, disabled previews, `main` and all-path inclusion were re-read without changing the pipeline.

The source, export, API and browser checks establish the behavior and release identities actually observed. They do not establish remote byte-for-byte identity of every asset, all browser engines or every possible fragment. Physical mouse and trackpad gestures, the Alt-key Deep-mode gesture, operating-system reduced motion and a fresh full-application visual pass were not part of this focused reader review. Previously recorded React colors, CyberGuardians identity, shared markers and presentation interactions remain historical evidence for their corresponding releases.

Adding the two post-release captures raises the prepared asset inventory from 92 to 94; the canonical article still references 89 image occurrences and 86 unique files. The later inventory is receipt evidence, not a revision of the frozen PR 23 export metrics.

The application, complete English narrative and Korean catalog are frozen at the PR 23 source identified above. These non-rendered receipts, structured observations and post-release screenshots add the verification evidence without changing that narrative to embed its own future release identifier. Their subsequent publication remains subject to the existing all-path build trigger; the metrics and browser observations in this section continue to identify the tested PR 23 content checkpoint.

## Semantic interface and complete bilingual journal - 2 December 2026

**Historical release status: PR 21 passed the complete bilingual source, export and native-markup checks and reached its verified automatic deployment. Its later browser review confirmed language navigation and responsive layouts, then exposed an image-loading defect at fragment destinations. The image-geometry correction was prepared locally at the handoff; its deployment and fresh live result are recorded separately when performed.** [Deployment](deployment.md) records the exact source-to-build-to-Worker correlation. [Part XXV](portfolio-development-log.md#semantic-references-and-localized-journal) retains the complete development account, the unsuccessful initial explanations and their later corrections.

### PR 21 source and complete localized reader

| Check | Observed result |
| --- | --- |
| Final source, tree and review | PR 21 merge `5ae86723352141c290742acc2b14c0aac2c35032`, tree `98bedfa652fa064d55b69ec4feae184ffd0f844e`, exact-head COMMENT review `6145486630` |
| Final integrated suites | 48 passed: 10 journal, 17 hero, 4 locale and 17 presentation checks |
| Final lint and TypeScript | 0 lint errors, 2 unchanged archived-review warnings; production TypeScript passed |
| Final production export | 23 routes; 416 files; 42,902,261 bytes |
| Canonical English Markdown | 723,805 UTF-8 bytes; SHA-256 `19e5ed5d537cbba2fc0b96dfb8566b1641ad8f578e3f148d92bef889fd39d757` |
| Complete rendered English article | All 787,163 characters preserved in the automatic entry and explicit English export; actual JSX article 787,639 UTF-8 bytes |
| Complete rendered Korean article | All 480,175 characters preserved in the explicit Korean export; actual JSX article 952,205 UTF-8 bytes |
| Current-source Korean coverage | 1,697 / 1,697 fragments, zero missing; catalog SHA-256 `e4626058b9405cfd866ed23203cd635816477bc2d4cd9ad47a45f41e36f07cb2` |
| Heading IDs, task membership and fragments | Actual JSX SSR: 303 matching headings, 335 unique IDs and 306 valid fragment links in each locale; matching canonical task groups and membership |
| Lists, tables, paragraphs, links and images | Actual JSX SSR: 1,194 paragraphs, 8 tables with 202 cells, 1 source list with 26 items, and 86 image occurrences / 83 unique files in each locale; corresponding-block code and destinations preserved |
| Actual exported HTML | Seven exported pages checked: both main locales, both nested presentations and all three journal routes; no contract errors. Each exported journal has 337 unique IDs, including the shared layout. |
| Automatic and explicit language routes | Seven source-effect model scenarios passed; explicit URLs, saved preference, browser preference, blocked storage, native links, fragment and language cleanup checked. This model is separate from the live browser. |
| PR 21 live localized reader | Automatic Korean entry, saved English preference, fragment-preserving language links and desktop/mobile layouts observed; lazy image loading moved late fragment destinations, requiring the subsequent correction. |

The source review preserves the full English article at `/development/` as a no-JavaScript fallback. The automatic entry then uses a valid saved choice before the browser's supported-language order and retains the current fragment. Explicit `/development/en/` and `/development/ko/` routes remain explicit even when browser or saved preferences differ. The manual controls are ordinary language links; failure to read or write localStorage does not block navigation. The Korean page and article have `lang="ko"` in their server-rendered markup, and the language effect updates the document language after hydration with cleanup. Metadata includes localized canonical addresses and English, Korean and default alternates. These design properties are distinct from final measured browser behavior.

The Korean catalog is a derived translation with source hashes and mixed provenance: bounded Gemma inference plus source-compared corrections and complete agent-translated missing fragments. Structural checks and targeted meaning reviews found and corrected real errors, including date meanings, strict thresholds, code-versus-presentation terminology, omitted sentences and swapped dimension semantics. The record does not claim independent manual review of every translated sentence. The free inference allocation later returned HTTP 429/error 4006; generation stopped without a plan or billing change, and the remaining fragments were completed by direct source comparison. No inference runs in a reader's browser.

### PR 21 localized reader observations and the remaining geometry defect

The automatic `/development/` entry selected Korean in the actual browser. Switching between the explicit English and Korean routes preserved the current fragment in both the links and destination URLs. A later automatic entry respected the saved English preference. The observed automatic dark background remained RGB 0, 0, 0. The wordmark retained its Deep-mode trigger, but a supported physical Alt-key gesture was not exercised; these observations do not freshly verify that separate gesture.

The recorded desktop viewport was 1920 by 863 and the actual saved capture is 1916 by 861 pixels. The mobile request was 390 by 844 and its saved image is 386 by 835 pixels. The inspected layout showed the localized header, language controls, date groups and complete article without horizontal overflow. [Desktop](images/development/semantic-motion/journal-korean-desktop.jpg) and [mobile](images/development/semantic-motion/journal-korean-mobile.jpg) evidence belong to this initial PR 21 layout before image dimensions were reserved.

A subsequent native fragment jump exposed the defect: its target ID was correct and unique, but the target moved thousands of pixels while the observed loaded-image count rose from seventeen to thirty. The earlier images had neither width nor height attributes, so their delayed expansion changed the downstream layout. Preserving a fragment string during language navigation and keeping that target in the intended viewport position are distinct checks. The earlier successful language observations do not prove the latter.

The recovered correction reads orientation-aware local metadata with the already locked Sharp 0.35.6, generates `public/images/development/dimensions.json` during journal preparation and requires positive integer dimensions for every rendered image. The CSS keeps responsive width and automatic height. An independent read-only audit during continuation repeated the eleven journal tests and eleven direct step-state and wheel tests successfully, and the whitespace check passed. Those checks used the recovered source and existing generated manifest; they were not a fresh full production export or a live-browser check. The complete `test:journal` command prepares the manifest before testing, and `prebuild` also generates it. No blocking source finding was identified in this focused audit.

### Intermediate complete-export checkpoints

All four earlier checkpoints generated twenty-one routes and preserved their entire current English source. The image column gives total occurrences followed by unique files; the export column gives file count followed by bytes. These numbers belong to their individual frozen sources, not to the final bilingual build.

| Checkpoint | Canonical bytes | Complete article characters | Headings | Images | Export files / bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| PR 17 | 697,616 | 759,325 | 296 | 78 / 75 | 398 / 31,756,649 |
| PR 18 | 700,726 | 762,670 | 297 | 79 / 76 | 399 / 31,949,967 |
| PR 19 | 710,034 | 772,665 | 299 | 86 / 83 | 406 / 33,078,499 |
| PR 20 | 718,006 | 780,933 | 301 | 86 / 83 | 406 / 33,125,381 |

The PR 17 export audit checked actual main, presentation and journal HTML for unique IDs, valid fragments and ARIA targets, named native controls, image alternatives and invalid nested interactive elements. The interface release passed the thirty-seven retained regression and state checks. PR 19 extended the standard presentation command to seventeen checks: six existing presentation/export checks, five step-state checks and six wheel-gesture checks. Its full illustrated English journal passed five tests. Those source checks do not substitute for physical input or measured layout observations.

### Authorized production-browser observations

The owner expressly permitted browser work for this task, superseding the earlier task's no-browser restriction. The following focused observations followed the PR 18 source activation; they are not relabelled as a second full visual pass on the final localized source.

- With the React row reset using native Home, the first tile at x=0 and its repeated tile at x=1676.5 both showed cyan glass. Claude, Cursor and Git also displayed their intended colors. The preceding PR 17 browser result had shown the repeated React tile white, so the two-dimensional palette alone is recorded as insufficient. The integer-cell wrap correction supplied the successful visible result.
- Successive main-page DOM reads showed the headline's cursor, partial Korean words, emerging AI text and completed title with opacity increasing from 0.0407184 to one. The actual white department PNG loaded at 36 by 36 pixels beside 29-pixel identity text. Project selection through the wheel showed the shared yellow marker on the selected Hetras and Sejong captions.
- Hetras at 1920 by 1080 occupied a 1724-by-972 stage at x=96 and y=54. Its first-to-second-beat heading rectangle remained x=100, y=357.59375, width=670.59375 and height=190.3125, with computed transform `none`. This directly verifies stationary text for that measured transition.
- The Deeperence reference contained all eighteen native analysis rows. Its surface was RGB 247, 246, 240, with white and RGB 241, 241, 232 stripes. Scrolling its article by 620 pixels left the deck at beat zero. At 390 by 844, the 880-pixel table sat in a 337-pixel horizontal region; ArrowRight changed scrollLeft to 40 while the deck stayed at beat zero.
- Hetras at 390 by 844 occupied a 347-by-759.625 stage at x=19.5 and y=42.1875; the document was 386 pixels wide. Its ending link opened the canonical `/third-portfolio/pres-2/` in the same tab.
- Sejong at 1280 by 720 retained the audience-question heading rectangle at x=399.921875, y=232.0625, width=476.15625 and height=198.375 when the selected audience changed. Its marker was `#ece954`. At 812 by 375, the contained stage measured 726.8125 by 337.5 at x=40.59375 and y=18.75, and the document was 808 pixels wide.
- The English main page at 760 by 900 retained distinct navigation and language-control regions within its 756-pixel document. Native horizontal navigation scrolling reached scrollLeft 95 and brought the final Journal destination into view. The white department mark remained visible.

The actual captures are [the repeated-color defect](images/development/semantic-motion/react-wrap-before.jpg), [corrected repeated tiles](images/development/semantic-motion/react-wrap-after.jpg), [restored headline](images/development/semantic-motion/hero-restored.jpg), [selected-project marker](images/development/semantic-motion/project-marker.jpg), [desktop native analysis](images/development/semantic-motion/deeperence-desktop.jpg), [mobile analysis](images/development/semantic-motion/deeperence-mobile.jpg), [Sejong emphasis](images/development/semantic-motion/sejong-marker.jpg) and [short-landscape containment](images/development/semantic-motion/sejong-landscape.jpg). An initial viewport override affected a different tab; only explicitly remeasured target viewports support the values above. The sampled console had two duplicate `pickerOverlay` declarations from an extension content script and no observed application error.

### Actual input sequence and bounded gesture result

The initial and PR 19 production checks each showed a single automation scroll command moving from audience-question beat two to beat zero. All twelve JavaScript URLs in the PR 19 page matched its isolated export, including the new wheel helper, so that observation did not result from a stale bundle. A temporary query-only observer was subsequently deployed through PR 20 to measure the events instead of increasing the idle timeout without evidence.

The retained trace has eleven native events at a measured 1280-by-720 viewport: seven right-arrow key events and four wheel events. CUA's requested minus 150 appeared as wheel deltas minus 59 and minus 91, separated by 1002.2 milliseconds; the helper recorded a 1001.8-millisecond gap. DOM_CUA's requested minus 150 appeared as minus 68 and minus 82, separated by 1002.6 milliseconds. Each actual wheel event caused exactly one beat change. No touch or substituted navigation-key event appeared within these scroll observations. The [archived trace](references/presentation-input-trace.json) contains their measured positions and timing.

One automation command was therefore not evidence of one physical continuous gesture. These roughly one-second-separated events correctly re-armed under the retained 400-millisecond quiet rule. The earlier account of a failed application fix is explicitly corrected in the full journal. The application does not increase the threshold or idle time to combine the tool's separate events. The continuous-burst test remains synthetic: the minus-150 stream at 240-millisecond intervals advanced twice under the earlier handler and only once under the new latch. The other gesture tests cover a real quiet interval in modeled time, clear reversal versus jitter, native-region exit, transition readiness and opposite input before reaching the threshold.

After observation, the temporary query, trace buffer, wrappers and data attribute were removed. The final presentation component matches PR 19 byte-for-byte: 33,763 bytes, SHA-256 `9b76a3eef001794f530e6b74acaa2fe81e8163b8ebd2a68a2f4e55d98cb6e297`. All seventeen presentation checks and scoped ESLint passed after this removal. The archived JSON is a verification artifact and adds no runtime collection. Actual physical mouse or trackpad momentum, an operating-system reduced-motion change and untested browser engines remain outside the reported live coverage. Source checks, scoped browser observations and native activation do not establish remote byte-for-byte identity of every exported asset.

The final native `main / push_event` build `86e9af31-8281-4918-9c2b-b8dbdcccd0e6` identifies exact source `5ae86723352141c290742acc2b14c0aac2c35032` and succeeded at `2026-12-02T05:56:50.005Z`. Its logged Worker version `e84aea05-010e-4798-ab86-3c831c7b0f9e` independently matches deployment `178b815e-b1cd-4366-86d8-4fbd6d34f2e4` at 100% traffic. The repository, branch, all-path inclusion and build/deploy commands were re-read without mutation. These two receipt files remain outside the rendered journal; their publication preserves the frozen source narrative and translation catalog.

## Focused interface and stepped presentations — 2 December 2026

**Status: source and production-export checks passed, and the exact source was automatically deployed at 100% traffic. Fresh browser checks were not performed.** The verified application and journal source is [3c855e783e4b1f449a77db494fb4f5d0903e17c0](https://github.com/hslcrb/iris-theme/commit/3c855e783e4b1f449a77db494fb4f5d0903e17c0), tree `c6f3a5c4c79d32a376d5ee9fa98c7c0469803476`. [Deployment](deployment.md) records PR 15, its exact-head review and the native release identities. [Part XXIV](portfolio-development-log.md#focused-content-and-stepped-presentations) retains the full implementation and corrections.

### Local checks and complete-reader fidelity

| Check | Observed result |
| --- | --- |
| Integrated regression and step suites | 37 tests passed, including the 5 new presentation-state tests |
| Final journal and step rerun | All 10 tests passed |
| Integrated lint | 0 errors; 2 unchanged warnings in the archived review component |
| TypeScript | Passed |
| Final certificate ornament cleanup | Scoped ESLint passed |
| Production build | Passed; 21 routes |
| Frozen export | 391 files, 31,625,348 bytes |
| Canonical Markdown | 683,560 UTF-8 bytes |
| Complete canonical rendering | All 743,925 article characters present intact in the exported reader |
| Journal images | 78 occurrences, 75 unique files; all resolved |
| Earlier journal preservation | Removing only Part XXIV and its contents entry restores the preceding 662,601 bytes exactly |
| Canonical Markdown SHA-256 | `ea3673096388d9c874e447cd2f28479ba7d53147ff0a18465cd1bf545e508d52` |
| Local image references | Resolved in both main locales, both nested presentations and the root Sejong alias |
| Authored whitespace | Passed; the archived Arc attachment intentionally retains its exact original CRLF bytes |

The supplied Arc geometry matched 239 numerical comparisons across five viewport shapes. The four tool rows matched 8,448 DOM/shader samples across widths, pixel ratios, pointer types and offsets. Those are numerical and source checks, not rendered-frame or physical-drag observations. The existing twenty-four repository identities retain twenty-two public destinations and two private entries without invented links; the ten supplied demonstration photographs are documented as reference artwork, not repository screenshots.

### Manuscript, interaction contracts and corrected findings

Both decks use [the supplied December Note.md](https://github.com/hslcrb/himedia_hifive_writes_museum_archives/blob/main/26.12.02.%EB%B0%9C%ED%91%9C/Note.md), file blob `3f1699c21c1fe996a0f4248bdd77f6e9e4d90f16` and SHA-256 `de13fa6c6495124d4a8f29c8eeda12c5a291c4fb220a3d889240d0c75c2b5ee2`. Each contains eleven slides and thirty-two meaningful steps. Independently joining and comparing each deck's complete speaking notes matched the corresponding source block after documented whitespace and stage-direction normalization. [The manuscript record](presentation-manuscript.md) gives the passage map and precise limits.

The five new state tests cover manuscript order, choices and the verified gift reverse, direct selection synchronization, reversible complete traversal and bounded endpoints. Source review checked same-slide focus restoration, stale exiting-slide option protection, native range and diagram input isolation, scrollable text, and the literal same-tab destination `/third-portfolio/pres-2/`. These tests do not exercise a browser's wheel, pointer capture or visual transitions.

The reviewed corrections clear an uncommitted row drag when the pointer leaves, expose the actual contribution total as readable text, preserve focus when same-slide controls disappear or become inert, permit Arc caption text selection, and contain the large question scene in short landscape viewports. At 1920 × 400, the question CSS calculates a 64-pixel title, 20-pixel body, 12-pixel gap and 8-pixel vertical padding, with an accessible internal scroll fallback. These values are calculated from the stylesheet; they are not measured browser rectangles.

### Native production correlation and remaining limits

The native `main / push_event` build `375d2f22-e676-4a21-92c3-c73fed5c431c` identifies exact source `3c855e783e4b1f449a77db494fb4f5d0903e17c0` and completed successfully at `2026-12-02T03:39:00.074Z`. Its logged Worker version `e663f9ae-1208-40a1-84d5-8d09324100b3` matches the separately queried active deployment `180b1c99-bd6a-4dac-b03c-fdf6353d93ab` at 100% traffic. The existing repository, branch, all-path trigger and build/deploy commands were re-read and remained unchanged. No release recovery mutation was needed.

The current `AGENTS.md` explicitly prohibited browser operation unless the owner changed that instruction. Permission was requested, but no answer was available during this release and no browser was used. Earlier chapter screenshots are not relabelled as current checks. Actual dragging, wheel momentum, focus behavior in a browser, reduced-motion rendering and final visual layout remain unobserved for this revision. Source tests, exported HTML and active deployment correlation do not establish a remote byte-for-byte comparison of every asset. The receipt-only publication leaves the frozen journal and application unchanged.

## Monochrome identity, GitHub projects and contained presentations — 2 December 2026

**Status: final source [58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da](https://github.com/hslcrb/iris-theme/commit/58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da) passed its export gate and automatic native main build, and its exact logged version was independently observed at 100% traffic.** The source tree is `2fc2c8981455bcea1bc945f4ff6f5214df57f18d`. [Deployment](deployment.md) records the reviewed commits and release identities. [Part XXIII](portfolio-development-log.md#monochrome-github-and-contained-presentations) remains the complete narrative.

### Local checks and complete-reader fidelity

| Check | Observed result |
| --- | --- |
| Integrated PR 12 regression suites | 32 passed: 5 journal, 17 hero, 4 locale and 6 established presentation/static-export tests |
| Integrated lint and types | 0 lint errors, 2 unchanged warnings in the archived review component; TypeScript passed |
| Final six-line application correction | Scoped ESLint, PostCSS parsing and whitespace checks passed |
| Final illustrated-journal tests | All 5 passed after the complete account and captures were added |
| Final production export | 21 routes, including both nested presentations and the root Sejong compatibility alias |
| Frozen export | 381 files, 31,368,439 bytes |
| Canonical Markdown | 662,601 UTF-8 bytes |
| Complete canonical rendering | All 721,321 characters present intact in the exported reader |
| Journal image coverage | 78 occurrences, 75 unique image files; all present |
| Previous journal preservation | Removing only Part XXIII and its contents entry restores the preceding 634,728 bytes exactly |
| Canonical Markdown SHA-256 | `aedba3eb085d24f3185f2d633982f13b45f8e8096550433282397a0d2f72320e` |
| Repository collection | 24 unique identities and valid local temporary SVGs; 22 public destinations and 2 private entries without destinations |
| Archived originals | 13 original component packages and 35 exact source files preserved |

The existing test suites retain their original scope; they are not described as automated coverage of the new halo movement or wheel gesture. Export inspection resolved local image paths, found no decorative section ordinals in the current main interface, and found no presentation header/footer elements. The Sejong nested route and root compatibility alias both declare `https://iristheme.rhee.life/third-portfolio/pres-2/` as canonical. Historical addresses and earlier examples remain in the journal as evidence of prior work, not current interface instructions.

The contribution fallback contains only daily dates, counts and levels. At acquisition, all 368 records matched the official public GitHub contribution page. Runtime refresh uses the original component's public contribution-data service, with the source distinction and update procedure recorded in [the activity source note](github-activity-source.md). It is not presented as an authenticated official GitHub GraphQL connection or as disclosure of private repository activity.

### PR 12 production review before the two focused corrections

These browser observations belong to source `8e4a2f8e2b6937b8a6ed0b25abcb8b5a4bef6716`, after successful native retry `583cf367-86bb-48b1-ad8c-0643fb5b8802` and independent 100% activation of version `f38e74af-a985-4b72-bc27-fa52a43f9d9d`. The final source changes five selection-color declarations and the selector's accessible name; the earlier screenshots are not relabelled as a second full test of that patch.

The canonical main page displayed twenty-four real repository cards. Hovering the front card slowed and then stopped the shared ring. Three separately sampled card transforms remained unchanged at the later observation. The inspected image reached `blur(0px)` and full brightness while neighboring artwork remained blurred. The project selector selected the private `rhwp-Rheehose-app` and `everland-resort-digital-twin` entries without showing a repository destination; the mobile choice centered the chosen card. At 390 pixels, the document measured 386 pixels wide.

The grayscale photograph and four profile marks loaded, as did the school crest and city emblem. The identity image elements had transparent backgrounds. The actual contribution refresh moved from `loading` to `current` and displayed 25,455 contributions at observation. Its final-day accessible label identified 2 December 2026 and 143 contributions. A left-arrow input moved one calendar column to 25 November and the actual count 247 without leaving the profile. On mobile, the calendar scrolled within its own boundary.

| Measured viewport | Contained slide size | Document result |
| --- | --- | --- |
| 1920 × 1080 | 1680 × 940 pixels | Black surrounding margin; no presentation header or footer |
| 390 × 844 | 339.22 × 742.75 pixels | Width 386 and height 844; no page overflow |
| 320 × 568 | 277.63 × 499.84 pixels | Width 316 and height 568; no page overflow |

The desktop stage was positioned 118 pixels from the document's left edge and 70 pixels from the top after the viewport was explicitly verified. Initial main focus made the first right-arrow input advance to slide two. An arrow on the native comparison range changed the split from 50 to 51 percent without changing slides. One downward wheel gesture advanced to slide three and did not cascade on the later observation; a separate upward gesture returned to slide two. Home and End reached the corresponding endpoints after the transition lock.

The final Hetras link opened `/third-portfolio/pres-2/` in the same controlled tab, with Sejong at its first of nine slides. Down and right arrows reached the real FigJam architecture material. Its natural-size and fit controls were available, and an arrow within the diagram region retained the current chapter. This establishes input isolation, not an exhaustive test of every pan extent or every slide.

The actual captures are [hovered repository ring](images/development/monochrome-github-and-contained-presentations/project-ring-hover-desktop.jpg), [desktop profile/calendar](images/development/monochrome-github-and-contained-presentations/profile-contributions-desktop.jpg), [mobile profile/calendar](images/development/monochrome-github-and-contained-presentations/profile-contributions-mobile.jpg), [contained Hetras desktop](images/development/monochrome-github-and-contained-presentations/hetras-contained-desktop.jpg) and [contained Sejong mobile](images/development/monochrome-github-and-contained-presentations/sejong-contained-mobile.jpg).

Two specific findings remained after that review. The selector's implicit accessible name included its option text, and the scoped `::selection` foreground using `inherit` resolved to black in the inspected browser. PR 13 gives the selector an explicit localized name and changes the five foreground declarations to `currentColor` while retaining the translucent gray background. Their focused final review is recorded below.

### Focused final-source browser review

These checks followed independent activation of final source `58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da`. Reloading the canonical Korean main page confirmed that a paragraph in the introduction retained the same `rgb(162, 162, 162)` foreground during selection as its normal text, with the requested `rgba(211, 211, 211, 0.3)` background. The exact localized accessible name “프로젝트 선택” resolved to the native selector, and selecting option 22 showed the private-project state without destination links.

Reloading the canonical nested Sejong page confirmed that its heading retained `rgb(245, 245, 245)` in both normal and selected states, with the same gray selection background. There were still no header or footer elements. A native double-click selected the heading, and the actual captured screen visibly retained the white lettering over the gray highlight. A direct browser-control read of the document-selection API was unsupported, so that operation is not reported as a successful check or as an application failure; the conclusion uses the native selection action, computed styles and inspected capture.

The selection was cleared, temporary viewport overrides were reset and the relevant live tabs were retained for review. These are focused checks of the six-line correction, separate from the earlier full interaction session.

### Automatic final activation and recovery distinction

Final main `push_event` build `fe1d0497-c25b-4121-b9a2-535d58f94ca2` was created at `2026-12-02T02:50:26.783Z` for exact source `58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da`. It succeeded at `2026-12-02T02:52:27.923Z` (11:52:27 Asia/Seoul), compiling in 9.9 seconds, completing TypeScript in 8.5 seconds and generating twenty-one routes. The upload list includes the full development reader and all five new captures. Eighty-one files were uploaded and 300 were already present.

Its logged version `aea22960-2e06-498e-8f96-fa2e32391e2f` matches deployment `cabf7d00-5c9e-4821-936d-95f6a0f2c0e5`, activated at `2026-12-02T02:52:21.656882Z`, with 100% traffic. This automatic source-to-build-to-version chain is separate from the earlier `manual` job that terminated during initialization and the bounded `retry` that deployed PR 12. The earlier Builds API errors and initialization failure do not establish a Cloudflare-wide outage; no such claim is made.

Physical touch swipes and an operating-system reduced-motion change were not exercised in the reported browser review. Their implementation remains source-reviewed behavior. Native deployment and DOM observations do not establish a remote byte-for-byte comparison of every exported file. These two receipt files are outside the rendered canonical journal, and their publication does not require another local content build. Their own main merge remains subject to the existing all-path automatic trigger.

## Paired presentations from the current manuscript — 2 December 2026

**Status: the reviewed final source passed the local production gate and its native main build; the exact logged Worker version was independently observed at 100% traffic.** The frozen source is [8a6f08a80c29a54b4b71eb81e1588c62a90a11e9](https://github.com/hslcrb/iris-theme/commit/8a6f08a80c29a54b4b71eb81e1588c62a90a11e9), tree `b1684817caa9a761ae4d781abc7c80a0063902b2`. [Deployment](deployment.md) records the three reviewed pull requests and final release identities. The detailed source correction, design evidence, failures and interactions remain in [Part XXII](portfolio-development-log.md#current-script-and-connected-presentations).

### Final local checks and source fidelity

| Check | Observed result |
| --- | --- |
| Existing regression tests | 32 passed: 5 journal, 17 hero, 4 locale and 6 established presentation/static-export tests |
| Final illustrated-journal tests | All 5 passed again after the complete account was frozen |
| Full lint | 0 errors; 2 unchanged warnings in the existing review component |
| TypeScript | Passed |
| Final production build | Passed; all 21 routes generated |
| Final frozen export | 346 files, 30,407,396 bytes |
| Canonical Markdown | 634,728 UTF-8 bytes |
| Complete canonical rendering | All 690,789 characters present intact in the exported reader |
| Journal image coverage | 73 occurrences, 70 unique images; all resolved |
| Earlier journal preservation | The previous 603,241 bytes restored exactly after removing only Part XXII and its contents entry |
| Canonical Markdown SHA-256 | `50721df094a2338d8b94d597db7e86c2f6a60dda2ecbde1c46328c79c84bdb05` |
| Live example removal in exported main pages | No Northbook/sample-shelf strings in either locale |
| Main structure | One main landmark in each locale; existing work and arrival-observer anchors preserved |
| Actual toolkit | All 28 tool identities, logo paths and colors retained; Korean mapping covers 28 descriptions and 8 categories |

The thirty-two retained tests protect established contracts; they are not presented as automated coverage of every new explorer, modal, map and card interaction. The final production build includes the direct import of the existing generated stylesheet, which preserves the actual project-card and skill-tag styles after the optional sample-gallery mounts are removed. Original demonstration sources and archived component bundles remain available without being mounted in the real portfolio.

The content is based on the current root manuscript, inspected at blob `29749fad1f37d8e7096c01cdfa11115c200cbe6e`, with ten Hetras chapters and nine Sejong chapters. Hetras links to the literal `/pres-2/` route in the same tab. Both that root route and `/third-portfolio/pres-2/` export the Sejong deck, with the root address canonical. The actual FigJam exports, current Figma booking-state originals, fragrance groups, dimensions and verified card back retain their recorded provenance. The prior use of the older manuscript is preserved and explicitly corrected in the journal.

### PR 8 production interaction review

The following interaction results belong to merge `be61a98888cd9a91654caf2ec7560cd6377e46db`, after native build `362ca2f8-41a2-4d8c-a3a6-a62abadd9d2b` activated the matching logged version `63d5fff9-4fc1-4559-ad30-dcca8ad00c8e` at 100%. They are not relabelled as a complete second interaction run on the final cleanup source.

| Measured viewport | Document width | Direct observation |
| --- | --- | --- |
| 1920 × 863 | 1916 pixels | Korean presentation, pure-black main background and decoded original artwork; no horizontal document overflow |
| 768 × 1024 | 764 pixels | Wide menu original retained its approximately 393 × 164-pixel padded frame |
| 390 × 844 | 386 pixels | Stacked layout and internally scrolling chapter rail; image dialog measured 348 pixels wide |

A fresh Hetras load focused the main landmark, and ArrowRight immediately advanced to chapter two without a prior click. The comparison's native range changed from 50 to 51 while remaining on chapter two. A pointer click set the split to 71 and a drag moved it to 37. Mobile range End and Home reached 100 and 0 without invoking deck navigation. Keyboard activation of a fragrance choice retained white text and a visible white focus outline on the dark selected surface.

Selecting the floral family displayed its real four-product explanation. The congratulations card flipped to its genuine reverse, which opened in a native dialog and enlarged to 150%. Escape closed the dialog and returned focus to the originating image trigger. Choosing the thank-you card removed the flip control because no verified back exists for that card. The ingredient-table dialog also enlarged to 150%; pointer panning moved its horizontal scroll offset from 0 to 300 pixels and its vertical offset from 0 to 250 pixels. The chapter remained unchanged after closing the dialog.

Speaker notes exposed their expanded state. The final Hetras chapter disabled Next and loaded the optional live view with actual product sections. Clicking its continuation link kept the same browser tab and reached the canonical `/pres-2/` address at Sejong chapter one of nine, with Previous disabled and Hetras's notes state reset.

The real Sejong information-architecture canvas enlarged to 150%. ArrowRight moved its horizontal scroll position to 40 pixels while the deck remained on chapter three. Switching to the visitor journey changed the original image and reset zoom to 100%. The booking chapter displayed the selected-program original; its opened image decoded at 1321 × 1124. An earlier sample taken during its transition showed it still loading, and the later decoded state was verified separately.

The main gateway changed to Sejong through keyboard activation and launched the same-tab root route. The supplied full Hanbom SVG decoded at approximately 200 × 54.47 pixels on the Korean mobile page. The English mobile navigation measured 346 pixels of visible width and 383 pixels of internal scroll width while the document remained 386 pixels wide, so longer labels did not cause document overflow.

The actual captures are [Sejong desktop](images/development/current-script-presentations/sejong-cover-desktop.jpg), [Sejong mobile](images/development/current-script-presentations/sejong-cover-mobile.jpg), [school wordmark](images/development/current-script-presentations/main-school-mobile.jpg), [mobile gateway](images/development/current-script-presentations/main-gateway-mobile.jpg) and [desktop gateway](images/development/current-script-presentations/main-gateway-desktop.jpg). They belong to the observed PR 8 session. The final source adds the cleanup decisions prompted by that session and the complete illustrated account.

### Final-source browser checks

These checks were performed after final source `8a6f08a80c29a54b4b71eb81e1588c62a90a11e9` was independently verified active. A fresh browser tab opened the canonical Hetras address without a version query and loaded all ten chapters. The main landmark had `tabindex="-1"`, received initial focus, had no whole-page outline and retained a computed `rgb(0, 0, 0)` background. ArrowRight immediately advanced chapter one to chapter two. End reached the final chapter, and its continuation opened the nine-chapter Sejong presentation at `/pres-2/` in the same browser tab.

The Korean main page at `#projects` rendered the real Sejong and Hetras project cards with their intended notched styling, confirming the direct generated-stylesheet import after sample removal. The Hetras action used the current project root. The inspected main content contained one main landmark and no Northbook, sample-review or original-example-data copy. At a 1920-pixel viewport, the document measured 1916 pixels wide. At `#glass-tiles`, the native selector contained all twenty-eight tool options. Selecting Codex displayed its Korean artificial-intelligence category and agent-coding explanation.

The live reader at `/development/#current-script-and-connected-presentations` contained the exact Part XXII heading and the final paragraph of the frozen account. All five new screenshot URLs were present in its DOM. This confirms their live references, not that all five lazy images were decoded in the browser. The fresh final console sample contained only the known extension-origin `pickerOverlay` redeclaration and no application-origin error. The original viewport was restored, and the canonical Hetras presentation was retained for review.

### Observed transition and verification limits

The first PR 8 navigation during the release boundary still showed the older seven-chapter deck, and a reload exposed a `ChunkLoadError` for an older generated JavaScript URL. A temporary source-version query loaded the new deck. Later, the ordinary canonical address without the query loaded the correct ten-chapter Hetras presentation. The responsible caching layer was not established, and no cache rule or deployment configuration was changed. This observed failure remains part of the record rather than being omitted from the later successful checks.

Physical touch swipes and an operating-system reduced-motion change were not exercised. Those remain source-reviewed paths. The Figma investigation covers the actual identified project files and nodes; it does not claim every file in the account was inspected. Native deployment evidence establishes the source-to-version association, not a remote byte-for-byte comparison of every exported file.

### Final native activation and receipt boundary

Native `push_event` build `ab62405f-78a6-40f0-8b8a-6186a5aa6d50` identifies exact main source `8a6f08a80c29a54b4b71eb81e1588c62a90a11e9`. It was created at `2026-12-02T01:52:53.367Z` and completed successfully at `2026-12-02T01:54:08.014Z` (10:54:08 Asia/Seoul). Compilation took 6.4 seconds, TypeScript finished in 5.8 seconds and all twenty-one routes were generated. The upload list includes the development reader and all five new journal captures. Ninety files were uploaded and 256 were already present.

The log's exact version `cdd0e34f-3222-49e5-80f8-97e56e17a7fc` matches active deployment `8814c033-1965-4cb8-b8d0-68b9a2b28d29`, created at `2026-12-02T01:54:00.876087Z`, with 100% traffic. A fresh configuration read confirms the same main-only, all-path native trigger and unchanged commands. The review submissions for PRs 7, 8 and 9 were independently read through GitHub and match their published heads; their `COMMENTED` state is accurately described in the deployment receipt.

These receipt-only edits do not alter the rendered journal or deployed application, and no extra local content build is required for them. Their main merge can still enqueue the existing all-path native pipeline. The verified application-and-journal source remains the fixed checkpoint stated above.

## Korean Hetras presentation — 2 December 2026

**Status: the Hetras-only Korean presentation passed its application checks and production browser review; the final illustrated journal passed a fresh export gate and its exact main source was independently verified active at 100% traffic.** The frozen source is [1c2f823a08417e47dbe1e1e3cf6b1db5bd9030b0](https://github.com/hslcrb/iris-theme/commit/1c2f823a08417e47dbe1e1e3cf6b1db5bd9030b0), tree `ac4dcaf01e2e7934ff4d8c76a381d5aedf3269fa`. [Deployment](deployment.md) records the final release identities, and [Part XXI](portfolio-development-log.md#korean-hetras-presentation) preserves the detailed source research, implementation and observed browser sequence.

### Application checks and final illustrated-journal gate

| Check | Observed result |
| --- | --- |
| Application automated tests | 32 passed: 5 journal, 17 hero, 4 locale and 6 existing presentation/static-segment tests |
| Application lint | 0 errors; 2 unchanged warnings in the existing review component |
| Application TypeScript | Passed |
| Application production build | Passed; nineteen generated routes, including `/third-portfolio/pres/` |
| Initial presentation language audit | 67 authored text nodes and 9 accessible names contained no Latin-letter strings |
| Initial presentation assets | All 21 initial local asset references resolved |
| Final illustrated-journal tests | 5 passed after the production account and screenshots were added |
| Final production build | Passed; nineteen generated routes |
| Final frozen export | 322 files, 27,579,983 bytes |
| Complete canonical journal rendering | All 656,719 characters present intact in the exported reader |
| Canonical Markdown | 603,241 UTF-8 bytes |
| Journal image coverage | 68 occurrences, 65 unique images; all resolved in the export |
| Article fragment links | All referenced fragment IDs resolved |
| New browser evidence | Four canonical screenshot copies were byte-identical to their captured sources |
| Earlier journal preservation | All 582,467 bytes of Parts I–XX remained exact when only the new part and its contents row were removed |
| Canonical Markdown SHA-256 | `8ddab42e9e297cd08145362a8257c1286a71a97610141ebfde1e4fdfef6889de` |

The full application gate belongs to source `15b0f003413faaee9619bac51cfea06936568716`. The final source changes only the illustrated journal and its four captures, and received a fresh journal test and full production build. The six established presentation/static-segment tests cover the older timeline and export contracts; they are not presented as automated tests of every new Hetras interaction.

The content audit resolved seven chapters, seven actual artwork paths and seventy-five component-to-CSS references. No example prefix, cake-project name or Sejong case content remained in the authored deck. All thirty-five hexadecimal colors in the 216-rule stylesheet were neutral, with equal red, green and blue channels. The original product artwork was preserved. The text audit concerns authored HTML and accessible names, not lettering already embedded in those historical images.

### Production browser review of the unchanged application

The connected Chrome review followed successful native activation of application source `15b0f003413faaee9619bac51cfea06936568716`. At the ordinary canonical presentation URL, the final inspected page had the Korean title, `document.documentElement.lang === "ko"`, the existing Wanted Hangul font, a computed main background of exactly `rgb(0, 0, 0)`, and loaded cover images with nonzero natural sizes.

| Measured viewport | Document width | Observed behavior |
| --- | --- | --- |
| 1920 × 919 | 1916 pixels | Readable desktop composition; no horizontal document overflow |
| 768 × 1024 | 764 pixels | Two-column cover and horizontal chapter strip; no horizontal document overflow |
| 390 × 844 | 386 pixels | Stacked cover and comparison content; chapter strip scrolls inside its boundary; no horizontal document overflow |

All seven chapter buttons were exercised. The overview and research chapters showed the actual earlier design and project reasoning. Selecting the Hotel Wood reference updated its native pressed state and corresponding detail. In the structure chapter, switching from the genuine application wireframe to the finished stage displayed the correct final artwork. The native planning disclosure opened all eleven original rows. Korean presenter notes opened and updated their expanded state.

On chapter six, ArrowRight moved the native comparison range from 58 to 59 and updated its Korean value description without changing the chapter. Mobile endpoint checks reached 100 with End and 0 with Home while remaining on chapter six. Separately, Home and End on the focused deck reached the first and final chapters, with Previous and Next disabled at the relevant ends. The final chapter's links pointed to the live Hetras root and source records; the live-section fragments `how-to`, `fragrances` and `unscented` were checked against the current source page.

The browser captures are [desktop cover](images/development/korean-hetras-presentation/pres-cover-desktop.jpg), [expanded usage and planning chapter](images/development/korean-hetras-presentation/pres-structure-desktop.jpg), [mobile cover](images/development/korean-hetras-presentation/pres-cover-mobile.jpg) and [mobile comparison](images/development/korean-hetras-presentation/pres-comparison-mobile.jpg). The mobile cover's white outline records the keyboard focus state left by the Home-key check, not a light-theme background. The comparison capture records its 58-percent split before the endpoint checks.

### Transient observation and evidence boundary

The first canonical navigation during release completion still exposed the superseded English example. Reloading and a hard refresh also exposed that older markup, while a temporary source-version query loaded the new Korean presentation. The exact caching layer responsible was not established. After the interaction review, the canonical address was revisited without that query and showed the correct Korean deck, black background and loaded images. No cache rule, domain mapping or deployment configuration was changed to obtain that final result.

The inspected console sample contained the previously observed extension-origin `pickerOverlay` redeclaration and no application-origin error. This is a scoped observation, not an exhaustive console or accessibility audit. Physical touch swipes and an operating-system reduced-motion change were not performed; those remain code-reviewed paths. The temporary viewport was reset, and the canonical live tab was retained for review.

### Final native release

Native `push_event` build `5bc1edeb-c9df-4d89-ad0c-4ec5f188cac8` identifies exact main source `1c2f823a08417e47dbe1e1e3cf6b1db5bd9030b0`. It was created at `2026-12-02T01:01:52.581Z` and completed successfully at `2026-12-02T01:03:05.098Z` (10:03:05 Asia/Seoul). Compilation took 6.6 seconds, TypeScript finished in 5.7 seconds and all nineteen routes were generated. The upload list includes the complete development reader, presentation route and all four new journal JPEGs. Sixty-eight files were uploaded and 254 were already present. The build log's exact version `a6ad3267-16b1-4067-8564-a4f43d424ab3` matches the independently active deployment `72956bb9-d10f-4dda-b441-5cdf39efc8ef`, created at `2026-12-02T01:02:58.388951Z`, with 100% traffic.

The final source adds the detailed production account and four captures without changing the browser-reviewed application. Its verified activation establishes publication of the full account; no new browser interaction run or remote byte-for-byte reader comparison is inferred from the deployment API. These two receipt files are outside the rendered canonical journal. Their publication preserves the frozen journal and does not require another local content build, while the native all-path trigger still applies to their main push.

## Tool logos and presentation wireframe — 2 December 2026

**Status: final application and complete illustrated journal passed the local production gate and the native main-branch build; their Worker version was independently observed at 100% traffic.** The frozen source is [feb95e7c2e5a9b0c9d96a102a6d6fa1cd751c7be](https://github.com/hslcrb/iris-theme/commit/feb95e7c2e5a9b0c9d96a102a6d6fa1cd751c7be), tree `8c6caf89b418932c67746ac904664b19c3deadb6`. The release identities are recorded in [Deployment](deployment.md); the detailed implementation, reference choices and observed correction remain in [Part XX](portfolio-development-log.md#tool-glass-and-presentation-wireframe).

### Final local checks and complete-reader audit

| Check | Observed result |
| --- | --- |
| Journal tests | 5 passed |
| Hero and stationary-dot tests | 17 passed |
| Portfolio locale tests | 4 passed |
| Existing presentation timeline and static-segment tests | 6 passed |
| Total existing automated tests | 32 passed |
| ESLint | 0 errors; 2 unchanged warnings in the existing review component |
| TypeScript | Passed |
| Production build | Passed; nineteen generated routes, including `/third-portfolio/pres/` |
| Frozen export | 316 files, 27,045,022 bytes |
| Complete canonical journal rendering | All 634,480 characters present in the exported reader |
| Canonical Markdown | 582,467 UTF-8 bytes |
| Journal image coverage | 64 occurrences, 61 unique images; all resolved in the export |
| Earlier journal preservation | Previous 558,830-byte document restored exactly when only the new part and its contents entry were removed |
| Canonical Markdown SHA-256 | `48a65fe4a782e30704369971267ffa4293755339612a9aa46326fef1b6e28613` |

The six existing presentation/static-segment tests are regression coverage for the established presentation implementation. They are not described as automated tests of every new wireframe interaction. The production browser checks below supply the new deck's direct interaction evidence.

### Initial production interaction review and the resulting correction

The first application source `1f21d392cc5610d6e6d08266a0a33d8166d0ad79` was inspected after its own successful native build and active-version verification. At 1920 by 863 and 390 by 844, the inspected presentation had no horizontal overflow. All seven chapter destinations were opened, and their visible example text retained the `Ex:` prefix. Previous and next navigation were disabled at their respective ends. The reference control selected the Conversion state; the section-plan control selected the eleventh structural step and updated its linked preview. Presenter notes opened. Home and End navigation reached the expected chapters. While the comparison range held focus, ArrowRight changed its value from 58 to 59 without advancing the chapter; the endpoints 0 and 100 were reachable while remaining on chapter six. The mobile tool selector exposed twenty-eight options and selecting Blender updated the toolkit state.

The first glass-wall review found that the original Illustrator mark was too dark against the glass. The final application replaces that asset with its full-color SVG. Claude required no asset change after a subsequent rendered inspection. The initial desktop and mobile captures and the detailed sequence are retained in the canonical journal. The initial results are not relabeled as new browser tests of the final asset correction.

### Final native release and final browser evidence boundary

Native `push_event` build `a52fbb27-46e8-413f-b03b-74ed1ebb4f84` identifies exact main source `feb95e7c2e5a9b0c9d96a102a6d6fa1cd751c7be`. It completed successfully at `2026-12-02T00:18:55.979Z` (09:18:55 Asia/Seoul). Next.js compiled in 6.4 seconds, TypeScript completed in 6.3 seconds, and nineteen routes were exported. The deploy output explicitly lists the corrected Illustrator SVG, the presentation route and the complete development reader. Seventy-one files were uploaded and 245 were already present. The log's version `0e6bd63b-47e3-42ac-9112-73214578b68b` matches the independently active deployment `4a4bf0f6-2df4-4d99-8623-2c0ea693a88f`, created at `2026-12-02T00:18:49.863834Z`, with 100% traffic.

After that exact source was active, the portfolio was reloaded in connected Chrome. The final capture visibly shows the corrected orange Illustrator Ai on its dark background, together with the orange Claude asterisk and the distinct Codex and Blender marks. The measured viewport was 1920 by 863 with a 1916-pixel document, WebGL was active, all twenty-eight selector options were present, and every glass image had loaded with a nonzero natural size. The first post-reload inspection still showed the new Illustrator image loading; the subsequent inspection and capture confirmed it complete and visible. This is fresh evidence of the corrected asset on the final release, separate from the first candidate's interaction review. The [desktop capture](evidence/tool-glass-presentation-final-desktop.jpg) and [structured observation record](evidence/tool-glass-presentation-2026-12-02.json) retain those results. No physical-device, assistive-technology or exhaustive standards-conformance claim is made.

![Final production toolkit with the corrected full-color Illustrator mark](evidence/tool-glass-presentation-final-desktop.jpg)

These release receipts are outside the rendered canonical narrative. Their publication preserves the frozen application and illustrated journal and does not require another local content build. The existing all-path native trigger may still build their publication; the fixed source-to-build-to-version association above remains the verified application release.

## Final journal deployment — 2 December 2026

**Status: the complete final account was verified active at 100% through a documentation-only main push.** Source `0ef47f87c11d21cee15f5ffb6e6afed3195dceb8` changed only the canonical journal and its two release receipts. Native build `a422c535-e132-41aa-b82a-7829e1a35945` records `push_event` and completed successfully at `2026-12-01T19:35:14.111Z`. Its exact logged version matches the version and deployment observed at the checkpoint in the [final journal release table](deployment.md).

The upload list explicitly includes the development reader. Forty-eight assets were uploaded and 178 were already present. The journal's frozen SHA-256 remains `7af325d05b51c7b1415c1ec71cba033e0712cc35ab2e1514be519cb5f1cbe23b`, preserving the final local gate below: five journal tests, fifteen routes, complete rendering, 219 headings and fifty-five unique images. Existing runtime behavior is unchanged.

The previously blocked ordinary HTTP surface was not retried, and no new browser or visual result is inferred. These two receipt-only edits do not alter rendered content, so no additional local build is required by the repository's receipt exception. The journal remains frozen; the all-path native trigger still applies to subsequent receipt publication.

## First successful native main release — 2 December 2026

**Status: actual main push, native build and production activation verified.** The successful source is [5aec6b7ba6ee7963e3d1afbd900fcd83c5384154](https://github.com/hslcrb/iris-theme/commit/5aec6b7ba6ee7963e3d1afbd900fcd83c5384154), tree `5b2aea389862964b77151f6fed9cc31c228556c4`. Native build `4b0c6fdc-3e0a-49d8-8ba0-540cc763f279` records `push_event` on `main`, created `2026-12-01T19:26:54.562Z` and completed successfully `2026-12-01T19:28:27.485Z`. Its deploy log reports version `59dd0fb7-79eb-4729-9f23-742bdb1cb4ca`; an independent API read found that version at 100% in deployment `50f17a81-2ce3-4e8f-854e-5d2e76ee551e`, created `2026-12-01T19:28:20.669467Z`.

### Source publication, clone and actual native build

The ordinary shell push could not obtain GitHub username credentials. The authenticated connector published the exact reviewed tree with the observed expected parent and no force. The local commit `1a7e09b` and published `5aec6b7` share the same source tree. The clean isolated worktree was then fetched and aligned to the actual remote commit without touching the stopped dirty checkout. The reusable local export review again found the complete canonical HTML verbatim, all fifty-five images and article fragments present, and all three portfolio entrances in the intended removed-section state.

The native clone passed the earlier submodule failure point, completing at `2026-12-01T19:27:20.493Z`. Tool preparation completed at `2026-12-01T19:27:26.813Z`. The configured locked install added 359 packages, audited 360 and reported zero vulnerabilities in sixteen seconds. Next.js 16.4.6 compiled in 7.7 seconds, finished TypeScript in 7.1 seconds and generated fifteen routes. Prebuild journal preparation and postbuild segment normalization ran. The deploy stage scanned 265 files in its staging directory, uploaded 201 assets and reported twenty-five already uploaded. These remote counters are not a claimed remote byte-for-byte comparison with the local 226-file export.

### Active runtime, trigger state and remaining HTTP limitation

The active version retains compatibility date `2026-11-29`, force-trailing-slash handling, static 404, base path `/` and no bindings. Its metadata names source `cf_cli` and has no commit-hash annotation. The reliable source association is the build's commit metadata, that same build's exact reported version, and the independently active deployment version. The saved native configuration reports automatic builds enabled, `main`, all paths `*`, no exclusions and branch preview builds disabled.

The CLI warned that immutable version Preview URLs were enabled because `workers.dev` is true and `previewUrls` is unspecified; version metadata confirms preview availability. That behavior is separate from disabled branch preview builds. No additional config edit was made. No portfolio browser interaction or screenshot is claimed from inspecting the deployment dashboard.

At `2026-12-01T19:29:15.961089Z`, ordinary unauthenticated GETs to `/third-portfolio/`, `/development/` and `/images/third-portfolio/figma.svg` all returned HTTP 403 with the seventeen-byte `error code: 1010` response. The public page and asset bytes were not received, so exact local equality remains unverified rather than false. The pre-deployment probe had the same rejection. No user-agent substitution, credential injection, challenge bypass or WAF change was used. Native release success is verified by the build and active-version evidence; this blocked HTTP surface does not establish live visual acceptance or reader byte equality.

### Final success-account freeze and required local gate

The three successful-release subsections add 995 words after the previously frozen recovery. A source comparison established that all earlier journal prose and the complete ledger remain unchanged. The five journal tests passed, and a fresh production build completed fifteen routes. The canonical Markdown is 499,280 JavaScript-string characters / 499,833 UTF-8 bytes, with SHA-256 `7af325d05b51c7b1415c1ec71cba033e0712cc35ab2e1514be519cb5f1cbe23b`.

Its complete 545,194-character / 545,747-byte rendering occurs verbatim in `out/development/index.html`, with 219 headings and unique IDs. All fifty-five unique article images exist and every article fragment resolves. The rendered HTML SHA-256 is `4eda8e95e83c8453c4f68fc799e0fd3a80e28c1e3f85b3e91fe5492facc1cf5f`. The three portfolio entrances retain their verified one-main, one-h1 composition and removed-section state. The local export contains 226 files totaling 25,079,825 bytes. Only the two incidental fullPage vendor changes were restored, and the authored whitespace check passed.

These successful-release paragraphs are newly appended canonical content after the observed native build. Their required local gate is now complete. The next documentation-only main push must establish the final account's own native build and active source; its receipt will be kept outside the frozen journal. No application or dependency change is part of this final follow-up.

## Native deployment recovery — 2 December 2026

**Status: fresh local validation passed; native trigger saved; first build failed during cloning, and its dangling-submodule repair is locally verified.** The original tested application source is [b3e360b00a0f5bc4d8c4cbc620fc4493f3b0e061](https://github.com/hslcrb/iris-theme/commit/b3e360b00a0f5bc4d8c4cbc620fc4493f3b0e061), independently read from remote main before creating a detached sibling worktree. The original dirty stopped-design checkout was preserved. Application files and dependencies remain unchanged; one unused, unmapped Git submodule entry is now staged for removal. [Part XVII](portfolio-development-log.md#main-automatic-deployment) records the process and [Deployment](deployment.md) records the saved native commands and credential scope. Neither deployment success nor automatic push-event execution is claimed yet.

### Fresh checks on the published main source

| Command or inspection | Observed result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Passed; 359 locked packages installed |
| `npm run test:journal` | 5 passed |
| `npm run test:hero` | 17 passed |
| `npm run test:portfolio` | 4 passed |
| `npm run test:presentation` | 6 passed |
| `npm run typecheck` | Passed |
| `npm run lint` | 0 errors; 2 historical warnings in `diagonal-review-drift.tsx` |
| `npm run build` | Passed with Next.js 16.4.6; fifteen routes |
| Frozen `b3e360b` export | 226 files; 24,918,858 bytes |

The complete canonical rendering occurred verbatim inside the exported development reader: 516,553 JavaScript-string characters and 210 headings. All fifty-five unique article image paths existed in the output, and no article fragment link pointed to a missing ID. The source Markdown was 473,219 characters / 473,754 UTF-8 bytes, with SHA-256 `a3cf452d2b3f8103a0eafcbc7cdcdfe2494e6b93c347f8e41661b12cf8d7d80a`. These measurements precede the appended recovery account and are tied to the fixed main source, not the later enlarged journal.

The neutral, English and Korean portfolio exports each contained one main landmark, one h1 and unique IDs. The hero, review, skills and glass sections were present. All five removed outline section IDs were absent, as were stale about/projects fragment links and the rendered portrait. The two incidental fullPage preparation changes were restored without a broader checkout reset. The stopped redesign was not built or published as this source.

### Earlier dashboard preparation and verification boundary

The specifically authorized Cloudflare account-dashboard tab was selected, the expected GitHub sign-in completed, and the existing Worker's native main-branch form was prepared. The default wide-permission token was not created. A narrower dedicated user token is at review with account Workers Scripts Write and Account Settings Read, plus Workers Routes Write and Zone Read limited to `rhee.life`, expiring 2 December 2027. Creation has not been submitted because the browser control requires per-action confirmation. No token, production trigger or build result is reported as completed.

The active deployment remains `cc19ca6f-1e42-4dff-ae94-ee617b90398b`, version `9344d362-316c-422a-8fce-94fe03264406` at 100%, for application source `03c614a92623f265a534fbfc36669e4308899326`. Dashboard setup inspection is not a visual or interaction check of the public portfolio. No new screenshot, public HTTP byte comparison, production journal equality or new live release has been established by this recovery.

### Subsequent token approval and saved native trigger

The owner supplied the required action-time approval, after which the reviewed four-permission user token was created at `2026-12-01T19:15:06Z`. Verification reported it active and expiring `2027-12-02T14:59:59Z`. The first verification failed with HTTP 400 because the dashboard clipboard contained a full curl command instead of a raw token; extracting its Authorization value in memory resolved that format error. No extra permission or replacement token was needed. The raw credential and copied command are omitted from the public evidence.

The Builds API registered user build-token record `9862c754-bf82-42e2-b18f-eec94d47fad1` and created trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` at `2026-12-01T19:19:51Z`. Its production branch is `main`; all paths are watched with `*`, with no exclusions or other-branch trigger. The locked build command, pinned `cf` deploy command, disabled cache and two explicit build variables were saved. Native build `43007ccd-4207-4d09-a7bb-c2ec3839d76b` was started for `b3e360b` and queued at `2026-12-01T19:20:04.903Z`. This verifies setup and job acceptance, not a successful build or active replacement version. Push-event automation remains to be observed on the next main update.

### Verification of the initial prepared recovery account

After the four new dated subsections were appended, the five journal tests passed again and a new production build completed all fifteen routes. The complete enlarged canonical rendering occurs verbatim in the exported reader: 529,177 JavaScript-string characters / 529,720 UTF-8 bytes, with 214 headings. All fifty-five unique image paths exist, and all article fragment links resolve. Its rendered SHA-256 is `1410be3dbabf649df475687d29954e45ac557d13c7151fbb6d19e3bd3a5bacfd`; the canonical Markdown SHA-256 is `ed1786c3e4759b7502a00351427eb795c4da3b7ab0d3743ee56c208ea0bb5f6b`. The enlarged static export contains 226 files totaling 24,989,747 bytes. These are local measurements of the prepared documentation change, which has not yet been committed or deployed.

The new narrative adds 1,554 words without changing the preceding journal or recorded commit ledger; an exact source comparison verified that preservation. Only the two incidental fullPage vendor changes were restored after the build. The authored diff passes `git diff --check`. Updating this verification receipt does not modify the rendered journal. Any later change to the prepared account must receive a new journal test, build and complete-render comparison before release.

### First native build failure and the minimal repository repair

Build `43007ccd-4207-4d09-a7bb-c2ec3839d76b` initialized its environment successfully, began cloning, and failed while updating repository submodules at `2026-12-01T19:20:15Z`. Neither the npm build command nor the deploy command ran. Git inspection found the sole mode-`160000` entry `rocket-music` pointing to `2a799d3389258ea4facdb3be05ad3e231860546e`, with no `.gitmodules` file. `git submodule status` reproduced the missing-mapping error. History identifies the entry's creation in `6d361cde78838cd1cd88da29253f0f17d4831e86`; no application or build configuration reference to it was found.

Only that gitlink was removed from the index. `git submodule status` and `git submodule update --init --recursive` then completed with exit code zero. The original reference remains in history; no external repository or ordinary reference-file directory was deleted. The staged metadata repair and the complete updated account will be published together. A succeeding native clone, build and deployment still require observation after that push.

### Final local freeze after the clone repair

The complete six-subsection recovery account was frozen after the observed native failure and local metadata repair. The five journal tests passed again, and `npm run build` completed fifteen routes. The exact 537,096-character / 537,643-byte canonical HTML occurs verbatim in the exported reader, with 216 headings. All fifty-five unique article image paths exist, and every article fragment resolves. Rendered HTML SHA-256 is `df5c7ea55959c76b33d3a66df5034d41c2bc25c39818e8556c6484d4c0d51eef`; canonical Markdown SHA-256 is `2dcd6fd47f7427b568c413cfea85615f0824174f7c43c24d541d3812bcc3e25a`. The frozen local export contains 226 files totaling 25,033,482 bytes.

The recovery now adds 2,507 words. An exact comparison again established that all preceding journal prose and the complete commit ledger remain unchanged. Only the two incidental fullPage vendor changes were restored after building. The final authored diff passes the whitespace check, and the root-owned staged `rocket-music` gitlink deletion remains intact. This freeze covers the source prepared for the next main push; it is not a remote build or live deployment receipt.

## Native main-branch deployment — closing check, 2 December 2026

The GitHub repository connection was created, but no production build trigger exists. A fresh Cloudflare API read after the unsuccessful authorization and dashboard-access attempts confirmed an empty trigger list and zero build tokens named for iris-theme. The active deployment remains `cc19ca6f-1e42-4dff-ae94-ee617b90398b`, version `9344d362-316c-422a-8fce-94fe03264406` at 100%, created `2026-12-01T17:47:25.311954Z`. The outline removal and the subsequent journal are committed source only, not a newly verified live release. The account API token permissions endpoint returned 403 / 9109; the browser session had no write controls. No build, lint, typecheck, browser check, or new deployment was run in this closing documentation pass. Earlier tests below belong to their original release. See [Part XVII](portfolio-development-log.md#main-automatic-deployment) and [Deployment](deployment.md).

## Supplied page outline — 2 December 2026

**Status: structural update built, published and activated; original 21st component import remains blocked.** Frozen source is [03c614a92623f265a534fbfc36669e4308899326](https://github.com/hslcrb/iris-theme/commit/03c614a92623f265a534fbfc36669e4308899326), tree `da746fe5c368cc41322d4c4b191fcec76a31ee87`. Worker version `9344d362-316c-422a-8fce-94fe03264406` is active at 100% in deployment `cc19ca6f-1e42-4dff-ae94-ee617b90398b`. [Part XV](portfolio-development-log.md#portfolio-page-outline-composition) records the complete reasoning, actual copy restriction and subsequent Browser prohibition.

### Source preservation and checks actually run

The new native outline modules and the existing composition were checked with full ESLint, TypeScript and the existing test commands. ESLint completed with zero errors and the two unchanged review warnings. TypeScript passed. All 32 distinct tests passed: journal 5, hero 17, locale 4 and presentation/static segments 6. The final canonical-journal suite was repeated after the last prose additions and passed 5/5. `npm run build` completed with Next.js 16.4.6, TypeScript and fifteen exported routes. The usual unrelated fullPage vendor line-ending differences were restored, and authored/staged whitespace checks passed.

Eleven retained hero, review, glass, stylesheet and icon files match the starting `2706af6` source exactly. These include the immediate dots renderer, accepted hero identity, original review component and its demo/styles, underlying glass shader/component and original Figma asset. Only the glass wrapper's preceding-element observation expands to cover the new full composition. No dependency, global reset, shader or sample testimonial copy was added or changed.

The portrait is an unchanged 413-by-531 PNG of 326,016 bytes. Its SHA-256 is `188cfd301b26452ca178dbc02fdbc992dcfc6722450906b7d23ce2ea0a6ad83d`, and its Git blob `5e519445b5ed1c0eb6573238b7d3861f2b7a3804` matches the public reference. The exported image is byte-identical. The reference outline and source fingerprints are retained in [the source snapshot](reference/third-portfolio-page-2026-12-02.md).

### Actual static-export inspection

An independent HTML-parser review examined the neutral, English and Korean portfolio exports. Each contains the same ordered destinations: `introduction`, `about`, `projects`, `presentation`, `credentials`, `work`, `skills`, `glass-tiles`, `portrait`. Every page has exactly one main landmark, one h1 and twenty unique IDs. No same-page fragment points to a missing ID. All three project links, the exact presentation URL, the certificate source and the portrait source occur once per page. The original English glass caption and review language remain. Each page includes sixty-four server-rendered Figma references; this is an HTML count before runtime measurement, not a browser grid result.

The generated portrait element reserves its original width and height on all three pages. The source module provides a one-column narrow layout and wrapping header navigation, but browser overflow, visual appearance and keyboard interaction were not tested. The exact presentation link is present once; `/third-portfolio/pres` does not exist in the generated routes. The outline explicitly requested the link only, so no unrequested presentation or substitute redirect was added.

The canonical journal renderer's entire output occurs verbatim in `out/development/index.html`: 505,263 JavaScript-string characters, 505,780 UTF-8 bytes, 203 headings and 58 image elements. Its rendered SHA-256 is `cdba834f26c4fb8e8e543b36fcd02062327e01561db20038edc5e30ff28ab73c`. Every referenced journal image exists in the export. The new Part XV anchor and reference link are present. Removing only Part XV and its contents entry reconstructs the previous canonical journal exactly; earlier prose, fragments and ledger are preserved.

### Publication, activation and explicit limits

The GitHub source tree matched the local index, and main advanced with an expected-parent lease and no force. Cloudflare accepted the 226-path frozen export through the existing asset session and upload helper, requesting 51 missing hashes in three groups of seventeen. A fresh deployment guard matched the preceding glass release before activation; a separate API read confirmed the new version at 100% and the correct source annotation. The unchanged assets-only runtime configuration and removed temporary credentials were checked. The [deployment receipt](deployment.md) retains exact identifiers and release time.

Before the prohibition, the requested 21st tab was inspected and a candidate's raw source-copy action opened a paid-plan dialog with an empty clipboard. No new full bundle was copied. No alternate extraction, purchase or bypass followed. The original-source import remains unfinished; native outline scaffolding is not represented as an imported component.

After the owner prohibited Browser work, there were no Browser calls, screenshots, responsive viewport runs, direct-fragment interaction tests, manual-scrolling tests or live journal comparisons. Earlier glass screenshots remain evidence for their earlier source. The known prior blocked non-browser HTTP probe was not repeated or presented as fresh verification. Public-page visual acceptance and remote byte equality are therefore unverified. The [structured record](evidence/portfolio-composition-2026-12-02.json) contains the actual static review, hashes and coverage boundaries. These receipt-only changes do not alter the frozen canonical journal or deployed assets.

## Glass Tiles and Figma icons — 2 December 2026

**Status: accepted in production Chrome.** Frozen source: [eb4b9b3e17ddc4e5dc1bb292f55dea66e728c7cc](https://github.com/hslcrb/iris-theme/commit/eb4b9b3e17ddc4e5dc1bb292f55dea66e728c7cc). Worker version `c007dcef-ba0c-4317-9fef-7efd98d54ab0` and deployment `e680d08c-2e7b-48de-80ef-5ea9bd4f553f` are bound to that source in [Deployment](deployment.md). The complete process, including the actual arrival defect and correction, is [Part XIV](portfolio-development-log.md#glass-tiles-and-figma-icons).

### Supplied source, assets and build

Both shader strings match the user's code exactly: VERT is 65 bytes with SHA-256 `a0dbb0608a659e05e24f1b2cb823b4ce726e84813e01726710e727d54f103db2`; FRAG is 2,408 bytes with SHA-256 `d688033231e6c889d693310d675294747be0d9a8f0de89f1b107793ad05713ed`. The official Figma SVG's original five shape elements and fill colors also match the downloaded asset. The local crop and reusable group preserve its 2:3 proportions. Source URLs and asset fingerprints are in [SOURCES](../public/images/third-portfolio/SOURCES.md).

The original demo copy, violet/ice/ember palettes, default violet setting and 100vh stage remain. The missing referenced CSS was supplied with scoped equivalents of the demo's utilities. A decorative SVG overlay adds the requested repeated marks. The former review demonstration's outer main was changed to a div, allowing one main to contain the hero, review and glass sections; the original review component and stationary-dot renderer remain unchanged.

The complete initial implementation passed all 32 existing checks: journal 5, hero/role and stationary dots 17, locale 4, presentation/static segments 6. Full ESLint had zero errors and the same two warnings in the unchanged review component. The new component and demo each had zero scoped ESLint warnings. TypeScript passed. After the arrival correction, scoped lint and full TypeScript passed again. The complete final journal suite passed 5/5, and the production build passed after the final end-alignment adjustment; fifteen routes and 225 asset paths were exported. No extra test suite was added merely to mirror the new implementation.

The final canonical HTML rendering occurs verbatim in the export: 489,913 JavaScript-string characters, 490,375 UTF-8 bytes, 197 headings and 58 image elements. Its rendered SHA-256 is `97986dfe577fd4f72b9c77099088c49d4ab591bbf30e315a7e860f44c86ac243`. Removing only Part XIV and its contents entry reconstructs the entire prior `64c6bbbbefdd7d2664023a041121035c7ac73376` journal exactly. All referenced local images exist in the export. Authored whitespace checks passed after restoring the unrelated vendor-copy line-ending differences.

### Actual glass rendering and cell alignment

The source-bound initial candidate was tested at 1536 × 742, 390 × 844 and 900 × 400. Its real WebGL shader rendered bright violet bevels, slow light beams and the native pointer lamp. The same-origin SVG fragment visibly appeared in every cell, while the accessibility snapshot exposed one labelled glass section and no repeated icon announcements. Scrolling away and back retained a working scene, and no console warnings/errors were recorded.

At desktop size, 8 columns × 4 rows produced 32 marks with a 1628 × 788 buffer. Cell centers matched the shader-derived horizontal coordinates exactly; maximum vertical error was 0.390 CSS pixels. At mobile size, 4 × 9 produced 36 marks with a 328 × 717 buffer; maximum error was 0.000023 pixels horizontally and 0.101 pixels vertically. The 900 × 400 wall used 8 × 4 and retained the full bottom caption. No tested viewport overflowed horizontally. These measurements compare actual DOM cell bounds with the actual buffer dimensions, including the source's partial top row. The four journal figures retain the candidate source identity in the structured record.

### Corrected fragment arrival and final acceptance

The candidate's direct glass fragment initially ended about 1,547 pixels before the wall; mobile locale switching left it about 770 pixels below the viewport. The preceding review's measured height replaced its server-rendered 520svh value after native fragment navigation. The final wrapper observes that preceding container only during a requested glass arrival, aligns the full-height section's end, and cancels automatic alignment on scrolling input. End alignment also avoids inheriting the shell's 100-pixel top scroll margin. No timer or continual frame loop was added.

In the final deployed reload of `/third-portfolio/ko/#glass-tiles`, the 1536 × 742 wall settled at y−0.375, with the heading ending at y702.025 inside the viewport. It reported WebGL, 8 columns, 4 rows and one main. At 390 × 844, native activation of English reached `/third-portfolio/en/#glass-tiles`; the wall settled at y0.35 and the heading ended at y820.35, inside the viewport. It reported WebGL with 4 columns and 9 rows. The supplied English copy remained English in the localized composition.

![The final deployed glass wall after corrected direct-fragment arrival.](evidence/glass-tiles/final-desktop.jpg)

A native wheel scroll of −600 moved the mobile wall to y600.35. A separate subsequent observation confirmed it remained there rather than snapping back, establishing that the arrival correction released manual scrolling. The final inspected portfolio console returned no warnings or errors. The temporary viewport override was reset, and the completed wall was left in a deliverable tab.

![The final mobile wall after native language switching, with the full bottom caption visible.](evidence/glass-tiles/final-mobile.jpg)

### Complete live journal and limits

All **424,815 normalized characters** in the live article exactly matched the same normalization of the final local export. The shared text SHA-256 is `cf8bff44b6716d7660ae787a96a716af06ebd5106b8f088a714b2aa2a6e731c8`. The browser exposed 197 headings. Native scrolling loaded all four new figures at their expected natural sizes: desktop and pointer 1532 × 740, mobile 386 × 834, landscape 896 × 398. Distant lazy images were initially undecoded and were checked again after scrolling; those initial states are not recorded as asset failures. The reader had no horizontal overflow and no recorded console warnings/errors.

![The published full journal displaying the original glass-wall interaction evidence.](evidence/glass-tiles/final-journal.jpg)

The [structured evidence](evidence/glass-tiles-2026-12-02.json) contains the original candidate and final captures, measured positions, fingerprints and release identity. Coverage is connected desktop Chrome with viewport emulation. Source-reviewed reduced-motion, context-recovery and static-fallback branches were not forced through browser mutation. Physical phones, Safari and measured frame rates were not certified. The known blocked non-browser HTTP surface from the preceding task was not repeated or recast as a passing current probe. Final receipt-only publication changes neither the canonical article nor the frozen website assets.

## Immediate stationary dots and supplied diagonal review — 1 December 2026

**Status: accepted in the production browser.** Application and illustrated-journal source: [afd55364f732ae7e7a05f4ef977de997da0f4068](https://github.com/hslcrb/iris-theme/commit/afd55364f732ae7e7a05f4ef977de997da0f4068). The complete implementation account is Part XIII of the [canonical development journal](portfolio-development-log.md#stationary-dots-and-supplied-review-drift). The [deployment receipt](deployment.md) binds this source to Worker version `e401cba6-986e-4351-8621-597ea2ed5bb7` and deployment `ebe64e0c-c3a8-4c32-a0b5-3a130d4b20de` at 100% traffic.

### Source fidelity and build checks

The uploaded text consists of one complete component and its demonstration wrapper. The component's 544 logical lines were copied without editing its implementation; separator material and platform line endings were excluded. Its SHA-256 is `c6786050cc5bca8145f38dbae751de63ab782aba262354d66bb4b43f943c7a29`. The wrapper adds only the local stylesheet import and its scope class. All eight original sample reviews, three original image URLs, typography, color values, scroll geometry and the explicit sample label remain. The prior lower portfolio sections are absent from the active composition, while separate case-study routes remain available.

The completed historical renderer at `0c40a472a7bfb303fddf92dca9b4a526cc47b234` was compared with the extracted renderer in eight desktop/mobile, idle/contact and normal/reduced combinations. Dot coordinates, radii, colors and alpha matched exactly at the original completed 6500-millisecond frame. Its ambient time is deliberately fixed at zero in the new implementation to satisfy the requested stationary idle state. Eight-circle path batching from the later rasterization correction remains; the entire old hero was not reverted.

| Check | Observed result |
| --- | --- |
| ESLint | 0 errors; 2 existing warnings in the unchanged supplied component for an ordinary image and its Google Fonts stylesheet |
| TypeScript | Passed |
| Journal tests | 5 passed |
| Historical hero/role-clock tests | 12 passed; historical opening model retained but bypassed by the active start state |
| Stationary-dot tests | 5 passed |
| Locale tests | 4 passed |
| Presentation/static-segment tests | 6 passed |
| Total automated tests | 32 passed |
| Production build | Passed; 15 routes, 220 frozen asset paths |
| Authored-source whitespace | Passed; unrelated generated vendor line-ending changes restored |

The three main entrances each exported one main landmark, one h1, an initial live phase and the supplied review content. Former lower-section IDs and ASCII replay/skip controls were absent. The final canonical journal rendering occurs verbatim inside the exported reader: 472,184 JavaScript-string characters, 472,623 UTF-8 bytes, 191 headings, 176 indexed tasks and 54 image elements. Removing only the new Part XIII and its contents link reconstructs the previous `294e27b4a76285245831c358bfd221902b638d3b` journal exactly. Its 89-line insertion removes or modifies no earlier line.

### Actual browser interaction and responsive results

The first implementation candidate `d0961d3e60d92eb3abd8e70e84a1265264cf346f` was tested in the connected production Chrome session. It opened immediately on the dots and readable HTML identity; all four role illustrations and three review photographs decoded. Pause changed to Resume with its pressed state set. Native Reviews navigation reached `#work`, and native scrolling traversed the first, middle and final review cards with the original diagonal tilt and pinned stage. The measured 1536-by-742 desktop and 390-by-844 mobile viewports did not overflow horizontally. On mobile the photo card stacked vertically, measured about 304.4 pixels wide, and retained its complete quote and byline. Native Korean navigation preserved `#work`; the localized shell remained Korean and the supplied sample remained explicitly English. These candidate screenshots are labeled as candidate evidence in the structured record and journal.

The 900-by-400 candidate exposed an actual integration defect: the sticky header ended at y74, while the quote began at y62. The final source changes the shell header to relative positioning at heights of 500 pixels or less. In the final deployed pass, its bounds were y−896 to y−822 after scrolling, so the first card at y40–360, quote at y62–110.3 and byline at y302.25–338 were unobscured. The document width was 896 pixels within the 900-pixel viewport. At normal desktop height the header remained sticky at y0–74. The original supplied card component was not changed to obtain this clearance.

![The final deployed card remains fully readable in the measured 900-by-400 landscape viewport.](evidence/stationary-dots/reviews-landscape-final.jpg)

The final hero pass captured complete original images at the same viewport and scroll position. The inspected rectangle spans x10–290 and y90–520, containing 120,400 decoded pixels and excluding the animated role text. A second idle capture changed zero pixels. Native pointer contact at x150, y250 changed 50,551 pixels. The pointer was then moved into the header, and a separate subsequent browser call captured the settled frame: zero pixels differed from the original idle baseline. This closes the earlier candidate's same-call departure-capture ambiguity and establishes exact visible restoration for the inspected region. It does not claim a measured frame rate or pixel equality over the animated role.

![The final deployed hero shows the immediate dot field with the retained HTML identity.](evidence/stationary-dots/hero-final-baseline.jpg)

Original baseline, second idle, contact and settled-release captures are retained with hashes in the [structured evidence](evidence/stationary-dots-review-drift-2026-12-01.json). The tool labeled their content as PNG, but inspection identified JPEG bytes; the files use the correct `.jpg` extension without re-encoding. Some inline previews omitted small header labels, so conclusions use the original decoded files, not the preview. The final portfolio and reader console checkpoints both returned empty warning/error lists. The viewport override was reset, and the useful portfolio tab was marked for delivery.

### Complete live journal and publication boundary

The production reader's entire article text was collected from the DOM in bounded chunks, normalized by collapsing whitespace, and compared with the same normalization of the frozen exported article. All **409,447 characters matched exactly**. Both normalized SHA-256 digests are `77ebf0757f4f871c373b9c2d434a41bc82bef84358cdbe1b232c6f0ecaedd637`. The DOM exposed all 191 headings. Native scrolling brought all seven new journal figures into loading range; all decoded at their expected natural dimensions. The reader had no horizontal overflow. Initial distant lazy-image observations were not misreported as failed loads. The first comparison attempt encountered unavailable hashing support in the browser evaluation surface, and the local comparison initially found no BeautifulSoup installation; bounded text collection and the Python standard-library HTML parser completed the exact comparison without adding a dependency.

![The final production reader renders the complete account and original dot-restoration evidence.](evidence/stationary-dots/journal-final.jpg)

The separate ordinary HTTP probe checked five page paths, two stylesheets, eleven script bundles and seven new journal images. All 25 responses were 403 with the same 17-byte `error code: 1010` body; none established a byte match. The exact paths, statuses, hashes and relevant headers are preserved in the structured evidence. No bypass was attempted. This blocked probe is separate from the successful production-browser and deployment-API evidence.

Coverage is desktop Chrome with documented viewport emulation. Reduced-motion renderer behavior and the retained component branch received source/model checks, but this browser surface offered no media-preference override; no fresh reduced-motion browser pass is claimed. Physical phones, Safari, assistive technology, browser text zoom and rendering-performance measurements were not certified by this pass. Final receipts and original final captures are outside the rendered journal, so their publication leaves the accepted website export unchanged.

## Suwon interaction stop checkpoint — 1 December 2026

**Status: draft, not visually accepted.** The owner requested an end to development and deployment. The retained single-canvas application candidate previously passed lint, TypeScript, 12 hero tests and the production build. Earlier task runs also passed five journal tests and six presentation/static-segment tests. The final stop entry and receipt edits were not rebuilt or deployed, and those earlier journal checks are not claimed as fresh checks of this closing text.

Connected Chrome established the requested scene progression, pointer response, role transitions and native playback controls. Final canvas-headline inspection confirmed the stable semantic h1, active canvas-headline class, transparent heading backing, decoded role images and no horizontal overflow. Initial and first pointer-response frames showed the complete title. A later capture after clicks at 650,730 and 1690,550 showed Developer and the moving field without the title. The repeated visual failure remains unresolved. Paused Skip still reached the live state with pause preserved.

The proposed complete-frame buffer change failed production TypeScript with TS18047 for possibly-null `visibleContext` in the nested paint function. It was never uploaded and was reversed during stop cleanup. No successful final verification is inferred from its separate recording-context checks. No reliable browser FPS, physical-mobile, Safari, OS-level reduced-motion or JavaScript-disabled certification is claimed. Earlier 320/390-pixel captures remain historical for the final headline architecture.

The detailed sequence, unsuccessful corrections, policy-blocked review methods and the owner's stop instruction are preserved in Part IX and the structured evidence. The latest public candidate is version `9c751047-118a-45db-9522-cbdc23de782d`, deployment `df7af037-27dc-43d4-b73f-f213c7830328`. The feature branch is intended for a draft PR into main, with no merge or further deployment after the stop request.


## Complete illustrated development journal — 1 December 2026

Published source: [cf982886df1abab242355d5a99f7931033052ebd](https://github.com/hslcrb/iris-theme/commit/cf982886df1abab242355d5a99f7931033052ebd). The [change from the preceding receipt](https://github.com/hslcrb/iris-theme/compare/1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2...cf982886df1abab242355d5a99f7931033052ebd) contains only README, canonical-journal, and development-evidence changes. The exact Git tree is `f0d7470fb8dc17f6c97514230d78674b008ed9c0`. Release identifiers and source-publication procedure are in [Deployment](deployment.md).

### Reconstructing and reviewing the development account

The renderer, asset, code-review, and design-review contributors independently reconstructed their actual work or inspected the fixed implementation and retained evidence. One writer integrated their notes into Part VIII before the existing ledger. The chapter explains the overlapping timeline, Canvas/HTML division, city geometry and dot caching, lifecycle and controls, generated-image prompts and alpha preparation, the renderer's ESM/TypeScript inspection failures, the keyboard skip correction, blocked preview paths, real responsive-frame inspection, and the GitHub/Cloudflare publication chain. Failed HTTP results and unmeasured behaviors retain their actual limits.

The assembled chapter then received separate technical and evidence audits. Three narrative corrections were applied: actual mobile icon dimensions replaced an unqualified art-direction size range; city hashing was distinguished from index-based roof/window rules; and pending documentation-release checks were framed as requirements until observed. The evidence review recomputed ten figure and four role-asset fingerprints and dimensions, checked six retained offline sources, verified fixed source links, and reconciled the historical release and failed HTTP totals. Neither reviewer reported a remaining blocker. No application change followed these narrative corrections.

### Fresh source and export checks

The first draft exported successfully. After review corrections, the journal suite and production build were run again on the exact source subsequently published:

- `npm run test:journal`: 5 passed, 0 failed. The tests cover complete source rendering, source/image URL resolution, unique fragments, the raw-HTML guard, and complete date/task indexing.
- `npm run build`: passed with Next.js 16.4.6; TypeScript completed and all 11 reported static outputs generated. The postbuild normalized 0 segment filenames.
- `git diff --check`: passed after restoring the preparation step's unrelated fullPage license/CSS line-ending changes.
- Earlier dated prose and the original commit ledger: compared against the pre-edit source and preserved byte-for-byte.
- Local Markdown destinations: 34 distinct source paths checked; 13 distinct immutable GitHub source paths verified with the referenced Git object. All article fragments resolve and all generated IDs are unique.
- Complete export: the canonical renderer's entire HTML appears verbatim in `out/development/index.html`. Every referenced evidence file is byte-identical to its canonical source in the export.
- Evidence inventory: the ten figure and four role-asset SHA-256 values match their actual files; the six retained offline-source hashes match, and the paired comparison copy is byte-identical to its earlier repository source.

The canonical Markdown SHA-256 is `04b2c8b7b3e7742d0b321dd092f2437cfbc69d1b539bca7d09a4354681855552`. It contains 25,116 whitespace-delimited words; the new part contains 9,644 words, 31 procedure headings, and ten figures. The full article has 88 headings, 78 tasks in three date groups (6, 33, 39), and 15 image elements referencing 12 unique files. The frozen export contains 124 files totaling 10,652,769 bytes. These are fresh documentation-release measurements, not the preceding hero release's 122-file/56-heading figures.

The npm `http-proxy` environment warning and Node's module-type warning remained visible in the test/build tools. They did not fail the checks. The unchanged hero and presentation test suites were not rerun for this documentation-only change; their earlier results remain in their dated sections below.

### Actual production-reader verification

After the Cloudflare API confirmed the new version at 100% traffic, the connected Chrome browser opened the public Development Journal. The article's complete `textContent`, with whitespace collapsed and outer whitespace trimmed, matched the text extracted from the full canonical HTML: **170,636 characters, no first difference**. This comparison covered the entire article and preserved ledger, not selected excerpts. The structured [release evidence](evidence/development-journal-release-2026-12-01.json) records the normalized-text fingerprint and result.

The DOM exposed the expected 88 headings. All fragment links had an existing destination. The December disclosure showed 39 tasks; native activation of the new chapter link updated the fragment and focused `1-december-2026-expanding-the-account-into-a-record-another-contributor-can-follow`. The task index retained ordinary collapsible date groups. Immediate measurements during the page's smooth scrolling did not describe its final resting position, so the subsequent visible state was used to inspect the destination and captures.

The long document initially left distant lazy images undecoded. Native task navigation and scrolling brought the renderer studies, desktop roles, responsive captures, comparison, and older portal evidence into loading range. The final image observation found **all 15 elements loaded**, covering all 12 unique sources, with the natural dimensions recorded in the evidence JSON. The desktop/city/partner/talent sources decoded at 1916 × 917; mobile at 390 × 844; narrow at 320 × 740; tablet at 768 × 1024; reference-sized capture at 1024 × 663; comparison at 2048 × 703; renderer montage at 1440 × 1446; and both earlier PNGs at 1440 × 1000. The measured page did not overflow horizontally.

At the console checkpoint, five `SyntaxError: Identifier 'pickerOverlay' has already been declared` entries came from the browser extension's `content.js`. No site-origin warning or error was recorded. This is a scoped observation, not an empty-console claim. The useful live tab was left on the new chapter for review.

The following is a fresh screenshot of the published reader. Its central illustration is the explicitly labeled offline montage; the screenshot establishes how that evidence appears in the actual journal, not a new browser execution of the city renderer.

![The published Development Journal, with its task index and labeled renderer studies](evidence/development-journal-2026-12-01.jpg)

### Publication boundary and remaining limits

GitHub's source tree matched the reviewed local index; the branch update used a fresh expected parent and no force. Cloudflare's deployment read confirmed the stated Worker version at 100% traffic. The browser checks establish full article text, functioning native navigation, loaded evidence, and the inspected desktop layout. They do not certify every public HTTP response byte, every cache, a physical mobile browser, Safari, assistive technology, or measured rendering performance.

The earlier non-browser HTTP verification path had returned 121 blocked responses and a mismatched `robots.txt`. It was not repeated for this documentation release, and no security setting was changed to make it pass. No GitHub Actions workflow was used. The receipt, fresh reader screenshot, and structured release evidence are outside the canonical rendered source; their separate publication leaves the already verified website export unchanged.

## English AI-native Third Portfolio — 1 December 2026

Application source: [0c40a47](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234). The local staged tree and GitHub tree both equal `6363f02108fb708db83673d6fd351f93326c0e25`; all 14 binary publication objects matched their local Git blob digests. The deployed version and timestamp are in [Deployment](deployment.md).

### Build and content verification

- `npm run lint` and `npm run typecheck`: passed.
- `npm run test:hero`: 4/4 passed, covering ordered scene boundaries, all four role cycles, stable reduced-motion output, and paused/delayed clock behavior.
- `npm run test:journal`: 5/5 passed after the complete new narrative and screenshot references were added.
- `npm run test:presentation`: 6/6 passed for the existing timeline and static-segment contracts.
- `npm run build`: passed, exporting the portal, journal, presentation, transcript, and all three Third Portfolio entrances.
- `git diff --check`: passed. Unrelated generated vendor line-ending changes were restored before publication.

An independent export check found the complete rendered canonical journal HTML verbatim inside `out/development/index.html`, including 56 headings and all five referenced image files. The source journal SHA-256 is `bef86232bbd9f7773dfa883367f4eb59634f7ec0019be7def1099430196e2217`. English initial copy was present in the neutral, English and legacy Korean static entrances. The temporary QA helper was excluded from the final export.

### Browser and visual verification

The connected Chrome release-candidate session exercised the ASCII infrastructure scene, all four complete typed roles and decoded clay images, replay, pause, resume, and skip. Keyboard activation of “Skip to introduction” advanced to the live phase and made the heading's parent fully opaque. A desktop measurement confirmed the icon's approximately 51.8-pixel height beside 74-pixel text, matching the requested `0.7em` sizing. No desktop page-level horizontal overflow, warning, or error was recorded.

Native browser screenshots at 320 × 740, 390 × 844, 768 × 1024, and 1024 × 663 CSS pixels came from the actual route in unscaled same-origin iframes. This method was used because the browser viewport override left the measured desktop width unchanged. The 320-pixel capture shows the complete `A-HumanResource` role and star within the viewport. Mobile and tablet captures show readable hierarchy and reachable controls. The 663-pixel-tall view intentionally scrolls through the taller hero. The exact source and implementation were placed together in [the normalized comparison](design/ai-native-hero-comparison.jpg); [design-qa.md](../design-qa.md) records a passing result with no actionable P0/P1/P2 finding. These are rendered browser images, not offline scene renders.

The iframe session recorded duplicate `pickerOverlay` declarations from a `chrome-extension://` source. They are distinguished from site application errors. Some iframe locator waits timed out during capture; the completed roles and final dimensions were confirmed through observed screenshots and DOM measurements rather than treating those waits as successful checks.

After the final deployment, the original public hero was reloaded and observed in the live phase, unpaused, with the Developer asset decoded and no desktop console warnings/errors. The public journal contained the new Part VII account and 56 headings. On scrolling to the new evidence, the city and desktop images decoded at 1916 × 917 and the narrow image at 320 × 740. Earlier images remained lazily unloaded while far outside the viewport; no failure claim is made about those unrequested loads. The removed verification helper displayed the site's 404 page.

### Verification limits

The bulk non-browser HTTP script did not verify production bytes. Most requests returned HTTP 403 with `error code: 1010`, while `robots.txt` returned differing content. The 122-file export count is a build/deployment manifest count, not a count of passing live HTTP checks. No WAF or other access controls were weakened in response. Final production confirmation uses the working browser surface and Cloudflare's 100% deployment record.

Reduced-motion, no-script fallback, hidden-tab cleanup, and the existing Deep-mode trigger received the documented source/model coverage; this pass does not claim fresh physical-device, Safari, assistive-technology, browser text-zoom, or measured performance certification. The unrelated shared appearance/gesture implementation was preserved. The later commit updating this receipt and the completion checklist changes no rendered source and requires no rebuild.

## Third Portfolio, full journal and production stylesheet recovery — 1 December 2026

Built with the locked Next.js 16.4.6 dependencies. TypeScript and ESLint passed. The journal suite passed 5 tests, the ASCII/locale suite passed 3 tests, and the presentation/static-path suite passed 6 tests. The exported reader contains the exact rendered journal body, both evidence images, and 41 indexed tasks in three date groups (6, 33, and 2). Existing heading IDs were preserved.

Local Chromium at viewport widths 320, 390 and 1360 checked the Korean browser-language redirect, the explicit English path, a distinct ASCII still, native gallery arrow navigation and zoom, Escape and opener focus restoration, and journal task link focus. The no-script checks confirmed that the ASCII still, original image link and date disclosure remain available. Headline and section content were not replaced with a static mockup.

The first production probes did not agree across URLs during rollout. Following a user report of broken CSS, the correction was a purge limited to the affected IRIS pages and selected assets, not a rebuild of an unrelated site. On the unmodified public URLs, 30 rechecked HTML and asset files returned HTTP 200 and matched the frozen export byte-for-byte; all six stylesheets had `text/css`. This confirms the tested edge responses, not the state of every previously cached browser. See [deployment receipt](deployment.md).

## Mobile logo acknowledgment — 30 November 2026

The initial second quick tap now gives the iris lettering a 240ms inward pulse. Only the inner lettering scales, so the link's touch area stays fixed. Reduced Motion and Pause Motion use a brief static dim. A timer removes the feedback, and interrupted gestures and unmounting clear it. No new controls or copy are added. The theme still changes only on the fifth tap, with the existing 300ms single-tap and 700ms continuation timing.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge mobile touch checks confirmed the second-tap feedback, its cleanup, an unchanged link rectangle, and no change in visible text or control count. Theme and saved preference remained unchanged before the fifth tap, and continuous ten taps toggled twice without replaying the acknowledgment at tap seven. Reduced-motion, paused-motion, and interrupted feedback checks passed. The navigation regression suite measured about 302ms for single-tap navigation and verified enable/disable with later gaps of 632–650ms, unchanged scroll coordinates and URL, expiration, incomplete and extra taps, cancellation, and immediate native mouse/keyboard navigation. No JavaScript errors were observed.

Local evidence: `.lemonade/verify-logo-feedback.cjs`, `.lemonade/logo-feedback-verification.json`, `.lemonade/logo-feedback-pulse.png`, and `.lemonade/logo-navigation-verification.json`.

## Easier five-tap gesture — 30 November 2026

An isolated tap still navigates after 300ms. Completing the first two taps within that initial window switches the active burst to a 700ms continuation window. The same phase-aware timing is used for touch-start validation and the quiet-period timer, including extra taps after a completed toggle. An expired or interrupted burst resets to the initial 300ms window. Compatibility-click suppression remains independent at 1000ms.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge measured about 308ms for single-tap navigation. Actual touch input with later gaps of 632–650ms successfully enabled and disabled deep mode without changing scroll coordinates or the URL, under both automatic palettes and with animations enabled. An 850ms interruption expired an incomplete burst without retaining stale taps. Incomplete bursts, an extra sixth tap 600ms later, continuous ten taps, held contacts spanning either deadline, cancellation, and native mouse/keyboard navigation passed. No JavaScript errors were observed.

Evidence: `.lemonade/verify-logo-navigation.cjs` and `.lemonade/logo-navigation-verification.json`.

## Faster mobile logo response — 30 November 2026

Historical timing; the continuation window is superseded by the update above. At this stage, both the single-tap wait and rapid-tap gap were 300ms. Five rapid taps toggled the persisted deep mode in place. Compatibility-click suppression has its own 1000ms grace so delayed mobile clicks cannot escape after the shorter gesture window closes; this does not delay normal navigation.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge measured 301.5ms from touch release to the single-tap link activation. The full navigation suite verified unchanged scroll coordinates and URL after each tap and after the quiet period, under light/dark preferences and with animations enabled. Incomplete bursts, extra taps, interrupted gestures, and native mouse/keyboard navigation passed. Synthetic legacy clicks delayed by 400ms and 550ms remained suppressed, while later real mouse navigation worked. No JavaScript errors were observed.

Evidence: `.lemonade/logo-navigation-verification.json` and `.lemonade/verify-legacy-logo-clicks.cjs`.

## In-place mobile theme gesture — 30 November 2026

Touch-generated wordmark clicks are now intercepted while the gesture is classified. An isolated tap follows the original link after 700ms of quiet. A second tap cancels that navigation; incomplete two-to-four-tap bursts do nothing, and five taps toggle deep mode without changing scroll position or the URL. Extra burst taps cannot cause a delayed jump. Mouse clicks and keyboard activation still navigate immediately. Starting another touch cancels the timer before finger-up; interrupted gestures, other interactions, and unmounting clear pending work.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge mobile touch tests compared scroll coordinates and the full URL after every tap and after a quiet period longer than the timer. Five-tap enable/disable preserved both under light and dark preferences, including with page animations enabled. Two-to-four taps, an extra sixth tap, and continuous ten taps behaved correctly. A second touch held across the original navigation deadline prevented the pending jump. Outside touch, keyboard input, blur, visibility changes, and wheel input canceled pending navigation. Isolated touch, mouse, and keyboard link navigation passed. The existing touch suite also passed persistence, automatic-theme restoration, keyboard interoperability, invalid-gesture guards, and blocked-storage checks. No JavaScript errors were observed.

Local evidence: `.lemonade/verify-logo-navigation.cjs`, `.lemonade/logo-navigation-verification.json`, `.lemonade/logo-taps-verification.json`, and `.lemonade/verify-legacy-logo-clicks.cjs`. A synthetic batch of delayed legacy mouse compatibility clicks reproduced a second-click navigation leak; retaining the recent-touch marker through its expiry prevents that leak while a subsequent real mouse click still navigates normally.

## Mobile logo Easter egg — 30 November 2026

Historical release; its per-tap navigation is superseded by the in-place gesture above. Five quick taps on the existing iris wordmark toggle the same persisted deep mode as Alt + D E E P. The gesture counts completed primary touch taps with gaps of at most 700ms. It adds no visible control and shares the existing storage, browser-metadata, and automatic-theme restoration behavior. The wordmark uses `touch-action: manipulation` so repeated taps do not invoke double-tap zoom while panning and pinch zoom remain available.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge mobile emulation, Playwright touchscreen input, and CDP touch streams verified: four taps do not activate; the fifth enables deep; reload preserves it; five more taps (including on the logo's child dot) clear the saved override and restore automatic light/dark appearance. One tap from a scrolled section still navigates to the beginning. Slow gaps, touches elsewhere, blur, visibility changes, mouse clicks, keyboard link activation, long presses, drag-away-and-back, cancellation, and multi-touch do not trigger the Easter egg. Touch and keyboard shortcuts can enable or disable each other's state, and touch toggling still works with browser storage blocked. Existing selection/wipe, keyboard, mobile-gallery, and 404 checks also passed. No JavaScript errors were observed. These checks do not substitute for a physical-device Safari test.

Local evidence: `.lemonade/verify-logo-taps.cjs`, `.lemonade/logo-taps-verification.json`, and `.lemonade/deep-verification.json`.

## Persistent deep mode and custom scrollbars — 30 November 2026

Deep mode now persists in the browser's `iris-color-mode` local-storage entry. Alt + D E E P removes that entry when disabling the mode, restoring the current automatic light/dark scheme. A synchronous head script restores the page palette before the body paints; browser theme-color metadata updates after hydration to avoid duplicate metadata. Open tabs on the same origin synchronize changes. Blocked browser storage leaves the in-page shortcut functional.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge verified persistence across reloads under light and dark preferences, return visits in another tab, removal of the saved override, restoration of automatic appearance and browser chrome, cross-tab updates, and the blocked-storage fallback. With all Next.js JavaScript chunks blocked, the first observed body and animation frame already used deep mode. No hydration or JavaScript errors were observed, and metadata remained a single light/dark pair.

All page, chapter-dialog, and native-gallery scrollbars have transparent tracks and surface-aware monochrome thumbs. Chromium screenshots with its default scrollbar-hiding flag disabled confirmed a 4px thickness, a minimum 112px vertical thumb, and a subtle 28% foreground tint. Standard scrollbar styling supplies a native thin fallback; actual thumb sizing and overlay visibility remain browser-dependent. The native gallery still advances one full panel, short-screen dialog scrolling works, forced-color thumbs remain visible, and mobile has no page-level horizontal overflow. Text selection and scroll-wipe inversion also passed the existing keyboard/theme regression checks.

Local evidence: `.lemonade/verify-persistence.cjs`, `.lemonade/persistence-verification.json`, `.lemonade/persistent-*.png`, and the updated `.lemonade/verify-deep.cjs`.

## Hidden second black mode — 30 November 2026

Historical release; persistence is superseded by the update above. Automatic appearance uses the original light edition and its inverse black edition. Holding Alt and typing D E E P toggles a separate deep edition; repeating the sequence returns to the current browser preference. At this stage, reloading cleared the override and there was no stored preference or visible theme control.

The production build, ESLint, TypeScript, and whitespace checks passed. Headless Edge through Playwright verified actual keyboard events for activation and return, including inside the chapter dialog. Ordinary typing, releasing Alt midway, wrong keys, held-key repeats, a three-second timeout, blur, visibility changes, text editors, composition, and Ctrl/Meta/AltGraph combinations do not activate the mode. Synthetic Korean-layout event characters with the same physical key codes also activate it; this is not a native IME certification.

All section, project, About, and dialog surfaces resolve to black or `#080808` in deep mode. Browser theme-color metadata becomes black and restores correctly. Automatic preference changes preserve scroll position; deep stays active until explicitly toggled off. Automatic inverse dark rendering also works with JavaScript disabled. The built-in 404 honors deep mode.

Actual mouse drag selection and screenshot inspection confirmed white selection with black letters on dark paragraphs. Completed white text wipes invert to black selection with white letters, preserving the existing difference-blend effect. Wipes were inspected at 0%, 50%, and 100%; dialog keyboard focus remains visible. At 390px there is no horizontal overflow, the native gallery still advances, and no theme controls appear. No JavaScript page errors were observed.

Local evidence: `.lemonade/verify-deep.cjs`, `.lemonade/deep-verification.json`, and `.lemonade/deep-*.png`. These checks do not certify every browser or operating-system shortcut configuration.

## Fully dark backgrounds — 30 November 2026

Historical release, superseded by the hidden second black mode above. At this stage, OS dark mode used `#000`, section/panel/dialog surfaces used `#080808`, and focus/selection/text-wipe fills used `#242424`. Text remained light and the About flower kept its original dark backdrop.

The production build, ESLint, and TypeScript checks passed. A browser check inspected every section and all project, About, and dialog surfaces and found only dark backgrounds. Dialog backdrops, keyboard focus, text selection, and wipe fills at 0%, 50%, and 100% were also verified dark. Screenshots confirmed legible light text. Desktop and 390px mobile checks found no JavaScript errors or horizontal overflow, and the mobile gallery still advances correctly. Live OS appearance changes preserve scroll position, the original light palette still renders correctly, and JavaScript-disabled dark rendering works. No theme controls were added.

Local evidence: `.lemonade/all-dark-verification.json` and `.lemonade/all-dark-*.png`.

## Automatic black edition — 30 November 2026

The production build, ESLint, and TypeScript checks passed after the theme update. Headless Edge checks at 1440 × 1000 and 390 × 844 verified:

- Light/dark browser preferences produce opposite page, inverse-section, gallery, project, and dialog foreground/background pairs.
- Hero and closing artwork use the appropriate multiply/screen blend; the About artwork is inverted separately.
- Text wipes remain legible at 0%, 50%, and 100% in both schemes.
- Keyboard-visible focus in the chapter dialog uses the correct opposite color pair.
- Live preference changes work without reloading or changing the scroll position.
- Initial dark rendering works with JavaScript disabled.
- No theme controls or storage overrides exist.
- Color photographs keep their existing filters and original colors.
- Desktop gallery navigation and the mobile gallery advance correctly in dark mode.
- No JavaScript page errors or page-level horizontal overflow were observed.

Screenshots and results are retained locally as `.lemonade/theme-*.png` and `.lemonade/theme-verification.json`.

Verified on 29 November 2026, Asia/Seoul, against the production Next.js export.

## Build

- `npm run build`: passed; `/`, `/404`, `/robots.txt`, and `/sitemap.xml` exported.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- TypeScript 6 is used because the installed ESLint integration does not support TypeScript 7.

## Browser checks

Automated interaction and screenshot inspection used local headless Microsoft Edge through Playwright. The in-app browser connection timed out, so no successful in-app preview is claimed.

- Desktop 1440 × 1000, tablet 768 × 1024, mobile 390 × 844: no page-level horizontal overflow.
- Desktop 1280 × 600: no horizontal overflow after the short-viewport gallery adjustment.
- No JavaScript page errors or missing loaded images.
- Chapter index opens; Escape closes it and returns focus to its trigger.
- About anchor navigates to the correct fragment and settles below the fixed navigation.
- Pinned gallery entry from the index begins at 01 / 03; Next moves to 02 / 03.
- Gallery heading and controls clear the fixed site navigation.
- Pause Motion restores native gallery scrolling.
- A dispatched mobile touch swipe advances the gallery by 390px to 02 / 03.
- Reduced-motion mode has visible headings and a native scroll gallery.
- With JavaScript disabled at 320px, the main heading remains visible and no page-level horizontal overflow occurs.
- IDs are unique; project and portal controls use actual public destinations.

Screenshots and machine-readable reports are retained locally under `.lemonade/` and excluded from the public repository. Checks cover the interactions above; they are not a full assistive-technology or cross-browser certification.

## Visual and content constraints

The original landing page uses black and white surfaces, with color confined to photography and the brief RGB artwork accent. Source inspection found no hover, shadow, visible border, or text-stroke rules. Authored site copy is English. Original art and source photographs are documented in `public/images/SOURCES.md`; factual content sources are in `docs/content-sources.md`. Portfolio Shows adds genuine project screenshots with their original Korean UI; all new presentation copy and captions are English.

## Portfolio Shows — 30 November 2026

Local Google Chrome verified the production export at 1440 × 1000, 390 × 844 and 320 × 640. All eight scenes and 18 claims render; real fullPage.js locks the viewport while GSAP reveals the next argument. Arrow reversal, focused buttons, wheel momentum, native touch input, restart during movement, route teardown/remount, reduced motion, no-JavaScript reading, persisted logo deep mode and absence of horizontal overflow passed. Short mobile reading panes follow the latest argument. The final run had no page errors, failed HTTP requests or missing images.

A separate return-to-portal regression verified restored document scrolling, the new presentation entry points, and the existing main page at widths 1440, 1024, 768 and 390 without horizontal overflow or page errors.

Native timed playback traversed all 30 cue states in 180006.3ms, ending at 0:00 with playback stopped and physical section index 7. The model duration is exactly 180000ms. Pause/resume and manual-input pause passed. Hidden-tab pause remains unverified in the native headless test because the browser did not become hidden; no simulated visibility result is claimed.

`npm run lint`, `npm run typecheck`, `npm run build` and all six `npm run test:presentation` cases passed. Build output retains upstream fullPage license notices. A postbuild correction for Next's Windows static segment filenames was verified through actual client route navigation. Screenshots and detailed machine reports remain under the ignored `.lemonade/` directory. Repository-source tests were read for evidence but were not executed as part of this site's checks.

The complete interaction suite also passed against `https://iristheme.rhee.life/portfolio-shows/`, with no JavaScript page errors or failed requests. Final desktop and mobile screenshots were captured from that live origin. On both the custom domain and Workers preview, the landing page, presentation, transcript and two nested route payloads returned HTTP 200; all 39 checked JavaScript, CSS and image assets matched the frozen production export, and an unknown route returned 404. The deployed application commit is `e4b5b8ffa1ce52927e292ab0786bcc409f31d2c7`; subsequent commits only record research and verification.

## Production

The initial landing-page release returned HTTP 200 at `https://iristheme.rhee.life/`. Its live-browser check verified the title, loaded hero image, no JavaScript page errors, and no horizontal overflow at 1440px. Sixteen assets matched that release's build hashes. The Portfolio Shows release is covered above; the current deployment record is in `docs/deployment.md`.

## Development journal and Lemonade publication — 30 November 2026

This source-only update expands the development journal from the original portal through the current presentation, and includes the complete supplied Lemonade package. The application files and frozen production export are unchanged. The previously recorded application checks are historical results, not new runs for this documentation update.

The supplied source-preservation verifier passed for 2,078 preserved files, 54 guides, both ZIP archives and their manifests. A separate Git-index comparison verified all 2,152 files in the full package against their filesystem bytes and audited SHA-256 values: 72,469,814 bytes, no omitted or extra archive paths, and no line-ending conversion. The package's original notices remain intact. Authored documentation receives separate local-link, commit-reference and whitespace checks; inherited source formatting is preserved rather than rewritten to satisfy a new style check.

## On-site development journal — 30 November 2026

The `/development/` reader renders the entire canonical `docs/portfolio-development-log.md` at build time. Its first production-export browser check used a frozen pre-reader-chapter copy of the source. Local Google Chrome compared all 257 text blocks in order, all 39 headings, 57 article links, 104 inline-code literals, 24 table body rows and both evidence images. The same content comparison passed at desktop width, at 320px, and with JavaScript disabled. Source-image bytes matched the published files. These initial counts describe that frozen snapshot, not the later expanded journal.

Native contents open/close, every contents target, URL fragments, keyboard focus, sticky-header clearance, and table-only horizontal scrolling passed. No page-level overflow occurred at 1440 or 320px. Automatic light and dark appearance, persistent Deep mode, article/footer selection contrast, pre-hydration reload restoration, and in-page operation with blocked storage passed. Native mobile touch input exercised the initial double-tap acknowledgement, the 300/700ms sequence, fifth-tap-only enable/disable without changing scroll position or URL, and normal home navigation after an isolated tap.

Both main-page journal entry points worked. Journal → presentation → portal → journal navigation restored native document scrolling, including an exit 100ms into a fullPage movement. Returning to the presentation left exactly one active instance. The run recorded no JavaScript page errors or failed local requests. Full reports and screenshots are retained in `.lemonade/development-verification.json`, `development-*.png` and `verify-development.cjs`; these private working artifacts are not deployed.

`npm run lint`, `npm run typecheck`, `npm run build`, all three `npm run test:journal` cases and all six `npm run test:presentation` cases passed. The parser checks cover the current source's complete heading/table structure, original anchors, image references, source-relative URL resolution, duplicate heading fragments, and failure on unsupported raw HTML. Postbuild normalized four Windows route segment filenames. These checks do not claim a complete assistive-technology or multi-browser audit.

The final expanded journal contains 12,545 whitespace-delimited words in 454 lines. Its SHA-256 is `c627d6eeff3951a77268e684602278cf311055027b0ec404a1f3b1ebe8705fb7`. After rebuilding, an independent comparison matched all 287 text blocks, 45 headings, 62 links, 117 inline-code literals, 25 table body rows and two images in hydrated desktop, 320px and JavaScript-disabled views. Every contents target resolved and received focus below the header; no duplicate IDs, unresolved fragments or page overflow were found. The served HTML and 16 referenced local JavaScript, CSS and image files matched the final export hashes. Image bytes also matched their canonical sources. No page errors or failed requests were recorded. This final report is retained separately as `.lemonade/development-final-verification.json`, preserving the earlier interaction evidence.

Production publication completed at `2026-11-30T02:42:22.141581Z` under deployment `436d90ef-710a-4c68-ae87-543485dbccb0`, Worker version `7565825e-a1a2-493e-8624-b1b5b824ff02`. On both `https://iristheme.rhee.life` and `https://iris-theme.dlghtp581.workers.dev`, the landing page, `/development/`, presentation and transcript returned 200 and matched the frozen HTML hashes. Five page payloads (four corrected nested filenames and the root payload) and all 58 checked JavaScript, CSS, image and font assets also matched, including the two journal PNGs. Unknown routes returned 404. The release contains 93 files and 5,771,982 bytes; no private research directories or credential files appear in its manifest. Temporary upload credentials were removed. The public application source is `f2a199de71bd0991e0c086f00a8e34fdfffe9e50`; its source tree is identical to the locally verified build commit `c9a198b3277d822a8d7e5834efa3aa726d8b6a56`.

An independent live Chrome check followed the main index link into the reader and matched all 287 source text blocks, 45 headings, 62 links, 117 inline-code literals, 25 table rows and two decoded images. Alt+DEEP persisted through reload and cleared back to automatic appearance with two theme metadata entries. Desktop and 390px mobile views had no page-level overflow, JavaScript errors or failed requests. The production report is `.lemonade/development-live-smoke.json`.

## Mandatory journal and delivery workflow — 30 November 2026

The owner requested a standing rule in `AGENTS.md` for detailed journal entries, site deployment and GitHub publication after every repository-changing task. Independent review confirmed the four required narrative areas, preservation of earlier accounts and the canonical source, observed rather than invented evidence, explicit handling of real blockers, and a release-receipt procedure that avoids a self-referential rebuild cycle. The generated Next.js instructions remain unchanged. This task changes repository instructions and journal content; it does not change application behavior.

All three `npm run test:journal` cases passed. The documentation checker resolved 56 local references, verified 48 commit references and confirmed both evidence images against their original bytes. `git diff --check` and the production build passed; the build included TypeScript checking and normalized four Windows route payload filenames. Standalone lint and the theme/gesture/fullPage regression suite were not rerun for this text-only update. Their earlier results remain historical.

The frozen journal contains 13,482 whitespace-delimited words in 476 lines and 97,666 bytes, with SHA-256 `e3af421653fffa8ba6e4c2845c65b861d247bc9b5a8ef1e6a6b6080c8ab0b0bf`. Independent Chrome comparison matched all 303 text blocks, 46 headings, 67 links, 123 inline-code literals, 27 commit-table body rows and two images in hydrated desktop, 320px and JavaScript-disabled views. All contents fragments received focus below the header, with no duplicate IDs, missing targets or page-level overflow. Served HTML and all 16 referenced local assets matched the frozen export; both image files also matched their canonical sources. There were no page errors or failed requests. The report and screenshots use the separate `.lemonade/journal-workflow-*` prefix so earlier verification evidence is retained.

Source `3fe0a70b18242d76ac0ada93ad12bf74f85b82fe` was published at `2026-11-30T03:12:55.270256Z` under deployment `ac0e6538-ec64-4d13-aaf3-7151544bfb58`, Worker version `aedbdb2b-898b-4404-99c4-999d67dcc946` at 100% traffic. Both public HTTPS origins returned 200 for the landing page, journal, presentation and transcript with exact frozen-HTML hash matches. The new heading “Making the journal and publication part of every task” was present on both. All five page payloads and 58 JavaScript, CSS, image and font assets matched their build hashes, including both journal PNGs; unknown routes returned 404. The manifest contains 93 files and 5,814,910 bytes, with no private research or credential paths. Temporary upload credentials were removed. The separate production report is `.cloudflare/iris-assets/rules-release-verification.json`; the preceding release reports remain intact.

## Original component integration — 2 December 2026

The integrated composition candidate passed the source and runtime integrity checks (13 packages, 35 exact source files, 38 generated files, 664 scoped selectors, 15 named icon exports), strict TypeScript, lint with two pre-existing review warnings, the journal, hero, locale and presentation suites, and production export (18 routes, 268 files, 26,000,960 bytes). Cloudflare independently recorded a successful build of main 0c7457fdef7e2a5120fd81d6c08d89098a214ddd. Live inspection observed profile and project cards, GitHub graph and testimonial navigation. The original external browser context was lost, so a complete mobile or per-demo interactive acceptance audit is not established. The final caption-only change removes the implementer's visible attribution links and author fields, retaining source provenance and notices in the repository. Fresh build and browser outcomes for this later revision are distinct from the preceding checks.

## Levitating Ecosystem · 5 December 2026

Source [584417d](https://github.com/hslcrb/iris-theme/commit/584417d362b15ee9ea59fe4c11595273798a0a5d), merged PR [#74](https://github.com/hslcrb/iris-theme/pull/74). Native build `216a8023-f756-4bf4-8a54-6248face00c1` completed successfully; deployment `02b8f66c-a1ac-4195-90a9-f2ab71e37e27`, version `ef3d6faf-96bd-4152-a134-dcf6cef79b84` was independently observed at 100% traffic.

| Check | Observed result |
| --- | --- |
| Blender authoring | Blender 5.2.3 LTS export and two actual Cycles camera renders completed |
| Blender asset | 11,126,632-byte editable blend, 19,723,600-byte GLB, 50 nodes, 42 meshes, 10 materials, two embedded textures |
| Ecosystem regression tests | 4/4, including 210 sampled positions, reversible timeline and packed GLB contract |
| Full native Node tests | 132/132 across seven suites (4 + 20 + 39 + 26 + 17 + 22 + 4) |
| Native ESLint and TypeScript | 0 errors, two existing lint warnings; strict TypeScript passed |
| Native static export | 43/43 pages; three complete journals and 16 required entry routes verified |
| Announcements and catalogue | 502 notices per journal, one global notice on 42 Next pages; 98 document paths, 71 distinct text assets and 581 revisions |
| Public HTML and manifest | HTTP 200; headline and current announcement marker matched; manifest identifies Blender GLB |
| Public GLB | HTTP 200 model/gltf-binary; SHA-256 `b830d0769973b7d75bbcf9abb28fe47d95e1422663d3584dfc603458a08c176d` matches source and local export |
| Photographs | Three Unsplash CDN image URLs returned 200 image/jpeg |

On the owner's isolated Windows checkout, default autocrlf conversion caused the integrated-history fixture to fail, then the temporary-repository document fixture to produce a different byte digest. The first was resolved by normalizing tracked LF files locally; the second by setting core.autocrlf=false through process-scoped Git configuration only. No global user setting or repository test was weakened. The corrected local run passed all 132 Node tests, lint, compilation, TypeScript and generation of 43 static pages. All three local journal files passed the first postbuild verifier. The next existing announcement verifier used OS-specific path separators against hard-coded slash-separated paths and failed on Windows after export; inspection of its source explains this mismatch. The production Linux build passed that unchanged verifier and the subsequent catalogue check. The new exported HTML and GLB were directly checked locally, and the source/export/live GLB digest matches.

The [canonical journal](portfolio-development-log.md#levitating-ecosystem-blender-export-20261205) links two actual Blender renders; these are not live browser screenshots. No browser automation was performed under the existing governance rule. Real-device GPU playback, interactive frame-by-frame visual acceptance, and pixel-identical reproduction of the reference are not asserted. The source model retains visibly lower micro-detail than the private reference. The private filename and raw media were not published. This receipt covers only PR #74; the other open index-directory PR was deliberately left untouched.

## Ecosystem and complete Index recovery verification · 5 December 2026

The previous combined integration build a2778c60-4d5c-4272-881c-8d7a83b7251d failed an outdated source-text assertion in the portfolio-edition navigation test. The repair retained both desktop edition links and chapter navigation, checked the parsed inventory for both edition destinations, asserted the ecosystem entry, and preserved the existing shader and archive assertions. The export verifier continues checking all rendered anchors, file destinations and omitted routes. No verification gate was disabled.

| Gate | Observed result |
| --- | --- |
| Exact detached repair head 44f6595 | Six edition tests passed; 41 unique routes in eight groups; actual journal registration, 38 managed entries and 505 records, no Git diff |
| Merged source f92358a | Tree b4db96da8e1db236589818c93af5f23253c16652, identical to the tested repair head |
| Native build bde4edbf-cb57-4eb4-a9a0-b5e6888033a8 | Successful at 23:18:10.269 KST; 132/132 Node tests across seven suites |
| Compilation, lint and types | Next.js compilation and TypeScript passed; zero lint errors, two pre-existing warnings |
| Static and journal exports | 43/43 static pages, three complete journal editions, 505 notices per reader and one global notice on 42 pages |
| Complete route directory | 41/41 exported anchors with all destinations, eight groups, ecosystem route included |
| Document archive | 98 paths, 71 unique text assets, 592 revisions, complete checkout |
| Active production | Deployment 7d06d4b6-1244-47d3-8202-836b269ecc4b; version 5bb976e7-4ff8-47d5-af24-d79c538dd1e1 at 100% traffic |
| Public HTTP after activation | Root, ecosystem page, Korean journal, scene manifest and GLB returned 200; root contains 41 Index anchors and the Korean journal contains the repair anchor |
| Public Blender binary | 19,723,600 bytes, model/gltf-binary, SHA-256 b830d0769973b7d75bbcf9abb28fe47d95e1422663d3584dfc603458a08c176d, identical to source/export |

The HTTP check was repeated after activation because the preceding successful receipt-only deployment still served the ecosystem but did not contain the new Index or repair journal entry. Both negative checks became positive on the corrected deployment. The exact first and recovered build results, timings and version IDs are recorded in [deployment.md](deployment.md), and the development sequence in [the canonical journal](portfolio-development-log.md#ecosystem-delivery-verification-20261205). The prior Blender files and actual render evidence were not altered. Browser GPU interaction, physical-device behavior and pixel-identical fidelity to the private reference remain unverified; the prior independent review-service limits still apply. The final documentation-only publication is a separate build, not part of these source-pinned application results.

## Automatic page directory export verification · 6 December 2026

Native build `a453f8dd-c72a-4a44-85c2-db6ef079ee6b` for [15f7612](https://github.com/hslcrb/iris-theme/commit/15f7612aa746c9eeeef9910690a0c6639858c1bf) completed successfully. Log readback: eight Node test groups (4 + 4 + 20 + 39 + 26 + 17 + 22 + 4 = 136 tests, all passing), strict TypeScript complete, 0 ESLint errors / 2 warnings, static export 44/44, 507 journal record announcements per reader, one global notice on 43 exported Next pages, 98 repository document paths and 71 unique text assets. The route verifier reported 42 unique links in six groups and verified all 42 exported header anchors, rendered document anchors, Markdown and destinations. The active Worker version and traffic allocation were independently checked through the Cloudflare deployment API (see [deployment](deployment.md)). These are build and API results, not independent live HTTP or browser measurements. No use of the owner's PC in this follow-up.

## Integrated automatic directory and UI Shows verification · 6 December 2026

Source [72c9558](https://github.com/hslcrb/iris-theme/commit/72c95584a6fda5c2f396b2d0186b204814170f99), native build `fb8f5615-ca63-4d5c-be76-618a47592d0d`. All eight Node test groups passed (4 + 4 + 20 + 39 + 26 + 17 + 25 + 4 = 139 tests, zero failures); TypeScript completed, ESLint reported 0 errors and 2 existing warnings, static generation completed 46/46. The generator discovered 44 unique destinations in six groups without changing the Index view for the added UI Shows pages. Postbuild verified the 44 exported header anchors, rendered document anchors, generated Markdown, and destination files. Three journal editions each contained 509 record announcements; 45 exported Next pages contained the single global announcement. The Git-pinned document compiler reported 98 document paths, 71 unique text assets and 615 revisions. Announcement registration reported 42 managed entries and 509 records. The existing prior journal and the latest parallel UI Shows entry were compared exactly before the merge; the new integration entry and seal were separately added. The final merged tree matched the reviewed integration tree. Asset upload recovered after four automatic retries, and the build completed successfully. Cloudflare API readback verified 100% active traffic on the recorded version, both custom domains and an active certificate covering the secondary hostname. See [deployment](deployment.md) for exact IDs.

Limit: external HTTP retrieval of the canonical directory, Markdown, UI Shows page and secondary root was unavailable through the tool; this does not establish an HTTP error from the site. No independent browser or pixel-level test was performed and no owner PC was used. The build/export and management-plane results are established; end-user HTTP and visual acceptance are not independently established.

### Independent HTTPS readback after certificate activation

A subsequent ordinary HTTPS check from the authorized verification PC confirmed the integrated application and the dedicated UI Shows origin, without browser automation. Each of these five requests returned HTTP 200, with the final URL unchanged:

- https://iristheme.rhee.life/third-portfolio/ui-shows/ — UI Shows index.
- https://iristheme.rhee.life/third-portfolio/ui-shows/seoul-station-tids/ — Seoul Station exhibit; the response contains UI SHOWS 001.
- https://ui.shows.rhee.life/ — dedicated index, with the expected UI Shows title.
- https://ui.shows.rhee.life/seoul-station-tids/ — dedicated exhibit; the response contains UI SHOWS 001.
- https://ui.shows.rhee.life/development/ko/ — Korean journal with the ui-shows-seoul-tids-20261206 anchor.

The preceding receipt recorded the limits of its external retrieval tool, not a permanent site failure. This independent follow-up establishes successful HTTPS delivery of these five pages. The replacement certificate pack 3913ff79-b00e-4436-a0dd-2455d91ba9f4 was active, the hostname-scoped rewrite remained enabled, and native application build fb8f5615-ca63-4d5c-be76-618a47592d0d for 72c95584a6fda5c2f396b2d0186b204814170f99 completed successfully. Active deployment 1a1e02c1-69ad-40e3-a1b8-ffb7348e6152 served Worker version 4980cdcf-14a3-4089-8217-a9c000472a47 at 100% traffic. The receipt-only main commit 34f048f11b72fb6270f4694fd10b6142aa9d5f28 had a separately queued native build at the API read. No new application source was modified in this follow-up. Browser visual fidelity, responsive rendering and interactive behavior were not measured by these HTTP reads.

한국어 확인: 인증서 활성화 후 정식 목록과 서울역 작품, 전용 도메인 목록·작품·한국어 개발기 모두 HTTPS 200을 확인했다. 이전 외부 조회 도구의 접근 한계와 실제 서비스 상태를 구분한다. 기존 기록을 보존하고 이번 독립 확인 결과만 추가했으며, 브라우저 시각 검증을 했다고 주장하지 않는다.


## Motion Atlas production verification · 7 December 2026

The first release passed 144 Node tests, produced 47 static pages and verified 45 directory destinations. The optics correction includes the intervening Quasar route. Its native build passed 146 tests, produced 48 static pages and verified 46 destinations. Each lint pass reported two existing warnings in the diagonal review component and zero errors. The full journal record is split between [the original build](portfolio-development-log.md#motion-atlas-20261207) and [the dated optical and mobile corrections](portfolio-development-log.md#motion-atlas-optics-20261207).

The production exhibition, route directory, Korean journal and 296,000-byte portrait mesh all returned HTTP 200. The page contained the fourteen section IDs in upload order, and the directory included the new route. The served mesh matched the repository file with SHA-256 `4fabfe0eef1ed56585d56139866ffc0c6dc311382de5e1de7e3d808ef13fc252`. The reference recordings and their filenames were excluded from the release.

On the production origin Chrome opened the studio menu and displayed all fourteen index links. Editing the flower lettering to IRIS changed the accessible artwork name and the visible type. Selecting Kiwi set its named smoothie button to its pressed state. A 440-pixel wheel movement in the prism reached progress 0.2741, and moving back 440 pixels restored progress zero.

After the corrected version went live, a 390 × 844 viewport gave a page width of 386 CSS pixels. The portrait surface was 386 × 317, with its top at y = 276 and bottom at y = 592. The upper heading ended at y = 214 and the lower heading began at y = 678. This leaves 62 and 86 CSS pixels between the canvas box and the two headings. The desktop viewport was then restored. The image below records the final production flower chapter with visitor-edited lettering and Poster selected.

![The live Motion Atlas botanical poster in Chrome](images/development/motion-atlas-live-poster.jpg)

These observations concern the tested browser and sampled states. All 3,101 source frames were decoded for analysis. A full-scene, pixel-for-pixel equivalence result was not established. The exhibition uses locally hosted photographic replacements and reconstructed graphics.


## Motion Atlas detailed journal verification · 7 December 2026

Verified source [98a5b19](https://github.com/hslcrb/iris-theme/commit/98a5b19fe444c7ccf5678bec632b98248b117183) through native build f0e48be8-d915-4fdd-a0af-2ec1c4a6635a and the active Worker version 1ead8372-634a-4038-9fff-dc211d66d67c. The complete narrative is in the [expanded canonical account](portfolio-development-log.md#motion-atlas-complete-account-20261207) and its [publication-check section](portfolio-development-log.md#motion-atlas-journal-expansion-20261207).

| Check | Observed result |
| --- | --- |
| Native Node tests | 146 pass, zero failures |
| Lint | Zero errors, two existing warnings |
| TypeScript and static export | Pass, 48 pages |
| Reader export | Complete article, task links and local images in all three readers |
| Record notices | 539 per reader |
| Global announcement | One on each of 47 Next pages |
| Repository documents | 99 paths, 72 unique text assets |
| Directory destinations | 46 verified |
| Added bilingual content | 6 entries, 25 dated sections per language, 200,682 UTF-8 bytes |
| Independent language structure | 110 corresponding links and 25 literal code spans per language |
| Private-material scan | Zero matches among 41 filename and stem variants |
| Review scope | Source, retained measurements, translation structure and preservation |
| Prior journal preservation | Entire 8fc8e2f source matches after removing this continuation and normalizing only the revision seal |
| Prior Quasar entry and receipts | Byte-identical at integration |
| Public content | Five requests returned HTTP 200, with complete article equality on all three readers |

| Public path | HTTP status | Response bytes | Content check |
| --- | --- | --- | --- |
| /development/ | 200 | 3554605 | Complete en article matches |
| /development/en/ | 200 | 3555161 | Complete en article matches |
| /development/ko/ | 200 | 3994429 | Complete ko article matches |
| /third-portfolio/motion-atlas/ | 200 | 30400 | 14 chapters and latest notice |
| /docs/routes/ | 200 | 37267 | Both exhibition routes present |

The English article SHA-256 is daaa8b06145f94276e398f8a68f8595a1de2da9c2fcea0ed4fe5ca49e2c63b55. The Korean article SHA-256 is d925f8f917a858b4c697bfe5fba6fa6f0c06d28d161381d7c8a76bca171bcbd8. Each article comparison used the full compiled HTML, including earlier history, the retained Quasar account and all six new Motion Atlas entry anchors. It was not limited to a heading excerpt.

The independent evidence review corrected the 9 by 9 alpha-mask method, the four reverse GPU comparisons after five initial angle samples, and the reason for repeated settled floral SVG states. Those are corrections to historical descriptions. This documentation task did not claim a new browser, pixel-fidelity or physical-device performance run.

The PR discussion was also inspected. CodeRabbit skipped automatic review under its repository policy, and the Codex review could not run because its review usage limit had been reached. There were no inline review threads. These unavailable automated reviews are separate from the completed independent source/evidence review and the successful build gates.

한국어 확인. 이전 개발기와 원장, Quasar의 상세 본문 및 배포 기록을 보존한 상태에서 한영 25개 항목을 공개했다. 운영 열람기 세 곳의 전체 HTML을 검토한 컴파일 결과와 직접 대조했고 전시의 열네 장면과 주소 목록도 확인했다. 자동 리뷰 봇의 미실행을 검수 통과로 계산하지 않았으며, 이번 검증은 문서와 배포 결과에 해당한다.


## Repository integration audit verification · 7 December 2026

The [continuation](portfolio-development-log.md#repository-integration-continuation-20261207) records recovery, independent verification, actual merge, review resolution and the owner's explicit direct-main instruction.

| Check | Observed result |
| --- | --- |
| Recovered audit head | 18e7ff683d7f3918bacfd4c14cd47481b95e9726 |
| Base/head | Ahead 1, behind 0; +68/-1 in canonical journal only |
| Prior journal and ledger | Exact equality after removing only appended entries and restoring generated seal |
| Recomputed registration SHA-1 | 2485e9b6bafb92665430de2d8d5b3cc3ab5433be |
| Recomputed journal blob SHA-1 | 86f61bd67105978d50f02795f66810eb39212cdb |
| Merge | PR 94, f50f2cfc5eeaa9ef86e047e130830b02d75eb134 |
| Merge tree | 492c535579ec5bba4a26462ac46ba1a59ad24dc8, identical to audit head |
| Merge parents | f06af532837a2b17f502a36c3aaf473521f80318 and 18e7ff683d7f3918bacfd4c14cd47481b95e9726 |
| Reachable commit inventory | 437 unique SHAs, REST pages 100/100/100/100/37 |
| Remote branch heads | 90/90 reachable at merge checkpoint |
| Closed PR heads | 86/86 reachable; 84 merged, two deliberately closed |
| Open PRs and ordinary issues | 0 at respective readbacks |
| Historical review | PR 11 reply posted with PR 12 and correction link; thread resolved |
| Native test groups | 4/4/20/42/26/17/29/4, 146 passed, zero failures |
| Lint and TypeScript | Zero errors, two existing warnings; type check finished |
| Static export | 48 pages; three complete journal readers checked |
| Registered journal | 55 managed entries, 542 record notices per reader |
| Exported global announcement | 47 Next pages |
| Documents and directory | 99 paths, 72 unique text assets, 46 destinations |
| Active version | 86c6be99-dce4-4bb1-b8fa-e19300418a30, 100% |

The enumeration is pinned to the PR 94 merge and does not certify future or unpushed work. The earlier session used independent contributors; the resumed pass used API reads and independent source/hash checks. No fresh local npm execution, public HTTP check, browser automation or visual acceptance test is claimed. The native build verified the merged audit source. The next documentation commit must pass its own native build.

한국어 확인. 재개 시 원격 기록과 전체 개발기 본문을 재검사했고 이전 원문 및 원장과 정확히 일치함을 확인했다. PR 94 병합 이후 도달 가능한 437개 커밋에 조사한 모든 브랜치·종료 PR 헤드가 포함됐다. 역사적 리뷰는 실제 정정 링크를 남겨 해결했다. 새 기록의 배포는 앞선 검증과 구분한다.


## Motion Atlas personalization verification · 11 December 2026

The reviewed task head was 73d9e14ea73eeeec511cc415ec722d3862ce29b5. The source-only check found nine atlas TSX files and one canonical bilingual journal file changed. Fourteen chapters and twelve project image references were checked, with the atlas controller unchanged apart from chapter titles. CSS, geometry and motion timing remained unchanged in the reviewed source. The project references use existing assets; illustrative or placeholder imagery is not represented as proof of actual work. The journal seal and preservation of prior contents were checked before the merge.

| Check | Observed result |
| --- | --- |
| PR | [95](https://github.com/hslcrb/iris-theme/pull/95), merged |
| Merge source | 9adc2527fe779b8908717247e5d8f2d6b07ec2cf |
| Merge parents | ed7ff447651836591589ac258016f92e15e750fc; 73d9e14ea73eeeec511cc415ec722d3862ce29b5 |
| Merge tree | 41252593b0a5dc44699e9751f054668f68a030e5 |
| Native build | 9799bcea-555a-4592-85dd-d65e7467e3a7, success |
| Test groups | 4/4/20/42/26/17/29/4; 146 passed, 0 failed |
| Lint | 0 errors, 2 warnings in existing unrelated UI code |
| Next.js | 16.4.6; compilation and TypeScript completed |
| Static export | 48/48 pages generated |
| Journal | 561 English and 561 Korean headings, 0 source-language fragments in Korean |
| Announcements | 57 managed entries; 547 chapter/task notices per reader; 47 exported pages with a single global notice |
| Export gates | Three complete journal readers, 16 required routes, 99 repository-document paths, 72 unique text assets, 46 directory destinations and anchors verified |
| Active deployment | abd7af8a-5bc3-4b3d-8190-176003d8052f |
| Active version | 88582aea-ec89-4268-89ea-b2b197a8afb5, 100% |
| Direct HTTP | Not independently verified: DNS failure in local execution; external web retrieval inaccessible |
| Rendered regression | Not performed; text fit and browser interaction remain unverified |

The tests above are the new native build's observed results rather than reused historical results. A review comment was recorded before the merge; no independent visual test or subagent review is claimed. The [deployment receipt](deployment.md#motion-atlas-personalization-release--11-december-2026) identifies the exact release. Future explicitly authorized production work is not complete merely because its PR was created or merged: the source commit, native build outcome and active deployed version must be checked, and any unresolved HTTP or visual verification must be identified separately.

한국어 확인. 이번 커밋의 네이티브 테스트 146개 통과와 실패 0개, 정적 페이지 48개 생성, 개발기 검증 통과 및 활성 배포를 확인했다. 기존의 화면 실험 구조를 유지하고 문구를 개인화하는 변경이지만 새 문구의 실제 화면 적합성과 브라우저 조작 회귀는 확인하지 못했다. 이 한계를 숨기지 않으며 명시적으로 운영 반영을 지시받은 후속 작업은 PR 생성이나 병합만으로 완료 처리하지 않는다.


## Motion Atlas restoration verification · 11 December 2026

| Check | Observed result |
| --- | --- |
| Original source | ed7ff447651836591589ac258016f92e15e750fc |
| Restored application blobs | 9 original hashes |
| Main comparison against original | Only docs/portfolio-development-log.md differs |
| History | Forward commit and merge, no reset or forced push |
| Main | e40292c38473443893907b2b5295c889cf559158 |
| Native build | 09c1dbd6-048a-44dc-b2b0-8e5fec958205, success |
| Automated tests | 146 passed, 0 failed |
| Lint | 0 errors, 2 existing warnings |
| TypeScript | Completed successfully |
| Export and journal | 48 static pages, 562 headings per language, 58 managed entries, 548 record announcements |
| Worker deployment | a5a81348-d11b-4cf4-81b0-a502144f510d |
| Active version | 83a80a87-9eef-49b8-a200-c35b88603621, 100% |
| Direct HTTP check | curl exit 6, DNS resolution failed |
| New visual acceptance test | Not performed |

The user rejected the personalized result despite its earlier automated checks. Technical build success is not evidence of editorial quality. The restoration is not a new personalization attempt. The application files have been restored byte for byte, the historical journal preserved, and the later deployment verified independently through Cloudflare APIs. Prior receipt content is retained as a historical account, not an assertion that PR 95 remains active.

한국어 확인. 원래 코드 동일성, 새 커밋, main 병합, 시험 및 배포를 각각 검증했다. 품질 판단은 사용자 평가를 우선하며 자동 시험 통과를 사용자 만족으로 해석하지 않는다. 운영 URL의 직접 응답과 렌더링 검증은 이번 작업에서 완료하지 못했다.


## Last browser-verified source comparison · 11 December 2026

Compared the known historical browser-verified source 0a159e9b101c1f6605bdd7cd00a37cbb7de8ce5f to main b2e0aea0b5ee8ab4998727dce634eec4660cd608 by the complete recursive Git trees. Both trees were untruncated. All 3,108 files outside docs matched; the only differences were the canonical journal, deployment and verification records, and the later poster photograph. The latest main had zero open pull requests and a successful native deployment at the recorded readback. Direct live HTML retrieval from this execution environment failed, and current browser motion was not independently observed. The user's missing-motion report remains unresolved by those checks.

한국어 확인. 당시 브라우저에서 검증된 원천과 최신 main의 앱 소스가 동일하다는 사실은 현재 모션 정상 동작의 증거가 아니다. 소스 복사 및 재배포를 진행하되 실제 사용자 증상을 확인하지 못한 점을 명시한다.

<a id="motion-atlas-20261217"></a>

## Motion Atlas · 17 December 2026

[PR 104](https://github.com/hslcrb/iris-theme/pull/104) merged as [74addc01944844ddcf77eb306bf5bf34ea73f917](https://github.com/hslcrb/iris-theme/commit/74addc01944844ddcf77eb306bf5bf34ea73f917). The reviewed and merged Git trees matched across all 48 changed paths. The [first release](https://github.com/hslcrb/iris-theme/blob/main/docs/deployment.md#motion-atlas-20261217) ran through the native main trigger.

| Check | Result |
| --- | --- |
| Reviewed branch and first native build | 166 passing tests each, 48 static pages, zero lint errors, two existing warnings |
| Article compiler | 565 headings per language, zero untranslated source fragments reported |
| Motion Atlas export | 14 scenes, 9 initial scripts, 3 stylesheets, 7 models |
| Local interaction work before merge | Chromium with SwiftShader at 1360 × 820 and 390 × 844, 26 sampled positions per viewport, eight project dialogs, portrait drag and context recovery, reduced motion and fallback checks |
| Production HTTPS at 12:13:47 KST | 41 responses with HTTP 200 |
| Page and routing | 14 ordered scene markers, owner name and ASCII LAND present, both Next route payloads nonempty |
| Runtime | 12 JS and CSS files discovered in the public page and route data, then five asynchronous chunks including the model loader |
| Art and evidence | 5 print sources and 6 journal images equal to the repository bytes |
| Journal | The [studio article](https://iristheme.rhee.life/development/ko/#motion-atlas-blender-20261217) from its anchor through the text before the commit ledger matched the local export at the default, English and Korean routes |
| Models | All 7 responses carried `model/gltf-binary`, started with the glTF signature and matched their source bytes |

The following SHA-256 values come from the public response bodies under [the exhibition](https://iristheme.rhee.life/third-portfolio/motion-atlas/). The model set totalled 3,063,164 bytes.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `bottle.glb` | 256564 | `3afce6ac0b5ac00c7be13a9705a1b5fd0078863d20e2d275717c249a7d6c590b` |
| `camera.glb` | 366076 | `aeffdfe748474f69d5da061cd014564f752cfff3685f3c9a68868ea913549f1c` |
| `iris.glb` | 152312 | `b3e37e70a43274d464180c9aca9ab3e599819a3c9233cfb367c3827f3c232e21` |
| `kitchen.glb` | 311724 | `100bff5fa2d6496afc1301611aba4370195c627e6d8c1615beec97a8d9c395ec` |
| `portrait.glb` | 1596984 | `9e1cb5733e5e6ec68c86c11c92c5f041f799992719daec7cdc0b16a5fba727bf` |
| `prism.glb` | 4312 | `ba8c092a555141175c4b2075f03eb9ad04c6f05e2a5993a84904d96ba9acf618` |
| `tower.glb` | 375192 | `b1e6a899a7ecb664cc902b0454232762effd32a220154fb04ee9aa1216a88b11` |

These observations describe the first deployment. Publishing the [English](https://iristheme.rhee.life/development/en/#motion-atlas-delivery-20261217) and [Korean](https://iristheme.rhee.life/development/ko/#motion-atlas-delivery-20261217) follow-up creates a new build. [Issue 105](https://github.com/hslcrb/iris-theme/issues/105) records its independent confirmation.

첫 배포에서 카메라를 포함한 일곱 모델의 원본과 운영 파일이 일치했다. 웹 화면 조작은 로컬 Chromium에서, 운영 파일 전달은 HTTPS로 확인했다. 실물 휴대폰의 그래픽 성능은 측정하지 않았다.
