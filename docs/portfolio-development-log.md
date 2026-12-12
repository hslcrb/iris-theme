<!-- journal:en -->
# IRIS development journal

IRIS is now a place for writing about the work. This account begins with the conversion of the former portfolio site into an editorial blog, then records the request to publish it at blog.rhee.life. It replaces the earlier chronicle at the owner's explicit request. Dates use Asia/Seoul.
<!-- journal:ko -->
# 아이리스 개발기

아이리스는 이제 작업에 관한 글을 읽는 공간이다. 이 기록은 포트폴리오 사이트를 에디토리얼 블로그로 바꾼 과정에서 시작해, blog.rhee.life에 공개하라는 요청까지 담는다. 사용자의 명시적인 지시에 따라 이전 개발기를 걷어내고 새로 쓴 글이다. 날짜는 한국 시간을 기준으로 한다.
<!-- journal:end -->

<!-- announcement:revision 347ea66c03db99d8e5ed82b63475590eec8a98f7 -->

<a id="editorial-blog-conversion-20261212"></a>
<!-- announcement:entry {"anchor":"editorial-blog-conversion-20261212","en":"Build an editorial blog around the journal, with Markdown-generated article pages.","ko":"개발기의 읽기 경험을 바탕으로 마크다운에서 글 페이지를 생성하는 블로그를 만들었습니다."} -->
<!-- journal:en -->
<!-- announcement:record {"en":"From a portfolio collection to a place for writing.","ko":"포트폴리오 모음에서 글을 읽는 공간으로 바꿨습니다."} -->
### 12 December 2026: Making room for the writing

The direction was specific: keep the editorial character of the development journal, remove the other site surfaces, and make new articles from Markdown. The former site had a portal, several portfolio editions, presentations, demonstrations and document browsers. Carrying all of those entrances into the blog would have kept the old structure in place. The conversion therefore removed those routes, their components and visual assets, the reference collection and vendored packages, and dependencies used only by the former experiences.

The journal supplied the reading language: black and white, substantial headings, a measured text column and space around the page. That language now connects the home, article template and missing-page view. The home leads into the writing and recent journal entries. A normal collapsible contents control replaces a large always-open index. The journal retains its English, Korean and automatic-language routes, native scrolling, automatic appearance and saved Deep-mode behaviour. The initial article is the existing journal; the home is not padded with invented essays or sample posts.

New articles are authored in `content/posts/*.md`. [The compiler](../scripts/compile-blog.mjs) reads a title, date, description and optional language, then emits actual JSX pages under `app/(generated-posts)/<slug>/page.tsx` and a date-sorted index in `artifacts/blog-posts.json`. [The article component](../components/blog-post.tsx) supplies the shared heading, date, contents and reading column. Local images receive their actual dimensions. Code samples stay literal; raw HTML and unsafe URL protocols are rejected. Reserved routes and handwritten files cannot be overwritten by a post. Deleting a source removes only its marked generated page. The development watcher handles additions, edits and deletions without requiring the author to build a page component by hand.

![Schematic of Markdown article generation and the bilingual journal feeding the static export](images/development/markdown-editorial-blog.svg)

This schematic was drawn during the conversion. The new article compiler and the established bilingual journal compiler feed the same static export. It is an explanation of the implementation, not a browser screenshot. Relative journal links to source files removed during the conversion were directed to the preceding source revision, while links to retained files continued to use the current source.

Several concrete failures shaped the compiler. Marked 18 supplied a separate checkbox token inside task lists, which the first renderer rejected; the list renderer was made responsible for a single accessible checkbox. Independent review found heading IDs that could collide with the article wrapper, incomplete decoding of named character references, and spaces inserted around inline punctuation by newline-separated output. Reserved wrapper IDs, the `he` decoder and adjacent token rendering addressed those cases. The first complete integration build then failed TypeScript with TS2367 because a generated English page compared its already-fixed language value with Korean. Emitting the known metadata locale as a literal fixed that error. The generator also stopped writing an unused image-rule suppression on pages without images.

The journal itself exposed a Windows line-ending problem. Its checked-out CRLF markers did not match the announcement parser's exact LF-delimited syntax. Converting the authored source to LF restored registration, and `.gitattributes` now preserves that form on checkout. The validator was not loosened. The former long account was retained during the conversion; its replacement belongs to the later publication request below.

