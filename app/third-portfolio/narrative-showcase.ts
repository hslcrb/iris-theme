type Locale = "ko" | "en";
type ProjectCopy = {
    title: string;
    purpose: string;
    decision: string;
    stage: string;
    evidence: string;
};

type Chapter = {
    id: string;
    image: string;
    art: "capture" | "diagram";
    visibility: "public" | "private";
    destination?: string;
    copy: Record<Locale, ProjectCopy>;
};

const still = (path: string) => `/third-portfolio/projects/${path}`;
const diagram = (id: string) => still(`github/placeholders/${id}.svg`);

export const chapters: readonly Chapter[] = [
    {
        id: "sejong", image: still("sejong/04-programs.webp"), art: "capture", visibility: "public",
        destination: "https://renewsejongpac.rhee.life/programs/",
        copy: {
            ko: { title: "세종문화회관", purpose: "공연을 찾는 사람과 처음 방문하는 사람은 같은 메뉴가 필요하지 않다.", decision: "관람과 대관을 다른 경로로 두고, 공연 목록에서 일정과 상세 안내로 이어지는 순서를 다시 짰다.", stage: "교육 과정에서 만든 비공식 리뉴얼", evidence: "리뉴얼 공연 목록 캡처" },
            en: { title: "Sejong Center", purpose: "A first-time visitor and someone looking for a performance need different routes.", decision: "I separated visits from venue hire and reordered the path from the program list to dates and details.", stage: "Independent redesign for coursework", evidence: "Capture of the redesigned program listing" },
        },
    },
    {
        id: "hetras", image: still("hetras/01-product.webp"), art: "capture", visibility: "public",
        destination: "https://first.sangse.rhee.life/",
        copy: {
            ko: { title: "헤트라스", purpose: "향을 맡을 수 없는 화면에서 핸드크림을 고른다.", decision: "제품 첫인상, 향의 계열, 바르는 상황을 한 장씩 이어 붙였다. 모바일에서는 상세 한 장이 화면을 꽉 채워도 다음 설명이 잘리지 않게 순서를 조정했다.", stage: "교육 과정에서 만든 비공식 상세페이지", evidence: "제품 상세페이지의 첫 화면" },
            en: { title: "Hetras", purpose: "Choosing a hand cream on a screen means choosing a scent you cannot smell.", decision: "I sequenced the first impression, scent families and use. On mobile, each image has room before the next explanation appears.", stage: "Independent product page for coursework", evidence: "Opening view of the product detail page" },
        },
    },
    {
        id: "gyeongju", image: diagram("gyeongju"), art: "diagram", visibility: "public",
        destination: "https://github.com/hslcrb/gyeongju-digital-twin",
        copy: {
            ko: { title: "경주 디지털 트윈", purpose: "지형과 길을 한 화면에서 봤을 때 길이 땅 아래로 사라지면 공간을 읽기 어렵다.", decision: "한 개의 Blender 월드 안에 지형과 시설을 모으고, 감포에서는 도로 가장자리를 지형에 다시 맞췄다.", stage: "실제 지형을 바탕으로 한 디지털 트윈", evidence: "지형과 이동 경로의 개념도" },
            en: { title: "Gyeongju Digital Twin", purpose: "A landscape stops making sense when its roads disappear below the ground.", decision: "I brought terrain and landmarks into one Blender world and adjusted road edges to meet the ground in Gampo.", stage: "Digital twin based on real terrain", evidence: "Diagram of terrain and routes" },
        },
    },
    {
        id: "hanbom", image: diagram("hanbom-data"), art: "diagram", visibility: "private",
        copy: {
            ko: { title: "리뷰더한봄", purpose: "매일 지나던 교정이라도 웹으로 옮기면 보도와 화단의 경계부터 다시 살펴야 한다.", decision: "Blender 원본을 기준으로 나무 배치를 유지하며 학교 앞 식재 수정안을 만들었다. 근거 사진이 부족한 출입구 화단은 확정하지 않았고 수정안을 운영 반영으로 소개하지 않는다.", stage: "비공개 학교 공간 작업", evidence: "공개용 공간 개념도. 실제 교정 사진이 아니다." },
            en: { title: "Review Hanbom", purpose: "A familiar campus becomes a question of paths and planted edges when it moves onto the web.", decision: "I prepared a frontage planting revision against the Blender scene without moving the existing trees. One entrance bed is unresolved; this note does not claim a production release.", stage: "Private campus project", evidence: "Portfolio diagram, not a campus photograph" },
        },
    },
    {
        id: "school-data", image: diagram("hanbom-data"), art: "diagram", visibility: "public",
        destination: "https://github.com/hslcrb/mcp-for-hanbom",
        copy: {
            ko: { title: "한봄 학교 데이터", purpose: "공지와 학교 정보가 서로 다른 공식 화면에 흩어져 있다.", decision: "공개 공지와 교육 데이터를 한곳에서 읽을 수 있게 연결했다. 학교 기록을 편집하거나 학생 개인 정보를 다루는 서비스는 아니다.", stage: "비공식 읽기 전용 서비스", evidence: "정보 출처와 조회 흐름의 개념도" },
            en: { title: "Hanbom School Data", purpose: "School notices and education data live on different official pages.", decision: "I brought public notices and education data into one read path. The service does not edit school records or handle student profiles.", stage: "Unofficial read-only service", evidence: "Diagram of information sources and retrieval" },
        },
    },
    {
        id: "document", image: diagram("rhwp"), art: "diagram", visibility: "private",
        copy: {
            ko: { title: "한글 문서 작업공간", purpose: "문서를 열었는지, 화면에 아직 표시하지 못했는지, 파일 자체를 읽지 못했는지를 구분해야 한다.", decision: "HWPX 열기 흐름에서 실패 상태를 대상으로 작업했다. 모든 문서 형식이 완전히 구현됐다고 소개하지 않는다.", stage: "문서 열기 동작을 개선 중인 작업", evidence: "열기·검사 흐름의 개념도" },
            en: { title: "Korean Document Workspace", purpose: "Opening a document, rendering it and failing to read the file are different states.", decision: "I worked on failures along the HWPX opening path. This is not a claim of full support for every document.", stage: "Ongoing document-opening work", evidence: "Diagram of opening and validation" },
        },
    },
    {
        id: "file-tools", image: diagram("theswitcher"), art: "diagram", visibility: "public",
        destination: "https://github.com/hslcrb/theswitcher",
        copy: {
            ko: { title: "The Switcher", purpose: "웹폰트 형식을 바꾸기 위해 원본을 서버에 먼저 보낼 이유가 없다.", decision: "브라우저 안에서 처리하고, 각 파일을 따로 저장할 수 있는 흐름을 설계했다. 지원 형식은 소스에서 확인할 수 있다.", stage: "브라우저에서 동작하는 글꼴 변환 도구", evidence: "기기 안 파일 변환의 개념도" },
            en: { title: "The Switcher", purpose: "Changing a font format does not have to begin with sending the original to a server.", decision: "I designed the workflow around in-browser processing and separate downloads. The source lists the formats supported.", stage: "Client-side font conversion tool", evidence: "Diagram of on-device conversion" },
        },
    },
    {
        id: "ascii", image: diagram("ascii-film"), art: "diagram", visibility: "public",
        destination: "https://github.com/hslcrb/must-have-love-ascii",
        copy: {
            ko: { title: "문자로 만든 장면", purpose: "색이나 사진 대신 글자의 밀도로 한 장면을 만든다.", decision: "한글 타이포그래피와 입체 문자 배치를 영상의 재료로 삼았다. 이 그림은 장면을 설명하며 영상 원본을 대신하지 않는다.", stage: "ASCII 영상 실험", evidence: "문자 영상의 개념도" },
            en: { title: "A Scene Made of Type", purpose: "The scene is made from the density of characters rather than photographs.", decision: "I used Korean lettering and dimensional text as film material. The illustration explains the idea; it is not a frame from the film.", stage: "ASCII film experiment", evidence: "Diagram of the letterform experiment" },
        },
    },
];

