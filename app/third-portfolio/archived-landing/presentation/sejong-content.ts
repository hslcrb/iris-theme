import type { PresentationData, PresentationImage } from "./types";

const site = "https://renewsejongpac.rhee.life";
const board = "https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/";
const design = "https://www.figma.com/design/iCWttXYRyKdNfveOn1iuNw/";
const projectAssets = "/old-third-portfolio/projects/sejong";
const presentationAssets = `${projectAssets}/presentation`;

const home: PresentationImage = {
    src: `${projectAssets}/03-home.webp`,
    width: 1440,
    height: 1000,
    alt: "하나의 공연을 크게 보여주는 세종문화회관 리뉴얼 첫 화면",
    label: "세종문화회관 리뉴얼 첫 화면",
    source: `${site}/`,
    position: "top",
};

const programs: PresentationImage = {
    src: `${projectAssets}/04-programs.webp`,
    width: 1440,
    height: 1000,
    alt: "공연과 전시, 교육을 탐색하는 세종문화회관 프로그램 화면",
    label: "세종문화회관 프로그램 탐색 화면",
    source: `${site}/programs/`,
    position: "top",
};

const visit: PresentationImage = {
    src: `${projectAssets}/05-visit.webp`,
    width: 1440,
    height: 1000,
    alt: "관람 전에 필요한 정보를 모은 세종문화회관 이용안내 화면",
    label: "세종문화회관 이용안내 화면",
    source: `${site}/visit/`,
    position: "top",
};

const journeys: PresentationImage = {
    src: `${presentationAssets}/01-figjam-visitor-journeys.png`,
    width: 2400,
    height: 1322,
    alt: "피그잼 원본 도식. 관람객은 공연·전시 찾기, 상세 확인, 예매로 이동하고 대관 이용자는 개요, 시설, 일정, 절차를 확인한 뒤 신청한다",
    label: "피그잼 원본 · 두 가지 이용자 여정",
    source: `${board}?node-id=13-3633`,
};

const architecture: PresentationImage = {
    src: `${presentationAssets}/02-figjam-information-architecture.png`,
    width: 4800,
    height: 1441,
    alt: "피그잼 원본 정보구조. 프로그램, 대관, 이용안내, 소식과 혜택, 세종문화회관의 다섯 메뉴와 하위 항목",
    label: "피그잼 원본 · 전체 정보구조",
    source: `${board}?node-id=73-1092`,
};

const wireNavigation: PresentationImage = {
    src: `${presentationAssets}/03-figjam-wireframe-navigation.png`,
    width: 1012,
    height: 46,
    alt: "피그잼 와이어프레임에 배치된 프로그램, 대관, 이용안내, 소식과 혜택, 세종문화회관 메뉴",
    label: "피그잼 와이어프레임 원본 · 다섯 메뉴",
    source: `${board}?node-id=280-1599`,
};

const wireHover: PresentationImage = {
    src: `${presentationAssets}/04-figjam-wireframe-hover.png`,
    width: 441,
    height: 463,
    alt: "피그잼 와이어프레임 원본. 세로로 쌓인 카드에 호버 동작을 메모한 설계안",
    label: "피그잼 와이어프레임 원본 · 호버 카드 설계",
    source: `${board}?node-id=280-1690`,
};

const bookingInitial: PresentationImage = {
    src: `${presentationAssets}/05-figma-booking-initial.png`,
    width: 1321,
    height: 1124,
    alt: "피그마 예약 화면 원본. 날짜에 맞는 프로그램을 보여주고, 프로그램을 선택하기 전에는 회차와 인원 선택 및 예매 버튼을 비활성화한 상태",
    label: "피그마 원본 · 예약 화면의 선택 전 상태",
    source: `${design}?node-id=81-91748`,
};

const bookingSelected: PresentationImage = {
    src: `${presentationAssets}/06-figma-booking-selected.png`,
    width: 1321,
    height: 1124,
    alt: "피그마 예약 화면 원본. 일무 프로그램이 선택되고 회차와 인원, 공연 예매 버튼이 활성화된 상태",
    label: "피그마 원본 · 예약 화면의 선택 후 상태",
    source: `${design}?node-id=81-97126`,
};

