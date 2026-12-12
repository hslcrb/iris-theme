export type DeeperenceSection = {
    id: string;
    order: number;
    stage: string;
    content: string;
    purpose: string;
    imageType: string;
};

export type DeeperenceObservation = {
    id: string;
    title: string;
    description: string;
    application?: string;
};

export const deeperenceOverview = {
    title: "딥퍼랑스 / 전체 섹션구성표",
    subtitle: "공식 상세 본문 위 → 아래 · 원본 4장 / 18섹션 · 2026.11.13 확인",
    scope: [
        "범위: 원본 상세 이미지 본문. 사이트 상단 구매창·탭은 이 표 밖이다.",
        "분류: 성분 설명은 판매자 주장에 해당하므로 ‘근거’가 아닌 ‘해결’. 별도 공감·임상 근거 섹션 없음.",
        "마지막 브랜드컷은 구매 버튼 없는 시각적 마무리로 ‘후킹’ 분류. 첫 구매혜택만 ‘구매유도’.",
    ],
    source: "https://deeperence.com/24/?idx=185",
    qualification: "이 표는 관찰 기반 디자인 해석이다. 효능·브랜드 인지도·구매율 검증 결과가 아니다.",
} as const;

export const deeperenceSections: readonly DeeperenceSection[] = [
    {
        id: "purchase-benefits",
        order: 1,
        stage: "구매유도",
        content: "구매혜택",
        purpose: "금액대별 사은품으로 추가 구매 유도",
        imageType: "제품 누끼 + 혜택 카드",
    },
    {
        id: "package-change",
        order: 2,
        stage: "정보",
        content: "용기변경",
        purpose: "피치 선셋 신·구 용기 혼동 예방",
        imageType: "변경 전후 비교컷",
    },
    {
        id: "main-visual",
        order: 3,
        stage: "후킹",
        content: "메인비주얼",
        purpose: "피치 선셋 제품과 주황색 톤 각인",
        imageType: "조개·모래 연출 제품컷",
    },
    {
        id: "product-introduction",
        order: 4,
        stage: "해결",
        content: "제품소개",
        purpose: "향과 보습을 함께 원하는 필요에 답함",
        imageType: "굵은 제목 + 설명문",
    },
    {
        id: "fragrance-comparison",
        order: 5,
        stage: "정보",
        content: "향별비교",
        purpose: "9종의 향·용량·특징을 비교하게 함",
        imageType: "제품 누끼 + 번호 목록",
    },
    {
        id: "peach-fragrance",
        order: 6,
        stage: "해결",
        content: "피치향",
        purpose: "과즙 향과 잔향을 상상하게 함",
        imageType: "복숭아 사진 + 제품 누끼",
    },
    {
        id: "rose-fragrance",
        order: 7,
        stage: "해결",
        content: "장미향",
        purpose: "장미 향의 인상을 장면으로 제시",
        imageType: "장미 든 인물 + 제품 누끼",
    },
    {
        id: "citrus-fragrance",
        order: 8,
        stage: "해결",
        content: "시트러스향",
        purpose: "시트러스·과일 계열의 차이 전달",
        imageType: "식물 연출컷 + 향 키워드",
    },
    {
        id: "basil-fragrance",
        order: 9,
        stage: "해결",
        content: "바질향",
        purpose: "그린 계열 향을 구체적으로 전달",
        imageType: "잎 클로즈업 + 제품 누끼",
    },
    {
        id: "musk-fragrance",
        order: 10,
        stage: "해결",
        content: "머스크향",
        purpose: "머스크 계열 향의 인상을 설명",
        imageType: "흑백 꽃잎컷 + 제품 누끼",
    },
    {
        id: "cherry-blossom-fragrance",
        order: 11,
        stage: "해결",
        content: "벚꽃향",
        purpose: "벚꽃 향과 분홍색 라벨을 연결",
        imageType: "벚꽃 사진 + 제품 누끼",
    },
    {
        id: "soap-fragrance",
        order: 12,
        stage: "해결",
        content: "비누향",
        purpose: "익숙한 비누 이미지로 향 선택 보조",
        imageType: "비누 실물컷 + 제품 누끼",
    },
    {
        id: "leather-fragrance",
        order: 13,
        stage: "해결",
        content: "레더향",
        purpose: "어두운 꽃향·레더 향의 인상 구분",
        imageType: "검은 장미컷 + 검은 용기",
    },
    {
        id: "woody-fragrance",
        order: 14,
        stage: "해결",
        content: "우디향",
        purpose: "우디 향의 주요 키워드를 요약",
        imageType: "인물 클로즈업 + 검은 용기",
    },
    {
        id: "moisturizing-ingredients",
        order: 15,
        stage: "해결",
        content: "보습성분",
        purpose: "성분별 보습·피부관리 역할을 설명",
        imageType: "회색 바탕 + 성분별 텍스트",
    },
    {
        id: "portability",
        order: 16,
        stage: "해결",
        content: "휴대성",
        purpose: "가방에 들어가는 크기를 보여줌",
        imageType: "가방에 제품 넣는 손 사진",
    },
    {
        id: "application",
        order: 17,
        stage: "정보",
        content: "사용방법",
        purpose: "도포 부위와 바르는 방법 안내",
        imageType: "손등 도포 클로즈업",
    },
    {
        id: "brand-closing",
        order: 18,
        stage: "후킹",
        content: "브랜드컷",
        purpose: "향 재료 연출로 브랜드 인상 마무리",
        imageType: "꽃·과일 유리컵 연출 + 로고",
    },
];

export const deeperenceStrengths: readonly DeeperenceObservation[] = [
    {
        id: "two-stage-fragrance-choice",
        title: "향 선택의 두 단계 [5 → 6–14]",
        description: "9종 비교 목록을 먼저 보여준 뒤 같은 순서로 향별 키워드·사진을 확장한다. 제품을 비교하고 자세히 확인하는 흐름이 연결된다.",
    },
    {
        id: "hands-show-use",
        title: "휴대성과 사용법을 실제 손으로 제시 [16–17]",
        description: "가방에 넣는 사진으로 크기를 짐작하게 하고 손등 도포컷으로 제형·사용법을 연결한다. 추상적인 편리함보다 상황이 명확하다.",
    },
    {
        id: "package-change-comparison",
        title: "변경 사항을 비교 사진으로 공지 [2]",
        description: "피치 선셋 용기 변경 전후를 나란히 놓고 내용물·용량·성분 동일 여부를 안내해 배송품 외형에 대한 혼동을 줄인다.",
    },
];

export const deeperenceLimitations: readonly DeeperenceObservation[] = [
    {
        id: "mixed-package-versions",
        title: "신·구 용기 이미지가 한 상세에 혼재 [2 ↔ 3·6·17]",
        description: "상단은 흰색 새 용기를 안내하지만 메인·피치 소개·사용컷은 주황 구형이다. 실제 배송 외형을 다시 추론해야 한다.",
        application: "헤트라스는 구매 옵션·메인·도포컷의 패키지 버전을 통일하고 구형은 비교 안내에만 둔다.",
    },
    {
        id: "missing-purchase-continuation",
        title: "정보 뒤 구매 연결이 끊김 [17 → 18]",
        description: "사용법 뒤에 큰 브랜드 연출컷으로 끝나며 본문 안에는 선택한 향·용량 요약이나 구매 CTA가 없다.",
        application: "헤트라스 마지막에 향·용량·가격 요약과 구매 영역으로 가는 버튼을 둔다. 사이트 상단 구매창 부재를 뜻하는 평가는 아니다.",
    },
];
