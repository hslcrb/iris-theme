# Deployment

## Blog publication to blog.rhee.life · 12 December 2026

The owner authorized merging the outstanding work and publishing the editorial blog at [blog.rhee.life](https://blog.rhee.life). This instruction replaces the earlier requirement to leave the blog conversion awaiting review. The owner also requested a new development journal in place of the former portfolio account and explicitly asked for no verification during this publication.

Cloudflare accepted the update to the existing native Workers Builds trigger. The returned configuration keeps `hslcrb/iris-theme` branch `main` as its production source, builds the locked Next.js project with `npm ci && npm run build:publish`, and publishes `out/` through `npx --yes cf@1.0.0-rc.6 deploy ./out`. The existing Worker remains `iris-theme`; the new canonical blog address is `https://blog.rhee.life`.

The domain attachment operation also returned success, identifying `blog.rhee.life` as enabled for `iris-theme`. Existing domain aliases were preserved. These are responses from the configuration operations, not independent checks of DNS, HTTPS, certificate readiness or the publicly served site.

| Publishing operation | Returned result |
| --- | --- |
| Native trigger update | Success; trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` |
| Build command | `npm ci && npm run build:publish` |
| Deploy command | `npx --yes cf@1.0.0-rc.6 deploy ./out` |
| Custom domain attachment | Success; `blog.rhee.life`, enabled, Worker `iris-theme` |
| Domain record | `f840866334e9d294376d7d0d109e040ebdc9cdb6` |
| Returned certificate record | `8bfa7131-d46e-4ae3-b6c2-60ca37563b91` |

Source integration returned success. [PR 101](https://github.com/hslcrb/iris-theme/pull/101), prepared at `7fb391f6789c4ff7efa60cb576930365dfd028ab` on `publish/blog-domain-20261212`, merged as [7c9588655c129725afc8bbddbeade032fcbe279c](https://github.com/hslcrb/iris-theme/commit/7c9588655c129725afc8bbddbeade032fcbe279c). The included earlier blog conversion, `6a0a679`, also caused [PR 100](https://github.com/hslcrb/iris-theme/pull/100) to be marked merged.

The main push started native build `273a8ba8-a61e-49fc-9124-a62bc5a5fcdf` for merge source `7c9588655c129725afc8bbddbeade032fcbe279c`, using `build:publish`. The native publishing operation returned success at `2026-12-12T14:47:59.200Z` (23:47:59.200 Asia/Seoul). Its deployment log reported “Deploy complete” and “Success,” listed the new blog domain alongside the preserved aliases, and supplied the Worker version below.

| Application publication | Native operation result |
| --- | --- |
| Source | `7c9588655c129725afc8bbddbeade032fcbe279c` |
| Native build | `273a8ba8-a61e-49fc-9124-a62bc5a5fcdf` |
| Build/deploy outcome | Success |
| Completion in Asia/Seoul | 2026-12-12 23:47:59.200 |
| Worker version reported by deploy log | `fbecf9bf-3615-44f0-8bc7-b16bdccf2e79` |
| Custom domains listed by deploy log | `blog.rhee.life`, `iristheme.rhee.life`, `ui.shows.rhee.life` |
| Journal source SHA-256 reported by build | `4f6b9453fa396a9569e777b750170df3c7ab7417e40c2aee2d307daf7c741aa1` |
| Generated journal | Four English headings, four Korean headings, zero Korean source-language fragments |
| Static generation | Eight pages generated; type validation skipped |

These identifiers come from the native publishing operation. No public request or separate active-version query was made. This receipt continues on the assigned `receipt/blog-publication-20261212` branch; its later publication can produce another native build with its own source and identifiers. The table pins the application publication above, not a future receipt build. No additional test, lint, type, browser, HTTP or independent deployment check is performed under the owner's instruction.

The release receipts below belong to the former portfolio site and its earlier development journal. Their URLs, source commits and observations remain historical records; they do not describe the new blog or prove that its domain is serving the new source. See the [publication verification scope](verification.md#blog-publication-scope--12-december-2026).

한국어 기록. 사용자는 남은 작업의 병합과 `blog.rhee.life` 공개를 승인하고, 기존 포트폴리오 개발기를 새 기록으로 교체하되 이번에는 검증을 수행하지 말라고 지시했다. Cloudflare는 기존 `main` 트리거의 빌드 명령 변경과 `iris-theme` Worker에 대한 새 도메인 연결 요청에 성공을 반환했다. PR 101의 병합 결과는 `7c9588655c129725afc8bbddbeade032fcbe279c`이며, 앞선 변경이 함께 포함되어 PR 100도 병합 처리됐다. 해당 원천의 네이티브 게시 작업은 한국 시간 23시 47분 59.200초에 성공을 반환했고, 배포 로그에는 새 도메인과 기존 별칭 두 개 및 Worker 버전 `fbecf9bf-3615-44f0-8bc7-b16bdccf2e79`가 기록됐다. 빌드는 새 개발기의 영어·한국어 제목 네 개씩과 정적 페이지 여덟 개 생성을 보고했으며 타입 검증은 생략했다. 이는 게시 작업의 반환 결과이며 실제 접속이나 활성 버전을 독립적으로 확인한 결과가 아니다. 아래의 이전 배포 기록은 과거 자료로 남긴다.

## Quasar detailed development account · 7 December 2026

[PR 90](https://github.com/hslcrb/iris-theme/pull/90) added the complete expanded Quasar account in [Korean](https://iristheme.rhee.life/development/ko/#quasar-detailed-engineering-record-20261207) and [English](https://iristheme.rhee.life/development/en/#quasar-detailed-engineering-record-20261207). The twelve sections explain the frame measurements, two timing schedules, scroll controller, particle and water renderer, resource lifecycle, motion preferences, corrected defects, verification conditions and original release trail.

| Release field | Observed value |
| --- | --- |
| Source | [606321690569ec74dc63f44da39e7ff35b3763cb](https://github.com/hslcrb/iris-theme/commit/606321690569ec74dc63f44da39e7ff35b3763cb) |
| Reviewed PR head | `7de24c8e836066afa753e8154388de93b816c5d6` |
| Git tree | `df12ff01cb0c6f4df994966384511b87f543d8f3` |
| Native trigger | `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`, GitHub main push |
| Cloudflare build | `4ce183af-a3e9-4bac-8220-3f93d58567d5`, success |
| Completion | 2026-12-07T03:15:29.589Z / 12:15:29.589 KST |
| Production Worker | `iris-theme` on `iristheme.rhee.life` |
| Active deployment at readback | `7a95d425-ddd9-41f1-a8a0-7243b213c66b` |
| Worker version and traffic at readback | `b12d9850-0dd2-4921-bdce-6f70386838eb`, 100% |

The native build metadata identifies the merged source. Its completed deploy log reports the same version as the independently queried active deployment. The existing main-only trigger performed the build and deployment.

The four publication checkpoints preserved their local Git blob and tree identities. Immediately before merge, GitHub reported the reviewed head, the unchanged base `c85f6cdc2e363e7cf58007f0f84d641677dab096` and a clean merge. No other PR was open at that observation. The owner had authorized immediate integration, and the merge supplied the reviewed head as a condition.

At 12:16:11 KST, independent HTTPS requests confirmed both journal editions, the exhibition and the route directory. The new entry in each language exactly matched its reviewed local HTML serialization. Each contained twelve subsections, four tables and twenty-eight table data rows. The exhibition exposed its six chapter controls and the new journal announcement. Detailed checks and the entry digests are in [verification](verification.md#quasar-detailed-development-account--7-december-2026).

This receipt records the observed deployment of `6063216`. Publication of this receipt produces a subsequent main build with its own identifiers.

## Quasar scroll exhibition · 7 December 2026

[PR 86](https://github.com/hslcrb/iris-theme/pull/86) integrated the [Quasar exhibition](https://iristheme.rhee.life/third-portfolio/quasar/) alongside Motion Atlas. The [Korean development journal](https://iristheme.rhee.life/development/ko/#quasar-tide-scroll-study) contains the frame study, implementation and native rendering evidence.

| Release field | Observed value |
| --- | --- |
| Source | [544fc75](https://github.com/hslcrb/iris-theme/commit/544fc75b159e644139c5b9f30fc203a22ef12375) |
| Git tree | `9509228ac0256f0ef224eae4e1248f696e827d34` |
| Native trigger | `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` on a GitHub main push |
| Cloudflare build | `718eea30-e559-424e-8e4c-fa8ef9c264b0`, success |
| Build completion (UTC) | 2026-12-07T02:44:41.018Z |
| Production Worker | `iris-theme` on `iristheme.rhee.life` |
| Active deployment at readback | `5e287159-98ce-434f-b2eb-6f506483b78c` |
| Worker version and traffic at readback | `2d83a742-f042-4706-9883-2a5fc4f44944`, 100% |

Cloudflare's build metadata identifies the source above. The native build output and active deployment identify the same Worker version. A separate HTTP request to the exhibition checked its canonical address, canvas, six chapter controls and link to the recording. See [verification](verification.md#quasar-scroll-exhibition--7-december-2026).

## Parallel scroll studies and complete PR ancestry release · 5 December 2026

PRs [68](https://github.com/hslcrb/iris-theme/pull/68), [69](https://github.com/hslcrb/iris-theme/pull/69), [70](https://github.com/hslcrb/iris-theme/pull/70) and [71](https://github.com/hslcrb/iris-theme/pull/71) integrated the four original contributions and preserved the superseded journal repair history. The owner authorized the integration. The native production trigger remained unchanged.

| Source | Native build | Outcome |
| --- | --- | --- |
| `6fba1c7882a3f5d6cfac7180f0c08c58692bf7c0` | `aa86beb7-f502-40df-bc6a-3f4f4fefa52b` | Failed at Next lint after 128 passing tests |
| `9eb521469ae78f6294426f2ce2e2fb8804900b2b` | `ddd532c1-82f3-4a5c-9904-9394b83ce6d8` | Lint and compilation passed; strict TypeScript failed |
| `2feae9509afa37c451d7540f2f0b9bd4cb4cdfa6` | `4fce1df9-cbe2-4156-a08d-2ebae910cb26` | Successful build and deployment |
| `88b34605a86577129bab4c5a879fce25b49e05fc` | `98e3f5a7-2d80-4679-9ca1-ec352759f940` | Successful final ancestry-preserving release |

Final source build completed at 2026-12-05T08:53:55.707Z (17:53:55.707 KST). Deployment `35f2d43d-090b-4aa6-b18a-6610a6596115` was created at 08:53:53.016263Z, with version `06d73e69-7e46-42f9-aac2-9ff2dbf91116` independently read back at 100% traffic. The native log reports 159 uploaded files and 758 already uploaded, all 128 Node tests passing, successful lint and TypeScript, 42/42 static pages, 98 documents and 572 Git revisions. No manual upload or GitHub Actions was used.

Production: https://iristheme.rhee.life/ . New exported routes: [wildflower field](https://iristheme.rhee.life/third-portfolio/wildflower-field/), [shoreline motion](https://iristheme.rhee.life/third-portfolio/shoreline-motion/), [repository documents](https://iristheme.rhee.life/docs/). The final journal account is [here](portfolio-development-log.md#superseded-journal-ancestry-20261205). The complete PR ancestry readback found 346 reachable commits and all 63 PR heads reachable, with no open PRs or ordinary issues at that checkpoint. Direct browser rendering, physical GPU and remote-image availability were not newly established. This receipt refers to the explicitly identified deployed source; it is not a claim about the build of a subsequent receipt commit.

## Coastal Gallery native scroll-driven WebGL release · 5 December 2026

PR [64](https://github.com/hslcrb/iris-theme/pull/64) was reviewed and merged with an expected head. Cloudflare's existing main-only trigger ran from the push event, not a manual deployment or GitHub Actions. The native build log and active deployment were read back independently of the GitHub merge. The full bilingual account is [in the journal](portfolio-development-log.md#coastal-gallery-native-scroll-webgl-20261205).

| Field | Observed value |
| --- | --- |
| Published source | `5481537607b9bc07a8c9f41f120bba3bf77daa84` |
| Source tree | `1ebb98b13c57c49ec3f2a14bbe7debafad630f12` |
| Native build | `402b1219-ffd8-40f4-a161-1597e5a1bd73` |
| Outcome | success, build and deploy commands completed |
| Completion | 2026-12-05 16:26:16.908 KST |
| Deployment | `3b147595-6703-49c7-84a7-49b92dbfb52b` |
| Worker version | `92db600e-96e8-46c1-842b-6a066cfce408` |
| Active traffic at readback | 100% |
| Public route | https://iristheme.rhee.life/third-portfolio/coastal-gallery/ |

The existing custom domain and worker were retained. The native pipeline ran npm ci, npm run build, and the configured deploy command, uploading 153 changed files with 749 already uploaded. The public HTTP retrieval tool could not access the route independently; browser rendering and GPU acceptance remain unverified despite the successful active deployment. This receipt is evidence for the named source, not a claim that the receipt branch itself has deployed.


## Final reference-audit and evidence-recovery production checkpoints - 5 December 2026

These are observed historical releases, not a forecast of the next validation-gate build. PR 57 recovered the original historical evidence and preserved its commit ancestry. PR 58 added the reference audit and its explicit access limits; issue 28 was then closed as a bounded research audit, not as universal visual acceptance.

| Release field | PR 57 recovery | PR 58 reference audit |
| --- | --- | --- |
| Published source | `27196016e483269f2f0edaf4d9f93106222a723a` | `920652e03694bb66a16c6b6c6b31625ed6677c7e` |
| Native build | `ca2c94ea-8e3a-42f1-8e4e-4957ac6de4a0` | `3dffeedf-fc8c-458a-8814-6b03e2542763` |
| Outcome | success | success |
| Completion (UTC) | 2026-12-05T04:13:00.457Z | 2026-12-05T05:05:49.277Z |
| Deployment | `f259b80b-124b-4f35-aeec-2bdcf81080a4` | `d94821b3-6444-409a-bcfe-b4852951d220` |
| Worker version | `b30786bb-bef2-46b1-813a-e4d79645dc17` | `eff162a2-5b91-4625-bfdb-d15e268b273a` |
| Traffic at corresponding readback | 100% | 100% |

The latest checkpoint was independently reread during final gate preparation. The existing Worker iris-theme and https://iristheme.rhee.life/ domain remain unchanged. [PR 57 receipt](https://github.com/hslcrb/iris-theme/pull/57#issuecomment-7431675059) and [PR 58 receipt](https://github.com/hslcrb/iris-theme/pull/58#issuecomment-7432380034) preserve the exact API observations.

## Integrated Third Portfolio production release - 5 December 2026

The owner explicitly authorized integration. PRs 51–54 combined the independently authored coastal gallery, Sonic Studio and performance work and the retrospective announcement implementation. PRs 55 and 56 corrected a stale navigation assertion and real lint errors exposed by the native build. The existing main-only Cloudflare trigger was retained.

| Release evidence | Observed value |
| --- | --- |
| Published main commit | [f18d0a5](https://github.com/hslcrb/iris-theme/commit/f18d0a57aa74277813ff661c66cc8c57f56573a8) |
| Git tree | `746c52d34cb24fcc8297169592586d74c5c1c953` |
| Failed preliminary native builds | `26f340d3-63c1-40d6-8467-d76a8b347426` (stale assertion); `f18f18b4-873f-4761-8523-7eb1d05054a0` (lint) |
| Successful native build | `104812ee-040f-42c0-88d1-300cbd479273` |
| Build completed | 2026-12-05T04:07:21.974Z |
| Worker | `iris-theme` |
| Active version at readback | `4bdd9fc4-7816-4fa8-8905-3cf7514ccb91` |
| Deployment | `4b7ab169-522c-4f9c-bb54-f620a83d95ec` |
| Traffic | 100% |
| Enabled production domain | https://iristheme.rhee.life/ |

Native build, deployment, and domain APIs independently identify the production release. The build log names the same version as the active deployment. No manual deployment or Actions workflow was introduced. See [verification](verification.md) and [historical evidence recovery](evidence/third-portfolio-release-2026-12-01/README.md). The later archival/journal change is a new build input; the release above describes the successfully deployed application and journal at the specified commit, not an unobserved future build.

## Part XLII–XLIII reveal diagrams and journal production release - 4 December 2026

The owner resumed the interrupted documentation task, asked for the millisecond timeline and other explanatory SVG diagrams, and authorized merging every PR. The continued isolated branch `docs/ai-native-staggered-blur-reveal-20261204` received commit [684781a](https://github.com/hslcrb/iris-theme/commit/684781a656b58df1419f1fd131a88f6c00c36731). Its English and Korean journal blocks preserve the existing narrative, embed three original SVGs, and record the follow-up in Part XLIII. GitHub's raw PR state was clean and mergeable after the initial transient calculation. [PR #47](https://github.com/hslcrb/iris-theme/pull/47) was merged using the reviewed head as the expected SHA. The subsequent main and PR queries confirmed the exact merge commit and no remaining open PRs at that checkpoint.

| Release evidence | Observed value |
| --- | --- |
| Deployed main source | `a450b95bbf3b316bff18398da488635d0bbffc5d` |
| Native trigger | `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`, GitHub main push, all paths |
| Native build | `87ec3dbd-54ff-4dc5-9da3-ac00a0e1e1f6`, success |
| Build created / stopped (UTC) | `2026-12-04T07:03:38.289Z` / `2026-12-04T07:05:03.039Z` |
| Deployment | `bdb6fedc-37f6-44d2-a12a-9b1208890165` |
| Deployment creation (UTC) | `2026-12-04T07:04:58.71338Z` |
| Active version | `562e213b-cdfe-49ee-a8a9-1181f963a0f9`, 100% traffic |
| Canonical journal SHA-256 | `0744028cebb73e86c3363bfb630843ecf59187debb778afb00f095e79be9ecb2` |
| Domain | `iristheme.rhee.life` / `iris-theme` / production |

The build completed at 16:05:03 KST. The log established 123 prepared journal images, 432 headings in each language, zero untranslated Korean fragments, 18 passing journal tests, successful Next.js compilation and TypeScript, 35 static pages, and complete article, task-link and local-image verification in all three journal exports. It also verified one global announcement on each of 34 exported Next.js pages. All three new SVG assets were explicitly listed in the upload log. The asset upload reported 132 uploaded and 661 already uploaded. The version in the log matched the independently queried deployment at 100% traffic; a separate domain API query confirmed the production mapping. The existing native trigger, dedicated build token and custom domain were not changed. No manual deployment or GitHub Actions workflow was used.

The earlier Part XLI receipt remains historical evidence; its statement that Part XLII was not yet deployed is superseded by this release. The public entries are [Korean journal](https://iristheme.rhee.life/development/ko/#ai-native-staggered-blur-reveal), [English journal](https://iristheme.rhee.life/development/en/#ai-native-staggered-blur-reveal), [follow-up chapter](https://iristheme.rhee.life/development/ko/#ai-native-reveal-visual-evidence), and [Third Portfolio](https://iristheme.rhee.life/third-portfolio/ko/). See [verification](verification.md#ai-native-reveal-visual-evidence-verification---4-december-2026). This is a Cloudflare build, deployment, version and domain API verification, not a new browser or direct HTTP rendering observation. Receipt-only changes do not alter the rendered canonical journal.

## Part XLI journal deployment recovery - 4 December 2026

The authorized [PR #46](https://github.com/hslcrb/iris-theme/pull/46) was merged as [5bc9108](https://github.com/hslcrb/iris-theme/commit/5bc9108b35dbe669fccb738f0822a9665abba9e7). Its tree `f756db808af454dbbb5fc1808696bcbea09a3260` matched the reviewed branch tree. Only the three journal and receipt documents changed. The first native build passed compilation and export validation but failed in the deployment stage because the Worker name could not be validated against the build system's expectation. The exact authorized source was retried through the existing Cloudflare Workers Builds mechanism, without changing the source or configuration.

| Release evidence | Observed value |
| --- | --- |
| Source | `5bc9108b35dbe669fccb738f0822a9665abba9e7` |
| Initial build | `a612ee15-fcec-4f18-92fc-6fbb98ad6406`, deployment failure |
| Initial stopped time (UTC) | `2026-12-04T06:21:40.103Z` |
| Native retry | `6dc25928-f394-40b8-a012-00d66122f2c8`, success |
| Retry stopped time (UTC) | `2026-12-04T06:31:04.464Z` |
| Active deployment | `72994ca5-a7b9-4a5f-adb2-ff8f66627657` |
| Active version | `9235c94b-b423-448e-ac5c-34555573f0ac`, 100% traffic |

The successful retry compiled canonical journal SHA-256 `888eaaf9f5915d1440f5a09247480ca735a250f516e5fc146e30bb6be61f4f6f`, with 423 headings per language, zero untranslated Korean fragments, 18 passing journal tests, successful Next.js compilation and TypeScript, 35 static pages, three complete journal exports and one announcement on 34 exported Next.js pages. The deployment uploaded 128 assets and reused 662. The version in its log matched the independently queried active deployment. [Part XLI](https://iristheme.rhee.life/development/ko/#third-portfolio-scanline-parallel-integration-and-recovery) belongs to this verified release. The new Part XLII is a separate isolated documentation candidate and is not included in that release. See [verification](verification.md#ai-native-text-effect-and-part-xli-release-verification---4-december-2026). No new browser or direct public HTTP observation is claimed.

## Scanline Bloom parallel integration and recovery - 4 December 2026

The owner-authorized integrations of [PR #45](https://github.com/hslcrb/iris-theme/pull/45) and [PR #44](https://github.com/hslcrb/iris-theme/pull/44) were completed by a parallel agent in that order. The first merge was `50bc6acb7b48f442e93ce43569488473bf2e313f`; the final merge was [622479b](https://github.com/hslcrb/iris-theme/commit/622479b7e56669be302924d15d3dca76bf7ec335), tree `243ede4a27cdfb74e26c3cc27bd2ad4fb838484c`. The competing integration attempt was stopped when its base ceased to match main. Both journal entries and announcements were preserved, with registered revision `b671b428e2808ca3de678354f29132bf18766606`.

| Release evidence | Observed value |
| --- | --- |
| Intermediate documentation build | `ed351012-ca5d-4e98-9184-3ec99d7639b8`, success |
| Initial final-source build | `5cded29a-cf9a-4cd7-91c4-d27d507d5747`, fail |
| Initial failure time (UTC) | `2026-12-04T05:59:02.514Z` |
| Native retry | `a20325bc-70cb-458c-b078-76d27c381888`, success |
| Retry created / stopped (UTC) | `2026-12-04T05:59:44.485Z` / `2026-12-04T06:01:18.764Z` |
| Exact deployed source | `622479b7e56669be302924d15d3dca76bf7ec335` |
| Active deployment | `0db6b03e-39b7-4e2f-a9b8-065aa8da995c` |
| Active version | `11a20a92-900a-494a-8a01-e62020b7b7ed`, 100% traffic |
| Domain | `iristheme.rhee.life` / `iris-theme` / production |

The initial final-source build failed because Next.js could not fetch Cormorant Garamond and Manrope from Google Fonts. Cloudflare's existing native retry mechanism recovered the exact same commit without modifying the source, changing deployment configuration or manually uploading assets. The successful retry compiled journal SHA-256 `14857df42c052ef9aefcd3f2ba9c11ab3f67987c7461e5d1a0d69263efd9e3fc`. It passed 18 journal and announcement tests, produced 416 headings per language with zero untranslated Korean fragments, prepared 120 images, passed Next.js compilation and TypeScript, generated 35 static pages, verified the three journal exports and a single announcement on 34 exported Next.js pages. The deployment uploaded 132 assets and reused 658. The logged version matched the independently queried active deployment, including a subsequent query during this documentation task. See [verification](verification.md#scanline-bloom-integration-verification---4-december-2026).

The production URLs are [Third Portfolio](https://iristheme.rhee.life/third-portfolio/ko/) and [AI-native statement development journal](https://iristheme.rhee.life/development/ko/#fullpage-scanline-ai-native-prelude). The newly authored Part XLI describes these observed prior release events and remains an isolated documentation candidate until authorized integration. No fresh HTTP response or browser playback is claimed.

## Final main checkpoint after shader correction and receipt integration - 4 December 2026

The owner authorized the remaining [PR #43](https://github.com/hslcrb/iris-theme/pull/43), which was merged as [909c4e2](https://github.com/hslcrb/iris-theme/commit/909c4e2afd199149e10d9d52cee38daacfaafb82), tree `d84b314766a44066678c77493e80b86610168036`. Compared with the corrective source `b983152b92259419f18769ad3a94a33cdb56cc98`, only the non-rendered deployment and verification documents changed. The all-path main trigger nevertheless initiated a native build. The earlier response observed it initializing; the subsequent journal task retrieved its completed outcome.

| Release evidence | Observed value |
| --- | --- |
| Native source | `main` / `909c4e2afd199149e10d9d52cee38daacfaafb82` |
| Native build | `e6c9c073-334e-4639-ba57-5d76624f92f9`, success |
| Build created / stopped (UTC) | `2026-12-04T05:38:45.406Z` / `2026-12-04T05:41:09.226Z` |
| Active deployment | `52e195e5-ea77-4a98-9b70-9d4977a58327` |
| Active version | `3ede83bb-e23a-49d6-940f-ce7bfed9a633`, 100% traffic |
| Domain mapping | `iristheme.rhee.life` / `iris-theme` / production |

The exact same canonical journal SHA-256 `92dc2544a50213e98fbc4f50522410914993aa74d7a47384f731f482a980e967` compiled with 404 headings per language and zero untranslated Korean fragments. All 18 journal and announcement tests, Next.js compilation, TypeScript, 35 static pages, three journal exports and single-announcement verification on 34 exported Next.js pages passed. The deploy command uploaded 128 files and reused 662 files. Its logged version matched the independent active deployment query. No GitHub Actions, trigger change or manual deployment occurred. This receipt records the observed previous main checkpoint; the new Part XXXIX journal candidate is isolated and not yet deployed. See [verification](verification.md#final-main-checkpoint-verification---4-december-2026).

## Solid black shader arrival: native production release - 4 December 2026

The owner explicitly authorized integration of [PR #42](https://github.com/hslcrb/iris-theme/pull/42). The reviewed isolated branch head `b2c43a956ab0b1ff6c103e5e3128f2d08fed9720` was merged without conflicts. The resulting main source [b983152](https://github.com/hslcrb/iris-theme/commit/b983152b92259419f18769ad3a94a33cdb56cc98) has the identical reviewed tree `d74657af6386b3f0b5159615f78f51f893c291ca`. The existing main-only native build trigger was retained; no GitHub Actions, manual deploy or forced ref update was used.

| Release evidence | Observed value |
| --- | --- |
| Native build | `e27cb086-6126-48df-b8bb-c795195d4dd7`, success |
| Source | `main` / `b983152b92259419f18769ad3a94a33cdb56cc98` |
| Build created / stopped (UTC) | `2026-12-04T05:35:02.598Z` / `2026-12-04T05:36:28.055Z` |
| Active deployment | `e8b6bfca-2a89-4c96-9883-25abd1e18c31` |
| Logged and independently queried active version | `25194149-cfbd-41a6-9d8e-c7f2062bfcc1`, 100% traffic |
| Domain | `iristheme.rhee.life` mapped to `iris-theme`, production |
| Portfolio | [Korean](https://iristheme.rhee.life/third-portfolio/ko/) / [English](https://iristheme.rhee.life/third-portfolio/en/) |
| Journal | [Korean](https://iristheme.rhee.life/development/ko/#third-portfolio-solid-black-arrival) / [English](https://iristheme.rhee.life/development/en/#third-portfolio-solid-black-arrival) |

The build compiled canonical journal SHA-256 `92dc2544a50213e98fbc4f50522410914993aa74d7a47384f731f482a980e967`, prepared 120 journal images, produced 404 headings in each language with zero untranslated source fragments in Korean, and passed 18 journal and announcement tests. Next.js compilation, TypeScript, 35 static pages, all three journal exports and the single global announcement on 34 exported Next.js pages passed. The native deploy uploaded 130 assets and reused 660. The deploy log's version matches the independently queried active production version. Public HTTP retrieval was unavailable; real-browser first-paint appearance remains unverified. See [verification](verification.md#solid-black-shader-arrival-verification---4-december-2026). This non-rendered receipt is submitted through an isolated branch and open PR; it is not another authorized main integration.

## Dual shader arrival: native production release - 4 December 2026

The source [e39cfa8](https://github.com/hslcrb/iris-theme/commit/e39cfa808a22ea6f55a6c98cd4b953082c0c7801), tree `b9586db51fceb299438be6dfcc70ed7658464c7b`, was pushed to main using the existing Git integration. The existing trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` includes main and runs `npm ci && npm run build`, followed by `npx --yes cf@1.0.0-rc.6 deploy ./out`. No GitHub Actions, manual asset upload, alternate Worker or trigger changes were used.

| Release evidence | Observed value |
| --- | --- |
| Native source | `hslcrb/iris-theme` / `main` / `e39cfa808a22ea6f55a6c98cd4b953082c0c7801` |
| Native build | `5bb49e9c-c928-491b-958c-38eb6b359eb9`, success |
| Build created / stopped (UTC) | `2026-12-04T05:19:46.197Z` / `2026-12-04T05:21:13.691Z` |
| Active deployment | `5cc4b824-670e-42e4-b439-d53437dae660` |
| Logged and independently active version | `8b29213d-b309-4eae-a38b-da67fd17f17c`, 100% traffic |
| Domain API | `iristheme.rhee.life` maps to `iris-theme`, production environment |
| Production portfolio | [Korean](https://iristheme.rhee.life/third-portfolio/ko/) / [English](https://iristheme.rhee.life/third-portfolio/en/) |
| Journal | [Korean](https://iristheme.rhee.life/development/ko/#third-portfolio-dual-shader-arrival) / [English](https://iristheme.rhee.life/development/en/#third-portfolio-dual-shader-arrival) |

The build compiled the exact canonical journal (SHA-256 `cd8d5027e7704e879fd84e26eb2163b51fa93abe1d8219117ef0377d175aa73d`), prepared 120 journal images, reported 400 headings in each language and zero untranslated source fragments in Korean, and passed all 18 journal and announcement tests. Next.js compilation and TypeScript finished, 35 static pages were generated, all three journal exports were verified, and exactly one announcement was verified on 34 exported Next.js pages. 132 files were uploaded and 658 reused. The deploy log's version identifier matches the independently queried active deployment and the domain mapping. The public HTTP retrieval facility could not access the portfolio or journal, and the local isolated shell could not resolve GitHub; direct endpoint response and real-browser WebGL playback were not established. This is a verified native production deployment, not a claim of observed live animation. See [verification](verification.md#dual-shader-arrival-verification---4-december-2026) for the independent timing checks and remaining limitations.

## After the winter forest: narrative and coast - 4 December 2026

[PR #31](https://github.com/hslcrb/iris-theme/pull/31) merged the verified showcase, Blender coast and canonical bilingual journal into the existing production path. The native build is tied to [content commit `4102f09`](https://github.com/hslcrb/iris-theme/commit/4102f0966633ba9381d3e6cbfdc864570cd93ea3) at tree `6b3b5d5a8369c9ba17ec609d98979cd76eec3dad`. No GitHub Actions, manual deployment or trigger changes were performed.

| Release signal | Verified value |
| --- | --- |
| Git input | `hslcrb/iris-theme` / `main` / native `push_event` |
| Native build | `b218dcb0-0764-4161-9ac8-eabe4a8b7cde`, success |
| Build created / stopped (UTC) | `2026-12-03T19:19:56.774Z` / `2026-12-03T19:24:39.838Z` |
| Active deployment and Worker version | `31e25c23-f2f5-48eb-87ad-db1cbb638213` / `f547d3c2-6c59-4bdd-a85d-6248da2128f7` |
| Traffic and build mapping | 100%; version lookup maps to that exact build and source |

An HTTP read verified that the new 245,908-byte GLB and the new journal evidence JPG returned 200 with exact candidate SHA-256 values. See [verification](verification.md#after-the-winter-forest-narrative-and-coast---4-december-2026) for local export and runtime boundaries. This receipt is not part of the deployed application source; its own documentation commit does not identify a different application change.

## Illustrated seasonal journal: final content release - 4 December 2026

**Final content checkpoint: the complete illustrated English and Korean seasonal journal is deployed, and its exact logged Worker version is independently active at 100% traffic.** Source [f5660af](https://github.com/hslcrb/iris-theme/commit/f5660afbe252785c7aa5ae72ebed7a43a26633a9), tree `da1f97a33822d408fe5723d3493782db9b37346e`, publishes the completed narrative and seven actual production captures. The application and scene assets remain the corrected `dc3eac6` implementation inspected in the browser; the observations below retain that application checkpoint rather than claiming a second complete browser run for this narrative publication.

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Final content source | `f5660afbe252785c7aa5ae72ebed7a43a26633a9` |
| Final content tree | `da1f97a33822d408fe5723d3493782db9b37346e` |
| Native build | `1ca80e86-2809-4016-8705-431ae599888f` |
| Build created | `2026-12-03T17:18:20.343Z` |
| Build completed | `2026-12-03T17:20:20.760Z`, outcome `success` (4 December 02:20:20 KST) |
| Logged and independently active Worker version | `cc66e510-b607-4f19-b849-ad383579ba39` |
| Active deployment | `e4f1561f-529f-4c54-9fb1-425fc6dbeee7` |
| Deployment created | `2026-12-03T17:20:12.940755Z` |
| Observed traffic | 100% on the exact logged version |

The native compiler verified journal SHA-256 `039197dd90fec7d9e25bfcb75a50a82016cee2ca767fef74e8184cec40fc8881`, prepared 116 image assets and produced 366 headings in each locale with zero source-language fragments in Korean. All 14 journal tests, optimized compilation, TypeScript, 35 static pages and the three complete-article export checks passed. Deployment uploaded 136 assets and reused 512. The existing main trigger deployed the content; no configuration, GitHub Actions or manual deployment change was introduced.

This final receipt addition changes only non-rendered release records. Its later source-publication commit must not be confused with the final content identity above, and no new journal or scene change is implied. [Verification](verification.md) separates exact final-content build proof from the retained corrected-application browser evidence and its limits.

## Seasonal world corrections: native content release - 4 December 2026

**Corrective checkpoint: source [dc3eac6](https://github.com/hslcrb/iris-theme/commit/dc3eac6ca354a637fc533e2c214494a0c9da3122) has passed its exact native build and is active at 100% traffic.** Its tree is `082da88d9245962743f696d94fc9ffcfe2715cd1`. The previous candidate and its observed seasonal-ground and floating-foundation defects remain documented below. This checkpoint publishes the corrections and bounded rendering work recorded in [Part XXXI](portfolio-development-log.md#winter-first-seasonal-journey). Subsequent production browser inspection verified the corrected seasonal ground and grounded buildings across the observed night-mode journey, with separate responsive and pause/resume checks.

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Source commit | `dc3eac6ca354a637fc533e2c214494a0c9da3122` |
| Source tree | `082da88d9245962743f696d94fc9ffcfe2715cd1` |
| Native build | `dc26ec7d-51db-4c06-934f-e1b1f93abc91` |
| Build created | `2026-12-03T17:09:13.872Z` |
| Build completed | `2026-12-03T17:10:38.309Z`, outcome `success` (4 December 02:10:38 KST) |
| Logged and independently active Worker version | `9fe5ba25-492d-43e3-8685-5b13cd40633b` |
| Active deployment | `66ea5150-9c29-4cb1-a095-f9c8695b2a49` |
| Deployment created | `2026-12-03T17:10:34.249241Z` |
| Observed traffic | 100% on the exact logged version |

The native compiler used canonical Markdown SHA-256 `46af51604bb99b37d849df825dc9e6c0c5dfebf37b65b8d2f3534d1e9c3abe15`, prepared 109 journal images, and produced 362 headings in each locale with zero source-language fragments in Korean. All 14 journal tests, optimized compilation, TypeScript, 35 static pages and all three exact journal export checks passed. Deployment uploaded 136 changed assets and reused 505. The same existing main-branch native trigger performed the build and deployment without configuration changes, GitHub Actions or a manual upload. Fresh corrected-scene browser verification observed winter, spring, summer/palace, autumn and the ocean ending; the later ground changed to green and ochre, and the palace and house foundations appeared grounded. Desktop and compact checks retained native scrolling, exact Pretendard GOV loading and working pause/resume. [Verification](verification.md) links the actual captures and records the bounded observations, adaptive-resolution readings and untested day-mode, reduced-motion and physical-device conditions. These build identifiers continue to describe the corrective application source; the illustrated journal publication receives a separate build.

## Winter-first seasonal world: native content release - 4 December 2026

**Content checkpoint: the winter-first seasonal hero source is published on main, and its exact native Cloudflare build is active at 100% traffic.** This receipt covers [2a17a09](https://github.com/hslcrb/iris-theme/commit/2a17a09e6587a8e748c6859773be2f305a05e652), tree `108db203f7a4f8144ca9378e925793c8cf8cdd07`. It supersedes the previous hero at the current portfolio entry while preserving that release's historical evidence below. The detailed bilingual account is [Part XXXI](portfolio-development-log.md#winter-first-seasonal-journey). All implementation and asset publication remain in `hslcrb/iris-theme`; no companion asset repository was created.

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Source commit | `2a17a09e6587a8e748c6859773be2f305a05e652` |
| Source tree | `108db203f7a4f8144ca9378e925793c8cf8cdd07` |
| Native build | `5b9b9939-7bf9-4eb1-898f-e77497638962` |
| Trigger event | `push_event`, branch `main`, exact source above |
| Build created | `2026-12-03T16:53:43.855Z` |
| Build completed | `2026-12-03T16:56:18.059Z`, outcome `success` (4 December 01:56:18 KST) |
| Logged and independently active Worker version | `1d9182cd-d50c-4b48-9af4-3929b1a10178` |
| Active deployment | `7c20600d-e225-4493-b90e-e1a17217bad8` |
| Deployment created | `2026-12-03T16:56:11.339454Z` |
| Observed traffic | 100% on the exact logged version |

Fresh preflight reads confirmed the existing native `iris-theme` Worker integration still follows `hslcrb/iris-theme` main, with automatic builds enabled, previews disabled and all paths included. Trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` retains `npm ci && npm run build`, `npx --yes cf@1.0.0-rc.6 deploy ./out`, and its named dedicated `iris-theme main deployment` token. No configuration change, GitHub Actions invocation or manual deployment was used.

The native build compiled journal SHA-256 `1a0d1ca1578b31c3cea7f5759d7af3a680f60cfc7fc78cb1cc7db97e8e4bdd87`, prepared 106 journal image assets and emitted 355 headings per locale with zero untranslated source fragments in Korean. All 14 journal tests, optimized compilation, TypeScript, 35 static pages and all three complete-article export checks passed. Deployment uploaded 146 changed assets and reused 492. This establishes exact-source build and activation for the first seasonal candidate. Subsequent production inspection observed two application defects: ground remaining white during later seasons and rural-house foundations floating over sloping terrain. Corrections are in preparation, so this candidate is not a claim of the completed visual result. [Verification](verification.md) records the initial browser evidence and limits. The corrective source must receive its own native build and active-version correlation.

## Into the World: native deployment of the Blender landscape - 4 December 2026

**Content checkpoint: the interactive hero source is published on main and its exact native Cloudflare build is active at 100% traffic.** This receipt records candidate source [635fa5a](https://github.com/hslcrb/iris-theme/commit/635fa5a11f6e06c70127c6181a6857513c436bc7), tree `08aa5824c2a392ccb320123f873690fd989ef692`. It does not assume later visual-evidence or receipt commits have the same release identity. The full bilingual implementation account is [Part XXX](portfolio-development-log.md#into-the-world-magic-hour).

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Source commit | `635fa5a11f6e06c70127c6181a6857513c436bc7` |
| Source tree | `08aa5824c2a392ccb320123f873690fd989ef692` |
| Native build | `d054b4e9-c423-476c-a32d-3e3e348bef1e` |
| Trigger event | `push_event`, branch `main`, exact source above |
| Build created | `2026-12-03T16:01:37.347Z` |
| Build completed | `2026-12-03T16:03:58.963Z`, outcome `success` (4 December 01:03:58 KST) |
| Logged and independently active Worker version | `7952b577-80a0-4491-ba19-7189fc2fffa0` |
| Active deployment | `f631c94b-7180-4b39-8f3e-31bcc50d758c` |
| Deployment created | `2026-12-03T16:03:51.490366Z` |
| Observed traffic | 100% on the exact logged version |

Fresh preflight reads confirmed automatic builds enabled for the existing Worker, previews disabled, repository `hslcrb/iris-theme`, branch `main`, path inclusion `*` and no exclusions. Trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` retains build command `npm ci && npm run build`, deployment command `npx --yes cf@1.0.0-rc.6 deploy ./out`, and the dedicated token named `iris-theme main deployment`. No configuration was changed, no GitHub Actions were invoked, and no manual asset deployment was substituted.

The native build prepared 100 existing journal image assets, compiled canonical Markdown SHA-256 `3f9f5b777f29dcb0c3f24ca08dda4a93a5d29006ad93c609655ba2f517dbd82e`, and emitted 337 headings in each language with zero source-language fragments in Korean. All 14 journal tests, optimized compilation, TypeScript, 35 static pages, and the three complete-article export checks passed. Deployment uploaded 137 changed assets and reused 493; its log includes the new Blender GLB and identifies the exact Worker version independently observed above. Source/export validation and native activation are established here. Subsequent production browser checks observed the actual GLB scene ready, animated Korean and English copy, working pause and resume, native exploration navigation, and a compact layout without horizontal overflow. No source correction was needed after that review. [Verification](verification.md) records the measured browser observations separately from the native build and identifies untested physical-device and failure-injection conditions.

## Complete bilingual journal publication - 4 December 2026

**Status: successfully deployed with zero untranslated source fragments in the Korean edition.** Source [1a04e73](https://github.com/hslcrb/iris-theme/commit/1a04e73afd404bf078deaf7af6d19e5aa2490e9e), tree `23de29fdc5e6d738ea0df4e2a02ed912bb92ca45`, triggered native build `b6b37e37-5147-4cd6-af9d-934db82c0405`. The build completed successfully at `2026-12-03T15:24:53.412Z` (4 December 00:24:53 KST). Its logged Worker version `864f8142-cec5-4a08-93e1-c2b9bee0cc16` matches the separately retrieved deployment `cd50e68b-52a0-46dc-81e4-987355be8f11` at 100% traffic. The CLI reported 139 changed assets uploaded and 488 already present, with both the custom domain and workers.dev trigger deployed.

The build prepared 100 journal images and compiled Markdown SHA-256 `6b774cc01b7c32baf5c5f4396e598b6a7d27dc6ced61286937bf2514b627b840`, producing 327 headings in each language and no untranslated source-language fragments in Korean. All 14 journal tests, production TypeScript and static generation, and the three full-article export checks passed before deployment. The native build remains the release mechanism; no GitHub Actions or manual asset replacement was used. [Part XXIX](portfolio-development-log.md#bilingual-journal-source) explains the implementation and governance. This receipt does not claim an additional independent browser or HTTP smoke test.

## Markdown-only development journal pipeline - 4 December 2026

**Status: the corrected source is deployed, with the complete automatic-entry, English and Korean static articles verified by the production build.** The initial implementation was committed as [1f4055b](https://github.com/hslcrb/iris-theme/commit/1f4055b775a59868ccc317210a5a2d68339b685b). Native build `38778f2a-83db-4fc1-beb0-8b2891568a6d` passed all thirteen journal tests but failed TypeScript validation with TS2322 on the fallback callback signature. It did not replace the active deployment.

The correction [542ad08](https://github.com/hslcrb/iris-theme/commit/542ad0840e92cf72327f89665a58bce9956a8f93), tree `8dad283bf044b2f515ae741c92d7bd3f96e32893`, triggered native main build `19839432-50ae-4a59-8098-43860e2a5e5d`, completed successfully at `2026-12-03T15:16:17.605Z` (4 December 00:16:17 KST). Its logged Worker version `1aefeb66-8a77-4cbd-a95f-2b7ff6619b54` matches the independently observed deployment `258664b4-7ebf-4c19-9ac8-05de99e3b9da` at 100% traffic. The upload recorded 131 changed files and 496 already-uploaded files. The canonical Markdown hash is `91943f64b5a76c6a03916bdbe91cbf04813f07124bfae24608fee046654ca781`. The build prepared 100 journal images and compiled 322 headings per locale; sixteen source-language fragments in the Korean edition are deliberately disclosed and retained without requiring a new translation catalog. All three exported journal pages passed the new complete-article, task-link and local-image verification.

[The detailed architecture and correction account](portfolio-development-log.md#markdown-journal-pipeline) and [verification record](verification.md) identify the source workflow. The native main-branch integration remains the deployment mechanism; no GitHub Actions workflow or manual deployment was introduced. These receipt-only changes do not modify the published Markdown, reader, image or translation inputs.

## Third Portfolio edition separation - 4 December 2026

The previous content release [9d6c66e](https://github.com/hslcrb/iris-theme/commit/9d6c66e0832cef80b654c2b75944686740c4f71e), tree `21f44cb353044aaf136ecd750c8f1e9084519288`, was deployed by native build `c88db4df-125a-4d5f-be38-53ed8501c0c4` at `2026-12-03T15:06:53.607Z`. Worker version `171b2651-b386-4d3c-b686-91b6f6c3a7a3` matched deployment `96ebd1ea-6ec2-4dbf-aad0-5491e6fe1bc0` at 100% traffic. The build generated the archived and current portfolio routes with the existing presentation destinations preserved. The full source account is in [Part XXVII](portfolio-development-log.md#third-portfolio-edition-split). This historical receipt records build and deployment evidence, not a browser interaction audit.

## Illustrated skyline journal publication - 3 December 2026

**Status: the complete illustrated English and Korean account from PR 26 is live.** [PR 26](https://github.com/hslcrb/iris-theme/pull/26) merged as `f4c3480260aaeccdeb5876240dbd3dc29086dc7e`, with exact tree `8cefab6ba883cd4d28b955781299dfbdff83c277`. Assisted COMMENT review [6162144441](https://github.com/hslcrb/iris-theme/pull/26#pullrequestreview-6162144441) records the checked head `f704367bb36b76f5e45723fd636ff468c988a13d`; it is not human approval. The journal, its complete Korean catalog, actual captures and verification artifacts matched the reviewed local Git blobs and complete tree.

Native main-push build `1477e874-36dc-4605-8b31-1184f83430e6` was created at `2026-12-03T01:30:42.795Z` and completed successfully at `2026-12-03T01:33:01.558Z` (10:33:01 Asia/Seoul). It built the exact merge above. Its logged Worker version, `bc2842b0-0248-4294-a8ed-1ec1314f839e`, independently matched active deployment `39e8840d-7e02-4ccc-b5fb-849db2487ad3`, created at `2026-12-03T01:32:55.27823Z`, at 100% traffic. The native deployment uploaded 86 changed assets and reused 341. The existing main integration performed this release without a manual deployment.

The live Korean reader then displayed the new production-observation heading and its complete translated opening paragraph. Its native fragment settled at 125.84375 CSS pixels below the viewport top, beneath the 90-pixel header, at the restored 1920-by-855 viewport. All 93 article image elements were present. Native scrolling loaded each of the four new screenshots successfully; their actual natural dimensions matched the declared dimensions, 1916 by 853 for both desktop captures and 386 by 835 for both compact captures. Client and scroll widths were both 1916. The observed initial intermediate scroll position was not used as the final fragment result. The useful Korean journal destination was retained for review alongside the portfolio.

The [illustrated export record](references/contribution-skyline-journal-verification.json) combines the frozen full-content checks with these publication identities and focused live reader observations. The source hash remains `9431a40c9844767e49a350c9d3e27be9734725d4e378629572d8105feee9faec`. This final non-rendered receipt update leaves the already verified application, canonical narrative, translations and captures unchanged. Its own ordinary main push still follows the all-path native trigger; the content-release measurements below remain attached to their exact PR 25 and PR 26 checkpoints.

## Contribution skyline from the selected reference - 3 December 2026

**Status at the PR 25 content checkpoint: the source is merged to main, its automatic Cloudflare build succeeded, and the exact logged Worker version was independently observed at 100% traffic. Fresh production checks also exercised the selected skyline interaction on desktop and a narrow viewport.** The complete implementation account is [Part XXVI](portfolio-development-log.md#contribution-skyline). The [verification record](verification.md) separates source tests, the complete static export and subsequent production observations. The [source record](references/contribution-skyline-source.json) identifies the selected `kedhareswer/contribution-skyline` component and distinguishes the earlier unrelated same-name catalog result.

### Published source and automatic activation

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Source pull request | [PR 25](https://github.com/hslcrb/iris-theme/pull/25) |
| Assisted source review | [COMMENT review 6161948359](https://github.com/hslcrb/iris-theme/pull/25#pullrequestreview-6161948359) |
| Reviewed head | `f0408c5ffc7194bb341ab4baca63a7ac5f54b1b1` |
| Source merge | `5a441ad82855a600613069923d51c49569571c41` |
| Exact source tree | `56e68d727a45e91ea36e4411fba1aa86f19544a3` |
| Automatic native build | `7dd27bc0-fd52-4793-a305-16a928c96c42` |
| Build created | `2026-12-03T01:09:51.168Z` |
| Build completed | `2026-12-03T01:11:09.322Z`, outcome `success` (10:11:09 Asia/Seoul) |
| Logged and independently active Worker version | `9a380071-1a68-40cb-bc77-5f1864fcf83a` |
| Active deployment | `a54cdd07-c63c-4941-91ec-513b340697cb` |
| Deployment created | `2026-12-03T01:11:02.960239Z` |
| Observed traffic | 100% on the exact logged version |

The review was an assisted comment attached to the exact source head, not an approval attributed to a separate human reviewer. The merged source tree matches the checked implementation, reference provenance, tests and complete bilingual journal. The existing native main-branch pipeline performed the build and deployment. No manual asset deployment, GitHub Actions workflow or replacement Worker was used.

The affected live pages are the [Korean portfolio](https://iristheme.rhee.life/third-portfolio/ko/#portrait) and [English portfolio](https://iristheme.rhee.life/third-portfolio/en/#portrait). The renderer preserves actual daily dates, counts and GitHub intensity levels while changing the colors to charcoal, muted green and pale mint. The flat/skyline view controls, day inspection, pinned selection, legend emphasis and orbit operate on one scene. The existing data refresh and genuine saved fallback remain outside that scene; the supplied demonstration's generated year never becomes the owner's public activity.

### PR 25 source and frozen export

The fresh local gate passed 67 tests: 22 portfolio checks, 17 hero checks, 17 presentation checks and 11 journal checks. Lint returned zero errors and the same two existing warnings in the unchanged diagonal-review component. TypeScript and the production build passed, generating 23 routes. The frozen local export contains 422 files totaling 43,968,478 bytes; these metrics precede the subsequent illustrated journal update. Preparation retained all 13 original component payloads and generated intrinsic metadata for 94 journal assets.

The canonical journal is 746,341 UTF-8 bytes, SHA-256 `8d00c924a1fc46a89c1f4dbf40a28ce94ddaf966e6e0adc47c2f5590db30f88b`. Its complete rendered English and Korean articles contain 813,698 and 496,567 characters respectively. Both exports retain 310 headings, five date groups with 282 tasks, and 89 image occurrences representing 86 unique files. Current-source Korean coverage is 1,734 of 1,734 fragments, with none missing. The [independent export record](references/contribution-skyline-export-verification.json) preserves the exact file hashes, source-data comparison, native markup checks and image verification.

### Production observations and the illustrated journal boundary

The Korean production page refreshed the genuine saved total of 25,455 to 25,675 across 369 actual dates ending on 3 December. At a measured 1920-by-855 viewport, hovering the Skyline control reached the complete 3D scene while the committed view remained flat; leaving returned it to the completed flat view, and clicking retained 3D. Inspecting the tallest bar displayed 26 October 2026 and 1,900 contributions, matching the native table. Pointer exit preserved an explicitly clicked date. Keyboard navigation, Escape, legend emphasis and an actual horizontal orbit drag were exercised separately. The [live verification record](references/contribution-skyline-live-verification.json) and [verification narrative](verification.md) retain the individual values and limits.

At a 390-by-844 viewport, the document's client and scroll widths were both 386 pixels, and the chart fit a 346-by-220 canvas. The inspected final-day tooltip remained inside the viewport, and the native daily table contained all 369 returned records. A later independent request on the English page returned 25,685 contributions; its native-table sum exactly matched that heading. These are two actual responses at different observations, not a requirement that a changing account always display one fixed total. Sampled error logs were empty in the desktop and English checks. Physical touch gestures were not tested.

The actual [final desktop capture](images/development/contribution-skyline/desktop-final.jpg) is a 1916-by-853 JPEG, while the [mobile skyline](images/development/contribution-skyline/mobile-skyline.jpg) and [mobile tooltip](images/development/contribution-skyline/mobile-tooltip.jpg) captures are 386 by 835 pixels. File dimensions are distinct from the measured browser viewports. The browser was returned to the 1920-by-855 desktop viewport with the Korean skyline committed and complete, and that live page was retained for review.

The identifiers and frozen-export metrics above continue to describe PR 25. The subsequent illustrated journal update adds the measured production account and four actual captures to the canonical English narrative and corresponding Korean catalog; it receives its own production build and publication. The fifth capture, `desktop-final.jpg`, is receipt evidence rather than an additional image occurrence in that article. These receipts and their structured observations retain the source-checkpoint distinction as the normal all-path native pipeline publishes the illustrated account.

### Illustrated journal export

After the production review, the complete English continuation and its seventeen new source-compared Korean fragments were rebuilt together with the actual captures. The fresh journal suite passed all eleven checks, and the production build passed TypeScript and generated twenty-three routes. The new export contains 427 files totaling 44,363,061 bytes. Preparation measured 99 image assets. No application implementation or package version changed after the PR 25 browser review.

The illustrated canonical source is 755,935 bytes with SHA-256 `9431a40c9844767e49a350c9d3e27be9734725d4e378629572d8105feee9faec`. Korean coverage is 1,751 of 1,751 current fragments, with zero missing and all 1,735 prior catalog entries preserved. The exact English and Korean articles contain 824,100 and 502,976 characters; both have 312 headings, 284 tasks across five date groups, and 93 image occurrences representing 90 unique files. All 310 PR 25 heading IDs and 336 prior article IDs remain present. The [illustrated export record](references/contribution-skyline-journal-verification.json) preserves the complete-content, image, local-link and native-markup checks separately from the earlier PR 25 export record.

## Completed journal handoff and stable image layout - 2 December 2026

**Status: PR 23 is merged to main, its automatic Cloudflare build succeeded, and the exact logged Worker version was independently observed at 100% traffic. Fresh production checks found intrinsic dimensions on all 89 journal images and stable settled fragment positions in the tested English and Korean desktop and mobile layouts.** The full implementation and continuation remain in [Part XXV](portfolio-development-log.md#semantic-references-and-localized-journal). [Verification](verification.md) gives the measured results and their limits; the [structured image-layout record](references/journal-image-layout-verification.json) preserves the release and browser observations.

### Published source and native activation

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Source pull request | [PR 23](https://github.com/hslcrb/iris-theme/pull/23) |
| Source review | [COMMENT review 6146126148](https://github.com/hslcrb/iris-theme/pull/23#pullrequestreview-6146126148) |
| Reviewed head | `49bc9bb2d1173cfeb4356b3abd644b20402ad10c` |
| Source merge | `5724bf2b7dc507aa65cda8ad438762d6b72adb99` |
| Exact source tree | `906dbfd0526a5c7bf340521ff5719e57f7291af5` |
| Automatic native build | `d7c460e2-6087-4ea4-ae63-e07d10a11521` |
| Build event | `push_event`, branch `main`, exact source merge above |
| Build created | `2026-12-02T07:02:47.903Z` |
| Build completed | `2026-12-02T07:04:09.157Z`, stopped with outcome `success` (16:04:09 Asia/Seoul) |
| Logged and independently active Worker version | `54fac85d-51f7-44a6-80f3-fb2a7c92faa3` |
| Active deployment | `96de0481-4678-42eb-9a94-51c27e69e30a` |
| Deployment created | `2026-12-02T07:04:05.029512Z` |
| Observed traffic | 100% on the exact logged version |

The source is divided into code commit [`5b8bcdd046a47f1a58e81209cd3c8b43eb3a43ef`](https://github.com/hslcrb/iris-theme/commit/5b8bcdd046a47f1a58e81209cd3c8b43eb3a43ef) and journal/head commit [`49bc9bb2d1173cfeb4356b3abd644b20402ad10c`](https://github.com/hslcrb/iris-theme/commit/49bc9bb2d1173cfeb4356b3abd644b20402ad10c). The source review is a comment published through the connected account, not approval attributed to a different GitHub identity. The final merge tree matches the verified local source.

The configured HTTPS Git remote could be read, but its push failed because the environment supplied no username. Publication used the already authorized GitHub connector and Git data API. Every uploaded blob and the resulting complete tree were compared with the local bytes before publication. This changed the source transport without replacing the repository, native deployment path or reviewed content.

An earlier open [PR 22](https://github.com/hslcrb/iris-theme/pull/22) was also recovered at head `4b5c5ab106ca249f587653eb00a01bb005d7a044`. Comparing the remote PR 22 and PR 23 trees showed identical image-layout implementation and the same two original localized-reader captures; only five continuation, evidence and receipt files differed. After PR 23 merged, PR 22 was closed as superseded. Its branch was retained, preserving the earlier prepared work and review history.

### Unchanged deployment pipeline and frozen export

A fresh configuration read confirmed automatic builds enabled, previews disabled, branch `main`, path inclusion `*` and no pipeline substitution. The existing Worker remains `iris-theme`, script tag `fa8d1689bac441618d0d62c2b52b0f1f`, with trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`. Build and deploy commands remain `npm ci && npm run build` and `npx --yes cf@1.0.0-rc.6 deploy ./out`. The release used the native push trigger; no GitHub Actions workflow, manual asset upload or replacement deployment project was introduced.

The native build prepared dimensions for 92 local image assets, compiled in 6.3 seconds, completed TypeScript in 5.9 seconds and generated 23 routes. Deployment uploaded 85 files and reused 335. The verified local export contains 420 files totaling 43,487,388 bytes. The image manifest covers the asset directory; its 92 assets are not the number of distinct images referenced by the journal.

The frozen canonical Markdown is 734,449 UTF-8 bytes with SHA-256 `c9ba2ee9a74e26fd34e606e01e068a2bcaf8aef158fe28b595fe23baddf04658`. The full rendered articles contain 800,883 English characters and 488,943 Korean characters, and both occur intact in their static exports. Current-source Korean coverage is 1,714 of 1,714 fragments with none missing; the 1,697 earlier accepted entries remain unchanged. Both languages retain 305 headings, four date groups containing 278 tasks, and 89 image occurrences representing 86 unique files. The checked catalog is 1,530,370 bytes with SHA-256 `5c6d0521ac5de368e0f1509c40bfb41501b9d33f66253541e53109588e2907a4`.

### Production result and receipt boundary

Before this release, the PR 21 reader exposed 86 image elements with no width or height attributes, and the inspected late fragment target was 11,182.21875 pixels below the viewport. After PR 23 activated, all 89 image elements had intrinsic width and height. The tested Korean desktop task destination settled at 126.34375 pixels in two observations, the same English destination at 125.703125 pixels, and the Korean mobile continuation destination at 126 pixels in two observations. A final desktop continuation check settled at 126.15625 pixels. No horizontal overflow was observed in those tested layouts. Intermediate readings during the page's existing smooth scroll are not treated as its final position.

The actual [desktop](images/development/semantic-motion/journal-anchor-after-desktop.jpg) and [mobile](images/development/semantic-motion/journal-anchor-after-mobile.jpg) captures record the corrected live page. The desktop JPEG is 1916 by 917 pixels from a 1920-by-919 viewport; the mobile JPEG is 386 by 835 pixels from the requested 390-by-844 viewport. The viewport override was reset and the live journal was marked for review after inspection.

This receipt, its structured evidence and the two post-release captures complete the frozen narrative's verification record. Preparing those two additional capture assets produces a 94-entry image inventory, while the rendered journal retains its 89 occurrences and 86 unique referenced files. They do not change the application code, canonical journal or translation catalog. The identifiers above describe the verified PR 23 content release. A later ordinary main push for these receipt assets still follows the existing all-path native trigger and can receive different release identifiers; it is not evidence that the tested source or original observations changed. Physical wheel behavior, the Alt-key Deep-mode gesture and a new full-site visual review are outside this focused production check.

## Semantic interface and complete bilingual journal - 2 December 2026

**Historical release status: PR 17 through PR 21 completed the existing native main-push pipeline. Each logged Worker version matched the active deployment at its recorded checkpoint. PR 21 was reconfirmed at 100% traffic during the continuation audit on 2 December 2026.** The detailed implementation, source comparisons, failed approaches and corrected interpretation remain in [Part XXV](portfolio-development-log.md#semantic-references-and-localized-journal). [Verification](verification.md) separates local source and export checks from measured production-browser results.

### PR 21 localized release

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Korean portfolio | https://iristheme.rhee.life/third-portfolio/ko/ |
| Hetras presentation | https://iristheme.rhee.life/third-portfolio/pres/ |
| Canonical Sejong presentation | https://iristheme.rhee.life/third-portfolio/pres-2/ |
| Automatic journal entry | https://iristheme.rhee.life/development/ |
| Complete Korean journal | https://iristheme.rhee.life/development/ko/ |
| Complete English journal | https://iristheme.rhee.life/development/en/ |
| Final source PR and review | [PR 21](https://github.com/hslcrb/iris-theme/pull/21), [COMMENT review 6145486630](https://github.com/hslcrb/iris-theme/pull/21#pullrequestreview-6145486630) |
| Final source merge | `5ae86723352141c290742acc2b14c0aac2c35032` |
| Reviewed head | `94b8335d4a6d0aa87febbc8991043652e2a3041e` |
| Exact source tree | `98bedfa652fa064d55b69ec4feae184ffd0f844e` |
| Automatic native build | `86e9af31-8281-4918-9c2b-b8dbdcccd0e6` |
| Build event and source | `push_event`, `main`, exact source merge above |
| Build created and completed | Created `2026-12-02T05:55:09.611Z`; completed `2026-12-02T05:56:50.005Z` (14:56:50 Asia/Seoul) |
| Logged and active Worker version | `e84aea05-010e-4798-ab86-3c831c7b0f9e` |
| Active deployment and creation time | `178b815e-b1cd-4366-86d8-4fbd6d34f2e4`, created `2026-12-02T05:56:42.759253Z` |
| Observed traffic | 100% on the exact logged version |

The final source adds complete static English and Korean journal routes, automatic language selection at the existing entry point, native language links that preserve the fragment, localized metadata and Korean typography. The English Markdown remains the canonical narrative. The Korean catalog is derived from complete source fragments with structural correspondence; missing or changed translations fail the build. Production readers do not call an inference API. The temporary input observer is removed, and the final presentation component is byte-for-byte the reviewed PR 19 implementation. The 400-millisecond quiet interval and 56-pixel movement threshold are retained.

The final four source commits are `f9bfd42d57bec77f69f64c238a26e56a27dc5880` (Remove the temporary presentation input observer), `a4df9a39e8c3b6cf79fbbdaba689dec8a6026f92` (Render journal translations from the complete source), `5a6da919ade6a41c1419ebbada7ab30c49e2b0ba` (Translate the full development record and document input measurements), `94b8335d4a6d0aa87febbc8991043652e2a3041e` (Add localized journal pages and automatic language selection).

### Observed earlier checkpoints in this task

Each source below reached a successful automatic `main / push_event` build. Its log supplied a Worker version that independently matched a deployment at 100% traffic. These are separate checkpoints, not claims that all four versions are simultaneously active. Timestamps in the table are UTC on 2 December; the corresponding local dates are also 2 December in Asia/Seoul.

| Source checkpoint | Exact merged source | Native build | Build completed |
| --- | --- | --- | --- |
| [PR 17](https://github.com/hslcrb/iris-theme/pull/17) | `17a4992344d8cd2651e2c2af828e0ba7b776a926` | `db6e4c03-90fa-4769-a1c8-1e35e26bebef` | `2026-12-02T04:44:53.569Z` |
| [PR 18](https://github.com/hslcrb/iris-theme/pull/18) | `e6e10728460bc370a1490792297d396d0c71e371` | `cf972978-bb42-4849-b704-9d8cb24bb286` | `2026-12-02T04:53:17.618Z` |
| [PR 19](https://github.com/hslcrb/iris-theme/pull/19) | `2b6c7fca53f1f711b6bf852e86b736377218a133` | `4e75da7e-f41b-4a4a-abe9-ad98fb9126da` | `2026-12-02T05:16:40.501Z` |
| [PR 20](https://github.com/hslcrb/iris-theme/pull/20) | `5a7b5bf3d7fc51583b89824fd3f77ad1901a121b` | `6aeedb3d-d52d-45ae-b421-268cefe13ffd` | `2026-12-02T05:30:36.879Z` |

| Checkpoint | Logged Worker version | Independently observed deployment | Traffic at observation |
| --- | --- | --- | --- |
| PR 17 | `69a3e2ed-dea6-4001-b1c4-0e3678e5341d` | `231fda79-4fd8-4548-8ae3-05647f35109a` | 100% |
| PR 18 | `6b6b86f6-c7f7-4bcd-a150-3f9780cbbb6f` | `307b8558-1833-4b1b-b10f-3deef74319d2` | 100% |
| PR 19 | `7aae942c-bef3-4da2-9935-6d53099b285d` | `334fb996-4a2d-4073-8129-2b2ba8d92120` | 100% |
| PR 20 | `79b998d2-e5cc-4484-9901-015d0018b90d` | `ee51fb78-cb4a-4ee1-bf75-0ae303cb924a` | 100% |

PR 17 contains four small commits covering the headline and identity, row-bound colors, stationary presentation text and native reference HTML, and the detailed journal with requested punctuation normalization. PR 18 contains the one-line repeated-column shader correction and its browser diagnosis. PR 19 contains the continuous-wheel latch and its tests, followed by the full seven-capture browser record. PR 20 adds only the explicitly enabled temporary input observer and the current journal snapshot. The PR 17 and PR 18 reviews are [6144880854](https://github.com/hslcrb/iris-theme/pull/17#pullrequestreview-6144880854) and [6144950597](https://github.com/hslcrb/iris-theme/pull/18#pullrequestreview-6144950597), attached to their exact published branch heads. The PR 19 and PR 20 reviews are [6145142213](https://github.com/hslcrb/iris-theme/pull/19#pullrequestreview-6145142213) and [6145262609](https://github.com/hslcrb/iris-theme/pull/20#pullrequestreview-6145262609). Reviews published from the connected owner's account are comments on the reviewed source, not approvals by a different GitHub identity.

### Native configuration and final export boundary

The unchanged native pipeline targets Worker `iris-theme`, script tag `fa8d1689bac441618d0d62c2b52b0f1f`, and trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`. Automatic builds are enabled and previews are disabled. The root is `/`, the branch inclusion is `main`, the path inclusion is `*`, and both exclusion lists are empty. Build and deploy commands remain `npm ci && npm run build` and `npx --yes cf@1.0.0-rc.6 deploy ./out`. The journal and catalog therefore remain normal build inputs. These checkpoints required no configuration change, manual trigger, retry, asset upload or GitHub Actions workflow.

The native final build compiled in 7.9 seconds, completed TypeScript in 7.0 seconds and generated twenty-three routes in 1409 milliseconds. Its asset command uploaded 85 files and reused 331. The final local build generated twenty-three routes and 416 files totaling 42,902,261 bytes. The canonical journal is 723,805 UTF-8 bytes with SHA-256 `19e5ed5d537cbba2fc0b96dfb8566b1641ad8f578e3f148d92bef889fd39d757`. The complete exported articles retain 787,163 English characters and 480,175 Korean characters. The Korean catalog covers all 1,697 current source fragments, has no missing entries, and has SHA-256 `e4626058b9405cfd866ed23203cd635816477bc2d4cd9ad47a45f41e36f07cb2`. Both languages retain 303 headings, four task-date groups containing 276 tasks, and 86 image occurrences representing 83 unique files.

The owner explicitly permitted browser validation during this task. The visible glass correction, heading geometry, native reference scrolling and measured layouts belong to the identified interface checkpoints in [verification](verification.md). The PR 21 localized reader was subsequently checked in the actual browser: automatic Korean selection, the saved English choice, fragment-preserving language navigation and responsive layouts were observed. A later fragment jump exposed movement caused by lazy images with no reserved dimensions. Those language results therefore do not establish stable fragment positioning; the image-geometry correction remained unpublished at the handoff. The temporary trace established that the tested automation command emitted two wheel events about one second apart; it did not establish one continuous physical gesture. The archived [input record](references/presentation-input-trace.json) preserves the evidence without retaining runtime collection code.

These receipt files are outside the canonical rendered journal. Their later publication preserves the frozen application, translation catalog and narrative. It requires no additional local content build, while their ordinary main merge still follows the existing all-path automatic trigger.

### Boundary at the resumed work

The continuation recovered the uncommitted image-geometry correction, its complete English and Korean account and two genuine reader captures without changing the earlier checkout. The prepared change generates a manifest from real local image metadata, adds intrinsic width and height to every journal image and retains responsive width, automatic height and lazy loading. The earlier build and source records remain historical evidence. Its new source publication, native build and actual fragment-position result require their own release record; none is inferred from the successful PR 21 deployment above.

## Focused interface and stepped presentations — 2 December 2026

**Status: the reviewed application and complete journal were deployed by the existing native main push trigger; the exact logged Worker version was independently observed at 100% traffic.** This release removes the requested interface chrome, uses the supplied Arc carousel composition, moves the existing tools in four draggable glass rows, and synchronizes both stepped presentations with the replacement manuscript. The complete account remains in [Part XXIV](portfolio-development-log.md#focused-content-and-stepped-presentations); [verification](verification.md) distinguishes local and source checks from browser observations.

| Release identity | Observed value |
| --- | --- |
| Repository and branch | `hslcrb/iris-theme` / `main` |
| Source PR | [15](https://github.com/hslcrb/iris-theme/pull/15) |
| Source merge | `3c855e783e4b1f449a77db494fb4f5d0903e17c0` |
| Reviewed PR head | `39f4986ff348b38a2ff1035e0076284cdb180b98` |
| Exact source tree | `c6f3a5c4c79d32a376d5ee9fa98c7c0469803476` |
| Anchored COMMENT review | [6144352217](https://github.com/hslcrb/iris-theme/pull/15#pullrequestreview-6144352217) |
| Native source build | `375d2f22-e676-4a21-92c3-c73fed5c431c` |
| Build event and source | `push_event`, `main`, exact source merge above |
| Build created | `2026-12-02T03:37:11.252Z` |
| Build completed | `2026-12-02T03:39:00.074Z` (12:39:00 Asia/Seoul) |
| Logged and active Worker version | `e663f9ae-1208-40a1-84d5-8d09324100b3` |
| Active deployment | `180b1c99-bd6a-4dac-b03c-fdf6353d93ab` |
| Deployment created | `2026-12-02T03:38:56.602254Z` |
| Traffic | 100% on the logged version |

The four focused source commits are `8f457a616a75042247d1ecf78130f3f436cfa7ca` (main-page cleanup and typography), `cf95ad47f5eca951b2c693fa54eb4cb15a56c309` (Arc carousel and moving tools), `32f387986164beaa80898037828edd72fe866f8b` (manuscript and stepped decks), and `39f4986ff348b38a2ff1035e0076284cdb180b98` (the full journal). The review is an exact-head comment from the connected owner account, not approval by a separate GitHub identity.

The unchanged native configuration targets Worker `iris-theme`, script tag `fa8d1689bac441618d0d62c2b52b0f1f`, and trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`. Automatic builds remain enabled, previews remain disabled, root is `/`, branch includes `main`, path includes `*`, and both exclusion lists are empty. It runs `npm ci && npm run build`, followed by `npx --yes cf@1.0.0-rc.6 deploy ./out`. The all-path setting includes the rendered journal. This release required no configuration mutation, manual retry, asset upload or GitHub Actions workflow.

The frozen local export contains 391 files and 31,625,348 bytes. Its 21 routes include the Korean and English portfolio, Hetras at `/third-portfolio/pres/`, canonical Sejong at `/third-portfolio/pres-2/`, the retained root Sejong alias, and the complete development reader. The source journal is 683,560 bytes with SHA-256 `ea3673096388d9c874e447cd2f28479ba7d53147ff0a18465cd1bf545e508d52`; all 743,925 characters of its canonical rendered article occur intact in the export.

No browser was operated for this revision under the current `AGENTS.md` restriction. The source, local-export and native release checks do not establish fresh visual or gesture results; prior captures remain historical evidence. These two receipt files are outside the rendered journal. Their publication requires no additional local content build, while the unchanged all-path trigger still builds their ordinary main merge.

## Monochrome identity, GitHub projects and contained presentations — 2 December 2026

**Status: the final reviewed application and complete illustrated journal are deployed from an observed automatic main push. The native build's exact Worker version is independently active at 100% traffic.** This release adds the supplied monochrome identity marks, a collection of twenty-four actual repositories, the real contribution calendar and contained Hetras/Sejong slides. Sejong's canonical address is now nested under the Third Portfolio. [Part XXIII](portfolio-development-log.md#monochrome-github-and-contained-presentations) preserves the implementation, failed native initialization, successful recovery and browser observations.

| Release identity | Observed value |
| --- | --- |
| Korean portfolio | https://iristheme.rhee.life/third-portfolio/ko/ |
| Repository collection | https://iristheme.rhee.life/third-portfolio/ko/#projects |
| Hetras presentation | https://iristheme.rhee.life/third-portfolio/pres/ |
| Canonical Sejong presentation | https://iristheme.rhee.life/third-portfolio/pres-2/ |
| Complete reader | https://iristheme.rhee.life/development/#monochrome-github-and-contained-presentations |
| Frozen application and journal source | [58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da](https://github.com/hslcrb/iris-theme/commit/58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da) |
| Source tree | `2fc2c8981455bcea1bc945f4ff6f5214df57f18d` |
| Automatic native build | `fe1d0497-c25b-4121-b9a2-535d58f94ca2` |
| Build event | `push_event`, branch `main` |
| Build created | `2026-12-02T02:50:26.783Z` / 2 December 2026, 11:50:26 Asia/Seoul |
| Build completed | `success`, `2026-12-02T02:52:27.923Z` / 11:52:27 Asia/Seoul |
| Logged and independently active Worker version | `aea22960-2e06-498e-8f96-fa2e32391e2f` |
| Deployment | `cabf7d00-5c9e-4821-936d-95f6a0f2c0e5` |
| Activated | `2026-12-02T02:52:21.656882Z` / 2 December 2026, 11:52:21 Asia/Seoul |
| Traffic | 100% on the stated version |

The final native log records successful compilation in 9.9 seconds, TypeScript completion in 8.5 seconds and all twenty-one generated routes. Its upload list explicitly includes the complete development reader and five new browser captures. Eighty-one files were uploaded and 300 were already present. This build appeared automatically after the PR 13 merge without an API start or retry, establishing automatic delivery separately from the earlier recovery below.

### Reviewed, focused source publication

| Pull request and scope | Reviewed head | Recorded review | Merge to main |
| --- | --- | --- | --- |
| [11 — identity and real activity foundation](https://github.com/hslcrb/iris-theme/pull/11) | `37ea2097d3a7f6f26cb1c500ea91931cedb947e4` | [6143712637](https://github.com/hslcrb/iris-theme/pull/11#pullrequestreview-6143712637), [6143726598](https://github.com/hslcrb/iris-theme/pull/11#pullrequestreview-6143726598) | `88c7dd3532322d8586b840a9e6bb856f840aed18` |
| [12 — integrated main and contained decks](https://github.com/hslcrb/iris-theme/pull/12) | `b2081f90d712192699969a29203d5c5cdb6e14d2` | [6143796977](https://github.com/hslcrb/iris-theme/pull/12#pullrequestreview-6143796977) | `8e4a2f8e2b6937b8a6ed0b25abcb8b5a4bef6716` |
| [13 — focused corrections and illustrated account](https://github.com/hslcrb/iris-theme/pull/13) | `0b85773c9d76d9fbea7d760c578ad26a67748307` | [6143960187](https://github.com/hslcrb/iris-theme/pull/13#pullrequestreview-6143960187) | `58bc419fa2bb5cc712bafcfdb3b4b2bb4bae26da` |

These are assisted `COMMENTED` reviews on the exact heads shown, not approvals attributed to another GitHub identity. PR 12 preserves separate main integration, presentation and journal commits `df998f617ce12bffad4517c0ec229c8a7f5548ca`, `f4faf58ff2e2590802a525fa6c1b6de9f3cfd339` and `b2081f90d712192699969a29203d5c5cdb6e14d2`. PR 13 separates the six one-line application corrections in `e6b89e006405350b022ce8619b6c1ac70d8b881a` from the complete illustrated journal in `0b85773c9d76d9fbea7d760c578ad26a67748307`.

### Native recovery before the automatic final release

The PR 12 merge initially had no observable automatic build, while several Builds API reads returned HTTP 500/code `12001`. The active version still belonged to the preceding `8c5e71ec05d7abab4983261616cec8e9b78a3759` source. The original trigger remained present. One authorized request started that same configured native pipeline at exact source `8e4a2f8e2b6937b8a6ed0b25abcb8b5a4bef6716`; it did not upload local assets or change configuration.

That first job, `c877a5f3-dcdb-4dd4-a4bf-8d8708c0acd7`, recorded event `manual`. It entered initialization at `2026-12-02T02:31:42.126Z` and terminated with an internal error at `2026-12-02T02:32:40.566Z`, with `running_on: null`. The account had not reached its build-minute limit. A single bounded native retry, `583cf367-86bb-48b1-ad8c-0643fb5b8802`, succeeded at `2026-12-02T02:35:26.077Z`. Its log's version `f38e74af-a985-4b72-bc27-fa52a43f9d9d` matched active deployment `f69cea08-4b24-440a-9abe-4fc07ee954d4` at 100%. This earlier application activation used event `retry`; it is not relabelled as a successful webhook event. The later final-source `push_event` above independently establishes automatic delivery.

The existing `iris-theme` Worker still uses trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`, repository `hslcrb/iris-theme`, branch `main`, all paths `*` and no exclusions. A recovered configuration read confirmed `auto_build_enabled: true` and `previews_enabled: false`. Commands remain `npm ci && npm run build` and `npx --yes cf@1.0.0-rc.6 deploy ./out`. No GitHub Actions, manual asset upload, token replacement or Worker/domain configuration change was used.

The final canonical journal is 662,601 UTF-8 bytes, SHA-256 `aedba3eb085d24f3185f2d633982f13b45f8e8096550433282397a0d2f72320e`. Its complete 721,321-character rendering and all seventy-eight image occurrences, representing seventy-five unique files, are present in the local export. The frozen output contains 381 files totalling 31,368,439 bytes. [Verification](verification.md) distinguishes the main PR 12 interaction review from the focused final-source checks. These non-rendered receipts preserve the fixed source checkpoint and do not require another local content build; their own merge still passes through the all-path native trigger.

## Paired presentations from the current manuscript — 2 December 2026

**Status: both Korean presentations, the real-content main page and the complete illustrated journal are deployed from reviewed pull-request merges to main. The final native build's exact Worker version was independently verified at 100% traffic.** The presentation content now follows the current root [`script.md`](https://github.com/hslcrb/hifive-himedia-sangse/blob/main/script.md), with ten Hetras chapters followed by nine Sejong chapters. The Hetras ending opens the complete Sejong deck at the literal `/pres-2/` address in the same tab. [Part XXII](portfolio-development-log.md#current-script-and-connected-presentations) records the source correction, original design evidence, implementation, review findings and production observations.

| Release identity | Observed value |
| --- | --- |
| Hetras presentation | https://iristheme.rhee.life/third-portfolio/pres/ |
| Sejong presentation | https://iristheme.rhee.life/pres-2/ |
| Sejong nested alias | https://iristheme.rhee.life/third-portfolio/pres-2/ |
| Main presentation gateway | https://iristheme.rhee.life/third-portfolio/ko/#presentation |
| Complete reader | https://iristheme.rhee.life/development/#current-script-and-connected-presentations |
| Frozen final source | [8a6f08a80c29a54b4b71eb81e1588c62a90a11e9](https://github.com/hslcrb/iris-theme/commit/8a6f08a80c29a54b4b71eb81e1588c62a90a11e9) |
| Source tree | `b1684817caa9a761ae4d781abc7c80a0063902b2` |
| Native build | `ab62405f-78a6-40f0-8b8a-6186a5aa6d50` |
| Build event | `push_event`, branch `main` |
| Build created | `2026-12-02T01:52:53.367Z` / 2 December 2026, 10:52:53 Asia/Seoul |
| Build completed | `success`, `2026-12-02T01:54:08.014Z` / 10:54:08 Asia/Seoul |
| Logged and independently active Worker version | `cdd0e34f-3222-49e5-80f8-97e56e17a7fc` |
| Deployment | `8814c033-1965-4cb8-b8d0-68b9a2b28d29` |
| Activated | `2026-12-02T01:54:00.876087Z` / 2 December 2026, 10:54:00 Asia/Seoul |
| Traffic | 100% on the stated version |

The final native log records successful compilation in 6.4 seconds, TypeScript completion in 5.8 seconds and all twenty-one generated routes. It explicitly lists the complete development reader and all five new browser captures. The asset stage uploaded ninety files and reused 256. The successful build's reported version matches the independently queried active deployment; a merged pull request alone is not treated as evidence of activation.

### Focused commits and recorded reviews

| Pull request and scope | Exact reviewed head | Recorded review | Merge to main |
| --- | --- | --- | --- |
| [7 — source foundation](https://github.com/hslcrb/iris-theme/pull/7) | `946154bd39048d624a6929565088f4afc87dcacb` | [6143258633](https://github.com/hslcrb/iris-theme/pull/7#pullrequestreview-6143258633) | `3641a468a3206e19dd0574942e4f06e3304e9564` |
| [8 — shared engine and gateway](https://github.com/hslcrb/iris-theme/pull/8) | `aa82a5b8f1b13fd4311f29288405fbb7b45b87ef` | [6143291256](https://github.com/hslcrb/iris-theme/pull/8#pullrequestreview-6143291256) | `be61a98888cd9a91654caf2ec7560cd6377e46db` |
| [9 — main cleanup and illustrated account](https://github.com/hslcrb/iris-theme/pull/9) | `0ddbd0a8b22de1c020cd06a7644ca944691dffab` | [6143462302](https://github.com/hslcrb/iris-theme/pull/9#pullrequestreview-6143462302) | `8a6f08a80c29a54b4b71eb81e1588c62a90a11e9` |

The GitHub API confirms that all three requests merged to `main` and that each review was submitted against the head stated above. They are assisted `COMMENTED` reviews recorded through the owner's account, not approvals attributed to another GitHub identity. PR 8 retains separate engine commit `d86c0ea02c496922e72c10067922c66f3cfaace0` and gateway commit `aa82a5b8f1b13fd4311f29288405fbb7b45b87ef`. PR 9 retains cleanup commit `15ac4b349368797d0cc10700f59a71fc715fab9b` and illustrated-journal commit `0ddbd0a8b22de1c020cd06a7644ca944691dffab`.

The main interaction review belongs to PR 8 merge `be61a98888cd9a91654caf2ec7560cd6377e46db`, which separately passed native build `362ca2f8-41a2-4d8c-a3a6-a62abadd9d2b` and activated version `63d5fff9-4fc1-4559-ad30-dcca8ad00c8e` through deployment `9bf3c2c2-01e5-4799-8068-6fe5310880cf`. The final source additionally removes the older live sample mounts, localizes the owned tool explanations, corrects the project links, removes the programmatic whole-page focus outline and publishes the full illustrated account. [Verification](verification.md) keeps those earlier interaction results separate from the final-source browser checks.

### Unchanged production path and frozen journal

A fresh configuration read confirms the existing `iris-theme` Worker still tracks `hslcrb/iris-theme` branch `main`. Trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` includes `*` with no path exclusions. Automatic builds remain enabled, preview builds and build caching remain disabled, and the root is `/`. The commands are unchanged: `npm ci && npm run build`, then `npx --yes cf@1.0.0-rc.6 deploy ./out`. No GitHub Actions, manual asset upload, domain change or infrastructure mutation was used.

The canonical journal is frozen at 634,728 UTF-8 bytes, SHA-256 `50721df094a2338d8b94d597db7e86c2f6a60dda2ecbde1c46328c79c84bdb05`. Its exact 690,789-character rendering occurs in the local exported reader, with seventy-three image occurrences and seventy unique image files. Removing only the new Part XXII and its contents row reproduces the preceding 603,241 bytes exactly. These non-rendered receipts preserve that fixed application-and-journal checkpoint. Their own main publication may enqueue a further native build without requiring another local content build.

## Korean Hetras presentation — 2 December 2026

**Status: the Korean Hetras presentation and its complete illustrated journal are deployed from main, with the native build's Worker version independently verified at 100% traffic.** This release replaces the earlier example deck with the owner's Hetras product-detail case study at `/third-portfolio/pres/`. Its authored copy, controls, notes and metadata are Korean; its presentation frame uses black and neutral charcoal. The authentic product artwork retains its original colors. The complete implementation and production-review account is [Part XXI of the canonical journal](portfolio-development-log.md#korean-hetras-presentation).

| Release identity | Observed value |
| --- | --- |
| Production presentation | https://iristheme.rhee.life/third-portfolio/pres/ |
| Complete reader | https://iristheme.rhee.life/development/#korean-hetras-presentation |
| Frozen application and illustrated journal source | [1c2f823a08417e47dbe1e1e3cf6b1db5bd9030b0](https://github.com/hslcrb/iris-theme/commit/1c2f823a08417e47dbe1e1e3cf6b1db5bd9030b0) |
| Source tree | `ac4dcaf01e2e7934ff4d8c76a381d5aedf3269fa` |
| Native build | `5bc1edeb-c9df-4d89-ad0c-4ec5f188cac8` |
| Build event | `push_event`, branch `main` |
| Build created | `2026-12-02T01:01:52.581Z` / 2 December 2026, 10:01:52 Asia/Seoul |
| Build completed | `success`, `2026-12-02T01:03:05.098Z` / 10:03:05 Asia/Seoul |
| Logged and independently active Worker version | `a6ad3267-16b1-4067-8564-a4f43d424ab3` |
| Deployment | `72956bb9-d10f-4dda-b441-5cdf39efc8ef` |
| Activated | `2026-12-02T01:02:58.388951Z` / 2 December 2026, 10:02:58 Asia/Seoul |
| Traffic | 100% on the stated version |

The final native log records successful Next.js compilation in 6.6 seconds, TypeScript completion in 5.7 seconds and nineteen generated routes. Its upload list explicitly includes `/development/index.html`, `/third-portfolio/pres/index.html` and all four new Korean Hetras presentation captures. The CLI reports sixty-eight uploaded files and 254 already present. The exact version reported by that successful build matches the independently retrieved active deployment.

The browser-reviewed application was first published as [15b0f003413faaee9619bac51cfea06936568716](https://github.com/hslcrb/iris-theme/commit/15b0f003413faaee9619bac51cfea06936568716), tree `3cad5696deb39201bf1d1ef01a21861b31c2ef69`. Its native main `push_event` build `9d36d3c7-d840-4d46-9152-b984e0fe76de` succeeded at `2026-12-02T00:52:03.073Z`. The log's version `f6dd0d63-b6a1-46be-a2dd-6ba89db9b0fb` matched active deployment `69f05e01-ee85-44e2-9ed7-295dbc61578e` at 100% traffic. The final source above adds the illustrated journal and four captured JPEGs to that unchanged application. The desktop, tablet and mobile browser findings therefore retain their actual first-source identity rather than being reported as a second interaction run after the journal publication.

The existing `iris-theme` Worker retains its native Git integration with `hslcrb/iris-theme` on `main`. Trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` watches every path with no exclusions. Its commands remain `npm ci && npm run build` and `npx --yes cf@1.0.0-rc.6 deploy ./out`; automatic builds are enabled and branch preview builds are disabled. No GitHub Actions, manual asset upload or deployment configuration change was used.

The journal is frozen at 603,241 UTF-8 bytes, SHA-256 `8ddab42e9e297cd08145362a8257c1286a71a97610141ebfde1e4fdfef6889de`. Its full 656,719-character canonical rendering occurs intact in the local exported reader, with sixty-eight image occurrences and sixty-five unique image files resolved. [Verification](verification.md) records the final local gate, browser behavior, temporary stale-page observation and evidence limits. Subsequent receipt-only publication leaves this fixed application-and-journal checkpoint unchanged; the all-path native trigger can create another build for those receipts.

## Tool logos and presentation wireframe — 2 December 2026

**Status: the final application and complete illustrated journal are deployed from main and independently verified active at 100%.** This release gives the glass wall twenty-eight tool identities, publishes the seven-chapter presentation wireframe at `/third-portfolio/pres/`, and includes the full-color Illustrator asset correction observed during the first production review. The complete narrative is [Part XX of the canonical journal](portfolio-development-log.md#tool-glass-and-presentation-wireframe).

| Release identity | Observed value |
| --- | --- |
| Production toolkit | https://iristheme.rhee.life/third-portfolio/#glass-tiles |
| Presentation wireframe | https://iristheme.rhee.life/third-portfolio/pres/ |
| Complete reader | https://iristheme.rhee.life/development/#tool-glass-and-presentation-wireframe |
| Frozen application and journal source | [feb95e7c2e5a9b0c9d96a102a6d6fa1cd751c7be](https://github.com/hslcrb/iris-theme/commit/feb95e7c2e5a9b0c9d96a102a6d6fa1cd751c7be) |
| Source tree | `8c6caf89b418932c67746ac904664b19c3deadb6` |
| Native build | `a52fbb27-46e8-413f-b03b-74ed1ebb4f84` |
| Build event | `push_event`, branch `main` |
| Build created | `2026-12-02T00:17:31.107Z` / 2 December 2026, 09:17:31 Asia/Seoul |
| Build completed | `success`, `2026-12-02T00:18:55.979Z` / 09:18:55 Asia/Seoul |
| Logged and independently active Worker version | `0e6bd63b-47e3-42ac-9112-73214578b68b` |
| Deployment | `4a4bf0f6-2df4-4d99-8623-2c0ea693a88f` |
| Activated | `2026-12-02T00:18:49.863834Z` / 2 December 2026, 09:18:49 Asia/Seoul |
| Traffic | 100% on the stated version |

The native log records successful Next.js compilation in 6.4 seconds, TypeScript completion in 6.3 seconds and nineteen generated routes. The upload explicitly includes `/images/third-portfolio/tools/illustrator.svg`, `/third-portfolio/pres/index.html` and `/development/index.html`. The CLI reports seventy-one uploaded files and 245 already uploaded. Its reported version matches the independently retrieved active deployment. These API and build observations establish source publication and activation; browser findings are recorded separately in [Verification](verification.md) and the [structured evidence record](evidence/tool-glass-presentation-2026-12-02.json).

The existing `iris-theme` Worker retains its native Git integration with `hslcrb/iris-theme` on `main`. Trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` watches every path, with no exclusions, and therefore includes the canonical Markdown journal. Its commands remain `npm ci && npm run build` and `npx --yes cf@1.0.0-rc.6 deploy ./out`; automatic builds are enabled and branch preview builds are disabled. No GitHub Actions, manual asset deployment or infrastructure change was used for this task.

The first application candidate, [1f21d392cc5610d6e6d08266a0a33d8166d0ad79](https://github.com/hslcrb/iris-theme/commit/1f21d392cc5610d6e6d08266a0a33d8166d0ad79), had separately passed native build `63bab079-ee11-49d2-8a84-afb457c2d358` and activated version `91cd1959-b929-417e-a666-08c6eb6886da` through deployment `96532e4e-cbf7-42d4-a112-3c4b89240a49`. The initial production interaction review belongs to that candidate; it led to the Illustrator correction and the final illustrated journal now deployed above. The final local source tree matches the published tree. The canonical journal is frozen at SHA-256 `48a65fe4a782e30704369971267ffa4293755339612a9aa46326fef1b6e28613`. Subsequent receipt-only publication does not change the accepted application or journal; because all paths are watched, it can create a further native build without invalidating this fixed release checkpoint.

## Final journal release receipt — verified automatic deployment

**Status: the completed recovery and success account is deployed from main.** This release changed only three Markdown files, so its observed `push_event` verifies that journal-only changes trigger the native production pipeline.

| Release identity | Observed value |
| --- | --- |
| Source | [0ef47f87c11d21cee15f5ffb6e6afed3195dceb8](https://github.com/hslcrb/iris-theme/commit/0ef47f87c11d21cee15f5ffb6e6afed3195dceb8) |
| Tree | `e757c10fe58ae011af33104ef34491ce4d60b143` |
| Native build | `a422c535-e132-41aa-b82a-7829e1a35945` |
| Build event | `push_event`, branch `main` |
| Created | `2026-12-01T19:32:41.894Z` |
| Completed | `success`, `2026-12-01T19:35:14.111Z` |
| Verified active version | `1b99b004-0f09-4a4f-a0b0-2e67c70f6546` |
| Deployment | `f2a2f230-bda3-49ad-ac95-908f59854f6f` |
| Activated | 2 December 2026, 04:35:09.475228 Asia/Seoul (`2026-12-01T19:35:09.475228Z`) |
| Traffic | 100% on the stated version |

The deploy log explicitly includes `/development/index.html` among the updated assets and reports forty-eight new uploads with 178 already uploaded. Its reported version matches the independently active deployment. Runtime inspection retains the compatibility date, trailing-slash behavior, static 404, base path and empty bindings. The canonical journal SHA-256 remains `7af325d05b51c7b1415c1ec71cba033e0712cc35ab2e1514be519cb5f1cbe23b`.

The final reader is at https://iristheme.rhee.life/development/#main-automatic-deployment. The earlier ordinary HTTP 403 / 1010 limitation still applies; no new public-byte or visual verification is claimed. This receipt updates only non-rendered release records and leaves the complete journal frozen. Its publication also triggers the all-path native pipeline, so the identities above record the verified journal-release checkpoint rather than a live query of whichever receipt-only version is active later. Earlier deployment checkpoints below retain their original chronology.

## Earlier release — first successful native main-branch deployment

**Status: production activated by an actual GitHub main push; the final success account is locally verified and ready for its own automatic documentation build.** Native Workers Builds completed successfully for [5aec6b7ba6ee7963e3d1afbd900fcd83c5384154](https://github.com/hslcrb/iris-theme/commit/5aec6b7ba6ee7963e3d1afbd900fcd83c5384154), whose tree `5b2aea389862964b77151f6fed9cc31c228556c4` matches the verified local candidate. The detailed account is [Part XVII](portfolio-development-log.md#main-automatic-deployment).

| Release identity | Observed value |
| --- | --- |
| Production | https://iristheme.rhee.life/third-portfolio/ |
| Complete reader | https://iristheme.rhee.life/development/#main-automatic-deployment |
| Trigger | `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` |
| Native build | `4b0c6fdc-3e0a-49d8-8ba0-540cc763f279` |
| Build event | `push_event`, branch `main` |
| Build created | `2026-12-01T19:26:54.562Z` |
| Build outcome | `success`, completed `2026-12-01T19:28:27.485Z` |
| Active version | `59dd0fb7-79eb-4729-9f23-742bdb1cb4ca` |
| Deployment | `50f17a81-2ce3-4e8f-854e-5d2e76ee551e` |
| Deployment time | 2 December 2026, 04:28:20.669467 Asia/Seoul (`2026-12-01T19:28:20.669467Z`) |
| Traffic | 100% on the stated version |

The repaired repository cloned successfully. Locked installation completed, then Next.js 16.4.6 compiled in 7.7 seconds, completed TypeScript in 7.1 seconds and generated all fifteen routes. The pinned `cf` command reported 265 files scanned in its staging directory, 201 assets uploaded and twenty-five already uploaded. These remote CLI counters are separate from the locally measured 226-file export. The deploy log names the exact version found active by the deployment API, providing the source-to-release association together with the native build's commit metadata. Version metadata reports `cf_cli` without a commit-hash annotation; none is invented here.

The version retains compatibility date `2026-11-29`, force-trailing-slash handling, static 404, base path `/` and empty bindings. The native configuration reports `auto_build_enabled: true`, `previews_enabled: false`, production `main`, watched paths `*` and no exclusions. The CLI warned that immutable version Preview URLs are enabled by default because `workers.dev` is true and `previewUrls` is unspecified. This differs from non-production branch preview builds, which remain disabled. The existing configuration was not changed to alter that default.

An ordinary post-deployment HTTP check at 04:29:15.961 Asia/Seoul received the same seventeen-byte 403 / `error code: 1010` response for the portfolio, journal and Figma SVG. Those responses prevent public byte verification from this executor and are not evidence that the successful native release failed. No access-control workaround or new visual acceptance is claimed. [Verification](verification.md) records the exact boundary. The final success narrative is newer than this deployed source and will be published through a further documentation-only main push; its resulting identity will be recorded as a later receipt.

The final 995-word success follow-up is frozen with all prior journal text and the ledger preserved. Its five journal tests and fifteen-route production build passed. The entire 545,194-character canonical rendering occurs verbatim in the exported reader, with 219 headings and all fifty-five unique image paths present. The local export contains 226 files totaling 25,079,825 bytes. Canonical Markdown SHA-256 is `7af325d05b51c7b1415c1ec71cba033e0712cc35ab2e1514be519cb5f1cbe23b`. These local results apply to the three-document follow-up awaiting its own native build, not retroactively to the already deployed source above.

## Earlier recovery checkpoint — 2 December 2026

**Status: dedicated user token active and native main-only trigger saved; first build failed during submodule checkout, with the local repair prepared for publication.** The owner approved the reviewed token creation and deployment at the action-time confirmation. The custom user token named `iris-theme main deployment` was created and verified active. The existing Worker's native trigger and environment variables are saved. The detailed account extends [Part XVII](portfolio-development-log.md#main-automatic-deployment); the earlier prepared state, failed authorization attempts and release receipts remain historical records.

| Native production setting | Saved value |
| --- | --- |
| Worker | Existing `iris-theme` |
| Repository and branch | `hslcrb/iris-theme`, `main` |
| Root directory | `/` |
| Build command | `npm ci && npm run build` |
| Deploy command | `npx --yes cf@1.0.0-rc.6 deploy ./out` |
| Node version | `NODE_VERSION=24.22.3` |
| Dependency installation | `SKIP_DEPENDENCY_INSTALL=1`; the explicit `npm ci` uses the lockfile |
| Watch scope | All paths, including Markdown |
| Preview builds | Disabled |
| Build caching | Disabled |

The supported credential is a user token. The current [Workers Builds documentation](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#api-token) says account-owned tokens are not yet supported, so the earlier `account-api-tokens.write` rejection is not itself a prescription for fixing the pipeline. The dashboard's broader default token was not created. The approved custom token contains account Workers Scripts Write and Account Settings Read, and Workers Routes Write plus Zone Read for `rhee.life`. It was created at `2026-12-01T19:15:06Z` and verified active, with expiry `2027-12-02T14:59:59Z`. No credential value is recorded or committed. The account-level script permission is not described as a per-Worker restriction.

Build-token record `9862c754-bf82-42e2-b18f-eec94d47fad1` was registered, and production trigger `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc` was created at `2026-12-01T19:19:51Z`. The first native build, `43007ccd-4207-4d09-a7bb-c2ec3839d76b`, was seeded through the trigger API for source `b3e360b00a0f5bc4d8c4cbc620fc4493f3b0e061` and queued at `2026-12-01T19:20:04.903Z`. It failed during repository submodule checkout at `2026-12-01T19:20:15Z`, before either configured command ran. A subsequent main-branch push must demonstrate automatic event-triggered execution; the manually seeded first native job alone does not establish that event path.

The committed tree contained an unused `rocket-music` gitlink, mode `160000`, without any `.gitmodules` mapping. The same missing-mapping error was reproduced locally. Only that dangling index entry was removed; its original pointer and introduction in [6d361cd](https://github.com/hslcrb/iris-theme/commit/6d361cde78838cd1cd88da29253f0f17d4831e86) remain in history. Both recursive submodule initialization and submodule status then returned zero. This repair and the updated journal are prepared for the next main push; a successful native deployment has not yet been established.

The independently verified main source [b3e360b00a0f5bc4d8c4cbc620fc4493f3b0e061](https://github.com/hslcrb/iris-theme/commit/b3e360b00a0f5bc4d8c4cbc620fc4493f3b0e061) was built in an isolated clean worktree, preserving the stopped draft in the original checkout. All thirty-two existing tests, TypeScript and the production build passed. ESLint had zero errors and its two historical review warnings. That source exported fifteen routes and 226 files totaling 24,918,858 bytes. The subsequent recovery account changes the journal; its updated export is recorded separately in [Verification](verification.md).

After the first native clone failure and local gitlink correction were recorded, the final journal suite passed all five tests and the production rebuild completed fifteen routes. The frozen local release candidate contains 226 files totaling 25,033,482 bytes. Its complete canonical reader HTML matches the export verbatim, with 216 headings and all fifty-five unique evidence images present. The final Markdown SHA-256 is `2dcd6fd47f7427b568c413cfea85615f0824174f7c43c24d541d3812bcc3e25a`. The prepared publication consists of the three documentation files and the single dangling-gitlink deletion; no application component or dependency change is included.

The last verified active production source remains `03c614a92623f265a534fbfc36669e4308899326`, version `9344d362-316c-422a-8fce-94fe03264406`, deployment `cc19ca6f-1e42-4dff-ae94-ee617b90398b` at 100%. The failed native job did not replace that release. The next build must be checked against its actual Git source and active Worker version before the removal or recovery account can be described as live. No manual asset upload or GitHub Actions substitution was used.

## Earlier setup attempt — native main-branch automatic deployment

**Status: repository connection created; production trigger blocked by build-token authorization.** The existing iris-theme Worker has no associated build configuration (404 / 12040) and its trigger list is empty. The repository connection for hslcrb/iris-theme is `71f806af-43cf-45e0-b4ff-75ce86e9e3e3`. The current connection lacks `account-api-tokens.write`; user token permission-group reads also returned 403. A dedicated authorized build token is needed to create the native production trigger. No other project's token was reused. See [Part XVII](portfolio-development-log.md#main-automatic-deployment).

Required settings: existing Worker `iris-theme`, GitHub repository `hslcrb/iris-theme`, production branch `main`, repository root `/`, all paths including Markdown, build `npm run build`, deploy the generated `out/` static export with the established Cloudflare configuration. Confirm the CLI and Node runtime before activation. No GitHub Actions, browser automation, or routine manual upload. The deletion commit `5d37e1806d9080bb2da394cdb84e151b7c393f98` and subsequent journal changes are not yet confirmed live. The release record below describes the last previously verified deployment.

### Closing verification — 2 December 2026

The account token permission request was rejected again with HTTP 403 / 9109. Dashboard interaction was unavailable in the current read-only browser environment. A fresh Cloudflare read confirmed zero iris-theme-named build tokens, zero native triggers, and the unchanged active deployment `cc19ca6f-1e42-4dff-ae94-ee617b90398b` at 100% on version `9344d362-316c-422a-8fce-94fe03264406`. The active application source remains the Part XV release below. No first automatic build, new production deployment, or live journal update occurred. The complete closing account is in [Part XVII](portfolio-development-log.md#main-automatic-deployment). The source and receipt updates do not resolve the authorization blocker.

## Previous release — supplied page outline, with original component import pending

- Production: https://iristheme.rhee.life/third-portfolio/
- Korean composition: https://iristheme.rhee.life/third-portfolio/ko/
- Complete journal: https://iristheme.rhee.life/development/#portfolio-page-outline-composition
- Frozen application and journal source: [03c614a92623f265a534fbfc36669e4308899326](https://github.com/hslcrb/iris-theme/commit/03c614a92623f265a534fbfc36669e4308899326).
- Source tree: `da746fe5c368cc41322d4c4b191fcec76a31ee87`, identical to the reviewed local index.
- Worker version: `9344d362-316c-422a-8fce-94fe03264406`.
- Deployment: `cc19ca6f-1e42-4dff-ae94-ee617b90398b`, independently confirmed at 100% traffic.
- Released: 2 December 2026, 02:47:25 Asia/Seoul (`2026-12-01T17:47:25.311954Z`).
- Frozen export: 226 paths, 24,869,694 bytes; fifteen routes.

This release implements the independently available part of the owner's composition brief: retained dots hero, introduction facts, original project destinations, a presentation link, the certificate source and retained review demonstration, named tools and retained Glass Tiles, then the byte-preserved public portrait. The new sections are owned native composition scaffolding. No new 21st component bundle was obtained or installed: the actual source-copy action opened a paid-plan dialog, and the owner subsequently prohibited Browser work. The larger original-source import request remains open.

The nine-file source commit was created against `2706af63e7b15d05d2135d90b880c5955836e56a`. GitHub's new tree matched the staged tree; main advanced with the observed expected parent and `force: false`. The portrait's Git blob already existed in the repository's retained source history, so the new public path reuses the same original blob. The local branch was fetched and aligned to the published source without overwriting other work. No GitHub Actions workflow was introduced or used.

All 32 existing checks, TypeScript, full ESLint and the production build completed. ESLint retained two warnings in the unchanged review file and no errors. All three static portfolio entrances passed the structural review, the portrait bytes match the public source, and the complete canonical journal HTML occurs verbatim in the export. Detailed results and the new-source limitation are in [Verification](verification.md) and [the structured record](evidence/portfolio-composition-2026-12-02.json).

Cloudflare requested 51 missing assets in three groups of seventeen. The existing helper validated and uploaded those frozen assets, then the metadata-only Worker version was created at `2026-12-01T17:47:17.447062Z`. The release retained the existing compatibility date, empty bindings, standard usage model, force-trailing-slash handling, static 404, base path `/` and assets-only service. A fresh guard matched deployment `e680d08c-2e7b-48de-80ef-5ea9bd4f553f` immediately before activation. The independent follow-up read confirmed the new version at 100% and its source annotation matched the commit above. Upload session and completion credential files were removed.

No Browser verification or screenshots were performed after the user's prohibition, and the known previously blocked ordinary HTTP surface was not rerun. These API and static-export checks establish publication and activation; they do not establish live visual or interaction acceptance. The exact requested `/third-portfolio/pres` href is present, but that destination has not been implemented. This receipt and its evidence are outside the rendered journal; their publication leaves the frozen application and complete Part XV at the source above.

## Previous accepted release — Glass Tiles with Figma icons

- Production section: https://iristheme.rhee.life/third-portfolio/en/#glass-tiles
- Complete journal: https://iristheme.rhee.life/development/#glass-tiles-and-figma-icons
- Worker: `iris-theme`.
- Frozen application and journal source: [eb4b9b3e17ddc4e5dc1bb292f55dea66e728c7cc](https://github.com/hslcrb/iris-theme/commit/eb4b9b3e17ddc4e5dc1bb292f55dea66e728c7cc).
- Source tree: `d62e9594de784e3171bef6f1816f97e3ea5fc681`, matching the verified local index.
- Worker version: `c007dcef-ba0c-4317-9fef-7efd98d54ab0`.
- Deployment: `e680d08c-2e7b-48de-80ef-5ea9bd4f553f`, confirmed at 100% traffic.
- Released: 2 December 2026, 02:13:13 Asia/Seoul (`2026-12-01T17:13:13.664947Z`).
- Frozen export: 225 paths, 24,437,370 bytes; fifteen routes.

The supplied violet Glass Tiles wall now follows the diagonal reviews. Its vertex and fragment shaders remain byte-for-byte identical to the supplied code. Each actual shader tile carries the same official Figma SVG, with the overlay aligned to the bottom-origin grid and the drawing buffer's rounded dimensions. The original demonstration copy, three palette options and full-viewport layout remain. The final wrapper also restores arrival at the new fragment after the preceding review measures its scroll length, while native scrolling intent cancels that restoration.

The initial implementation `e4998a1bf2e69e64bf51be3e3cf2031379e77c6b` was inspected in production before the illustrated account and fragment correction were frozen. The final seven-file source change contains the corrected demo, complete Part XIV, structured candidate evidence and four original candidate captures. Created GitHub trees and image blobs matched their local digests, and main advanced using the observed expected parent without force. No GitHub Actions workflow was used.

The final manifest requested 53 missing assets in groups of eighteen, eighteen and seventeen. The existing upload helper completed those groups; the metadata-only version retained the established compatibility date, empty bindings, trailing-slash HTML handling, static 404 and base path. A fresh guard matched candidate deployment `c98e9e80-73d1-46cd-b6db-a41bb4c2e83f` before final activation. The resulting version was created at `2026-12-01T17:13:12.491752Z`, and the deployment read confirmed it at 100% traffic. Temporary session and completion credentials were removed.

Final production Chrome verification established direct Korean-fragment arrival at the wall, a visible bottom caption, mobile English language-switch continuity, and free manual scrolling away without a snap back. Both desktop and mobile reported the WebGL renderer and the intended eight/four columns. The full live journal's 424,815 normalized article-text characters exactly matched the local export; all four new figures decoded. The [verification receipt](verification.md) and [structured evidence](evidence/glass-tiles-2026-12-02.json) preserve actual dimensions, candidate/final identities and limits.

The prior task's blocked non-browser HTTP surface was not rerun or represented as fresh byte verification. This release's live evidence comes from the production browser, exact journal-text comparison and confirmed Cloudflare version. The final receipts and three additional original captures are outside the rendered canonical journal; publishing them leaves the accepted application export at the fixed source above and does not require another deployment.

## Previous accepted release — immediate dots and the supplied diagonal review

- Production: https://iristheme.rhee.life/third-portfolio/en/
- Complete journal: https://iristheme.rhee.life/development/#stationary-dots-and-supplied-review-drift
- Worker: `iris-theme`
- Application and journal source: [afd55364f732ae7e7a05f4ef977de997da0f4068](https://github.com/hslcrb/iris-theme/commit/afd55364f732ae7e7a05f4ef977de997da0f4068).
- Source tree: `35ddee48180d891e58bdfd3c25c3a810ca7c4fb9`, identical to the verified local Git index.
- Worker version: `e401cba6-986e-4351-8621-597ea2ed5bb7`.
- Deployment: `ebe64e0c-c3a8-4c32-a0b5-3a130d4b20de`, confirmed at 100% traffic.
- Released: 1 December 2026, 23:49:21 Asia/Seoul (`2026-12-01T14:49:21.716405Z`).
- Frozen static export: 220 paths, 23,949,949 bytes; 15 routes exported successfully.

This release opens the Third Portfolio directly on the restored colored dots and retains its current HTML identity and role sequence. The ASCII opening and the previous lower main-page composition are removed from the active page. The supplied diagonal review component and its demonstration wrapper appear once directly below the retained landing. The original contact calculation is extracted from `0c40a472a7bfb303fddf92dca9b4a526cc47b234`; its ambient clock is fixed so that the dots stay still until pointer contact. The original supplied component remains unchanged. A scoped stylesheet supplies its utility rules, and the portfolio header scrolls normally on viewports no more than 500 pixels tall so it cannot obscure the reference card stage.

The source publication preserves the newer production ancestry through `294e27b4a76285245831c358bfd221902b638d3b`. The first implementation was published as `d0961d3e60d92eb3abd8e70e84a1265264cf346f` and inspected in a source-bound production candidate. The final source adds the observed landscape correction and the complete illustrated Part XIII. Both GitHub trees matched the reviewed local trees; main was updated with the observed expected parent and without force. No GitHub Actions workflow was introduced or invoked.

The final asset session uploaded the frozen export through the existing direct-assets helper. A metadata-only Worker version retained the established compatibility date, empty bindings, trailing-slash handling and static 404 behavior. A fresh deployment guard found the expected candidate before activation, and a subsequent independent read confirmed the final version at 100% traffic. Temporary completion credentials were removed. The exact version creation time was `2026-12-01T14:49:20.729906Z`.

Actual production Chrome inspection confirmed the corrected 900-by-400 layout: the header had relative positioning and scrolled above the stage, while the first card, complete quote and byline remained visible. At 1536 by 742, the header retained its ordinary sticky position and the hero entered the live state immediately. Two separated idle captures had identical pixels in the inspected dot region; contact changed 50,551 pixels, and a separately settled departure capture exactly matched the baseline again. The final inspected console contained no warnings or errors.

The live Development Journal contained all 409,447 normalized article-text characters, exactly matching the complete local export. It exposed 191 headings and loaded all seven new figures after native scrolling. Its canonical source preserves the prior journal exactly apart from the new Part XIII and its contents entry: 89 inserted lines and no removed or modified lines. The [verification receipt](verification.md), [structured evidence](evidence/stationary-dots-review-drift-2026-12-01.json), and [final landscape capture](evidence/stationary-dots/reviews-landscape-final.jpg) record the measurements and limits.

A separate bounded non-browser HTTP probe requested 25 ordinary production paths. Every request returned 403 with the same 17-byte `error code: 1010` response; this probe established no public byte matches. No retry, alternative user agent, cache bypass or access-control change was used. Successful browser rendering and full journal-text comparison, together with the confirmed Cloudflare version, are the live acceptance evidence. The export's 220-path count is not a count of passing HTTP requests.

These final receipts, machine-readable observations and six original final browser captures are repository evidence outside the rendered canonical journal. Their publication does not alter the verified export and does not require another deployment. The deployed application source remains the fixed `afd55364f732ae7e7a05f4ef977de997da0f4068` commit even when main advances to the receipt commit.

## Historical stopped candidate — Suwon interaction work stopped before acceptance

- Production: https://iristheme.rhee.life/third-portfolio/en/
- Worker: `iris-theme`
- Version: `9c751047-118a-45db-9522-cbdc23de782d`
- Deployment: `df7af037-27dc-43d4-b73f-f213c7830328` (created with 100% traffic)
- Version created: 1 December 2026, 15:26:03 Asia/Seoul (`2026-12-01T06:26:03.835668Z`).
- Source checkpoint: [feat/suwon-narrative-interactions](https://github.com/hslcrb/iris-theme/tree/feat/suwon-narrative-interactions); initial published application commit `0e37a735a8152d643ea2f61d083ac1192dbc5f1e`.
- Review status: **draft; sustained headline visibility remains unresolved; main is not merged**.

This is the last candidate deployed before the owner requested a stop. It includes the Suwon sequence, living dots, 2800ms roles, measured canvas scheduling and canvas-owned decorative headline. Initial and first-pointer captures retained the title, but a later repeated-pointer capture lost it. Source checks are not a substitute for this failed visual acceptance.

The temporary public diagnostic page was removed in version `5c5b5600-1afe-400c-b406-0e61ba62cf7a`, deployment `b677418b-5af4-4d75-a250-75f6720a5c65`, before the final two candidates. All subsequent manifests exclude it. The later complete-frame buffer experiment failed the TypeScript build, was not deployed, and was reverted during stop cleanup. No further deployment was performed after the stop request. The final journal closing entry and these status receipts are preserved in the feature branch; the live reader has not been rebuilt with that final closing entry.


## Previous accepted release — complete illustrated development journal

- Production: https://iristheme.rhee.life/development/#ai-native-hero-complete-account
- Worker: `iris-theme`
- Deployment: `31317de2-bc6f-499b-a2df-2ba4e4ca6499`
- Worker version: `b8caeead-39ac-411e-b1a7-d76333575e61` (100% traffic)
- Released: 1 December 2026, 12:28:21 Asia/Seoul (`2026-12-01T03:28:21.310734Z`)
- Source: [cf982886df1abab242355d5a99f7931033052ebd](https://github.com/hslcrb/iris-theme/commit/cf982886df1abab242355d5a99f7931033052ebd), recorded at 12:27:14 Asia/Seoul.
- Source tree: `f0d7470fb8dc17f6c97514230d78674b008ed9c0`, identical to the verified local Git index.
- Frozen static export: 124 files, 10,652,769 bytes.

This documentation release adds Part VIII to the shared canonical journal and publishes the same complete text in the Development Journal. The new chapter contains 9,644 whitespace-delimited words across 31 detailed procedure sections. It follows the original brief, repository scope, parallel ownership, animation and renderer mechanics, image generation and preparation, integration corrections, preview failures, actual browser checks, source publication, and the earlier hero deployment. The preceding dated prose and commit ledger are byte-preserved. The full canonical Markdown now contains 25,116 words.

Ten figures accompany the new account: eight actual browser captures, the paired reference comparison, and a labeled montage of six corrected offline renderer studies. The comparison is copied unchanged into the reader's canonical image directory; the montage is explicitly identified as offline evidence. The complete article contains 15 image elements using 12 unique files because Part VII already included three of the captures. The README provides a direct reading path, fixed implementation and receipt commits, visual QA, and the structured historical evidence inventory.

The reviewed five-file source change totaled 1,909,851 bytes. The existing comparison blob was reused at its new canonical path; the new montage blob matched its local Git digest. GitHub's created tree matched `git write-tree`, and the `main` update used the observed `1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2` parent with `force: false`. The local branch was aligned to the actual published commit after fetching it. No application components, route behavior, dependencies, or GitHub Actions workflow changed.

The asset manifest described all 124 exported paths. Cloudflare requested 34 missing assets in buckets of 12, 11, and 11; upload responses were 202, 202, and 201. The assets-only Worker version was created at `2026-12-01T03:28:16.644377Z`, with the source commit annotation above and the existing compatibility date, trailing-slash handling, and 404 behavior. A subsequent deployment read confirmed 100% traffic on the stated version. Temporary upload and completion credential files were removed.

In the connected production Chrome session, all 170,636 normalized article-text characters matched the text of the complete canonical rendering. The reader exposed 88 headings and 78 indexed tasks, with date-group counts of 6, 33, and 39. Native date/task navigation opened and focused the new chapter. All 15 image elements decoded with their expected natural dimensions after native navigation and scrolling. No horizontal overflow or unresolved fragment destination was found. The recorded console errors came from the browser extension's `pickerOverlay` declaration; no site-origin warning/error was recorded. This is not described as an empty console.

The observed outcome, fresh build checks, image metadata, and browser limits are retained in [Verification](verification.md) and the [documentation release evidence record](evidence/development-journal-release-2026-12-01.json). An [actual reader capture](evidence/development-journal-2026-12-01.jpg) shows the published task index and renderer-study montage. These post-release receipts and their evidence are repository records outside the rendered canonical journal, so publishing them does not require another website build. The earlier unsuccessful bulk HTTP probe was not repeated or recast as a passing result.

## Previous release — English AI-native hero

- Production: https://iristheme.rhee.life/third-portfolio/en/
- Worker: `iris-theme`
- Deployment: `ef7daf0a-d466-4300-933c-d88c69ef62c5`
- Worker version: `66ebd166-5bd7-4edd-b679-d8bcd11886ae` (100% traffic)
- Released: 1 December 2026, 11:58:15 Asia/Seoul (`2026-12-01T02:58:15.866571Z`)
- Application source: [0c40a47](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234)
- Source tree: `6363f02108fb708db83673d6fd351f93326c0e25`, identical to the verified local Git index.
- Frozen static export: 122 files, 8,504,041 bytes.

This release replaces the Third Portfolio's localized player/gallery composition with the requested English-only hero. A character-built city connects its blue AI infrastructure, contracts, and reveals a full-bleed colored-dot field. HTML introductory text and four illustrated role cycles remain separate from the decorative canvas. The neutral and legacy Korean route render the same English experience with the English canonical URL. The main portal, presentation, transcript, and complete development reader remain in the export.

The final source includes the complete new journal chapter, visual evidence, generated transparent clay assets and their provenance, the motion tests, and [design QA](../design-qa.md). The canonical journal's exact rendered HTML was found in the frozen export; all five referenced evidence images exist there. The temporary responsive-verification helper was absent from that export and returned the site's 404 screen in the final browser check.

The Cloudflare API confirmed this version at 100% traffic with the application commit annotation above. The final public hero rendered in connected Chrome with its decoded Developer icon, a running timeline, no horizontal overflow, and no recorded site console warnings/errors. The live reader contained Part VII, its completed Release verification account, and 56 headings. Scrolling to the evidence caused all three new images to decode at their expected natural dimensions. Detailed desktop/mobile checks and image comparison were performed against the candidate with the same hero implementation; their evidence and limits are in [Verification](verification.md).

A separate non-browser HTTP refetch could not establish a byte-for-byte public-origin match: most requests returned HTTP 403 with `error code: 1010`; `robots.txt` returned content different from the static file. These responses are recorded as an unsuccessful automated verification path, not as 122 passing checks. The browser-rendered outcome and Cloudflare deployment status are the production evidence for this release. No access-control settings were changed to bypass the response. No GitHub Actions workflow was added or used.

## Previous release — Third Portfolio and journal index

- Production: https://iristheme.rhee.life
- Worker: `iris-theme`
- Deployment: `131bce3b-d89a-4ee4-a6ae-68dfbefe82bb`
- Worker version: `2ef8640d-1916-42a9-85b3-f6768d42fc3e` (100% traffic)
- Released: December 1, 2026, approximately 10:58 KST
- Application source: [f5e9245](https://github.com/hslcrb/iris-theme/commit/f5e92458b019bf85e0d7ecbb9beba83260909df8)
- Verified static export: 109 paths.

This release adds the localized Third Portfolio routes, the interactive ASCII sequence, the existing Hetras art in an inspectable gallery, and date/task navigation for the full development journal. The root portal and the existing presentation routes remain in the same Next.js static export.

The first public sample showed a mix of previous and new HTML or a 404 on a new path during rollout. After the report of missing styling, exactly 13 IRIS URLs were purged; no zone-wide purge was performed. A subsequent clean check of the original public URLs returned HTTP 200 and byte-for-byte matches for 30 expected paths, including all six stylesheet URLs, the tested JS bundles, the Korean font and the two journal images. The stylesheets returned `text/css`. The Workers preview hostname was not verified from this environment.

## Previous release — full development journal

- Production: https://iristheme.rhee.life
- Workers preview: https://iris-theme.dlghtp581.workers.dev
- Worker: `iris-theme`
- Deployment ID: `ac0e6538-ec64-4d13-aaf3-7151544bfb58`
- Worker version: `aedbdb2b-898b-4404-99c4-999d67dcc946` (100% traffic)
- Released: November 30, 2026, 12:12:55 Asia/Seoul (`2026-11-30T03:12:55.270256Z`)
- Application source: [3fe0a70](https://github.com/hslcrb/iris-theme/commit/3fe0a70b18242d76ac0ada93ad12bf74f85b82fe)

The release publishes the expanded development journal, including “Making the
journal and publication part of every task,” alongside the mandatory repository
workflow in `AGENTS.md`. The canonical journal now contains 13,482 words and
continues to render in full at `/development/`. Application behavior is unchanged.
The reader retains both evidence images, working contents links, automatic
appearance and persistent Deep mode. The three-minute presentation at
`/portfolio-shows/` and its reading edition at `/portfolio-shows/transcript/`
remain available.
The export normalizes four Windows-generated nested RSC segment filenames
for client navigation.

This release follows the browser's light or dark appearance automatically,
including changes while the page is open. Automatic dark mode preserves the
alternating, inverted section treatment. The hidden `Alt+DEEP` shortcut or five
touch taps on the iris wordmark toggle the same persistent secondary deep
mode with dark section, panel, and dialog backgrounds. Text
selection and animated text wipes retain their contrasting inversion in deep
mode. The deep preference now survives reloads and is restored before hydration;
using either trigger again clears the override and returns to automatic appearance.
Thin custom scrollbars apply throughout the page and scrollable panels. There is
no visible theme control.

Five logo taps toggle deep mode in place without changing the scroll
position or URL. A single touch tap waits 300 ms before normal logo navigation;
two to four taps neither navigate nor change the theme. The initial second tap
briefly pulses the wordmark to acknowledge the gesture. A new touch or an
interrupted gesture cancels pending navigation. Mouse and keyboard activation
remain immediate.
The first two taps must be within 300 ms; after that initial double tap, each
continuation tap may arrive within 700 ms. Delayed compatibility clicks generated
after touch retain a separate 1,000 ms guard, preventing a completed gesture from
navigating afterward.

The release used the authenticated Cloudflare connector and the direct
assets upload API. It contains 93 files (5,814,910 bytes). Both HTTPS origins
returned 200 with matching build hashes for the landing page, journal,
presentation, transcript, and five page payloads (four corrected nested payloads
plus the root payload). All 58 checked JavaScript, CSS, image and font assets
on each origin matched the frozen export, including both journal PNGs.
An unknown route returned 404 on both origins.
The new journal heading was confirmed in the live HTML on both origins.
Temporary upload and completion token files were removed after deployment.

The public source repository is https://github.com/hslcrb/iris-theme.

## Previous reader release

The initial on-site journal release used source
[f2a199d](https://github.com/hslcrb/iris-theme/commit/f2a199de71bd0991e0c086f00a8e34fdfffe9e50),
deployment `436d90ef-710a-4c68-ae87-543485dbccb0` and Worker version
`7565825e-a1a2-493e-8624-b1b5b824ff02`. It was published at
`2026-11-30T02:42:22.141581Z` with 93 files and 5,771,982 bytes. Its page,
payload and 58-asset checks passed on both origins. The 12,545-word source
fidelity and live theme/navigation checks remain recorded in
`docs/verification.md` as evidence for that earlier release.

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

The repository contains the application source, reproducible dependency lockfile,
and the complete supplied `lemonade-skills-main/` reference archive. The archive
is source documentation, not part of the deployed `out/` tree. Its original
notices and bytes are retained; see `docs/lemonade-provenance.md`. Dependencies,
build output, environment files, and the separate `.lemonade/` research directory
remain local and are excluded by `.gitignore`.

The manual commands above document the historical release method. For subsequent production releases, commit and push to main and use the required native Git build trigger. Until the dedicated token and trigger are configured, automatic deployment remains blocked; do not treat the push as a live release.

## Original component composition release — 2 December 2026

Native Workers Builds deployed main source 0c7457fdef7e2a5120fd81d6c08d89098a214ddd (tree c367a0496447f91fd4c02ed79beff2e12e39343f) through successful build 8041a3cb-4085-4a45-9944-81e8796176d4, Worker version 3369ec46-2f78-49e6-90af-c046ae0152a7 and deployment 2a506d43-1755-47c5-b3fa-1993c48b4c49, 100% traffic, 05:42:41 KST. The native trigger is operational; the historical blocker statement above is superseded. PRs #3, #4 and #5 are merged. The subsequent owner-requested caption simplification and journal closure use the same native main trigger; its separate build outcome must be verified, not inferred from the preceding success.

## Levitating Ecosystem native production release · 5 December 2026

- Production: [Levitating Ecosystem](https://iristheme.rhee.life/third-portfolio/levitating-ecosystem/)
- Source: [584417d](https://github.com/hslcrb/iris-theme/commit/584417d362b15ee9ea59fe4c11595273798a0a5d), tree `86006a18f7b64bb9a44a56769652d0bb7347bd53`, merged [PR #74](https://github.com/hslcrb/iris-theme/pull/74) with its 16 original commits retained.
- Native main trigger: `6954d2e4-f3a7-42af-bdb0-f0d84e5625bc`, build `216a8023-f756-4bf4-8a54-6248face00c1` stopped successfully at 22:37:04.559 KST (2026-12-05T13:37:04.559Z).
- Deployment: `02b8f66c-a1ac-4195-90a9-f2ab71e37e27`; Worker version `ef3d6faf-96bd-4152-a134-dcf6cef79b84`, independently read back at 100% traffic.
- Native build: 132/132 Node tests, zero lint errors (two existing warnings), compilation and TypeScript complete, 43/43 static pages, all three journal exports, 502 record announcements per reader, one global notice on 42 Next pages and the pinned 98-document catalogue verified. The complete checkout reported 581 revisions and 71 distinct text assets.

The build log confirmed the native upload of 171 changed assets and successful deployment. A separate HTTP GET from the authorized remote PC returned 200 for the new HTML (both the headline and new announcement marker matched), 200 for the 19,723,600-byte GLB with content type model/gltf-binary, and the readiness manifest named Blender and ecosystem.glb. The downloaded binary's SHA-256 is `b830d0769973b7d75bbcf9abb28fe47d95e1422663d3584dfc603458a08c176d`, exactly matching the local source and exported asset. All three photographic CDN URLs returned HTTP 200 image/jpeg. The detailed production process and real Blender camera images are in the [canonical development journal](portfolio-development-log.md#levitating-ecosystem-blender-export-20261205); separate checks and Windows-only limitations are in [verification](verification.md). This is a source-pinned deployment receipt, not evidence of a live GPU or pixel-exact visual comparison. No manual deployment or GitHub Actions were used. The original private material and filename are not included.

## Ecosystem and complete Index integration recovery · 5 December 2026

- Production: [Levitating Ecosystem](https://iristheme.rhee.life/third-portfolio/levitating-ecosystem/) and [IRIS Index](https://iristheme.rhee.life/).
- Receipt-only main source 7de8afeda5017cabbe066a82aef35f0cff114345 passed native build 1000ee87-7a3b-44e8-8106-4d690a17c774 at 22:51:12.192 KST; deployment 0a8380d0-5a54-460d-9229-156ba9b246a6 served version a3e7c46c-2337-4d98-918c-f64f573e96ed at 100% traffic.
- The combined source 73cacca59b1757f4817f4e376162ad797ca3eeb3 failed native build a2778c60-4d5c-4272-881c-8d7a83b7251d at 22:54:48.103 KST on one obsolete navigation source-text assertion; no deployment superseded the preceding active version.
- Repaired source: [f92358a](https://github.com/hslcrb/iris-theme/commit/f92358a515e9443d0b9a523310a964c8961309ea), tree b4db96da8e1db236589818c93af5f23253c16652, merged [PR #77](https://github.com/hslcrb/iris-theme/pull/77). Native build bde4edbf-cb57-4eb4-a9a0-b5e6888033a8 completed successfully at 23:18:10.269 KST (2026-12-05T14:18:10.269Z).
- Deployment 7d06d4b6-1244-47d3-8202-836b269ecc4b; version 5bb976e7-4ff8-47d5-af24-d79c538dd1e1, independently observed serving 100% traffic.
- All 132 Node tests, strict TypeScript, 43 static pages, complete journal exports, 505 record notices in each reader, one global announcement on 42 Next pages, 41 actual Index anchors and their exported destinations passed. The complete checkout produced 592 document revisions, 98 documents and 71 unique text assets. ESLint reported zero errors and two existing warnings.

A direct HTTP check after activation returned HTTP 200 on the homepage, ecosystem page, Korean journal and scene manifest. The root contained exactly 41 Index anchors including the ecosystem destination; the Korean journal contained the repair anchor. The downloaded Blender GLB returned HTTP 200, model/gltf-binary, 19,723,600 bytes, and the expected SHA-256 b830d0769973b7d75bbcf9abb28fe47d95e1422663d3584dfc603458a08c176d. The intermediate version's absent Index and repair entry were checked before activation and rechecked successfully afterwards. No change to native main integration, no manual upload and no GitHub Actions were required. See the [detailed development journal](portfolio-development-log.md#ecosystem-delivery-verification-20261205) and [verification record](verification.md). These observations pin the repaired application release; the later documentation publication has its own native build and readback.

## Automatic page directory native release · 6 December 2026

- Source: [15f7612](https://github.com/hslcrb/iris-theme/commit/15f7612aa746c9eeeef9910690a0c6639858c1bf), tree `c03063c9124620d5a6af9f3f59a8a6f8536ff816`, merged [PR #80](https://github.com/hslcrb/iris-theme/pull/80).
- Native main build `a453f8dd-c72a-4a44-85c2-db6ef079ee6b`, completed successfully at 2026-12-06 00:17:45.105 KST.
- Deployment `eafef493-2e86-4154-a393-a777cb6ddd9c`, Worker version `4c9abab6-a518-4e92-b373-e9edd3f34a03`, independently observed at 100% traffic.
- Public routes: [Index](https://iristheme.rhee.life/), [automatic route document](https://iristheme.rhee.life/docs/routes/) and [downloadable Markdown](https://iristheme.rhee.life/docs/route-inventory.md). The native export verified equality of 42 destinations in both views and the Markdown, not a separate HTTP test from a client device.
- All 136 Node tests passed; lint reported 0 errors and 2 warnings, TypeScript completed. All 44 static pages generated, 507 record notices in each journal edition, and 98 document catalogue paths were verified. No manual deploy or GitHub Actions.

This receipt pins the application release before the parallel UI Shows integration. See [development journal](portfolio-development-log.md#automatic-public-route-directory-20261206) and [verification](verification.md).

## Integrated automatic directory and UI Shows release · 6 December 2026

- Application source: [72c9558](https://github.com/hslcrb/iris-theme/commit/72c95584a6fda5c2f396b2d0186b204814170f99), tree `cc14fc41ece73f1c5b836b3d591e5bf02b80aacb`; [PR #81](https://github.com/hslcrb/iris-theme/pull/81) retained the original [PR #79](https://github.com/hslcrb/iris-theme/pull/79) and [PR #80](https://github.com/hslcrb/iris-theme/pull/80) histories. All three PRs were observed merged; no open PR remained at the readback.
- Native build `fb8f5615-ca63-4d5c-be76-618a47592d0d`, completed successfully 2026-12-06 00:27:38.934 KST. The deployment uploaded 182 changed assets, recovering from four automatically retried upload failures without a source change or manual deployment.
- Deployment `1a1e02c1-69ad-40e3-a1b8-ffb7348e6152`, Worker version `4980cdcf-14a3-4089-8217-a9c000472a47`, independently observed at 100% traffic. Both iristheme.rhee.life and ui.shows.rhee.life were present in the Worker domain API. Certificate pack `3913ff79-b00e-4436-a0dd-2455d91ba9f4` covering the dedicated UI Shows hostname was active.
- [Index](https://iristheme.rhee.life/), [automatic link directory](https://iristheme.rhee.life/docs/routes/), [Markdown](https://iristheme.rhee.life/docs/route-inventory.md), [UI Shows](https://iristheme.rhee.life/third-portfolio/ui-shows/), [Seoul Station TIDS](https://iristheme.rhee.life/third-portfolio/ui-shows/seoul-station-tids/), [secondary host](https://ui.shows.rhee.life/). These are the exported or configured URLs. Independent public HTTP reads were attempted, but the external retrieval tool could not access the addresses; no HTTP status, browser rendering, or successful dedicated-host request is claimed.
- Full native build passed 139 Node tests, TypeScript, 46 generated static pages, 509 journal record notices, and equality of 44 destinations in the rendered header, rendered document and generated Markdown. See [verification](verification.md) and the [integration journal](portfolio-development-log.md#route-directory-ui-shows-integration-20261206).

No owner PC, browser automation, manual upload or GitHub Actions was used for this integration. This receipt documents the exact application release above rather than recursively claiming deployment of its own documentation-only commit.

### Independent HTTPS readback after certificate activation

A subsequent ordinary HTTPS check from the authorized verification PC confirmed the integrated application and the dedicated UI Shows origin, without browser automation. Each of these five requests returned HTTP 200, with the final URL unchanged:

- https://iristheme.rhee.life/third-portfolio/ui-shows/ — UI Shows index.
- https://iristheme.rhee.life/third-portfolio/ui-shows/seoul-station-tids/ — Seoul Station exhibit; the response contains UI SHOWS 001.
- https://ui.shows.rhee.life/ — dedicated index, with the expected UI Shows title.
- https://ui.shows.rhee.life/seoul-station-tids/ — dedicated exhibit; the response contains UI SHOWS 001.
- https://ui.shows.rhee.life/development/ko/ — Korean journal with the ui-shows-seoul-tids-20261206 anchor.

The preceding receipt recorded the limits of its external retrieval tool, not a permanent site failure. This independent follow-up establishes successful HTTPS delivery of these five pages. The replacement certificate pack 3913ff79-b00e-4436-a0dd-2455d91ba9f4 was active, the hostname-scoped rewrite remained enabled, and native application build fb8f5615-ca63-4d5c-be76-618a47592d0d for 72c95584a6fda5c2f396b2d0186b204814170f99 completed successfully. Active deployment 1a1e02c1-69ad-40e3-a1b8-ffb7348e6152 served Worker version 4980cdcf-14a3-4089-8217-a9c000472a47 at 100% traffic. The receipt-only main commit 34f048f11b72fb6270f4694fd10b6142aa9d5f28 had a separately queued native build at the API read. No new application source was modified in this follow-up. Browser visual fidelity, responsive rendering and interactive behavior were not measured by these HTTP reads.

한국어 확인: 인증서 활성화 후 정식 목록과 서울역 작품, 전용 도메인 목록·작품·한국어 개발기 모두 HTTPS 200을 확인했다. 이전 외부 조회 도구의 접근 한계와 실제 서비스 상태를 구분한다. 기존 기록을 보존하고 이번 독립 확인 결과만 추가했으며, 브라우저 시각 검증을 했다고 주장하지 않는다.


## Motion Atlas native releases · 7 December 2026

[Motion Atlas](https://iristheme.rhee.life/third-portfolio/motion-atlas/) is part of the Third Portfolio static export. The all-path main trigger ran the locked Next.js build and published the export to the existing iris-theme Worker.

- [First exhibition release, PR 85](https://github.com/hslcrb/iris-theme/pull/85). Source [28a9481](https://github.com/hslcrb/iris-theme/commit/28a9481ea0faea16e07581512992adadbb4068b7). Native build `3b9e3eee-21cd-4dfe-805c-ffed754c123e` completed at `2026-12-07T02:39:53.615Z`. Deployment `125f5f18-e60f-4cda-8510-79c254f91f10` served Worker `77e33265-356f-4de0-9d26-101c0e9de47c` at 100%.
- [Optics and mobile framing, PR 87](https://github.com/hslcrb/iris-theme/pull/87). Source [0a159e9](https://github.com/hslcrb/iris-theme/commit/0a159e9b101c1f6605bdd7cd00a37cbb7de8ce5f). Native build `3c497034-ea01-4863-8eb5-6c27efcb7bad` completed at `2026-12-07T02:47:39.985Z`. Deployment `2e9200bf-b611-4a16-9814-8de0b085202b` served Worker `01470cd8-8796-4913-8a0b-d764c2d68763` at 100%.

The deployment percentage was read independently from the Worker deployment endpoint for each release. The active Worker ID matched its native build log. These identifiers pin the two exhibition releases. The subsequent receipt commit follows the same main trigger and has its own build. See the [verification record](verification.md#motion-atlas-production-verification--7-december-2026).


## Motion Atlas detailed journal publication · 7 December 2026

[PR 92](https://github.com/hslcrb/iris-theme/pull/92) publishes six complete bilingual entries with 25 dated sections covering all fourteen scenes, shared architecture, measured corrections and release evidence. The [Korean account](https://iristheme.rhee.life/development/ko/#motion-atlas-complete-account-20261207) and [English account](https://iristheme.rhee.life/development/en/#motion-atlas-complete-account-20261207) preserve the incoming Quasar narrative and release records.

| Release field | Observed value |
| --- | --- |
| Source | [98a5b19](https://github.com/hslcrb/iris-theme/commit/98a5b19fe444c7ccf5678bec632b98248b117183) |
| Reviewed tree | ccf6527c68b118a973fc455784d55bd72c8bd418 |
| Canonical journal SHA-256 | d1b63f9a4e1c8666b825fb510b91938725caa50cd8ed26b7367e73d163d37ec8 |
| Native main trigger | 6954d2e4-f3a7-42af-bdb0-f0d84e5625bc |
| Native build | f0e48be8-d915-4fdd-a0af-2ec1c4a6635a |
| Build outcome | success |
| Completed in Asia/Seoul | 2026-12-07T12:26:14.338000+09:00 |
| Worker and origin | iris-theme · https://iristheme.rhee.life |
| Active deployment at readback | 918f587f-49ab-4dbd-937e-7e6f1c24d964 |
| Logged and active Worker version | 1ead8372-634a-4038-9fff-dc211d66d67c |
| Traffic at readback | 100% |

The native log identifies the source above and the same Worker version as the independent active-deployment read. The locked build passed 146 tests, TypeScript, all 48 static pages and the journal, announcement, document and route export gates. All three live journal readers contained the exact complete compiled article from the reviewed export. The exhibition and route directory also returned HTTP 200. See the [verification receipt](verification.md#motion-atlas-detailed-journal-verification--7-december-2026).

This receipt identifies the observed journal publication. Its own later merge follows the same native main trigger and has a separate build identity.

한국어 확인. 상세 개발기 25개 항목을 포함한 원천과 네이티브 빌드, 활성 버전을 서로 대조했고 트래픽 100%를 확인했다. 한국어·영어·기본 열람기의 전체 기사 HTML이 검토한 내보내기와 일치했다. 이 식별자는 개발기 공개 배포에 해당하며 뒤따르는 영수증 커밋의 배포와 구분한다.


## Repository integration audit release · 7 December 2026

The interrupted audit was recovered from its existing branch and published through [PR 94](https://github.com/hslcrb/iris-theme/pull/94). The complete [audit](portfolio-development-log.md#repository-integration-audit-20261207), [historical correction](portfolio-development-log.md#historical-review-chronology-correction-20261207), and [continuation](portfolio-development-log.md#repository-integration-continuation-20261207) preserve the original article and ledger.

| Release field | Observed value |
| --- | --- |
| Source | [f50f2cf](https://github.com/hslcrb/iris-theme/commit/f50f2cfc5eeaa9ef86e047e130830b02d75eb134) |
| Reviewed and merged tree | 492c535579ec5bba4a26462ac46ba1a59ad24dc8 |
| Native main trigger | 6954d2e4-f3a7-42af-bdb0-f0d84e5625bc |
| Native build | 744e9983-586a-43ba-8a3f-b7a7c231d96b |
| Outcome | Success |
| Completed KST | 2026-12-07T12:50:15.528+09:00 |
| Deployment | 54a4b214-be4b-4c11-a716-a85c526c30b9 |
| Logged and active Worker version | 86c6be99-dce4-4bb1-b8fa-e19300418a30 |
| Traffic at readback | 100% |
| Origin | https://iristheme.rhee.life |

The native build ran the existing main trigger, npm ci and npm run build, and deployed out/ using the configured deploy command. The log confirms 146 passed Node tests, 48 static pages, 542 chapter/task notices in each reader, 47 Next pages with the global notice, and 183 uploaded changed assets. No new public HTTP check was performed. The later direct-main documentation continuation has its own native build; this receipt is not proof of that later deployment.

한국어 확인. PR 94의 병합 SHA와 네이티브 빌드, 로그에 나온 버전, 활성 배포 API의 트래픽 100%를 대조했다. 공개 URL의 별도 HTTP 검증은 하지 않았고 후속 기록 자체의 배포 결과는 구분한다.


## Motion Atlas personalization release · 11 December 2026

[PR 95](https://github.com/hslcrb/iris-theme/pull/95) was merged after the owner's explicit integration instruction. The existing native Git integration built the exact merge commit and deployed the static export. No manual deployment, alternate Worker, or GitHub Actions were used.

| Release field | Observed value |
| --- | --- |
| Source | [9adc252](https://github.com/hslcrb/iris-theme/commit/9adc2527fe779b8908717247e5d8f2d6b07ec2cf) |
| Merged task head | 73d9e14ea73eeeec511cc415ec722d3862ce29b5 |
| Native main trigger | 6954d2e4-f3a7-42af-bdb0-f0d84e5625bc |
| Native build | 9799bcea-555a-4592-85dd-d65e7467e3a7 |
| Outcome | Success |
| Completed KST | 2026-12-11T15:45:35.408+09:00 |
| Deployment | abd7af8a-5bc3-4b3d-8190-176003d8052f |
| Logged and active Worker version | 88582aea-ec89-4268-89ea-b2b197a8afb5 |
| Traffic at readback | 100% |
| Origin | https://iristheme.rhee.life |
| Exhibition | https://iristheme.rhee.life/third-portfolio/motion-atlas/ |

The native build log confirms 146 tests passed, 0 failed, successful TypeScript compilation, 48/48 static pages, and the full journal and export gates. Deployment uploaded 184 changed files and retained the configured custom domains. The active-deployment endpoint independently returned the same Worker version as the build log. Direct HTTP readback could not be verified in the current environment: the local curl attempt returned a DNS resolution error and the separate web retrieval tool reported the URL inaccessible. This does not establish a production outage or successful browser rendering. No new visual acceptance test is claimed. See [verification](verification.md#motion-atlas-personalization-verification--11-december-2026).

한국어 확인. 사용자가 명시적으로 병합을 승인한 뒤 PR 95를 main에 병합했다. 동일 커밋의 네이티브 빌드 성공 및 활성 Worker 버전의 트래픽 100%를 API와 빌드 로그로 확인했다. 직접 HTTP 조회는 실행 환경에서 실패했으므로 접속과 렌더링 성공을 별도로 단정하지 않는다. 이 영수증은 위 애플리케이션 릴리스를 기록하며 영수증 자체의 배포를 의미하지 않는다.


## Motion Atlas source restoration · 11 December 2026

The owner rejected the quality of PR 95 and requested the exact earlier application source as a new forward commit. [PR 97](https://github.com/hslcrb/iris-theme/pull/97) restores the source of ed7ff447651836591589ac258016f92e15e750fc without deleting the intervening history. The canonical journal preserves the rejected result and records the restoration reason and process.

| Release field | Observed value |
| --- | --- |
| Main source | [e40292c](https://github.com/hslcrb/iris-theme/commit/e40292c38473443893907b2b5295c889cf559158) |
| Restoration commit | 95d86a3e7cfcacbec2d5a63d013e7955d5d9f48c |
| Native build | 09c1dbd6-048a-44dc-b2b0-8e5fec958205 |
| Outcome | Success |
| Completed KST | 2026-12-11T15:56:57.575+09:00 |
| Deployment | a5a81348-d11b-4cf4-81b0-a502144f510d |
| Worker version | 83a80a87-9eef-49b8-a200-c35b88603621 |
| Traffic at readback | 100% |

The independent source comparison between the pre-personalization commit and the merged restoration reports exactly one differing file: docs/portfolio-development-log.md. The application source and assets are identical. Cloudflare native deployment succeeded; 183 changed assets were uploaded. An ordinary HTTP check from the execution environment failed with curl exit 6 (host resolution failed), so direct site response and browser behavior were not independently verified. This receipt records the restoration release, not the earlier rejected deployment.

한국어 확인. 사용자 품질 평가에 따라 작업 직전 코드의 Git 블롭을 그대로 가져온 새 커밋을 병합했다. 원래 코드와의 비교에서 정본 개발기만 달랐으며, 네이티브 빌드와 배포 성공 및 새 버전 트래픽 100%를 확인했다. 직접 접속은 DNS 조회 실패로 확인하지 못했다.


## Final receipt integration before verified-source reapplication · 11 December 2026

PR 96 was merged as [b2e0aea](https://github.com/hslcrb/iris-theme/commit/b2e0aea0b5ee8ab4998727dce634eec4660cd608). Native main build d32c8e60-a037-4e5e-9fdc-1baf8777278d succeeded at 2026-12-11T16:04:41.983+09:00. Deployment 5edec308-ac27-4c2c-884f-2558ee1379f8 served version 6a305fa1-59d5-4203-9e7b-b1122c7b62a7 at 100 percent at readback. The owner subsequently reported missing motion, so this deployment receipt does not establish restoration of the interaction.

한국어 확인. 남은 증빙 PR까지 main에 통합하고 해당 커밋의 네이티브 배포 성공 및 트래픽 100퍼센트를 확인했다. 이후 보고된 모션 문제와 기술적 배포 결과는 구분한다.
