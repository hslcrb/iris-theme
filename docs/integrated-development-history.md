# IRIS · Integrated development history

## ko
### S01 · 포털에서 포트폴리오로
README는 Next.js, React, TypeScript, GSAP 기반 개인 아트 포털, 자동 명암 전환과 숨은 Deep 모드 및 모바일 제스처를 설명한다. 이는 기존 기록이며 이번에 동작을 재현하지 않았다. [E01]
현행 PortfolioEdition은 PortfolioExperience에 CoastalFinale와 embedded ArchivedPortfolioExperience를 전달한다. 구판을 보존하며 현행 경험과 조합하는 구조다. 전체 변천 과정과 결정 이유는 조사 중이다. [E02]

### S02 · 프로젝트와 기록의 탐색
보존판 GitHubProjects는 24개 등록 항목을 원래 순서로 ArcCardCarousel에 매핑한다. 공개 22개, 비공개 2개이며 비공개 항목에는 저장소 href가 없다. 실제 화면과 링크 이동은 미검증이다. [E03]
현행 locale.ts는 en과 ko만 지원한다. 일본어 개발기는 별도 읽기 페이지에 한정하며 기존 포트폴리오 전체의 일본어 지원을 주장하지 않는다. [E04]

### S03 · 읽기 흐름과 모션
50bc6ac에서 622479b까지의 비교에서 FullpagePrelude와 ScanlineBloom이 추가되었다. 전자는 첫 두 영역에 fullPage를 제한하고 네이티브 스크롤을 유지하도록 설정한다. 휠 동작과 GPU 성능은 미검증이다. [E05]
FullpagePrelude CSS의 명목 전환은 850ms ease이고 순차 지연은 160ms, 320ms이다. reduced-motion에서는 정적 상태를 선언한다. 실측 프레임 시간은 아니다. [E06]
전역 CSS의 --paper, --ink 및 포커스 색상, 자동 다크와 Deep 상태를 존중하고 기존 개발기 스타일을 재사용한다. [E07]

### S04 · 단일 원천과 검증
기존 한영 개발기는 Markdown을 빌드 전 컴파일하고 기존 TSX 리더에서 렌더한다. 공지 revision과 export 검증을 유지하며, 삼언어 통합 역사는 별도 단일 원천으로 추가한다. 편집 규칙은 문단마다 근거를 하나로 제한하여 주장과 출처의 대응을 명확히 하고 세 언어의 근거 순서를 검증할 수 있게 한다. [E08]
a450b95에서 f114145까지의 비교는 배포·검증 문서 두 파일의 추가 기록을 보여준다. 과거 검증 기록은 이번 브랜치의 실제 시험과 구별한다. [E09]

### S05 · 조사 한계
기준 main은 f114145ef58a05c7f10bbcd93c6a9d4c46617588이다. 고정 소스, 두 비교 구간 및 최근 커밋의 부분 조사이며 전체 refs 조상·부모별 diff·PR·리뷰·이슈·시각 자산 및 실제 빌드 검증은 남았다. 확인되지 않은 개인 기여와 성능은 단정하지 않는다. [E09]

## en
### S01 · From portal to portfolio
The README describes a personal art portal built with Next.js, React, TypeScript and GSAP, automatic appearance, hidden Deep mode and mobile gestures. These are existing records, not behavior reproduced in this investigation. [E01]
The current PortfolioEdition passes CoastalFinale and an embedded ArchivedPortfolioExperience to PortfolioExperience. It preserves the earlier edition and composes it with the current experience. The complete evolution and reasons for decisions remain under review. [E02]

### S02 · Navigating projects and records
The archived GitHubProjects maps 24 registered items in their original order to ArcCardCarousel. There are 22 public and 2 private items; private items have no repository href. Actual screen and link navigation remain unverified. [E03]
The current locale.ts supports only en and ko. The Japanese journal is limited to a separate reader and does not establish Japanese support for the whole existing portfolio. [E04]

### S03 · Reading flow and motion
The comparison from 50bc6ac to 622479b adds FullpagePrelude and ScanlineBloom. The former configures fullPage for the first two areas and retains native scrolling. Wheel behavior and GPU performance remain unverified. [E05]
FullpagePrelude CSS specifies a nominal 850ms ease transition and sequential delays of 160ms and 320ms. Reduced motion declares a static state. These are not measured frame timings. [E06]
The reader respects the global CSS --paper, --ink and focus colors, automatic dark and Deep state, and reuses existing journal styles. [E07]

