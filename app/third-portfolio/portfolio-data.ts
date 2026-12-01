export type Bilingual = { en: string; ko: string };

export function textFor(value: Bilingual, locale: "en" | "ko"): string {
    return value[locale];
}

type Credential = {
    id: string;
    date: string;
    name: Bilingual;
    issuer: Bilingual;
    grade: string | null;
    detail: Bilingual;
};

type CapabilityGroup = {
    id: string;
    title: Bilingual;
    description: Bilingual;
    tools: string[];
};

type JourneyStep = { title: Bilingual; detail: Bilingual };
type IaGroup = { title: Bilingual; items: Bilingual[] };
type DesignDecision = { title: Bilingual; detail: Bilingual; source: string };

type AdditionalProject = {
    id: string;
    name: string;
    category: Bilingual;
    description: Bilingual;
    href: string;
    repo: string;
    image?: string;
};

export const profile = {
    name: { en: "Hose Rhee", ko: "이호세" },
    school: { en: "Hanbom High School", ko: "한봄고등학교" },
    department: { en: "2026 Web Content Production Program", ko: "2026 웹콘텐츠 실무양성 과정" },
    intro: {
        en: "I organize information, design the interface, and build it into a working page.",
        ko: "정보를 정리하고 화면을 설계해 직접 구현합니다.",
    },
    statement: {
        en: "I start with what someone needs to do. Then I build the route, check it in the browser, and record what changed and why.",
        ko: "사용자가 하려는 일에서 시작합니다. 그에 맞는 흐름을 만들고, 브라우저에서 확인하고, 무엇을 왜 바꿨는지 기록합니다.",
    },
} satisfies Record<"name" | "school" | "department" | "intro" | "statement", Bilingual>;

// The owner's supplied qualification record is authoritative. English names
// describe the Korean qualifications; grades are kept as separate fields.
export const credentials: readonly Credential[] = [
    {
        id: "information-equipment-operation",
        date: "2026.07",
        name: { en: "Information Equipment Operation Craftsman", ko: "정보기기운용기능사" },
        issuer: { en: "Human Resources Development Service of Korea", ko: "한국산업인력공단" },
        grade: null,
        detail: { en: "Information equipment operation", ko: "정보기기 운용 분야" },
    },
    {
        id: "itq-powerpoint",
        date: "2024.08",
        name: { en: "ITQ PowerPoint (HanShow)", ko: "정보기술자격(ITQ) 한글파워포인트(한쇼)" },
        issuer: { en: "Korea Productivity Center", ko: "한국생산성본부" },
        grade: "B",
        detail: { en: "Presentation authoring", ko: "발표 자료 작성" },
    },
    {
        id: "itq-excel",
        date: "2024.08",
        name: { en: "ITQ Excel (HanCell)", ko: "정보기술자격(ITQ) 한글엑셀(한셀)" },
        issuer: { en: "Korea Productivity Center", ko: "한국생산성본부" },
        grade: "C",
        detail: { en: "Spreadsheet use", ko: "스프레드시트 활용" },
    },
    {
        id: "itq-hangul",
        date: "2024.06",
        name: { en: "ITQ Hangul (word processing)", ko: "정보기술자격(ITQ) 아래한글" },
        issuer: { en: "Korea Productivity Center", ko: "한국생산성본부" },
        grade: "A",
        detail: { en: "Document preparation", ko: "문서 작성" },
    },
];

