# Sonic Studio · 통합 전담 에이전트 인수인계

> 대상 PR: [#52](https://github.com/hslcrb/iris-theme/pull/52) · 2026-12-05 (Asia/Seoul). 이 문서는 통합·검수 절차와 인수 조건을 위한 운영 체크리스트다. 완전한 한영 개발 서술의 정본은 [개발기](../portfolio-development-log.md#third-portfolio-sonic-studio-20261205)이다. 비공개 레퍼런스의 파일명, 프레임, 음원, 원본은 공개하지 않는다.

## 1. 인계 범위 및 권한

- 저장소: hslcrb/iris-theme만. 작업 브랜치: `feat/third-portfolio-sonic-studio-20261205`. 대상: main.
- 제품 경로: `/third-portfolio/sonic-studio/` (운영 도메인: https://iristheme.rhee.life). 기존 제3 포트폴리오 랜딩 교체가 아니라 독립 하위 경로다. 병합 전에는 운영 URL의 존재를 주장하지 않는다.
- 소유자가 요청한 3D 헤드폰 실물 모델은 향후 에셋으로 교체할 예정이다. 현재는 의도적으로 노란 단일 Three.js 직육면체를 사용한다. 헤드폰 형상을 재구성하거나 비공개 원본을 추가하지 않는다.
- 이 작업자는 #52만 갱신한다. 통합 권한을 별도 전담 에이전트에 맡긴다는 소유자의 이번 지시에 따라 main, #51, #53 및 다른 브랜치에는 쓰지 않는다. 자동 병합, 강제 푸시, 운영 수동 배포를 하지 않는다. 인수자는 소유자에게서 받은 통합 권한과 현재 AGENTS.md를 기준으로 집행한다.

## 2. 실제 계보 및 기준점

| 역할 | SHA |
|---|---|
| 최초 조사 및 분기 기준 main | `44dafabe9afe83def5c00cd060af4329e3861e3e` |
| 3D 스테이지·모션 함수 | `9128bb48b9f5ca0013eae79879492796a13ec17d` |
| 독립 페이지·콘텐츠·스타일 | `825ca6f126d72389112024b2470f05acff380e9c` |
| 레이아웃 측정·컨텍스트 복구 보정 | `f9ebf470e0e4bb19041104dbecdb71ee1da85fd7` |
| 최초 한영 개발기·공지 | `108c7cb13d82fbb71e5581b3723dfa67733dd743` |
| P09 검토 반영 후 확인한 main | `2af1caa63f2248c4cb1ccf10954e9bac8931e5c5` |
| 위 main을 두 번째 부모로 갖는 기존 조정 커밋 | `75e6d09456711c8e995ccda9739a0dc2cac85dc0` |

기준점은 인계 문서 작성 전 실제 조회 결과다. 이 문서와 후속 개발기 보완은 그 이후의 #52 커밋이다. 최종 검수 시에는 GitHub API의 PR head.sha와 branch ref를 재조회하고 그 값을 고정한다. 이 문서 안에 자신의 최종 커밋 SHA를 넣어 자기참조를 만들지 않는다.

## 3. 기능 파일 계약과 보존 목록

아래 여덟 Git blob SHA-1은 75e6d09의 실제 소스 식별자다. 기능 변경 없이 통합할 경우 모두 일치해야 한다. 의도적인 후속 개선이 필요하면 파일별 diff와 사유를 남긴다.

| 파일 (app/third-portfolio/sonic-studio/) | 역할 | Git blob SHA-1 |
|---|---|---|
| page.tsx | 독립 정적 경로 및 metadata | ea582902a63c9fc5b09903fc39a6fb966a01674f |
| StudioExperience.tsx | 히어로부터 연락처까지 React 구조, 스크롤 갱신 | 7d70bf5b83ced490c9ac97ba95c97596dc01ca88 |
| PlaceholderStage.tsx | 교체형 Three.js 그룹 및 렌더러 수명주기 | be3d3645ad9560e6dd41eb9198b0a5d38868eb77 |
| stage-motion.mjs | clamp, 포인터 정규화, 감쇠, 등장 진행률 | 822b3f81e1d0c81af4bb7c4daf32a0de840719b4 |
| stage-motion.d.mts | TypeScript 선언 | 5ed9b957922e3fc19334dc4b95571d62079d1b39 |
| stage-motion.test.mjs | Node 단위 테스트 세 건 | ccb8ec01096586d294512d5db14c291633e8bf41 |
| studio-content.ts | 갤러리 8개, 서비스 5개, 프로젝트 3개와 이미지 경로 | 934e0d6a8d84d010d42fd2ed6829374975590996 |
| studio.module.css | 지역 스타일, 반응형, 등장·카드 효과 | ee2875bcbfea78866c31aeec1cb5211b5b990b2e |

추가 보존 대상은 `docs/images/development/sonic-studio-interaction-20261205.svg` (blob 9bb1522899f63289224d9728469c3f269dc7352d), 정본 개발기의 고유 앵커 `third-portfolio-sonic-studio-20261205`, 이 인수인계 체크리스트다. 정본 개발기는 통합 시 타 작업자의 내용까지 합쳐야 하므로 전체 blob 해시가 동일할 필요가 없다. 원본 개발기의 기존 문단과 한영 쌍, 공지 및 이 작업 앵커는 보존되어야 한다.

### 기능 계약

- 히어로: 기존 공용 announcement 높이 변수를 고려하며, 네 개 메뉴와 하단 소개·연락 CTA, 큰 타이포그래피, 임시 박스가 있다. 단일 BoxGeometry(2.45, 2.8, 1.1)와 PerspectiveCamera(34도)를 보존한다.
- 포인터: 히어로 좌표를 [-1, 1]로 제한하고 감쇠 적용, pointerleave에서 중앙으로 되돌아오도록 한다. 터치에는 포인터 모션을 강제하지 않는다. 컨텍스트 손실 시 CSS 박스 대체 표시, 복구·언마운트·리사이즈·가시성 변경을 검수한다.
- 갤러리: 2행 × 4개 카드, 반대 방향 이동. 이미지와 #project-1~3 링크가 작동해야 한다. 작은 화면의 수평 스크롤과 키보드 접근을 확인한다.
- About/Services: 94%~67% 뷰포트 위치로 opacity/translateY/blur를 구동하며, 5개 번호 항목의 내용이 누락되지 않아야 한다.
- Projects: 3개 카드 각각 3장 이미지, 데스크톱 sticky 쌓임과 모바일 일반 흐름. 카드 높이·부모 overflow·공지 높이 때문에 콘텐츠가 가려지는지 검사한다. footer 링크 및 back to top 확인.
- 강제 스타일 테마가 아닌 지역적인 어두운 금색/흰색 연구 디자인이다. 전역 자동 테마 및 Deep mode, Pretendard GOV 글꼴 범위, 공지는 변경하지 않는다. 다른 PR의 공용 레이아웃 변경과 조합해 확인한다.

## 4. 동시 작업 충돌 경계 (조회 시점 스냅샷)

| PR | 확인한 head | 직접 겹침 |
|---|---|---|
| [#51 Coastal Gallery](https://github.com/hslcrb/iris-theme/pull/51) | 0212cbe77f80d8a8f874e45f0aade2bf4d0a0b59 | docs/portfolio-development-log.md만 |
| [#53 Runtime performance](https://github.com/hslcrb/iris-theme/pull/53) | aed5a9d08f70c111bf69fb0aca69c82b9bc41c3d | docs/portfolio-development-log.md만 |

#53은 `app/third-portfolio/layout.tsx`에 기존 GOV 폰트 preload를 추가하며 `third-portfolio-font-scope` wrapper를 유지한다. 파일 경로는 겹치지 않지만 하위 페이지의 공통 레이아웃이므로 #52 결합 후 폰트 요청, 공지, body 및 스크롤 동작을 실제 검증한다. #51의 독립 route와 #52의 독립 route를 모두 유지한다. 이 표는 모든 저장소 PR과 이슈를 전수 검토했다는 뜻이 아니다. 전체 조사와 최종 병합 순서는 인수자가 최신 상태에서 결정한다.

### 정본 개발기 무손실 조정 절차

1. 현재 main의 정본, 각 PR의 merge base 및 head의 정본을 정확한 SHA로 읽는다. 브랜치별 추가/수정 앵커와 공지, 한영 블록, 이미지 및 링크를 인벤토리화한다. 기존 P09 수정 문단도 포함한다.
2. 최신 main을 기준으로 삼아 공통 파일 전체를 어느 PR의 버전으로 덮어쓰지 않는다. 동일 앵커 수정은 3-way 비교로 조정하며, 신규 앵커는 commit/PR 순서와 사용자 지시를 확인해 `## Recorded commit sequence` 바로 앞의 관리 구간에 완전한 한영 쌍으로 넣는다.
3. 관찰된 #51 고유 앵커는 `third-portfolio-coastal-gallery-20261205`, `coastal-gallery-api-delivery-and-pr-reconciliation`이고 #53 고유 앵커는 `third-portfolio-runtime-performance-20261205`이다. #52는 `third-portfolio-sonic-studio-20261205` 하나다. 최신 PR head에 추가 앵커가 생겼을 수 있으므로 재조회 필수.
4. #51과 #52 모두 Part XLV를 사용한다. 제목 번호 충돌은 내용 삭제나 한영 불일치 없이 조정하고, 고유 앵커는 유지한다. 번호 변경이 기존 링크·자동 사이드바·제목 파생 ID에 영향을 주는지 검사한다. #53은 별도 제목 구조를 사용하므로 임의로 파트 형식에 맞추지 않는다.
5. 관리 구간의 공지 메타데이터, 언어 마커, 앵커의 유일성, 제목/문단/이미지/근거 링크 대응을 확인한다. 정본과 이미지들을 함께 보존한다. 기존 생성물이나 번역 카탈로그를 직접 고치지 않는다.
6. `npm run register:announcement`로 합쳐진 정본을 봉인한다. 공식 로컬 명령이 불가능한 API 환경에서는 `lib/journal-announcements.mjs`의 동일한 Git blob SHA-1 알고리즘으로 계산하되 실제 명령 실행을 주장하지 않는다. revision 줄을 PENDING으로 정규화한 UTF-8 바이트 전체의 Git blob SHA-1이 revision 값이다. 한 파일만 조정하더라도 combined source에서 다시 계산해야 한다.
7. 누락 검사를 위해 병합 후보의 각 앵커 본문과 원 PR별 diff, 이미지 경로, 변경 파일 목록을 대조한다. 단순히 mergeable=true인 것으로 내용 보존을 입증하지 않는다. 예상 SHA와 non-force ref를 사용하고, 검사한 통합 후보가 바뀌면 재검사한다.

## 5. 검증 증거와 미실행 게이트

이전 구현/재검증에서 실제 보고한 증거: 인접 프레임 차이 209개 계산 및 시각 표본 42개 검사; 로컬 모션 테스트 3/3 PASS와 해당 두 Git blob의 일치; CSS 참조 33/33; 정적 앵커 목적지 5/5; 단일 BoxGeometry 1개; 이미지 경로 10/10이 최신 main 트리에 존재. SVG는 소스 기반 도식이지 브라우저 캡처가 아니다. 이전 정본 공지 봉인 두 개를 GitHub blob API로 재계산하여 일치함을 확인하고, 결합 정본의 관리 엔트리 10개 구조를 검사했다.

원격 GitHub API 읽기·Git blob/tree/commit 작성·예상 SHA 기반 ref 갱신·PR 생성/수정이 성공했다. 로컬 `git ls-remote`는 exit 128, Could not resolve host: github.com으로 실패했다. 이 제약은 API 작업 실패와 구별한다. 브라우저 자동화, 전체 Next 빌드, 전체 타입 검사·lint, 실제 렌더링 비교, WebGL/모바일 실기기 검증, 운영 export 및 배포는 완료한 것으로 주장하지 않는다. 이전 환경의 Node는 v22.16.0이었으며 통합 환경에서 저장소 요구 버전을 다시 확인한다.

### 통합 전 권장 실행 순서 (아직 전체 실행하지 않음)

```sh
npm ci
npm run register:announcement
node --test app/third-portfolio/sonic-studio/stage-motion.test.mjs
npm run test:journal
npm run typecheck
npm run lint
npm run test:portfolio
npm run test:hero
npm run build
```

실행 전 package.json의 현재 스크립트와 Node/lockfile을 확인한다. `npm run build`에는 저장소의 prebuild/postbuild 게이트가 포함되어야 하며, 정본 공지·개발기 export 검사를 우회하지 않는다. 정적 산출물 `out/third-portfolio/sonic-studio/index.html`과 #51의 경로, 기존 `/third-portfolio/ko/`, `/development/` 경로를 검수한다. HTTP·시각/키보드/반응형 검증은 승인된 수단으로 실행하고 실행 불가 시 이유와 미실행을 기록한다. 100% 시각 일치는 입증되지 않았다.

## 6. 인수자의 완료 조건

- [ ] 현재 PR head와 각 브랜치의 독립 보존 대상 고정 및 원본 변경 목록 대조.
- [ ] 통합 후보에 #52의 기능 파일 8개, 도식, 인수 문서 및 한영 개발기 앵커가 존재; #51·#53 및 다른 작업의 내용도 원본별로 확인.
- [ ] 정본 공지 최신 seal·한영 구조·자동 생성과 전체 빌드 검증, 실제 페이지 테스트. 실패는 원인과 재시험을 남김.
- [ ] 명시적으로 승인된 통합에 한해 main 변경. 네이티브 Cloudflare Workers Builds가 main의 정확한 소스 커밋을 배포하는지 확인하고 release receipt 기록. GitHub Actions/수동 우회 배포 금지.
- [ ] 임시 박스는 이번 사용자 요구에 부합하는 의도된 상태로 인계한다. 차후 모델 파일은 별도 에셋 교체 작업이며 무단으로 추가하지 않는다.

이 체크리스트는 통합 작업을 대신 수행하거나 승인하는 문서가 아니다. 전체 손실 없음은 인수자가 실제 통합 후보를 검증한 뒤에만 확정할 수 있다.