The following results are historical observations from that conversion task, before the owner requested no further verification. A fresh `npm ci` succeeded, with an inherited ESLint 9 deprecation warning. `npm run build` passed 37 tests, clean lint, compilation, type checking and static export. A temporary English article exercised generation and was removed. The empty-post export contained the home and three journal readers. A local HTTP exercise observed article creation and editing return 200, deletion return 404, and the home list update in each case. No browser visual review was performed. These results describe the earlier source and its former journal content; they do not establish the state of the new domain or validate this replacement account.
<!-- journal:ko -->
### 2026년 12월 12일: 글을 위한 자리를 만들다

방향은 분명했다. 개발기의 에디토리얼 분위기를 남기고, 다른 화면은 없애며, 새 글은 마크다운으로 작성한다. 이전 사이트에는 포털, 여러 포트폴리오 판본, 발표와 시연, 문서 탐색 화면이 있었다. 그 입구들을 블로그에 그대로 가져오면 예전 구조도 함께 남는다. 그래서 해당 경로와 컴포넌트, 시각 자산, 참고 자료 모음과 저장소에 포함했던 패키지, 이전 화면에서만 쓰던 의존성을 걷어냈다.

개발기에서 가져온 것은 읽는 방식이다. 흑백 바탕, 충분한 크기의 제목, 일정한 너비의 본문과 페이지 주변의 여백을 첫 화면, 글 템플릿, 없는 페이지 안내에 이어 썼다. 첫 화면은 글과 개발기의 최근 기록으로 연결한다. 길게 펼쳐 두었던 색인은 일반적인 접이식 목차로 바꿨다. 개발기는 영어, 한국어와 자동 언어 선택 경로, 기본 스크롤, 자동 외관과 저장되는 Deep 모드 동작을 유지한다. 첫 글은 실제로 존재하는 개발기다. 목록을 채우려고 가상의 에세이나 예제 글을 넣지 않았다.

새 글은 `content/posts/*.md`에 쓴다. [컴파일러](../scripts/compile-blog.mjs)가 제목, 날짜, 설명과 선택적인 언어를 읽어 `app/(generated-posts)/<slug>/page.tsx`에 실제 JSX 페이지를 만들고, `artifacts/blog-posts.json`에 날짜순 목록을 쓴다. [글 컴포넌트](../components/blog-post.tsx)는 공통 제목, 날짜, 목차와 읽기 영역을 맡는다. 로컬 이미지에는 실제 크기를 지정한다. 코드 예시는 문자 그대로 남기고 원시 HTML과 안전하지 않은 URL 프로토콜은 거부한다. 글이 예약 경로나 손으로 작성한 파일을 덮어쓸 수 없으며, 원문을 지우면 표시된 생성 페이지만 정리한다. 개발 감시기는 글의 추가, 편집과 삭제를 반영한다. 글을 쓸 때마다 페이지 컴포넌트를 직접 만들 필요가 없다.

![마크다운 글 생성 경로와 한영 개발기가 정적 내보내기로 이어지는 개념도](images/development/markdown-editorial-blog.svg)

이 개념도는 블로그로 바꾸는 과정에서 그렸다. 새 글 컴파일러와 기존 한영 개발기 컴파일러가 같은 정적 내보내기로 이어지는 구조를 설명한다. 브라우저 스크린샷은 아니다. 개편 중 삭제한 소스 파일을 가리키는 개발기의 상대 링크는 앞선 소스 리비전으로 연결하고, 남아 있는 파일의 링크는 현재 소스를 계속 가리키도록 했다.

