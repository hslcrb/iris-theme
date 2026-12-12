# IRIS Journal

아이리스의 작업과 개발 기록을 읽는 블로그입니다. 개발기의 서체와 읽기 구조를 바탕으로 글 목록과 본문을 구성합니다. 과거 포트폴리오·발표·전시·문서 아카이브 페이지는 공개 경로에서 제거했습니다. 2026년 12월 12일 소유자의 요청에 따라 개발기도 이 블로그를 새로 만드는 과정으로 다시 작성했습니다. 이전 개발 이력은 저장소의 과거 커밋에 남아 있습니다.

## 글 쓰기

새 글은 `content/posts/your-title.md`에 작성합니다. 파일명은 소문자 영문·숫자·하이픈을 사용합니다. 제목, 날짜, 짧은 소개, 언어를 앞부분에 적으면 빌드가 해당 글의 TSX 페이지, 홈 목록과 사이트맵을 생성합니다. [작성 안내와 예제](content/README.md)를 참고하세요.

개발기는 `docs/portfolio-development-log.md`가 유일한 원본입니다. 영어와 한국어 본문, 고정 앵커, 공지 등록 규칙은 [AGENTS.md](AGENTS.md)에 있습니다. 새 작업 기록을 작성한 다음 `npm run register:announcement`를 실행합니다. 이번 개발기 교체는 소유자의 명시적인 지시에 따른 변경입니다.

## 로컬 실행

```sh
npm ci
npm run dev
```

개발 서버는 새 글의 Markdown 추가·수정·삭제를 감지해 TSX를 다시 생성합니다. 개발기 본문은 개발 모드에서 원본을 읽습니다. 새 개발기 이미지 추가 후에는 `npm run prepare:journal`을 실행합니다.

```sh
npm run build
npm run typecheck
npm start
```

빌드는 Markdown 생성기 시험, 테마 복원 시험, 전체 한영 개발기 검증, 린트와 Next.js 정적 내보내기를 실행합니다. 이후 세 개발기 페이지의 전체 본문·앵커·이미지, 전역 공지, 글 목록·사이트맵·내부 링크와 폐기된 경로의 부재를 검사합니다. `npm start`는 `out/`을 로컬에서 제공합니다.

## 원본과 생성물

| 내용 | 원본 | 생성물 |
| --- | --- | --- |
| 새 블로그 글 | `content/posts/*.md` | `app/(generated-posts)/<slug>/page.tsx` |
| 글 목록 | 글의 메타데이터 | `artifacts/blog-posts.json` |
| 개발기 | `docs/portfolio-development-log.md` | `artifacts/development-journal.json`, `/development/`의 한영 전문 |
| 개발기 이미지 | `docs/images/development/` | `public/images/development/` |
| 배포 사이트 | 위 원본과 Next.js 앱 | `out/` |

생성물은 Git에 넣지 않습니다. 생성기는 자신이 만든 표시가 있는 파일만 갱신하며 수동으로 만든 페이지를 덮어쓰지 않습니다. 새 글의 HTML·JSX는 허용하지 않고 Markdown을 실제 React 요소로 변환합니다. 개발기는 전용 컴파일러로 한영 전문을 출력합니다.

## 공개

기본 공개 주소는 https://blog.rhee.life 입니다. 기존 `iristheme.rhee.life`와 `ui.shows.rhee.life` 별칭은 유지합니다. 승인된 main 통합 뒤 기존 Cloudflare Workers Builds Git 연동이 `iris-theme` Worker에 정적 내보내기를 배포합니다. GitHub Actions나 작업별 수동 배포는 사용하지 않습니다.

이번 공개는 소유자의 요청에 따라 별도 검증 없이 진행합니다. 네이티브 빌드 명령은 `npm run build:publish`입니다. 이 명령은 Markdown과 개발기 생성기, Next.js 정적 빌드, 내보내기 파일명 정규화만 실행합니다. 시험·린트·TypeScript 검사·내보내기 검증을 실행하지 않으며, 일반 개발용 `npm run build`와 `npm run typecheck`는 그대로 제공합니다. 생성기에 필요한 원본 해석과 공지 등록 규칙은 유지합니다. 이 설정 자체를 배포 성공이나 사이트 동작 확인의 증거로 삼지 않습니다.

코드는 GPL-3.0-only입니다. [서드파티 고지](THIRD-PARTY-NOTICES.md)의 서체·이미지·과거 증빙 권리는 별도 조건을 따릅니다.