### S04 · Single source and verification
The existing bilingual journal compiles Markdown before build and renders through the existing TSX reader. The announcement revision and export verification are preserved; the trilingual integrated history adds a separate single source. The editorial rule limits each paragraph to one evidence ID to keep the claim-to-source mapping clear and make evidence order verifiable across the three languages. [E08]
The comparison from a450b95 to f114145 shows added records in two deployment and verification files. Historical verification records are distinct from actual tests of this branch. [E09]

### S05 · Investigation limits
The baseline main is f114145ef58a05c7f10bbcd93c6a9d4c46617588. This is a partial investigation of pinned source, two comparison ranges and recent commits; ancestry across all refs, parent-specific diffs, PRs, reviews, issues, visual assets and actual build verification remain. Unverified individual contributions and performance are not asserted. [E09]

## ja
### S01 · ポータルからポートフォリオへ
READMEはNext.js、React、TypeScript、GSAPによる個人アートポータル、自動外観切替、隠しDeepモード、モバイルジェスチャーを説明する。これは既存の記録であり、今回動作を再現したわけではない。 [E01]
現行のPortfolioEditionはCoastalFinaleと埋め込みのArchivedPortfolioExperienceをPortfolioExperienceに渡す。旧版を保存し現行の体験と組み合わせる構造である。全変遷と判断の理由は調査中である。 [E02]

### S02 · プロジェクトと記録の探索
旧版GitHubProjectsは登録済み24項目を元の順序でArcCardCarouselへ渡す。公開22項目、非公開2項目で、非公開項目にはリポジトリのhrefがない。実画面とリンク遷移は未検証である。 [E03]
現行locale.tsが対応するのはenとkoのみである。日本語の開発記録は独立した閲覧ページに限定し、既存ポートフォリオ全体の日本語対応を主張しない。 [E04]

### S03 · 読書の流れとモーション
50bc6acから622479bまでの比較ではFullpagePreludeとScanlineBloomが追加された。前者はfullPageを最初の二領域に限定し、ネイティブスクロールを維持する設定である。ホイール動作とGPU性能は未検証である。 [E05]
FullpagePrelude CSSは公称850msのease遷移と160ms、320msの順次遅延を指定する。reduced-motionでは静的な状態を宣言する。実測フレーム時間ではない。 [E06]
グローバルCSSの--paper、--ink、フォーカス色、自動ダークとDeep状態を尊重し、既存の開発記録スタイルを再利用する。 [E07]

### S04 · 単一原本と検証
既存の英韓開発記録はビルド前にMarkdownをコンパイルし、既存TSXリーダーで描画する。告知revisionとexport検証を維持し、三言語の統合履歴を独立した単一原本として追加する。編集規則では主張と出典の対応を明確にし、三言語の根拠の順序を検証できるよう、各段落の根拠IDを一つに限定する。 [E08]
a450b95からf114145までの比較は、デプロイ・検証の二ファイルへの記録追加を示す。過去の検証記録と今回のブランチの実際の試験を区別する。 [E09]

### S05 · 調査の限界
基準mainはf114145ef58a05c7f10bbcd93c6a9d4c46617588である。固定ソース、二つの比較範囲と最近のコミットの部分調査であり、全refsの祖先、親ごとの差分、PR、レビュー、issue、視覚資産、実ビルドの検証が残る。未確認の個人寄与と性能を断定しない。 [E09]

## Evidence
- [E01](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/README.md)
- [E02](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/app/third-portfolio/edition.tsx)
- [E03](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/app/third-portfolio/archived-landing/github-projects.ts)
- [E04](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/app/third-portfolio/locale.ts)
- [E05](https://github.com/hslcrb/iris-theme/compare/50bc6acb7b48f442e93ce43569488473bf2e313f...622479b7e56669be302924d15d3dca76bf7ec335)
- [E06](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/app/third-portfolio/FullpagePrelude.module.css)
- [E07](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/app/globals.css)
- [E08](https://github.com/hslcrb/iris-theme/blob/f114145ef58a05c7f10bbcd93c6a9d4c46617588/scripts/compile-development-journal.mjs)
- [E09](https://github.com/hslcrb/iris-theme/compare/a450b95bbf3b316bff18398da488635d0bbffc5d...f114145ef58a05c7f10bbcd93c6a9d4c46617588)