컴파일러는 실제 실패를 고치며 다듬었다. Marked 18은 작업 목록 안에 별도의 체크박스 토큰도 보냈고, 첫 렌더러는 이를 거부했다. 목록 렌더러가 접근성 이름을 갖춘 체크박스 하나를 책임지도록 정리했다. 독립 검토에서는 본문을 감싸는 요소와 충돌할 수 있는 제목 ID, 완전히 풀리지 않는 이름형 문자 참조, 토큰 사이의 줄바꿈 때문에 문장부호 주변에 생기는 공백을 찾았다. 바깥 요소의 ID 예약, `he` 디코더와 인접한 토큰의 연속 렌더링으로 고쳤다. 첫 전체 통합 빌드에서는 생성한 영문 페이지가 이미 영어로 고정된 언어 값을 한국어와 비교하여 TypeScript의 TS2367 오류가 났다. 알고 있는 메타데이터 언어를 리터럴로 쓰도록 바꿨다. 이미지가 없는 페이지에 불필요한 이미지 규칙 억제 주석을 넣던 동작도 없앴다.

개발기에서는 Windows 줄바꿈 문제가 드러났다. 체크아웃된 CRLF 표시 줄이 공지 파서의 정확한 LF 구문과 맞지 않았다. 원문의 줄바꿈을 LF로 정리하자 등록이 진행됐고, `.gitattributes`로 다음 체크아웃에서도 같은 형식을 유지하게 했다. 검증 규칙을 느슨하게 만들지는 않았다. 이 개편 단계에서는 이전의 긴 개발기를 보존했다. 이를 새 글로 교체한 것은 아래에 기록한 후속 공개 요청이다.

다음 결과는 사용자가 추가 검증을 하지 말라고 요청하기 전, 블로그 개편 작업에서 관찰한 과거 결과다. 새로 실행한 `npm ci`는 기존 ESLint 9 지원 종료 경고와 함께 정상 완료됐다. `npm run build`는 시험 37개, 경고 없는 린트, 컴파일, 타입 검사와 정적 내보내기를 통과했다. 임시 영문 글로 생성 과정을 실행한 뒤 그 글은 제거했다. 별도 글이 없는 내보내기에는 첫 화면과 개발기 열람 경로 세 개가 들어 있었다. 로컬 HTTP 작업에서는 글 추가와 수정이 200, 삭제가 404를 반환했고 첫 화면 목록도 각각 바뀌었다. 브라우저 시각 검토는 수행하지 않았다. 이 결과는 당시 소스와 이전 개발기 내용에 대한 기록이다. 새 도메인의 상태나 이번에 교체한 글을 검증한 결과가 아니다.
<!-- journal:end -->

<a id="blog-domain-publication-20261212"></a>
<!-- announcement:entry {"anchor":"blog-domain-publication-20261212","en":"Configure blog.rhee.life for the authorized publication and write a new development account.","ko":"승인된 공개를 위해 blog.rhee.life를 연결하고 개발기를 새로 작성했습니다."} -->
<!-- journal:en -->
<!-- announcement:record {"en":"Bind the blog domain and prepare the native publication from main.","ko":"블로그 도메인을 연결하고 main의 네이티브 공개를 준비했습니다."} -->
### 12 December 2026: The request to publish at blog.rhee.life

After the isolated blog work, the owner explicitly asked to merge all pending work, publish through Cloudflare at blog.rhee.life, and perform no further verification. The owner also asked to delete the old development-journal content and commit a newly written account in its place. That instruction changes both the release authorization and the journal's scope. This file now contains the blog's own development story and this publication request; it no longer reproduces the former portfolio chronicle or its long commit table.