export const capabilityGroups: readonly CapabilityGroup[] = [
    {
        id: "structure-and-design",
        title: { en: "Plan the route", ko: "이용 흐름 설계" },
        description: {
            en: "I separate user goals, organize the content, and work through the hierarchy in journeys, wireframes, and visual designs.",
            ko: "사용자 목적을 구분하고 정보를 정리합니다. 이용자 여정부터 와이어프레임과 시각 디자인까지, 무엇을 먼저 보여줄지 설계합니다.",
        },
        tools: ["Figma", "FigJam"],
    },
    {
        id: "frontend",
        title: { en: "Build for the browser", ko: "브라우저에서 구현" },
        description: {
            en: "I turn the design into responsive pages with readable text, reusable components, and interactions I can check in the browser.",
            ko: "디자인을 반응형 웹으로 옮깁니다. 읽을 수 있는 텍스트와 재사용할 컴포넌트를 구성하고, 동작을 브라우저에서 확인합니다.",
        },
        tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
        id: "data-and-tools",
        title: { en: "Connect data and tools", ko: "데이터와 도구 연결" },
        description: {
            en: "My projects connect public information to web and MCP interfaces, and a C++ conversion engine to desktop and browser tools.",
            ko: "공공 정보를 웹과 MCP로 연결하고, C++ 변환 엔진을 데스크톱과 브라우저 도구로 확장하는 프로젝트를 만들었습니다.",
        },
        tools: ["C++", "WebAssembly", "REST API", "MCP"],
    },
    {
        id: "ai-and-review",
        title: { en: "Use AI with a review process", ko: "검증을 포함한 AI 활용" },
        description: {
            en: "I define the brief, use AI to draft and compare approaches, review the changes, and verify the result. I own the decisions and the final work.",
            ko: "요구사항을 정하고 AI로 초안과 대안을 만듭니다. 변경 내용을 검토하고 결과를 검증하며, 최종 판단과 결과물은 제가 책임집니다.",
        },
        tools: ["ChatGPT", "Codex", "Git", "GitHub"],
    },
    {
        id: "documentation",
        title: { en: "Explain the decisions", ko: "판단의 근거 전달" },
        description: {
            en: "I keep the source, design reasoning, and implementation connected in presentation materials and a detailed development record.",
            ko: "원본 자료와 디자인 판단, 구현 결과를 연결해 발표 자료와 개발기에 남깁니다. 결과를 보여주고 그 이유까지 설명합니다.",
        },
        tools: ["PowerPoint / HanShow", "Excel / HanCell", "Hangul", "Markdown"],
    },
];

// Original FigJam journeys and IA, read on 1 December 2026.
// These describe the design plan; the live site is separate implementation evidence.
export const visitorSteps: readonly JourneyStep[] = [
    {
        title: { en: "Find a program", ko: "프로그램 찾기" },
        detail: {
            en: "Browse performances, exhibitions, and classes through a list or calendar.",
            ko: "공연·전시·교육을 목록이나 캘린더로 살펴봅니다.",
        },
    },
    {
        title: { en: "Check the details", ko: "상세 정보 확인" },
        detail: {
            en: "Review the date, venue, and information needed to plan the visit.",
            ko: "날짜와 장소를 확인하고 관람에 필요한 정보를 읽습니다.",
        },
    },
    {
        title: { en: "Book or apply", ko: "예매 또는 신청" },
        detail: {
            en: "Continue to the booking or application route for the selected program.",
            ko: "선택한 프로그램의 예매 또는 신청으로 이어집니다.",
        },
    },
];

export const rentalSteps: readonly JourneyStep[] = [
    {
        title: { en: "Understand the hire", ko: "대관 개요 확인" },
        detail: {
            en: "Check the scope, eligible uses, and fee structure.",
            ko: "대관 개요와 이용 대상, 요금 체계를 확인합니다.",
        },
    },
    {
        title: { en: "Choose a space", ko: "시설 확인" },
        detail: {
            en: "Compare venue capacity, equipment, and floor plans.",
            ko: "공간별 규모와 장비, 도면을 비교합니다.",
        },
    },
    {
        title: { en: "Check availability", ko: "일정 확인" },
        detail: {
            en: "Review the venue calendar and related hire notices.",
            ko: "공간별 대관 가능일과 관련 공고를 살펴봅니다.",
        },
    },
    {
        title: { en: "Prepare the application", ko: "절차 확인" },
        detail: {
            en: "Read the application order, required documents, and review criteria.",
            ko: "신청 순서와 필요 서류, 심사 기준을 확인합니다.",
        },
    },
    {
        title: { en: "Submit the application", ko: "대관 신청" },
        detail: {
            en: "Complete the application, with an inquiry route available throughout the process.",
            ko: "신청서를 작성해 제출합니다. 문의 경로는 모든 단계에서 열어 둡니다.",
        },
    },
];

