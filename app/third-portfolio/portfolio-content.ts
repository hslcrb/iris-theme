import type { PortfolioLocale } from "./locale";

export type LocalizedText = Readonly<Record<PortfolioLocale, string>>;

export function localize(value: LocalizedText, locale: PortfolioLocale): string {
    return value[locale];
}

export const portfolioCopy = {
    en: {
        work: "Work",
        about: "About",
        credentials: "Qualifications",
        contact: "Contact",
        language: "Portfolio language",
        selectedWork: "Selected work, 2026",
        workHeading: "The work comes first",
        workIntroduction: "A cultural website and a product detail page. Two different subjects, built around what someone needs to do next.",
        viewProject: "Explore the project",
        liveSite: "Open live site",
        sourceCode: "View source",
        designFile: "Open Figma",
        presentation: "Presentation",
        projectBook: "Project book",
        originalAnalysis: "Original analysis",
        wireframe: "Wireframe",
        designReason: "Why this design",
        myRole: "My contribution",
        technology: "Built with",
        preview: "Try the preview",
        closePreview: "Close preview",
        openFullSite: "Open full website",
        previewUnavailable: "The full project is available in its own tab.",
        previousProject: "Previous project",
        nextProject: "Next project",
        pauseGallery: "Pause gallery motion",
        resumeGallery: "Resume gallery motion",
        moreWork: "More things I build",
        moreWorkIntroduction: "The 2026 projects lead here. My wider work continues in tools, public data and open source.",
        allRepositories: "Browse my GitHub",
        aboutHeading: "I think through making",
        education: "Education",
        location: "Based in",
        portraitAlt: "Portrait of Hose Rhee",
        capabilities: "From an idea to a working page",
        qualificationsHeading: "Practice, backed by qualifications",
        qualificationDetails: "Qualification details",
        issuer: "Issued by",
        issued: "Awarded",
        grade: "Grade",
        nationalQualification: "National technical qualification",
        itqQualification: "Information Technology Qualification",
        issuerInformation: "About this qualification",
        contactHeading: "Let’s build what comes next",
        contactIntroduction: "Look through the work. Ask about a decision. Tell me what you are building.",
        email: "Write to me",
        mainSite: "Main portfolio",
        journal: "Development journal",
        backToWork: "Back to the work",
    },
    ko: {
        work: "작업",
        about: "소개",
        credentials: "자격증",
        contact: "연락",
        language: "포트폴리오 언어",
        selectedWork: "2026 주요 작업",
        workHeading: "작업부터 보여드릴게요",
        workIntroduction: "문화공간의 웹사이트와 제품 상세페이지. 서로 다른 대상에서도, 다음 행동에 필요한 정보부터 설계했습니다.",
        viewProject: "프로젝트 살펴보기",
        liveSite: "실제 사이트 열기",
        sourceCode: "소스 코드 보기",
        designFile: "피그마 열기",
        presentation: "발표자료",
        projectBook: "프로젝트북",
        originalAnalysis: "원본 분석자료",
        wireframe: "와이어프레임",
        designReason: "이렇게 설계한 이유",
        myRole: "담당한 작업",
        technology: "사용한 기술",
        preview: "직접 둘러보기",
        closePreview: "미리보기 닫기",
        openFullSite: "전체 사이트 열기",
        previewUnavailable: "전체 프로젝트를 새 탭에서 볼 수 있습니다.",
        previousProject: "이전 프로젝트",
        nextProject: "다음 프로젝트",
        pauseGallery: "갤러리 움직임 멈추기",
        resumeGallery: "갤러리 움직임 재생",
        moreWork: "계속 만들고 있는 것들",
        moreWorkIntroduction: "2026년 작업을 중심으로, 도구와 공공데이터, 오픈소스로 이어지는 작업도 함께 소개합니다.",
        allRepositories: "깃허브 둘러보기",
        aboutHeading: "만들면서 생각합니다",
        education: "학교와 전공",
        location: "사는 곳",
        portraitAlt: "이호세의 프로필 사진",
        capabilities: "아이디어를 작동하는 화면으로",
        qualificationsHeading: "꾸준히 쌓아온 자격",
        qualificationDetails: "자격증 상세정보",
        issuer: "발급기관",
        issued: "취득일",
        grade: "등급",
        nationalQualification: "국가기술자격",
        itqQualification: "정보기술자격",
        issuerInformation: "자격 종목 안내",
        contactHeading: "다음 작업을 함께 만들어요",
        contactIntroduction: "작업을 살펴보고, 선택의 이유를 물어보세요. 만들고 싶은 이야기도 기다립니다.",
        email: "메일 보내기",
        mainSite: "메인 포트폴리오",
        journal: "개발기",
        backToWork: "작업으로 돌아가기",
    },
} as const;

