# PR #53 integration handoff · Third Portfolio runtime performance

Date: 2026-12-05 (Asia/Seoul). Owner assigned integration to a separate coordinating agent. This document is an operational checklist, not a replacement for the canonical bilingual development journal.

## Identity and scope

- Repository: hslcrb/iris-theme
- PR: https://github.com/hslcrb/iris-theme/pull/53
- Isolated branch: `perf/third-portfolio-runtime-20261205`
- Original main base: `2af1caa63f2248c4cb1ccf10954e9bac8931e5c5`
- Status at handoff: open draft; no merge, no main write, no deployment by this task agent.
- Owner's invariant: improve speed only, preserve the design, visuals, interaction and animation timing. No reductions in image/3D quality and no deletion of content or other PR work.

## Changes to preserve

| Commit | Path | Semantics |
| --- | --- | --- |
| 5abf15c76690eaeef1c41cfdde205b4b7811fd93 | app/third-portfolio/seasons-scene.ts | Keep distance/frustum predicates, stable order, responsive budgets and culling cadence; allocate candidates only after eligibility checks and remember ordered visible indices to skip redundant instance writes. |
| 980f43124defcc2f5c79b9339424b24163518c77 | app/third-portfolio/ContributionSkyline.tsx | Cache Float64 depths and stable painter order by actual yaw coefficients; cache UTC localized month/weekday labels per scene. |
| b048b4213e5d3146b23de135e71f187f7f6619b3 | app/third-portfolio/archived-landing/ContributionSkyline.tsx | Apply the same optimization to the independently embedded archive copy; do not confuse it with the separate old portfolio route. |
| 8c7902f5aad22df4314c391e2bcedab28e414d4c | app/third-portfolio/layout.tsx | Preload the exact existing Pretendard GOV Variable WOFF2 URL with anonymous CORS, retain wrapper and CSS. |
| aed5a9d08f70c111bf69fb0aca69c82b9bc41c3d | docs/portfolio-development-log.md | Preserve bilingual implementation account and announcement anchor `third-portfolio-runtime-performance-20261205`. |
| d28f37e6de6fda2e8f0b246ee31e1b29fcc28a13 | scripts/test-third-portfolio-runtime-performance.mjs | Reproducible deterministic source-level regression checks with no third-party runtime dependency. |

The handoff and its subsequent journal commit also belong to this PR. Obtain the final head from the PR API rather than relying on a stale SHA in this file. No CSS, assets, shaders, resolution policy, section order, route links, packages or lockfiles are changed by PR #53. The announcement necessarily updates the existing global notice text according to repository policy.

## Evidence and limits

The first pass executed original and modified selection code in a JavaScript connector with mocked camera/frustum/mesh interfaces: 22 states across widths 640 and 1200 retained ordered visible instances and counts; matrix writes 252 to 140 and 396 to 220, respectively; upload requests 11 to 6 at both widths. Skyline order matched 14 frames and 30 Korean/English labels. These are deterministic operation counts, not GPU performance or browser speed measurements.

The new checked-in test script has five cases. The test bodies were executed on the actual fetched branch files using a connector JavaScript harness substituting file reads, assertions and the test runner; five passed. Cases cover both tree budgets and both tree kinds, multiple mesh parts, throttling, empty selection and recovery, stable skyline order and skipped duplicate depth evaluations, matching localized labels, and font URL/CORS correspondence. The standard Node command is `node --test scripts/test-third-portfolio-runtime-performance.mjs`; this exact local command has not been run against a full checkout here.

Local Node v22.16.0 and npm 10.9.2 were available, but `git ls-remote https://github.com/hslcrb/iris-theme.git refs/heads/main` returned `fatal: unable to access 'https://github.com/hslcrb/iris-theme.git/': Could not resolve host: github.com`. Full locked build, TypeScript, lint, browser timings/pixel comparison and production export are NOT verified for this PR. There is no measured LCP/FPS uplift. The font preload may compete with first-scene downloads; measure this before accepting it. Check restoration of WebGL context and re-entry as well as resize and reduced motion. The scene cache assumes immutable tree transforms, which the current implementation uses; invalidate if later changes mutate transforms or replace batches.