export const iaGroups: readonly IaGroup[] = [
    {
        title: { en: "Programs", ko: "프로그램" },
        items: [
            { en: "Performances", ko: "공연" },
            { en: "Exhibitions", ko: "전시" },
            { en: "Education", ko: "교육" },
            { en: "Special and season programs", ko: "기획·시즌 프로그램" },
        ],
    },
    {
        title: { en: "Venue hire", ko: "대관" },
        items: [
            { en: "Hire overview", ko: "대관안내" },
            { en: "Venues", ko: "대관시설" },
            { en: "Availability", ko: "대관일정" },
            { en: "Procedure", ko: "대관절차" },
            { en: "Application", ko: "대관신청" },
            { en: "Hire inquiries", ko: "대관문의" },
        ],
    },
    {
        title: { en: "Visit guide", ko: "이용안내" },
        items: [
            { en: "Spaces and seating", ko: "공간안내" },
            { en: "Directions and parking", ko: "오시는 길·주차" },
            { en: "Facilities", ko: "편의시설" },
            { en: "Accessibility", ko: "장애인 이용안내" },
            { en: "Visitor guidelines", ko: "관람 유의사항" },
            { en: "Customer support", ko: "고객지원" },
        ],
    },
    {
        title: { en: "News and benefits", ko: "소식과 혜택" },
        items: [
            { en: "Announcements", ko: "공지사항" },
            { en: "Events", ko: "이벤트" },
            { en: "Newsletters and Sejong Culture N", ko: "뉴스레터·세종문화N" },
            { en: "Membership", ko: "멤버십" },
        ],
    },
    {
        title: { en: "Sejong Center", ko: "세종문화회관" },
        items: [
            { en: "About the institution", ko: "기관소개" },
            { en: "Seoul Metropolitan Arts Groups", ko: "서울시예술단" },
            { en: "ESG", ko: "ESG" },
            { en: "Information disclosure", ko: "정보공개" },
            { en: "Partnerships and sponsorship", ko: "협력 및 협찬" },
            { en: "Support Sejong", ko: "후원" },
        ],
    },
];

export const sejongDecisions: readonly DesignDecision[] = [
    {
        title: { en: "One performance leads", ko: "첫 화면의 주인공은 하나" },
        detail: {
            en: "The reference studies had specific jobs: Modu Art Theater for purpose-based grouping, Performing Arts Market in Seoul for a single leading subject, and Gangjin Culture and Tourism Foundation for a clear action in each section. I applied those principles to the hierarchy, rather than borrowing a surface style.",
            ko: "모두예술극장에서는 목적별 정보 분리, 서울아트마켓에서는 하나의 핵심을 크게 보여주는 방식, 강진군문화관광재단에서는 섹션마다 분명한 행동을 제시하는 방식을 참고했습니다. 각 원칙을 화면의 우선순위에 연결했습니다.",
        },
        source: "https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2697-724",
    },
    {
        title: { en: "Ready to book, or still exploring", ko: "이미 정한 사람과 아직 고르는 사람" },
        detail: {
            en: "The main-content plan separates a quick route for visitors who already know their date from program exploration for those still choosing. Date-led booking and category-led discovery therefore have different roles on the same page.",
            ko: "메인 콘텐츠 기획에서 이미 일정을 정한 사람의 빠른 예매와 아직 고르는 사람의 프로그램 탐색을 나눴습니다. 날짜를 중심으로 움직이는 예약과 유형을 중심으로 살펴보는 탐색에 각각의 역할을 주었습니다.",
        },
        source: "https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=299-1657",
    },
    {
        title: { en: "Two goals, two routes", ko: "목적에 따라 나눈 두 경로" },
        detail: {
            en: "I separated finding a performance from hiring a venue. Both routes keep common visit information and support within reach.",
            ko: "공연을 찾는 관람객과 공간을 빌리는 대관 이용자의 흐름을 나눴습니다. 공통 이용안내와 문의는 어느 경로에서도 찾을 수 있게 설계했습니다.",
        },
        source: "https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=13-3633",
    },
    {
        title: { en: "A calendar within the catalog", ko: "목록 안에서 바꾸는 캘린더" },
        detail: {
            en: "In the information architecture, I planned list and calendar views within each program category, keeping dates and program discovery together.",
            ko: "정보구조에서 공연·전시·교육 목록에 리스트와 캘린더 보기를 함께 배치했습니다. 날짜 확인과 프로그램 탐색이 한 흐름 안에서 이어지도록 계획했습니다.",
        },
        source: "https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=73-1092",
    },
    {
        title: { en: "Essentials beside the action", ko: "선택에 필요한 정보를 행동 곁에" },
        detail: {
            en: "I placed the performance artwork, date, and venue alongside details and booking actions, so the next step follows the information needed to choose.",
            ko: "공연 이미지에 날짜와 장소, 상세 정보와 예매 버튼을 함께 배치했습니다. 선택에 필요한 정보를 읽은 자리에서 다음 행동으로 이어지게 했습니다.",
        },
        source: "https://github.com/hslcrb/resejongnewpac-himedia/blob/main/components/HeroSlide.tsx",
    },
    {
        title: { en: "Clear booking states", ko: "구분이 명확한 예매 상태" },
        detail: {
            en: "The booking demo models temporary seat holds and unpaid reservations as separate states. It demonstrates the flow without creating a real booking or issuing tickets.",
            ko: "예매 데모는 임시 좌석 홀드와 미결제 예약을 별도 상태로 다룹니다. 실제 예약이나 티켓 발권 없이 예매 흐름을 살펴보는 시연입니다.",
        },
        source: "https://github.com/hslcrb/resejongnewpac-himedia/blob/main/src/booking/experience-gateway.ts",
    },
];