export const profile = {
    name: { en: "Hose Rhee", ko: "이호세" },
    alias: "IRIS",
    school: { en: "Hanbom High School", ko: "한봄고등학교" },
    department: { en: "Big Data Information Department", ko: "빅데이터정보과" },
    location: { en: "Suwon, South Korea", ko: "대한민국 수원" },
    introduction: {
        en: "I start with what someone needs, then build the screen around it. Research, visual design and code are parts of the same work.",
        ko: "누가 무엇을 하려는지부터 봅니다. 그다음 화면을 설계하고, 직접 만듭니다. 조사와 디자인, 코드를 하나의 작업으로 이어갑니다.",
    },
    practice: {
        en: "I use AI to explore and implement ideas, then inspect the result, test its behavior and keep the decisions in a development journal.",
        ko: "AI와 함께 아이디어를 넓히고 구현합니다. 결과는 직접 살피고, 동작을 확인하고, 선택한 이유를 개발기에 남깁니다.",
    },
    portrait: { src: "/third-portfolio/profile/rhee-hose.png", width: 413, height: 531 },
    email: "hee@rheehose.com",
    github: "https://github.com/hslcrb",
    mainSite: "https://www.iris.rhee.life/",
} satisfies {
    name: LocalizedText;
    alias: string;
    school: LocalizedText;
    department: LocalizedText;
    location: LocalizedText;
    introduction: LocalizedText;
    practice: LocalizedText;
    portrait: { src: string; width: number; height: number };
    email: string;
    github: string;
    mainSite: string;
};

export type ProjectDecision = Readonly<{
    title: LocalizedText;
    description: LocalizedText;
}>;

export type FeaturedProject = Readonly<{
    id: "sejong" | "hetras";
    title: LocalizedText;
    category: LocalizedText;
    summary: LocalizedText;
    contribution: LocalizedText;
    scope: LocalizedText;
    technology: readonly string[];
    image: { src: string; width: number; height: number; alt: LocalizedText };
    decisions: readonly ProjectDecision[];
    links: { live: string; source: string; figma: string; presentation: string; projectBook?: string };
}>;

