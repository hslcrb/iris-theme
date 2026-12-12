import type { PresentationData, PresentationImage } from "./types";

const figma = (node: string) => `https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=${node.replace(":", "-")}`;
const assets = "/old-third-portfolio/projects/hetras";
const collected = `${assets}/presentation`;

const product: PresentationImage = {
    src: `${assets}/01-product.webp`,
    width: 860,
    height: 1300,
    alt: "무화과 향 헤트라스 핸드크림을 크게 배치한 실제 상세페이지 첫 화면",
    label: "무화과를 대표로 보여 주는 첫 화면",
    source: figma("3203:595"),
    position: "center 30%",
};

const notes: PresentationImage = {
    src: `${assets}/02-scent-notes.webp`,
    width: 860,
    height: 660,
    alt: "무화과 향을 첫 향, 중간 향, 잔향으로 나눈 실제 디자인",
    label: "무화과의 첫 향부터 잔향까지",
    source: figma("3203:610"),
};

const application: PresentationImage = {
    src: `${assets}/03-application.webp`,
    width: 860,
    height: 1087,
    alt: "손등에 크림을 바르는 사진과 덜기, 펴 바르기, 마사지하기 세 단계",
    label: "사용 장면과 세 단계 사용법",
    source: figma("3203:668"),
    position: "center 40%",
};

const catalogue: PresentationImage = {
    src: `${assets}/04-scent-catalogue.webp`,
    width: 860,
    height: 5702,
    alt: "우디, 플로럴, 프레시·소프트, 무향으로 나눈 실제 향 도감 전체",
    label: "향 계열에 따라 읽는 향 도감",
    source: figma("3203:775"),
    position: "center top",
};

const card = (filename: string, width: number, height: number, alt: string, label: string): PresentationImage => ({
    src: `${collected}/${filename}`,
    width,
    height,
    alt,
    label,
    source: figma("3203:1092"),
});

