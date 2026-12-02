export const hetrasSources = {
    design: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594",
    live: "https://first.sangse.rhee.life/",
    repository: "https://github.com/hslcrb/hifive-himedia-sangse",
    script: "https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation-script.md",
    research: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2392-4",
    hook: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2444-2",
    empathy: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2459-386",
    reference: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2444-16",
    plan: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2445-2",
    applicationPlan: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2445-83",
    wireframe: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2448-211",
    applicationWireframe: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2464-388",
    unscented: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-1057",
} as const;

export type ProjectArtwork = {
    src: string;
    width: number;
    height: number;
    alt: string;
    title: string;
    caption: string;
    href: string;
};

export const hetrasArtwork = {
    product: {
        src: "/third-portfolio/projects/hetras/01-product.webp",
        width: 860,
        height: 1300,
        alt: "크림색 바탕에 헤트라스 핸드크림 튜브와 대표 향 17번 무화과, 용량 50밀리리터를 배치한 최종 첫 화면",
        title: "제품을 앞에 둔 첫 화면",
        caption: "망고씨드버터 퍼퓸 핸드크림 · 17번 무화과",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-595",
    },
    notes: {
        src: "/third-portfolio/projects/hetras/02-scent-notes.webp",
        width: 860,
        height: 660,
        alt: "17번 무화과의 첫 향, 중간 향, 잔향을 왼쪽에서 오른쪽으로 펼친 최종 디자인. 코코넛, 은방울꽃, 우드로 이어지는 향의 순서",
        title: "무화과 향의 세 단계",
        caption: "첫 향 · 중간 향 · 잔향을 한 화면에",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-610",
    },
    application: {
        src: "/third-portfolio/projects/hetras/03-application.webp",
        width: 860,
        height: 1087,
        alt: "손등에 핸드크림을 바르는 큰 사진 아래에 덜기, 펴 바르기, 마사지하기를 순서대로 배치한 최종 사용법 화면",
        title: "손등에서 시작하는 사용법",
        caption: "덜기 → 펴 바르기 → 마사지하기",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-668",
    },
    usageWireframe: {
        src: "/third-portfolio/projects/hetras/05-usage-wireframe.png",
        width: 740,
        height: 364,
        alt: "실제 사용법 와이어프레임. 덜기, 펴 바르기, 마사지하기에 대응하는 세 개의 도포 과정 구획",
        title: "사용법 와이어프레임",
        caption: "한 칸에 한 동작을 배치한 실제 기획 화면",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2464-388",
    },
    catalogue: {
        src: "/third-portfolio/projects/hetras/04-scent-catalogue.webp",
        width: 860,
        height: 5702,
        alt: "열두 가지 향과 무향을 소개하며 향 계열별 이름, 대표 사진, 향 노트를 이어 배치한 헤트라스 최종 향 도감",
        title: "열두 가지 향과 무향",
        caption: "향 도감 앞부분 · 이미지를 선택하면 전체 원본",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-775",
    },
    beforeOpening: {
        src: "/images/portfolio/figma-hetras-before.webp",
        width: 800,
        height: 1787,
        alt: "핸드크림보다 오프라인 매장 사진과 안내가 먼저 나오는 기존 헤트라스 상세페이지 첫 부분",
        title: "기존 상세페이지 첫 화면",
        caption: "제품보다 매장 소개가 먼저 보이던 구성",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2498-191",
    },
    beforeNotes: {
        src: "/images/portfolio/figma-hetras-before-cards.webp",
        width: 800,
        height: 1600,
        alt: "기존 상세페이지의 두 열 향 카드. 17번 무화과가 상탈프레쉬 옆에 놓이고 첫 향부터 잔향까지 작은 세 줄로 적혀 있는 원본",
        title: "기존 무화과 향 카드",
        caption: "두 열 카드 안에서 작게 읽히던 향의 세 단계",
        href: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2503-201",
    },
} satisfies Record<string, ProjectArtwork>;

