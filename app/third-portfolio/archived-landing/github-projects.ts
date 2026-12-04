export type GitHubProject = {
    id: string;
    name: string;
    summary: { ko: string; en: string };
    visibility: "public" | "private";
    image: string;
    href?: string;
};

const image = (id: string) => `/third-portfolio/archived-landing/projects/github/placeholders/${id}.svg`;
const repository = (name: string) => `https://github.com/hslcrb/${name}`;

/** Sanitized, manually curated metadata. No private source or account payload is shipped. */
export const githubProjects: readonly GitHubProject[] = [
    { id: "hetras", name: "hifive-himedia-sangse", summary: { ko: "헤트라스 핸드크림 상세페이지의 기획과 디자인, 웹 구현", en: "Planning, design and web implementation for the Hetras hand cream detail page." }, visibility: "public", image: image("hetras"), href: repository("hifive-himedia-sangse") },
    { id: "sejong", name: "resejongnewpac-himedia", summary: { ko: "관람과 대관의 정보 순서를 다시 설계한 세종문화회관 리뉴얼", en: "A Sejong Center renewal organized around performance visits and venue hire." }, visibility: "public", image: image("sejong"), href: repository("resejongnewpac-himedia") },
    { id: "playtheclipse", name: "playtheclipse", summary: { ko: "자바와 웹 실습을 브라우저에서 실행하는 개발 작업공간", en: "A browser development workspace for Java and web coursework." }, visibility: "public", image: image("playtheclipse"), href: repository("playtheclipse") },
    { id: "wayglass", name: "wayglass", summary: { ko: "웹페이지를 기록하고 로컬에서 다시 재생하는 웹 아카이버", en: "A web archiver with local replay of captured pages." }, visibility: "public", image: image("wayglass"), href: repository("wayglass") },
    { id: "city-characters", name: "korea-cities-characters", summary: { ko: "도시 마스코트를 삼차원으로 다시 만든 비공식 팬 프로젝트", en: "An unofficial fan project rebuilding Korean city mascots in 3D." }, visibility: "public", image: image("city-characters"), href: repository("korea-cities-characters") },
    { id: "theswitcher", name: "theswitcher", summary: { ko: "파일을 업로드하지 않고 브라우저에서 변환하는 폰트 도구", en: "A font conversion tool that processes files in the browser." }, visibility: "public", image: image("theswitcher"), href: repository("theswitcher") },
    { id: "jsonote", name: "jsonote", summary: { ko: "파일 기반 노트와 저장소 동기화를 연결한 노트 앱", en: "File-based notes with repository synchronization and agent integration." }, visibility: "public", image: image("jsonote"), href: repository("jsonote") },
    { id: "hanbom-data", name: "mcp-for-hanbom", summary: { ko: "학교 공지와 교육 공공데이터를 연결하는 비공식 조회 서비스", en: "An unofficial read-only service for school notices and public education data." }, visibility: "public", image: image("hanbom-data"), href: repository("mcp-for-hanbom") },
    { id: "iris-theme", name: "iris-theme", summary: { ko: "작업과 기록을 인터랙션으로 이어가는 개인 포트폴리오", en: "A personal portfolio connecting projects and development records through interaction." }, visibility: "public", image: image("iris-theme"), href: repository("iris-theme") },
    { id: "lemonade", name: "lemonade-skills", summary: { ko: "디자인 판단과 프런트엔드 구현을 연결하는 작업 스킬", en: "A working skill connecting design judgment with frontend implementation." }, visibility: "public", image: image("lemonade"), href: repository("lemonade-skills") },
    { id: "frontend-lab", name: "frontend-lecture_hslcrb", summary: { ko: "프런트엔드 강의자료와 퀴즈를 모은 학습 프로젝트", en: "A frontend learning project with course materials and quizzes." }, visibility: "public", image: image("frontend-lab"), href: repository("frontend-lecture_hslcrb") },
    { id: "imchips", name: "imchips", summary: { ko: "여러 이미지의 크기와 형식을 기기 안에서 바꾸는 이미지 작업실", en: "A local browser workspace for resizing and converting multiple images." }, visibility: "public", image: image("imchips"), href: repository("imchips") },
    { id: "dayreco", name: "dayreco", summary: { ko: "행사와 회의를 브라우저에서 녹음하고 같은 기기에 저장하는 도구", en: "A browser recorder that keeps event and meeting recordings on the same device." }, visibility: "public", image: image("dayreco"), href: repository("dayreco") },
    { id: "loadit", name: "loadit", summary: { ko: "다운로드와 텍스트 저장, 웹페이지 보관을 돕는 브라우저 확장", en: "A browser extension for downloads, saved text and page archiving." }, visibility: "public", image: image("loadit"), href: repository("loadit") },
    { id: "thedecoder", name: "thedecoder", summary: { ko: "어셈블리 코드와 제어 흐름을 시각적으로 살펴보는 개발 도구", en: "A development tool for inspecting disassembled code and visual control flow." }, visibility: "public", image: image("thedecoder"), href: repository("thedecoder") },
    { id: "fontchanger", name: "fontchanger", summary: { ko: "안드로이드 시스템 글꼴을 교체하고 조정하는 앱", en: "An Android app for replacing and customizing system fonts." }, visibility: "public", image: image("fontchanger"), href: repository("fontchanger") },
    { id: "pycryptor", name: "pycryptor-cli", summary: { ko: "파일 암호화와 복호화를 위한 명령줄 도구", en: "A command-line tool for file encryption and decryption." }, visibility: "public", image: image("pycryptor"), href: repository("pycryptor-cli") },
    { id: "labelstudio", name: "LabelStudio", summary: { ko: "디자인 문서를 불러오고 편집하는 로컬 웹 작업공간", en: "A local web workspace for importing and editing design documents." }, visibility: "public", image: image("labelstudio"), href: repository("LabelStudio") },
    { id: "reisian", name: "reisian", summary: { ko: "화면을 직접 조정하고 사이트로 내보내는 비주얼 제작 도구", en: "A visual studio for adjusting interfaces and exporting websites." }, visibility: "public", image: image("reisian"), href: repository("reisian") },
    { id: "ascii-film", name: "must-have-love-ascii", summary: { ko: "한글 타이포그래피와 입체 문자로 만든 아스키 아트 영상", en: "An ASCII art film built with Korean typography and dimensional characters." }, visibility: "public", image: image("ascii-film"), href: repository("must-have-love-ascii") },
    { id: "gyeongju", name: "gyeongju-digital-twin", summary: { ko: "경주시를 디지털 공간으로 옮기는 디지털 트윈 프로젝트", en: "A digital twin project based on the city of Gyeongju." }, visibility: "public", image: image("gyeongju"), href: repository("gyeongju-digital-twin") },
    { id: "chiba", name: "chibaken-digital-twin", summary: { ko: "치바현을 대상으로 진행한 디지털 트윈 프로젝트", en: "A digital twin project based on Chiba Prefecture." }, visibility: "public", image: image("chiba"), href: repository("chibaken-digital-twin") },
    { id: "rhwp", name: "rhwp-Rheehose-app", summary: { ko: "비공개 저장소로 관리하는 프로젝트입니다", en: "A project maintained in a private repository." }, visibility: "private", image: image("rhwp") },
    { id: "everland", name: "everland-resort-digital-twin", summary: { ko: "에버랜드 리조트를 대상으로 진행한 비공개 디지털 트윈 프로젝트", en: "A private digital twin project based on Everland Resort." }, visibility: "private", image: image("everland") },
];