export const featuredProjects: readonly FeaturedProject[] = [
    {
        id: "sejong",
        title: { en: "Sejong Center", ko: "세종문화회관" },
        category: { en: "Website renewal", ko: "웹사이트 리뉴얼" },
        summary: {
            en: "From finding a performance to planning the visit. A cultural website organized around the visitor’s next choice.",
            ko: "공연을 발견하는 순간부터 방문을 준비하기까지. 관람객의 다음 선택을 중심으로 다시 구성한 문화공간의 웹사이트입니다.",
        },
        contribution: {
            en: "Research, information architecture, interaction design, visual design and frontend implementation",
            ko: "사이트 분석, 정보구조 설계, 인터랙션·비주얼 디자인, 프런트엔드 구현",
        },
        scope: { en: "Independent renewal study", ko: "개인 리뉴얼 프로젝트" },
        technology: ["Figma", "Next.js", "React", "TypeScript", "CSS"],
        image: {
            src: "/images/portfolio/sejong-home-ilmu.webp",
            width: 1440,
            height: 1000,
            alt: {
                en: "Sejong Center renewal homepage showing Ilmu with performance information",
                ko: "일무 공연 이미지와 공연 정보를 함께 배치한 세종문화회관 리뉴얼 첫 화면",
            },
        },
        decisions: [
            {
                title: { en: "Separate the reasons for visiting", ko: "방문 목적에 따라 길을 나누기" },
                description: {
                    en: "A performance visit and a venue rental begin with different questions. The analysis separates those journeys before arranging the navigation.",
                    ko: "공연을 관람하는 사람과 공간을 대관하는 사람의 질문은 다릅니다. 두 여정을 나눈 뒤 내비게이션과 정보 순서를 정했습니다.",
                },
            },
            {
                title: { en: "Keep the essentials beside the artwork", ko: "공연 이미지 곁에 필요한 정보 두기" },
                description: {
                    en: "Date, venue, details and booking actions sit close to the performance. The image creates interest; the information makes the next choice possible.",
                    ko: "공연 이미지와 날짜, 장소, 상세정보와 예매 동선을 가깝게 배치했습니다. 관심을 끄는 장면에서 실제 선택으로 이어지도록 했습니다.",
                },
            },
            {
                title: { en: "Make the route work", ko: "설계한 길을 실제 화면으로 잇기" },
                description: {
                    en: "Program filters, search and visit information share one interface. The separate booking demonstration explains seat holds and unpaid reservations without issuing a real ticket.",
                    ko: "프로그램 필터와 검색, 방문 정보를 하나의 인터페이스로 연결했습니다. 별도의 예매 데모는 좌석 임시 선택과 미결제 예약을 구분하며, 실제 티켓을 발급하지 않습니다.",
                },
            },
        ],
        links: {
            live: "https://renewsejongpac.rhee.life/",
            source: "https://github.com/hslcrb/resejongnewpac-himedia",
            figma: "https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=0-1",
            presentation: "/portfolio-shows/transcript/#sejong-why",
        },
    },
    {
        id: "hetras",
        title: { en: "Hetras", ko: "헤트라스" },
        category: { en: "Product detail design", ko: "제품 상세페이지 디자인" },
        summary: {
            en: "A scent you cannot sample through a screen. Product, fragrance and use unfold in a clear reading order.",
            ko: "화면으로 맡을 수 없는 향을 고르는 일. 제품과 향, 사용법이 자연스러운 읽기 순서로 이어지도록 설계했습니다.",
        },
        contribution: {
            en: "Product analysis, content hierarchy, wireframes, visual design and HTML/CSS/JavaScript implementation",
            ko: "제품 분석, 정보 위계 설계, 와이어프레임, 비주얼 디자인, HTML·CSS·JavaScript 구현",
        },
        scope: { en: "Independent product detail study", ko: "개인 상세페이지 리디자인" },
        technology: ["Figma", "HTML", "CSS", "JavaScript"],
        image: {
            src: "/images/portfolio/figma-hetras-hero.webp",
            width: 860,
            height: 1300,
            alt: {
                en: "Hetras hand cream design with the tube, No.17 Fig and 50 mL product details",
                ko: "튜브와 No.17 Fig, 50 mL 정보를 먼저 보여주는 헤트라스 핸드크림 디자인",
            },
        },
        decisions: [
            {
                title: { en: "Let the product arrive first", ko: "제품이 먼저 보이도록" },
                description: {
                    en: "The tube, No.17 Fig and 50 mL lead the opening. The product’s cream and brown palette stays connected to its identity.",
                    ko: "튜브와 No.17 Fig, 50 mL 정보를 도입부에 배치했습니다. 크림색과 갈색은 제품의 기존 인상과 연결했습니다.",
                },
            },
            {
                title: { en: "Give the notes room to unfold", ko: "향의 흐름을 읽을 수 있게" },
                description: {
                    en: "The existing top, middle and base notes become one full-width sequence. Coconut, lily of the valley and wood provide familiar cues for an unseen quality.",
                    ko: "기존의 톱·미들·베이스 노트를 넓은 한 장면으로 펼쳤습니다. 코코넛, 은방울꽃, 우디 계열의 단서로 보이지 않는 향을 설명합니다.",
                },
            },
            {
                title: { en: "Keep the detail usable", ko: "보기에서 고르기로 이어지게" },
                description: {
                    en: "Application steps, scent families and an unscented option help the reader compare. The live page uses selectable web text alongside the artwork.",
                    ko: "사용 순서와 향 계열, 무향 선택지를 통해 비교를 돕습니다. 실제 페이지는 이미지와 함께 선택 가능한 웹 텍스트를 사용합니다.",
                },
            },
        ],
        links: {
            live: "https://first.sangse.rhee.life/detail",
            source: "https://github.com/hslcrb/hifive-himedia-sangse",
            figma: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594",
            presentation: "https://first.sangse.rhee.life/presentation",
            projectBook: "https://first.sangse.rhee.life/project",
        },
    },
];

