# Sejong analysis evidence

These two images are selected evidence from the owner's 62-slide Sejong Culture Center analysis presentation. The complete private presentation and PDF are not published here. The selections preserve the original diagram content and do not reconstruct it from memory.

## Evidence order

| Order | File | Dimensions and size | Exact source |
| --- | --- | --- | --- |
| 01 | `user-journeys.webp` | 2400 × 1350 · 80,504 bytes | Page 43 of the original PowerPoint PDF export corresponding to the supplied analysis deck. |
| 02 | `information-architecture.webp` | 3200 × 1008 · 165,018 bytes | The exact `ppt/media/image37.svg` embedded on slide 44 of the supplied PPTX. |

The source filename is `세종문화회관_분석-www.sejongpac.or.kr-한봄고등학교-이호세.pptx`. Its verified Git blob SHA is `166eaa0ca82cee4c1ad49c13da533774279985a4`. The original same-basename PDF has Git blob SHA `1c60c5ae3402ae1e5a4b9623359b36a7131be68f`. Neither source file is included in this public directory.

## What the images show

The journey divides visitors who want to find and attend a programme from people who need to hire a venue. The first route moves through discovery, detail and booking/application. The second moves through rental overview, facilities, availability, procedure and application. Visit information, news and institutional information remain common areas accessible from either route.

The IA proposes five main groups: Program, Rental, Visit guide, News and benefits, and Sejong Culture Center. It also records detailed decisions such as list/calendar views for programmes and rental enquiry that remains accessible during the rental process.

| File | English caption | Korean caption |
| --- | --- | --- |
| `user-journeys.webp` | Two user journeys, with shared information accessible from either route. Analysis document, page 43. | 관람객과 대관 담당자의 목적을 나눈 이용자 여정. 공통 정보는 어느 경로에서도 접근할 수 있습니다. 분석 자료 43쪽. |
| `information-architecture.webp` | Five entry groups organize programmes, rental and shared information. Analysis document, slide 44. | 프로그램·대관·이용안내·소식과 혜택·기관 정보의 다섯 진입점으로 재구성한 정보구조 시안. 분석 자료 44쪽. |

| File | English alt text | Korean alt text |
| --- | --- | --- |
| `user-journeys.webp` | Two routes: visitors explore programmes, check details and book; venue-rental users check facilities, dates and procedures before applying. | 관람객은 프로그램 탐색에서 상세 확인과 예매로, 대관 이용자는 시설·일정·절차 확인에서 신청으로 이어지는 두 가지 이용자 여정. |
| `information-architecture.webp` | Information architecture separates programme and rental routes while keeping visit information, news and institutional information shared. | 프로그램과 대관 경로를 구분하고 이용안내, 소식과 혜택, 세종문화회관 정보를 공통 영역으로 배치한 정보구조도. |

## Rendering and interpretation

The journey SVG has tight source bounds that clip some peripheral labels when independently rendered. The public journey image therefore comes from the intact original PDF page, rendered at 2.5× and converted to WebP. It retains the source slide's small decorative mark. The IA image is a white-background rasterization of the exact slide-embedded SVG at 3200 pixels wide, then a WebP conversion. No labels, branches, colours or arrows were redrawn. The final files were visually checked at their published dimensions.

These are analysis-stage proposals. They do not prove that every proposed page, calendar or application function exists in the current live project. The source describes prioritization problems as analysis and inference; it does not report measured conversion improvements or user-test results. Keep the distinction between intent, implementation and observed results in the case study.

[The supplied Sejong FigJam board](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/) provides additional source context. Only the selected, checked diagrams above are published here; the complete board is not treated as a single finished artifact.

## SHA-256

| File | Digest |
| --- | --- |
| `user-journeys.webp` | `e9446da334d9a96f40226ab56cd42aee71bd8a5bd94ee16d3d54488617c214f0` |
| `information-architecture.webp` | `a0768d89c710ec8383fdfbf2dd63158be46065c101e99fe9bc11e796297dbdd8` |

See `docs/third-portfolio-sources.md` in this repository for the shared source record and editorial boundaries.