export const hetrasDecisions: readonly DesignDecision[] = [
    {
        title: { en: "Product first", ko: "첫 화면에서 제품부터" },
        detail: {
            en: "I brought the tube, product name, 50 mL size, and representative No.17 Fig scent into the opening, while retaining the cream and brown palette.",
            ko: "튜브와 제품명, 50 mL 용량, 대표 향인 No.17 피그를 첫 화면에 배치했습니다. 기존의 크림색과 갈색은 이어 갔습니다.",
        },
        source: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-595",
    },
    {
        title: { en: "Room for the scent notes", ko: "향 노트에 충분한 공간" },
        detail: {
            en: "I gave the existing Fig notes a full-width sequence. Coconut, lily of the valley, and wood provide representative cues from the first impression to the dry-down.",
            ko: "기존 피그 향 노트에 화면 전체의 폭을 주었습니다. 코코넛, 은방울꽃, 우디 향을 대표 단서로 삼아 첫 향부터 잔향까지 순서대로 읽게 했습니다.",
        },
        source: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-610",
    },
    {
        title: { en: "Three steps to use", ko: "세 단계로 읽는 사용법" },
        detail: {
            en: "I organized application into take, spread, and massage. The final design pairs one large application photograph with three short steps.",
            ko: "덜기, 펴 바르기, 마사지하기로 사용법을 나눴습니다. 최종 디자인에서는 큰 사용 장면 사진 한 장 아래에 세 단계를 배치했습니다.",
        },
        source: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-668",
    },
    {
        title: { en: "From the frame to the page", ko: "디자인에서 웹페이지로" },
        detail: {
            en: "I built the detail page with HTML, CSS, and JavaScript. Scent descriptions and actions remain readable web content alongside the artwork.",
            ko: "HTML, CSS, JavaScript로 상세 페이지를 구현했습니다. 향 설명과 다음 행동을 안내하는 문구는 이미지와 함께 읽을 수 있는 웹 텍스트로 구성했습니다.",
        },
        source: "https://github.com/hslcrb/hifive-himedia-sangse/blob/main/public/detail.html",
    },
];

// Scope and destinations are supported by lib/content.ts and docs/content-sources.md.
// Additional work follows the two featured 2026 coursework case studies.
export const moreProjects: readonly AdditionalProject[] = [
    {
        id: "labelstudio",
        name: "LabelStudio",
        category: { en: "Design tools", ko: "디자인 도구" },
        description: {
            en: "A local workspace for .fig files, with modes for design, media, and code.",
            ko: ".fig 파일을 다루며 디자인, 미디어, 코드 작업을 한곳으로 모은 로컬 작업 공간입니다.",
        },
        href: "https://github.com/hslcrb/LabelStudio",
        repo: "https://github.com/hslcrb/LabelStudio",
    },
    {
        id: "pka2xml",
        name: "pka2xml",
        category: { en: "File conversion and inspection", ko: "파일 변환과 분석" },
        description: {
            en: "A Packet Tracer toolkit with a shared C++ conversion engine for command-line, desktop, and browser interfaces.",
            ko: "공통 C++ 변환 엔진을 명령줄, 데스크톱, 브라우저에서 사용하는 Packet Tracer 파일 변환·분석 도구입니다.",
        },
        href: "https://github.com/hslcrb/pka2xml_hslcrb-vendored",
        repo: "https://github.com/hslcrb/pka2xml_hslcrb-vendored",
    },
    {
        id: "hanbom-data",
        name: "HANBOM DATA",
        category: { en: "School information and public data", ko: "학교 정보와 공공 데이터" },
        description: {
            en: "An independently built, unofficial service connecting school information through a website, REST API, and read-only MCP tools.",
            ko: "학교 정보를 웹사이트, REST API, 읽기 전용 MCP 도구로 연결한 독립적인 비공식 서비스입니다.",
        },
        href: "https://data.hanbom.rhee.life",
        repo: "https://github.com/hslcrb/mcp-for-hanbom",
    },
    {
        id: "samsung-lions-concept",
        name: "Blue is our home",
        category: { en: "Independent fan concept", ko: "독립 팬 콘셉트" },
        description: {
            en: "An unofficial Samsung Lions fan concept, built as a Next.js web experience.",
            ko: "Next.js로 구현한 삼성 라이온즈 팬 콘셉트 웹사이트입니다. 구단의 공식 웹사이트가 아닌 독립 작업입니다.",
        },
        href: "https://sl.rhee.life",
        repo: "https://github.com/hslcrb/samsung_Lions-newwebapp",
    },
];