export const supportingProjects = [
    {
        id: "frontend-lab",
        name: "FrontendLab",
        category: { en: "2026 course platform", ko: "2026 수업 플랫폼" },
        description: {
            en: "A frontend learning platform with lessons, quizzes and teacher editing, extending the original course with attribution.",
            ko: "원 수업의 출처를 보존하며, 강의와 퀴즈, 교사 편집 기능으로 확장한 프런트엔드 학습 플랫폼입니다.",
        },
        href: "https://github.com/hslcrb/frontend-lecture_hslcrb",
        technology: ["React", "Cloudflare Workers", "D1"],
    },
    {
        id: "hanbom-data",
        name: "HANBOM DATA",
        category: { en: "School information", ko: "학교 정보" },
        description: {
            en: "An independent way to access school information through a website, an API and MCP tools.",
            ko: "학교 정보를 웹사이트와 API, MCP 도구로 제공하는 독립 프로젝트입니다.",
        },
        href: "https://data.hanbom.rhee.life",
        technology: ["Web", "API", "MCP"],
    },
    {
        id: "pka2xml",
        name: "pka2xml",
        category: { en: "File inspection toolkit", ko: "파일 분석 도구" },
        description: {
            en: "A toolkit for converting and inspecting Packet Tracer files through a shared C++ engine.",
            ko: "공통 C++ 엔진으로 Packet Tracer 파일을 변환하고 살펴보는 도구입니다.",
        },
        href: "https://github.com/hslcrb/pka2xml_hslcrb-vendored",
        technology: ["C++", "Reverse engineering"],
    },
    {
        id: "label-studio",
        name: "LabelStudio",
        category: { en: "Creative tools", ko: "창작 도구" },
        description: {
            en: "A local creative workspace that brings design, media and code into the same canvas.",
            ko: "디자인과 미디어, 코드를 같은 캔버스에서 다루는 로컬 창작 작업공간입니다.",
        },
        href: "https://github.com/hslcrb/LabelStudio",
        technology: ["Design", "Media", "Code"],
    },
] as const;