Existing `scripts/test-portfolio-editions.mjs` contains a source assertion that expects ShaderArrival immediately followed by SeasonsJourney, but the current baseline renders ShaderArrival inside FullpagePrelude. The file and PortfolioExperience.tsx are not changed by PR #53. Verify on the actual integration base; if the assertion fails, correct the assertion to recognize the intended existing prelude without removing that prelude. This is a source-inspection finding, not a recorded full test execution. CodeRabbit reported that automatic review is skipped for the draft; obtain a real review before integration.

## Safe integration procedure

1. Snapshot latest main and every relevant PR head, full paginated file lists, review findings, issue references and commit history. Do not infer that an earlier mergeable flag remains valid. The integration agent owns authorization checks and final order; this task agent has not performed integration.
2. At the last inspection, PR #51 (coastal gallery, head `0212cbe77f80d8a8f874e45f0aade2bf4d0a0b59`) and PR #52 (sonic studio, head `75e6d09456711c8e995ccda9739a0dc2cac85dc0`) overlap this PR only in `docs/portfolio-development-log.md`. This is a point-in-time observation, not a repository-wide conflict guarantee.
3. On an isolated integration branch, use three-way reconciliation based on the actual merge bases. Preserve all four implementation changes above unless a tested correction is necessary. Preserve any other agent's independent layout/routes, content, assets and interaction. If subsequent PRs change tree transforms, skyline inputs or the common layout, review cache lifetimes and the font hint with the new code; do not take an entire conflicting file from either side indiscriminately.
4. For the shared journal, retain the complete existing history, both language blocks, anchors, announcements, and single revision boundary/commit ledger. Insert each unique new entry in chronological order before the ledger. Never choose one full journal version and discard the other entries; never move the boundary or hand-edit compiled TSX/JSON. Run `npm run register:announcement` on the combined Markdown, then `npm run prepare:journal` and `npm run test:journal`. Verify each PR's anchors and announcements exactly once in the merged journal. The final revision must match the merged file, not one branch's hash.
5. On the locked checkout, verify the repository's environment requirements, run `npm ci`, the new Node regression test, `npm run test:hero`, `npm run test:portfolio`, `npm run test:presentation`, `npm run test:integrated-history`, `npm run typecheck`, `npm run lint` and `npm run build`. Record the exact outputs and any baseline failures; the new standalone regression test is intentionally not wired into package.json to avoid a shared-file conflict. Do not declare a full PASS if a test was skipped or failed.
6. Compare before/after on equivalent devices and conditions. Test both languages, all existing third-portfolio case studies, presentation routes, component demo routes, newly integrated routes, and embedded archive. Preserve geometry, fonts, animation timing, scroll/wheel/touch/key controls, theme/Deep behavior, reduced motion, pause/resume, WebGL context loss/restoration, resize, navigation, labels and hit testing. Check the font request is reused rather than downloaded twice. Compare cold/warm load and request waterfalls, LCP and frame timing. Browser automation must follow the owner's current permissions and AGENTS.md; if unavailable, record that limitation instead of inventing results.
7. Confirm every PR's intended diff and each journal entry survived integration; review final build outputs, static segment normalization and announcement export. Require owner authorization for any main update, use non-forced expected-head operations and leave all unresolved review findings explicit. Do not enable auto-merge or use GitHub Actions/manual deployment.
8. If integration is authorized, production must follow the existing Cloudflare Workers Builds native main integration. Verify actual source commit, build result, active deployment version, domain and asset behavior via authorized APIs, and record receipts per AGENTS.md. Until then, https://iristheme.rhee.life/third-portfolio/ko/ is the existing production URL, not proof of this branch's deployment.

## Acceptance

A mergeable GitHub state alone is not acceptance. The integrator must retain every intended change, reconcile all journal entries, obtain review, run actual checks and identify any unresolved limitations. If an acceptance gate fails, retain the isolated branch and evidence and resolve or report the blocker rather than silently dropping work.

한국어 요지: 이 문서는 병합 권한을 대신하지 않는다. PR #53의 성능 변경 네 파일, 독립 회귀 시험, 기존 및 후속 한영 개발기와 공지 앵커를 모두 보존한다. 다른 PR과 충돌하는 공통 개발기는 통합 원천을 다시 등록해야 한다. 실제 빌드와 브라우저 성능은 아직 미검증이며, Draft 자동 리뷰도 실행되지 않았다. 전담 통합 에이전트가 최신 상태와 모든 검증 결과를 직접 확인한다.