export const showcaseCopy = {
    ko: {
        index: "장면 목록", world: "사계절", work: "작업", process: "만드는 순서", finale: "해안",
        intro: "이호세 / 웹 콘텐츠와 인터랙션", title: "길을 만들고, 사람이 어디서 멈추는지 본다.",
        description: "공연을 찾는 길을 정리하고, 교정의 보도를 다시 그린다. 화면을 만들 때도 공간을 만들 때도, 다음에 무엇을 할 수 있는지가 먼저다.",
        selected: "여덟 가지 작업", pick: "작업 고르기", open: "프로젝트 열기", private: "비공개 작업 · 소개만 제공",
        capture: "화면 캡처", diagram: "개념도", readAll: "작업별 제작 노트", decision: "내가 바꾼 것",
        processTitle: "먼저 한 걸음을 고친다.", processList: [
            ["길을 그린다", "처음 온 사람이 어디를 보고 무엇을 누를지부터 적는다."],
            ["한 장면을 만든다", "설명에 꼭 필요한 동작 하나를 먼저 구현한다. 꾸밈은 그 다음이다."],
            ["짧은 화면에서 다시 걷는다", "모바일과 키보드로 같은 길을 밟는다. 통과한 것과 아직 남은 것을 따로 적는다."],
        ],
        contact: "연락과 기록", journal: "개발기 읽기", github: "GitHub 프로필", website: "이호세 웹사이트",
    },
    en: {
        index: "Scene index", world: "Four seasons", work: "Selected work", process: "How I work", finale: "Coast",
        intro: "Hose Rhee / Web content and interaction", title: "I make paths, then watch where people stop.",
        description: "A way to find a performance; a path across a campus. On a screen or in a place, I start with what someone can do next.",
        selected: "Eight projects", pick: "Choose a project", open: "Open project", private: "Private project · notes only",
        capture: "Screen capture", diagram: "Diagram", readAll: "Notes on each project", decision: "What I changed",
        processTitle: "Fix one step first.", processList: [
            ["Draw the path", "Write down what someone sees first, and what they can do from there."],
            ["Build one scene", "Make the interaction that carries the idea. Leave the ornament until it has a job."],
            ["Walk it again on a small screen", "Use a phone-sized window and a keyboard. Record what passed separately from what is still missing."],
        ],
        contact: "Contact and notes", journal: "Read the development journal", github: "GitHub profile", website: "Hose Rhee’s website",
    },
} as const;

export function nextChapterIndex(key: string, current: number, size: number): number | null {
    if (size < 1) return null;
    switch (key) {
        case "ArrowRight":
        case "ArrowDown": return (current + 1) % size;
        case "ArrowLeft":
        case "ArrowUp": return (current + size - 1) % size;
        case "Home": return 0;
        case "End": return size - 1;
        default: return null;
    }
}