export const sejongPresentation: PresentationData = {
    id: "sejong",
    name: "세종문화회관",
    subtitle: "관람과 대관을 위한 정보구조 설계",
    description: "관람객과 대관 이용자의 목적을 나누고, 정보의 순서를 다시 설계한 세종문화회관 웹사이트 리뉴얼입니다.",
    liveHref: `${site}/`,
    sourceHref: "https://github.com/hslcrb/himedia_hifive_writes_museum_archives/blob/main/26.12.02.%EB%B0%9C%ED%91%9C/Note.md",
    slides: [
        {
            id: "opening",
            label: "문제에서 출발",
            title: "세종문화회관\n웹사이트 리뉴얼",
            body: "같은 비중의 공연 네 개가 놓인 첫 화면을, 관람객과 대관 이용자의 목적에 따라 재구성했습니다.",
            notes: "세종문화회관 사이트 첫 화면을 보면 공연 네 개가 똑같은 크기로 동시에 나옵니다.  다 중요해 보이는데, 그래서 오히려 뭘 먼저 봐야 할지 모르겠더라고요. 세종문화회관 사이트를 리뉴얼한 이호세입니다.",
            kind: "cover",
            images: [home],
            beats: [
                { fact: 0, body: "기존 첫 화면에는 공연 네 개가 똑같은 크기로 동시에 나왔습니다" },
                { fact: 0, title: "무엇을 먼저\n봐야 할까", highlight: "무엇을 먼저", body: "다 중요해 보이지만, 그래서 오히려 먼저 볼 것을 정하기 어려웠습니다" },
                { fact: 2, body: "세종문화회관 사이트를 리뉴얼한 이호세입니다" },
            ],
            facts: [
                { label: "기존 첫 화면", value: "같은 비중의 공연 네 개" },
                { label: "이용 목적", value: "관람과 대관" },
                { label: "설계 기준", value: "목적에 맞는 정보의 순서" },
            ],
        },
        {
            id: "audience-question",
            label: "이용자의 목적",
            title: "이 사이트는\n누가 쓰나",
            body: "분석하면서 가장 먼저 정리한 질문입니다",
            notes: "분석하면서 제가 제일 먼저 정리한 건 '이 사이트는 누가 쓰나'였습니다.  공연 보러 오는 관객도 있지만, 공연장을 빌리려는 단체도 있습니다.  그런데 기존 메인은 공연, 멤버십, 새소식, 대관공고, 티켓오픈이 줄줄이 이어져서, 내가 필요한 정보를 직접 찾아내야 했습니다.  콘텐츠가 많은 게 문제 가 아니라, 순서가 없는 게 문제라고 봤습니다.",
            kind: "question",
            beats: [
                { title: "이 사이트는\n누가 쓰나", highlight: "누가", body: "이용자의 목적부터 나눴습니다" },
                { title: "공연을 보러 오는\n관람객", highlight: "관람객", body: "보고 싶은 프로그램과 관람에 필요한 정보를 찾습니다" },
                { title: "공연장을 빌리는\n대관 이용자", highlight: "대관 이용자", body: "시설과 일정, 대관 절차를 확인합니다" },
                { title: "콘텐츠의 양보다\n정보의 순서", highlight: "정보의 순서", body: "관람과 대관의 정보를 목적에 맞게 다시 배치했습니다" },
            ],
        },
        {
            id: "reference-decisions",
            label: "세 기관에서 가져온 기준",
            title: "세 기관에서 정한\n설계 기준",
            body: "목적별 정보 구분, 대표 공연 하나, 섹션별 다음 행동을 설계 기준으로 삼았습니다.",
            notes: "레퍼런스는 공연 기관 세 곳을 봤습니다. 모두예술극장에서는 목적별로 정보를 나누는 방식을,  서울아트마켓에서는 첫 화면에 핵심 하나만 크게 보여주는 방식을, 강진군문화관광재단에서는  섹션마다 해야 할 행동을 분명하게 주는 방식을 가져왔습니다.",
            kind: "explore",
            choices: [
                {
                    id: "purpose",
                    label: "목적별 정보",
                    title: "모두예술극장 · 목적별 정보",
                    body: "관람과 대관의 경로를 나누고, 공통 이용안내는 두 경로에서 접근하게 했습니다.",
                    image: journeys,
                    facts: ["관람객 경로", "대관 이용자 경로", "공통 이용안내"],
                },
                {
                    id: "one-focus",
                    label: "하나의 핵심",
                    title: "서울아트마켓 · 대표 공연",
                    body: "첫 화면에서 공연 하나를 크게 보여주고, 곧 예매가 열리는 티켓오픈 정보는 오른쪽에 배치했습니다.",
                    image: home,
                    facts: ["대표 공연", "티켓오픈 정보", "분명한 우선순위"],
                },
                {
                    id: "next-action",
                    label: "분명한 다음 행동",
                    title: "강진군문화관광재단 · 섹션별 행동",
                    body: "일정·예매, 단체 관람, 대관으로 향하는 입구를 나누고, 관람 전에 필요한 정보는 방문 계획으로 모았습니다.",
                    image: visit,
                    facts: ["일정·예매", "단체 관람", "대관"],
                },
            ],
        },
        {
            id: "information-architecture",
            label: "실제 피그잼 설계",
            title: "다섯 메뉴와\n두 가지 이용자 여정",
            body: "관람과 대관의 출발점을 나누고, 공통 이용안내는 두 경로에서 찾을 수 있게 했습니다.",
            notes: "메뉴는 프로그램, 대관, 이용안내, 소식과 혜택, 세종문화회관 5개로 줄였습니다. 관객 메뉴와 대관 메뉴를 처음부터 나눈 겁니다.",
            kind: "map",
            images: [architecture, journeys],
            choices: [
                {
                    id: "architecture",
                    label: "전체 정보구조",
                    title: "목적에 따라 나눈 다섯 개의 메뉴",
                    body: "프로그램과 대관을 구분하고, 이용안내·소식·기관 정보는 공통으로 제공합니다.",
                    image: architecture,
                    facts: ["프로그램", "대관", "이용안내", "소식과 혜택", "세종문화회관"],
                },
                {
                    id: "journeys",
                    label: "이용자 여정",
                    title: "관람객과 대관 이용자 여정",
                    body: "관람객과 대관 이용자에게 필요한 정보를 각각의 순서로 정리했습니다.",
                    image: journeys,
                    facts: ["공연·전시 찾기 → 상세 확인 → 예매", "대관 개요 → 시설 → 일정 → 절차 → 신청"],
                },
            ],
        },
        {
            id: "wireframe-to-screen",
            label: "와이어프레임에서 첫 화면으로",
            title: "대표 공연과\n티켓오픈 정보",
            body: "피그잼에서 메뉴와 카드 반응을 정리한 뒤, 대표 공연과 티켓오픈 정보를 배치했습니다.",
            notes: "첫 화면은 공연 하나만 크게 보여주고, 오른쪽에 곧 예매가 열리는 티켓오픈 정보를 붙였습니다.",
            kind: "explore",
            choices: [
                {
                    id: "home",
                    label: "완성 화면",
                    title: "대표 공연과 티켓오픈 정보를 함께",
                    body: "대표 공연 하나와 곧 예매가 열리는 공연 정보를 함께 배치했습니다.",
                    image: home,
                    href: `${site}/`,
                },
                {
                    id: "hover-wireframe",
                    label: "카드 와이어프레임",
                    title: "호버 카드 설계",
                    body: "피그잼에서 카드의 겹침과 호버 반응을 검토한 원본입니다.",
                    image: wireHover,
                    href: wireHover.source,
                },
                {
                    id: "navigation-wireframe",
                    label: "메뉴 와이어프레임",
                    title: "정보구조를 실제 메뉴 배치로",
                    body: "정보구조에서 정한 다섯 메뉴를 실제 위치에 배치한 피그잼 원본입니다.",
                    image: wireNavigation,
                    href: wireNavigation.source,
                },
            ],
        },
        {
            id: "purpose-pathways",
            label: "목적별 바로가기",
            title: "일정·예매\n단체 관람·대관",
            body: "첫 화면 아래에 일정·예매, 단체 관람, 대관으로 바로 이동하는 세 경로를 뒀습니다.",
            notes: "바로 밑에 일정·예매, 단체 관람, 대관 세 갈래를 둬서 관객이든 대관 담당자든 여기서 바로 자기 길로 갈 수 있습니다.",
            kind: "sequence",
            images: [home],
            choices: [
                {
                    id: "programs",
                    label: "일정·예매",
                    title: "프로그램과 일정 탐색",
                    body: "공연·전시·교육을 살펴보고, 관람할 일정을 고릅니다.",
                    image: programs,
                    href: `${site}/programs/`,
                    facts: ["공연", "전시", "교육"],
                },
                {
                    id: "group",
                    label: "단체 관람",
                    title: "단체관람 안내와 신청",
                    body: "단체관람 안내와 신청으로 바로 연결합니다.",
                    image: visit,
                    href: `${site}/visit/group/`,
                    facts: ["단체관람 안내", "신청"],
                },
                {
                    id: "rental",
                    label: "대관",
                    title: "대관 시설·일정·절차",
                    body: "대관 시설과 일정을 확인하고, 절차를 살핀 뒤 신청하도록 연결합니다.",
                    image: journeys,
                    href: `${site}/rental/`,
                    facts: ["시설 확인", "일정 확인", "절차와 신청"],
                },
            ],
        },
        {
            id: "calendar-and-programs",
            label: "날짜에서 예약으로",
            title: "날짜를 누르면\n프로그램과 회차까지",
            body: "보기만 하던 캘린더에서 날짜별 프로그램과 회차·인원 선택으로 이어지게 했습니다",
            notes: "기존 캘린더는 보기만 하는 달력이었는데, 날짜를 누르면 그날 프로그램이 나오고 회차랑 인원까지 고를 수 있게 했습니다.",
            kind: "explore",
            choices: [
                {
                    id: "date-first",
                    label: "날짜 선택",
                    title: "날짜별 프로그램 확인",
                    body: "날짜를 선택한 뒤 해당 프로그램을 확인하고, 회차와 인원을 고르는 흐름으로 이어집니다.",
                    image: bookingInitial,
                    facts: ["날짜 선택", "프로그램 확인", "회차·인원 선택"],
                    href: `${site}/booking/experience/`,
                },
                {
                    id: "program-selected",
                    label: "회차·인원 선택",
                    title: "선택한 프로그램에서 예매로",
                    body: "프로그램을 선택하면 회차·인원 선택과 예매 버튼이 활성화됩니다.",
                    image: bookingSelected,
                    facts: ["프로그램 선택 표시", "회차·인원 선택 활성화", "예매 버튼 활성화"],
                    href: `${site}/booking/experience/`,
                },
            ],
            links: [{ label: "관람예약 체험 열기", href: `${site}/booking/experience/` }],
        },
        {
            id: "program-categories",
            label: "프로그램 유형",
            title: "공연·전시·교육\n세 가지 탭",
            body: "프로그램을 공연, 전시, 교육 탭으로 나눴습니다",
            notes: "프로그램은 공연, 전시, 교육 탭으로 나눴습니다.",
            kind: "focus",
            images: [programs],
            facts: [
                { label: "프로그램", value: "공연" },
                { label: "프로그램", value: "전시" },
                { label: "프로그램", value: "교육" },
            ],
        },
        {
            id: "visit-planning",
            label: "방문 계획",
            title: "주차·좌석·접근성을\n방문 계획으로",
            body: "오시는 길에 주차·좌석·접근성 정보를 더해 관람 전 필요한 안내를 묶었습니다.",
            notes: "기존에는 아이콘 하나였던 오시는 길을, 주차, 좌석, 접근성까지 묶어서 '방문 계획' 섹션으로 만들었습니다.",
            kind: "focus",
            images: [visit],
            facts: [
                { label: "이동", value: "오시는 길·주차" },
                { label: "공간", value: "공연장·좌석 안내" },
                { label: "접근성", value: "이용안내·편의시설" },
            ],
            links: [{ label: "이용안내 화면 열기", href: `${site}/visit/` }],
        },
        {
            id: "review-process",
            label: "인공지능으로 확인한 설계",
            title: "인공지능을 활용한\n메뉴 구조 검토",
            body: "인공지능으로 메뉴 구조와 레퍼런스 반영 여부를 검토하고, 빠진 부분을 보완했습니다.",
            notes: "AI는 만들 때보다 확인할 때 많이 썼습니다. 제가 짠 메뉴 구조를 AI한테 보여주고,  레퍼런스에서 정한 방향이 실제로 반영됐는지 검토해달라고 했습니다. 거기서 빠진 걸 다시 채워 넣었습니다.",
            kind: "sequence",
            choices: [
                {
                    id: "review-purpose",
                    label: "목적",
                    title: "관람과 대관의 길이 구분되는가",
                    body: "내가 설계한 메뉴 구조를 기준으로, 서로 다른 이용 목적이 화면에 분명하게 드러나는지 확인했습니다.",
                    image: architecture,
                },
                {
                    id: "review-priority",
                    label: "우선순위",
                    title: "첫 화면에서 무엇을 먼저 보는가",
                    body: "핵심 하나를 먼저 보여주려던 방향이 대표 공연과 티켓오픈 정보의 배치에 남아 있는지 점검했습니다.",
                    image: home,
                },
                {
                    id: "review-action",
                    label: "다음 행동",
                    title: "정보를 읽은 뒤 갈 곳이 보이는가",
                    body: "목적별 바로가기, 프로그램 탐색, 방문 계획이 다음 행동으로 자연스럽게 이어지는지 다시 살폈습니다.",
                    image: visit,
                },
            ],
        },
        {
            id: "closing",
            label: "세종문화회관 리뉴얼",
            title: "이용 목적에 맞춘\n정보의 순서",
            body: "콘텐츠를 지우기보다 관람객과 대관 이용자에게 필요한 순서로 다시 배치했습니다.",
            notes: "처음엔 콘텐츠를 줄여야 하나 고민했는데, 지우기보다 누구를 위한 정보인지 나눠서 순서를 다시 정했습니다. 감사합니다.",
            kind: "outro",
            images: [home],
            facts: [
                { label: "이용자", value: "관람객과 대관 이용자" },
                { label: "구조", value: "다섯 메뉴와 목적별 입구" },
                { label: "경험", value: "탐색에서 방문 계획까지" },
            ],
            links: [
                { label: "세종문화회관 리뉴얼 보기", href: `${site}/` },
                { label: "피그잼 설계 원본 보기", href: `${board}?node-id=73-1092` },
            ],
        },
    ],
    next: {
        label: "포트폴리오 돌아가기",
        title: "이호세의 포트폴리오",
        href: "/old-third-portfolio/ko/",
        image: home,
    },
};