export const hetrasPresentation: PresentationData = {
    id: "hetras",
    name: "헤트라스",
    subtitle: "퍼퓸 핸드크림 상세페이지 리디자인",
    description: "향, 사용감, 선물 구성. 온라인 구매자의 세 가지 질문에 답하는 상세페이지를 소개합니다.",
    liveHref: "https://first.sangse.rhee.life/",
    sourceHref: "https://github.com/hslcrb/himedia_hifive_writes_museum_archives/blob/main/26.12.02.%EB%B0%9C%ED%91%9C/Note.md",
    slides: [
        {
            id: "purchase-questions",
            label: "구매자의 질문",
            title: "헤트라스\n퍼퓸 핸드크림",
            body: "누가, 어떤 상황에서 사는지 살펴보고 상세페이지를 다시 만들었습니다",
            notes: "저는 헤트라스 퍼퓸 핸드크림 상세페이지를 다시 만들었습니다. 먼저 이 제품을 누가, 어떤 상황에서 사는지 봤습니다. 퍼퓸 핸드크림이라 손님은 향을 보고 고르는데, 온라인에서는 향을 직접 맡을 수 없습니다. 그리고 작은 선물로 많이 사는 제품입니다. 헤트라스는 아직 많이 알려진 브랜드가 아니라서, 브랜드 이름만으로는 손님을 설득하기 어렵다고 판단했습니다. 그래서 공식몰과 판매처 정보를 서로 비교해서, 확인된 사실만 근거로 쓰고 제가 제안한 디자인은 따로 구분했습니다.",
            kind: "cover",
            images: [product],
            beats: [
                { fact: 0, body: "손님은 향을 보고 고르지만, 온라인에서는 향을 직접 맡을 수 없습니다" },
                { fact: 2, body: "작은 선물로 많이 사는 제품이라는 점을 함께 살폈습니다" },
                { fact: 2, body: "브랜드 이름만으로는 손님을 설득하기 어렵다고 판단했습니다" },
                { fact: 2, body: "공식몰과 판매처 정보를 서로 비교해, 확인된 사실과 제가 제안한 디자인을 구분했습니다" },
            ],
            facts: [
                { label: "향", value: "어떤 향일까" },
                { label: "사용감", value: "어떻게 발릴까" },
                { label: "구성", value: "무엇을 받게 될까" },
            ],
        },
        {
            id: "information-order",
            label: "정보의 순서",
            title: "고르기 좋은\n정보의 순서",
            body: "제품보다 먼저 나오던 매장·순위·포장 공지의 순서를 바꿨습니다",
            notes: "원래 상세페이지는 제품보다 매장, 순위, 포장 공지가 먼저 나왔습니다. 저는 '보기 좋은 순서'보다 '고르기 좋은 순서'로 바꿨습니다.",
            kind: "compare",
            beats: [
                { comparison: 0, title: "제품보다 앞선\n매장·순위·공지", body: "기존 상세페이지에서 제품을 만나기 전 지나가야 했던 정보입니다" },
                { comparison: 50, title: "고르기 좋은\n정보의 순서", body: "기존 도입부와 바꾼 첫 화면을 나란히 비교했습니다" },
                { comparison: 100, title: "제품을 먼저\n확인하도록", body: "구매자가 고르기 위해 필요한 정보를 앞에 배치했습니다" },
            ],
            images: [
                {
                    src: "/images/portfolio/figma-hetras-before.webp",
                    width: 800,
                    height: 1787,
                    alt: "매장과 순위 안내가 제품 설명보다 먼저 나오는 기존 상세페이지",
                    label: "기존 · 매장과 공지부터",
                    source: figma("2498:191"),
                    position: "center top",
                },
                { ...product, label: "변경 · 제품과 대표 향부터", position: "center top" },
            ],
            facts: [
                { label: "기존 도입부", value: "매장 · 순위 · 포장 공지" },
                { label: "새 도입부", value: "제품 · 무화과 향 · 용량" },
            ],
        },
        {
            id: "reference-criteria",
            label: "레퍼런스의 기준",
            title: "다섯 브랜드의\n상세페이지 분석",
            body: "탬버린즈·록시땅·딥퍼랑스 등 다섯 브랜드를 비교해 향마다 같은 형식으로 읽는 방식을 적용했습니다.",
            notes: "레퍼런스는 탬버린즈, 록시땅, 딥퍼랑스 같은 다섯 브랜드를 보고 브랜드마다 가져올 기준을 하나씩 정했습니다.",
            kind: "map",
            images: [
                {
                    src: `${collected}/reference-deeperence.png`,
                    width: 1540,
                    height: 2173,
                    alt: "딥퍼랑스 상세페이지의 열여덟 섹션과 향별 비교 방식을 기록한 실제 해부표",
                    label: "딥퍼랑스 원본 해부표",
                    source: figma("2444:16"),
                    position: "center top",
                },
            ],
            facts: [
                { label: "살펴본 것", value: "정보의 순서와 비교 방식" },
                { label: "적용한 것", value: "향마다 같은 읽기 순서" },
            ],
        },
        {
            id: "representative-scent",
            label: "대표 향으로 시작하는 첫 화면",
            title: "첫 화면은\n무화과 한 가지",
            body: "열두 향을 모두 나열하지 않고, 무화과 향 하나를 대표로 크게 보여줬습니다",
            notes: "이 첫 화면은 후킹입니다. 향 열두 개를 다 나열하지 않고, 무화과 향 하나를 대표로 크게 보여줬습니다.",
            kind: "focus",
            images: [product],
            beats: [
                { title: "열두 향을\n한꺼번에 나열하지 않고", body: "첫 화면에서 모든 향을 같은 비중으로 보여주지 않았습니다" },
                { title: "무화과 한 가지를\n대표로", highlight: "무화과 한 가지", body: "제품과 대표 향을 크게 보여주는 첫 화면으로 바꿨습니다" },
            ],
        },
        {
            id: "fig-notes",
            label: "첫 번째 고민 · 향",
            title: "무화과 향의\n세 단계",
            body: "직접 맡을 수 없는 무화과 향을 첫 향, 중간 향, 잔향으로 나눠 설명했습니다.",
            notes: "여기는 첫 번째 고민인 '어떤 향일까'에 대한 답입니다. 향을 맡을 수 없으니까, 첫 향부터 잔향까지 순서대로 글로 풀었습니다.",
            kind: "sequence",
            images: [notes],
            choices: [
                { id: "first", label: "첫 향", title: "향의 시작", body: "코코넛 · 그린 노트 · 레몬", image: notes },
                { id: "middle", label: "중간 향", title: "이어지는 향", body: "은방울꽃 · 시클라멘 · 허브", image: notes },
                { id: "base", label: "잔향", title: "마지막에 남는 향", body: "우드 · 통카", image: notes },
            ],
            links: [{ label: "실제 무화과 섹션 보기", href: "https://first.sangse.rhee.life/#signature" }],
        },
        {
            id: "application-steps",
            label: "두 번째 고민 · 사용감",
            title: "손등 사진과\n세 단계 사용법",
            body: "보습 설명에 머물렀던 사용감을 손등 사진과 세 단계 사용법으로 보여줬습니다.",
            notes: "두 번째 고민은 사용감입니다. 원래는 보습 설명 문장만 있어서, 손에 바르는 사진과 세 단계 사용법으로 보여줬습니다.",
            kind: "sequence",
            images: [application],
            choices: [
                { id: "dispense", label: "덜기", title: "손등에 콩알만큼", body: "첫 동작부터 바로 따라 할 수 있게 양과 위치를 함께 적었습니다.", image: application },
                { id: "spread", label: "펴 바르기", title: "손등을 맞대고 넓게", body: "손에 바르는 사진과 연결해 실제 동작을 읽도록 했습니다.", image: application },
                { id: "massage", label: "마사지하기", title: "손가락 사이, 손톱 주변까지", body: "마지막으로 바를 부위를 보여 주며 사용법을 마무리합니다.", image: application },
            ],
            links: [{ label: "실제 사용법 보기", href: "https://first.sangse.rhee.life/#how-to" }],
        },
        {
            id: "scent-families",
            label: "향 도감",
            title: "취향별로 찾는\n향 도감",
            body: "열두 가지 향과 무향을 네 갈래로 나눠, 계열을 고른 뒤 같은 순서로 비교하게 했습니다.",
            notes: "이 부분이 제일 많이 바뀐 정보 섹션입니다. 원래는 서로 다른 향이 같은 크기로 길게 이어져서 내 취향을 찾기 어려웠습니다. 그래서 우디, 플로럴, 프레시·소프트, 무향으로 나누고, 모든 향을 첫 향, 중간 향, 잔향이라는 같은 순서로 비교할 수 있게 했습니다. 이건 향마다 같은 형식으로 보여주는 레퍼런스에서 가져왔습니다.",
            kind: "explore",
            images: [catalogue],
            choices: [
                {
                    id: "woody",
                    label: "우디",
                    title: "우디 · 다섯 가지 향",
                    body: "호텔우드 · 편백 · 상탈프레쉬 · 제주사려니숲길 · 남산",
                    image: { src: `${collected}/scent-woody.png`, width: 349, height: 237, alt: "가죽 의자와 나무로 표현한 호텔우드 향의 실제 이미지", label: "우디 계열 · 호텔우드", source: figma("3203:810") },
                    facts: ["호텔우드의 첫 향 · 그린 노트", "중간 향 · 은방울꽃, 재스민, 허브", "잔향 · 우드, 머스크, 앰버"],
                    href: "https://first.sangse.rhee.life/#woody",
                },
                {
                    id: "floral",
                    label: "플로럴",
                    title: "플로럴 · 네 가지 향",
                    body: "플라워파크 · 밤쉘 · 수선화 · 데이지",
                    image: { src: `${collected}/scent-floral.png`, width: 349, height: 237, alt: "정원의 꽃으로 표현한 플라워파크 향의 실제 이미지", label: "플로럴 계열 · 플라워파크", source: figma("3203:918") },
                    facts: ["플라워파크의 첫 향 · 작약, 장미, 잎사귀, 사과", "중간 향 · 장미, 작약, 카네이션", "잔향 · 머스크, 앰버"],
                    href: "https://first.sangse.rhee.life/#floral",
                },
                {
                    id: "fresh-soft",
                    label: "프레시·소프트",
                    title: "프레시·소프트 · 세 가지 향",
                    body: "무화과 · 아티스트 · 허그솝",
                    image: { src: `${collected}/scent-fresh.png`, width: 349, height: 237, alt: "열매와 초록 잎으로 표현한 무화과 향의 실제 이미지", label: "프레시·소프트 계열 · 무화과", source: figma("3203:1004") },
                    facts: ["무화과의 첫 향 · 코코넛, 그린 노트, 레몬", "중간 향 · 은방울꽃, 시클라멘, 허브", "잔향 · 우드, 통카"],
                    href: "https://first.sangse.rhee.life/#fresh",
                },
                {
                    id: "unscented",
                    label: "무향",
                    title: "무향 핸드크림",
                    body: "무향 제품은 다른 향과 구분해 따로 보여줍니다.",
                    image: { src: `${collected}/scent-unscented.jpg`, width: 134, height: 372, alt: "실제 무향 헤트라스 핸드크림 튜브", label: "무향 핸드크림", source: figma("3203:1057") },
                    facts: ["무향 핸드크림 · 50밀리리터"],
                    href: "https://first.sangse.rhee.life/#unscented",
                },
            ],
            links: [{ label: "향 도감 전체 보기", href: "https://first.sangse.rhee.life/#fragrances" }],
        },
        {
            id: "product-size",
            label: "마지막 고민 · 받을 구성",
            title: "용량과\n제품 치수",
            body: "무엇을 받게 될지 알 수 있도록, 내용량과 실제 튜브의 길이·너비를 함께 보여줬습니다.",
            notes: "마지막 고민은 '뭘 받게 될까'입니다. 50mL 실제 크기를 숫자로 보여주고,",
            kind: "focus",
            images: [
                { src: `${collected}/product-size.png`, width: 747, height: 505, alt: "호텔우드 핸드크림 튜브의 길이 15센티미터와 너비 4.7센티미터가 표시된 실제 치수 도판", label: "실제 제품 치수 도판", source: figma("3203:1079") },
            ],
            facts: [
                { label: "내용량", value: "50밀리리터" },
                { label: "길이", value: "15센티미터" },
                { label: "너비", value: "4.7센티미터" },
            ],
        },
        {
            id: "gift-cards",
            label: "선물 포토카드",
            title: "선물 포토카드\n네 가지",
            body: "구매 직전에 선물 구성을 확인하도록, 네 가지 앞면과 카드 뒷면 예시를 한곳에 모았습니다.",
            notes: "선물로 보낼 때 고를 수 있는 포토카드 네 종류를 앞면과 뒷면으로 정리했습니다. 선물로 사는 사람이 많아서 구매 직전에 두는 섹션으로 잡았습니다.",
            kind: "gift",
            choices: [
                {
                    id: "congratulations",
                    label: "축하해요",
                    title: "축하해요",
                    body: "정원 사진과 실제 뒷면 예시를 확인할 수 있습니다.",
                    image: card("card-congratulations.jpg", 321, 250, "잔디와 노란 꽃이 펼쳐진 정원을 담은 축하해요 포토카드 앞면", "축하해요 · 앞면"),
                    backImage: card("card-congratulations-back.png", 391, 278, "축하 문구와 헤트라스 로고가 인쇄된 실제 포토카드 뒷면", "축하해요 · 뒷면 예시"),
                },
                {
                    id: "thank-you",
                    label: "고마워요",
                    title: "고마워요",
                    body: "햇빛이 물결에 비친 풍경을 담은 카드입니다.",
                    image: card("card-thank-you.jpg", 247, 357, "햇빛이 물결에 비친 풍경을 담은 고마워요 포토카드 앞면", "고마워요 · 앞면"),
                },
                {
                    id: "doing-well",
                    label: "잘하고 있어!",
                    title: "잘하고 있어!",
                    body: "푸른 호수와 울창한 숲을 담은 카드입니다.",
                    image: card("card-you-are-doing-well.jpg", 241, 344, "푸른 호수와 울창한 숲을 담은 잘하고 있어 포토카드 앞면", "잘하고 있어! · 앞면"),
                },
                {
                    id: "not-envious",
                    label: "나는 부럽지가 않아",
                    title: "나는 부럽지가 않아",
                    body: "산으로 둘러싸인 초록 계곡을 담은 카드입니다.",
                    image: card("card-not-envious.jpg", 310, 234, "산으로 둘러싸인 초록 계곡을 담은 나는 부럽지가 않아 포토카드 앞면", "나는 부럽지가 않아 · 앞면"),
                },
            ],
            links: [{ label: "실제 선물 구성 보기", href: "https://first.sangse.rhee.life/#gift" }],
        },
        {
            id: "product-information",
            label: "구매 전 확인",
            title: "향별 전성분과\n상품정보",
            body: "향마다 전성분을 따로 볼 수 있게 나누고, 구매 전 확인할 상품정보를 마지막에 모았습니다.",
            notes: "상품정보는 향마다 전성분을 따로 볼 수 있게 나눴습니다.",
            kind: "map",
            images: [
                { src: `${collected}/product-information.png`, width: 813, height: 3143, alt: "플라워파크, 허그솝, 호텔우드, 편백, 무화과 등 각 향의 전성분을 개별 문단으로 나눈 실제 상품정보 표", label: "향별 전성분을 구분한 원본 상품정보", source: figma("3203:1140"), position: "center top" },
            ],
            facts: [
                { label: "향별 정보", value: "각 향의 전성분을 따로" },
                { label: "구매 전 확인", value: "상품정보를 마지막에" },
            ],
            links: [{ label: "실제 향별 전성분 보기", href: "https://first.sangse.rhee.life/#ingredients" }],
        },
        {
            id: "hetras-complete",
            label: "헤트라스 · 마무리",
            title: "향에서 선물 구성까지",
            body: "대표 향, 사용법, 향 도감, 크기와 선물, 상품정보를 구매자가 확인하는 순서로 배치했습니다.",
            notes: "감사합니다.",
            kind: "outro",
            images: [product],
            links: [{ label: "헤트라스 실제 상세페이지 보기", href: "https://first.sangse.rhee.life/" }],
        },
    ],
    next: {
        label: "다음 발표",
        title: "세종문화회관",
        href: "/old-third-portfolio/pres-2/",
    },
};