The publication target is [blog.rhee.life](https://blog.rhee.life), using the existing `iris-theme` Worker. Cloudflare accepted the custom-domain operation and returned the domain as enabled and attached to that Worker; the existing aliases were retained. The native build trigger was changed to `npm ci && npm run build:publish`. Its existing repository connection, main-only source and deployment command, `npx --yes cf@1.0.0-rc.6 deploy ./out`, were preserved. These are completed configuration operations. They do not mean that the new source has been merged or deployed. No separate Worker, GitHub Actions workflow or manual asset-upload process was introduced.

The new account is written in complete English and Korean blocks in the canonical Markdown. It retains the reader's expected title anchor, dated entries, localized announcement records, a registration boundary and a small source ledger. The announcement registration command is an authoring requirement for the site's existing compiler. It is not presented as a new test run. No test suite, browser session, HTTP verification or review build was run to establish fresh acceptance results for this publication request.

When this account was written, source publication was still in progress on `publish/blog-domain-20261212`. The domain binding had succeeded, while the authorized source merge and native deployment remained pending. No completed merge, successful new-source release or HTTP response from the custom domain is claimed here. The release outcome must come from the actual publication operation. The absence of fresh verification is deliberate, following the owner's instruction; it is not replaced by a claim that the prior conversion checks prove this release.
<!-- journal:ko -->
### 2026년 12월 12일: blog.rhee.life에 공개하라는 요청

격리된 블로그 작업 이후 사용자는 남아 있는 작업을 모두 병합하고, Cloudflare를 통해 blog.rhee.life에 공개하되 추가 검증은 하지 말라고 명시했다. 기존 개발기 내용도 지우고 그 자리에 새로 쓴 개발기를 커밋하라고 요청했다. 이 지시는 공개 권한과 개발기의 범위를 함께 바꾼다. 이 파일에는 이제 블로그를 만든 과정과 이번 공개 요청을 담는다. 앞선 포트폴리오의 긴 연대기와 커밋 표를 다시 싣지 않는다.

공개 주소는 [blog.rhee.life](https://blog.rhee.life)이며 기존 `iris-theme` Worker를 사용한다. Cloudflare는 사용자 지정 도메인 연결 요청을 수락했고, 해당 Worker에 연결된 도메인이 활성화된 상태라는 응답을 반환했다. 기존 별칭 주소는 유지했다. 네이티브 빌드 트리거의 명령은 `npm ci && npm run build:publish`로 바꿨다. 기존 저장소 연결과 main 전용 소스, 배포 명령 `npx --yes cf@1.0.0-rc.6 deploy ./out`는 그대로 두었다. 여기까지는 완료된 설정 작업이다. 새 소스를 병합하거나 배포했다는 뜻은 아니다. 별도의 Worker, GitHub Actions 워크플로 또는 수동 자산 업로드 절차는 도입하지 않았다.

새 개발기는 정본 마크다운 안의 완전한 영어·한국어 블록으로 작성했다. 열람기가 기대하는 제목 앵커, 날짜가 붙은 항목, 언어별 기록 공지, 등록 경계와 짧은 소스 기록을 유지한다. 공지 등록 명령은 기존 사이트 컴파일러에 맞춰 글을 작성하는 데 필요한 절차다. 이를 새 시험 실행으로 설명하지 않는다. 이번 공개 요청의 새로운 수용 결과를 얻기 위한 시험 모음, 브라우저 조작, HTTP 검증이나 검토용 빌드는 수행하지 않았다.

이 글을 쓸 때 소스 공개 작업은 `publish/blog-domain-20261212`에서 진행 중이었다. 도메인 연결은 성공했고, 승인된 소스 병합과 네이티브 배포는 아직 남아 있었다. 이곳에서 병합 완료, 새 소스의 릴리스 성공 또는 사용자 지정 도메인의 HTTP 응답을 주장하지 않는다. 릴리스 결과는 실제 공개 작업에서 얻은 내용으로 보고해야 한다. 새 검증을 생략한 것은 사용자의 지시를 따른 결정이다. 앞선 개편 단계의 검사로 이번 릴리스까지 입증했다고 주장하지 않는다.
<!-- journal:end -->

## Recorded commit sequence

<!-- journal:en -->
The conversion commit is the source inherited by this publication task. This replacement account and the domain publication belong to the following source changes. Their final commit and deployment identifiers are reported with the publication outcome, rather than guessed inside the commit being written.

| Commit | Recorded work |
| --- | --- |
| [6a0a679](https://github.com/hslcrb/iris-theme/commit/6a0a679) | Convert the portfolio site into an editorial blog with Markdown-generated articles. |
<!-- journal:ko -->
개편 커밋은 이번 공개 작업이 이어받은 소스다. 이번 개발기 교체와 도메인 공개는 그다음 소스 변경에 속한다. 최종 커밋과 배포 식별자는 작성 중인 커밋 안에서 미리 정하지 않고 실제 공개 결과와 함께 보고한다.

| 커밋 | 기록한 작업 |
| --- | --- |
| [6a0a679](https://github.com/hslcrb/iris-theme/commit/6a0a679) | 포트폴리오 사이트를 마크다운 글 생성 기능을 갖춘 에디토리얼 블로그로 개편했다. |
<!-- journal:end -->