export const chapters = [
    {
        id: "cover",
        label: "표지",
        stage: "프로젝트 소개",
        title: "보이지 않는 향을 고를 수 있도록",
        note: "헤트라스 망고씨드버터 퍼퓸 핸드크림을 다시 디자인한 이호세입니다. 제품 이름에는 망고가 들어가지만, 첫 화면에 고른 대표 향은 17번 무화과입니다. 튜브와 향 번호, 50밀리리터를 함께 보여 주며 시작합니다.",
        time: "약 17초",
    },
    {
        id: "overview",
        label: "프로젝트 개요",
        stage: "문제와 목표",
        title: "튜브가 먼저 보이도록",
        note: "기존 첫 화면에는 매장 사진이 먼저 나옵니다. 순위와 포장 안내를 지나야 제품이 보였습니다. 튜브 사진을 맨 앞으로 옮기고, 대표 향과 용량을 함께 적어 첫 화면에서 무엇을 고르는지 알 수 있도록 했습니다.",
        time: "약 21초",
    },
    {
        id: "research",
        label: "리서치와 기획",
        stage: "브랜드와 질문",
        title: "향을 고르기 전의 두 질문",
        note: "기존 상세페이지에서 꾸준히 쓰던 크림색과 갈색은 유지했습니다. 기획의 출발점은 ‘어떤 향일까? 사용감은 어떨까?’였습니다. 향 이름과 튜브 사진만으로는 답하기 어려운 질문이라, 향의 순서와 손등에 바르는 장면을 준비했습니다.",
        time: "약 26초",
    },
    {
        id: "references",
        label: "레퍼런스 분석",
        stage: "관찰과 적용",
        title: "향 이름에 장면을 붙이기",
        note: "딥퍼랑스의 피치 선셋은 목록에서 번호와 이름을 먼저 읽고, 다음 사진에서 복숭아를 크게 보게 합니다. 해부표의 5번과 6번입니다. 헤트라스의 호텔우드에서는 나무와 가죽 소파를 보고, 바로 아래에서 향 노트를 읽도록 연결했습니다.",
        time: "약 24초",
    },
    {
        id: "structure",
        label: "섹션 구성과 와이어",
        stage: "기획에서 화면으로",
        title: "세 동작에 한 칸씩",
        note: "구성표의 사용법은 ‘덜기, 펴 바르기, 마사지’라는 한 줄이었습니다. 와이어프레임에서는 세 칸으로 나누어 한 칸에 동작 하나를 넣었습니다. 최종 화면에서는 손등 사진 한 장을 크게 쓰고, 아래에 같은 순서의 세 동작을 남겼습니다.",
        time: "약 23초",
    },
    {
        id: "comparison",
        label: "변경 전후",
        stage: "같은 정보의 다른 위계",
        title: "무화과 하나에 한 화면",
        note: "기존 무화과 카드에도 첫 향부터 잔향까지 세 줄이 있었습니다. 최종 디자인에서는 무화과 하나에 화면을 통째로 쓰고, 코코넛에서 은방울꽃, 우드로 이어지는 순서를 왼쪽에서 오른쪽으로 펼쳤습니다. 설명을 더 쓰기 전에 이미 있는 정보가 보이는지부터 확인했습니다.",
        time: "약 31초",
    },
    {
        id: "final",
        label: "최종 디자인",
        stage: "실제 페이지와 제작 자료",
        title: "손등에서 향 도감까지",
        note: "실제 상세페이지에서 제품 표지와 무화과 향을 지나 손등 사진과 세 동작을 보여 줍니다. 다음으로 향 계열별 도감을 읽고, 마지막으로 무향을 확인합니다. 향이 없는 제품을 찾는 사람이 모든 향을 차례로 읽지 않아도 되도록 별도 진입점을 뒀습니다.",
        time: "약 38초",
    },
] as const;

export const referencePatterns = [
    {
        label: "번호와 이름으로 탐색",
        observation: "딥퍼랑스 해부표 5번에서는 향의 번호와 이름을 목록으로 먼저 훑습니다.",
        adaptation: "헤트라스 향 도감도 계열과 이름을 먼저 읽고 관심 있는 향으로 내려가는 순서로 구성했습니다.",
        reason: "처음부터 모든 향 설명을 읽지 않아도 되도록",
        source: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2444-52",
        sourceLabel: "딥퍼랑스 향 목록 원본",
    },
    {
        label: "대표 장면으로 기억",
        observation: "딥퍼랑스 해부표 6번에서는 피치 선셋이라는 이름 다음에 커다란 복숭아 사진이 이어집니다.",
        adaptation: "향 이름에 어울리는 장면을 바로 이어 배치하는 관계를 헤트라스에 적용했습니다.",
        reason: "낯선 향 이름을 구체적인 장면과 연결하도록",
        source: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2444-58",
        sourceLabel: "딥퍼랑스 대표 장면 원본",
    },
    {
        label: "호텔우드에 적용",
        observation: "호텔우드에는 나무와 가죽 소파가 있는 사진을 골랐습니다.",
        adaptation: "사진 바로 아래에 향 노트를 놓아 장면을 본 뒤 첫 향부터 잔향까지 이어 읽게 했습니다.",
        reason: "장면이 만든 인상을 향의 정보로 이어 가도록",
        source: "https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-800",
        sourceLabel: "호텔우드 최종 디자인",
    },
] as const;

export const usageStages = [
    {
        title: "와이어프레임의 세 칸",
        copy: "한 칸에 동작 하나씩",
        description: "구성표 05번의 ‘덜기, 펴 바르기, 마사지’를 세 구획으로 나눴습니다. 동작을 따라 읽는 순서를 먼저 정했습니다.",
        artwork: hetrasArtwork.usageWireframe,
    },
    {
        title: "최종 화면의 세 동작",
        copy: "큰 사진 아래에 같은 순서로",
        description: "손등에 바르는 사진 한 장을 크게 쓰고, 아래에 덜기, 펴 바르기, 마사지하기를 남겼습니다. 기획의 읽기 순서를 최종 화면으로 이어 갔습니다.",
        artwork: hetrasArtwork.application,
    },
] as const;

export const pageSections = [
    { title: "후킹", copy: "내 취향의 향, 손안의 50밀리리터와 제품명" },
    { title: "공감", copy: "향, 사용감, 선물 수령에 관한 세 질문" },
    { title: "해결", copy: "무향을 포함한 열세 가지 소개와 판매 옵션 구분" },
    { title: "해결", copy: "망고씨버터 성분 표기와 실제 제형 확대" },
    { title: "해결", copy: "제형 확대와 덜기 → 펴 바르기 → 마사지" },
    { title: "근거", copy: "용량, 성분, 상품고시를 출처별로 확인" },
    { title: "근거", copy: "관측 후기 세 건의 조건과 시험 자료의 한계" },
    { title: "정보", copy: "손에 든 50밀리리터와 가방 속 장면" },
    { title: "정보", copy: "현행 튜브, 기본 포함품, 선물 연출을 구분" },
    { title: "정보", copy: "공식몰 배송·출고 조건과 수령·문의 흐름" },
    { title: "구매 유도", copy: "선택한 향, 용량, 수량, 가격을 정리하는 마무리" },
] as const;