export const capabilities = [
    {
        id: "design",
        title: { en: "Understand the choice", ko: "선택의 이유부터" },
        description: {
            en: "Read the original site, map the visitor’s journey and turn the information order into wireframes.",
            ko: "기존 사이트를 분석하고 사용자의 여정을 정리합니다. 정보의 순서를 와이어프레임으로 옮깁니다.",
        },
        tools: ["Figma", "FigJam", "PowerPoint"],
    },
    {
        id: "frontend",
        title: { en: "Build the interaction", ko: "직접 작동하도록" },
        description: {
            en: "Translate layouts into responsive pages, with readable HTML, real controls and states that can be tested.",
            ko: "레이아웃을 반응형 화면으로 구현합니다. 읽을 수 있는 HTML과 실제 동작, 확인 가능한 상태를 만듭니다.",
        },
        tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
        id: "ai",
        title: { en: "Work with AI, keep the judgment", ko: "AI와 함께, 판단은 직접" },
        description: {
            en: "Use AI to check an information architecture and menu plan against the reference intent, then find missing information. I review the suggestions and decide what belongs in the design.",
            ko: "AI로 정보구조와 메뉴 구성이 참고한 기획 의도에 맞는지 확인하고, 빠진 정보를 찾습니다. 제안은 직접 검토하고, 디자인에 반영할 내용은 제가 결정합니다.",
        },
        tools: ["ChatGPT", "Codex", "Magnific"],
    },
    {
        id: "delivery",
        title: { en: "Leave a trace of the work", ko: "작업의 이유까지 남기기" },
        description: {
            en: "Keep source, small commits and a detailed development journal together, then publish the working site.",
            ko: "소스와 작은 커밋, 상세한 개발기를 함께 관리하고 작동하는 사이트로 배포합니다.",
        },
        tools: ["Git", "GitHub", "Cloudflare"],
    },
] as const;

export type Qualification = Readonly<{
    id: string;
    title: LocalizedText;
    originalTitle: string;
    issuer: LocalizedText;
    issuerShort: "HRDK" | "KPC";
    awarded: string;
    grade: "A" | "B" | "C" | null;
    kind: "national" | "itq";
    informationUrl: string;
}>;

export const qualifications: readonly Qualification[] = [
    {
        id: "information-equipment",
        title: { en: "Craftsman Information Equipment Operation", ko: "정보기기운용기능사" },
        originalTitle: "정보기기운용기능사",
        issuer: { en: "Human Resources Development Service of Korea", ko: "한국산업인력공단" },
        issuerShort: "HRDK",
        awarded: "2026-07",
        grade: null,
        kind: "national",
        informationUrl: "https://www.q-net.or.kr/crf005.do?id=crf00503&jmCd=6892",
    },
    {
        id: "itq-powerpoint",
        title: { en: "ITQ PowerPoint / Hanshow", ko: "정보기술자격(ITQ) 한글파워포인트(한쇼)" },
        originalTitle: "정보기술자격(ITQ) 한글파워포인트(한쇼)",
        issuer: { en: "Korea Productivity Center", ko: "한국생산성본부" },
        issuerShort: "KPC",
        awarded: "2024-08",
        grade: "B",
        kind: "itq",
        informationUrl: "https://license.kpc.or.kr/nasec/qlfint/qlfint/selectItqinfotchnlgyqc.do",
    },
    {
        id: "itq-excel",
        title: { en: "ITQ Excel / Hancell", ko: "정보기술자격(ITQ) 한글엑셀(한셀)" },
        originalTitle: "정보기술자격(ITQ) 한글엑셀(한셀)",
        issuer: { en: "Korea Productivity Center", ko: "한국생산성본부" },
        issuerShort: "KPC",
        awarded: "2024-08",
        grade: "C",
        kind: "itq",
        informationUrl: "https://license.kpc.or.kr/nasec/qlfint/qlfint/selectItqinfotchnlgyqc.do",
    },
    {
        id: "itq-hangul",
        title: { en: "ITQ Hangul", ko: "정보기술자격(ITQ) 아래한글" },
        originalTitle: "정보기술자격(ITQ) 아래한글",
        issuer: { en: "Korea Productivity Center", ko: "한국생산성본부" },
        issuerShort: "KPC",
        awarded: "2024-06",
        grade: "A",
        kind: "itq",
        informationUrl: "https://license.kpc.or.kr/nasec/qlfint/qlfint/selectItqinfotchnlgyqc.do",
    },
];

export function formatQualificationDate(value: string, locale: PortfolioLocale): string {
    const [year, month] = value.split("-").map(Number);
    return new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-US", {
        year: "numeric",
        month: "long",
        timeZone: "UTC",
    }).format(new Date(Date.UTC(year, month - 1, 1)));
}
