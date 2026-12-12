import type { PortfolioLocale } from "./locale";
import type { PortfolioTool } from "./tool-catalog";

const categoriesKo: Readonly<Record<string, string>> = {
    AI: "인공지능",
    "3D": "3차원 작업",
    Design: "디자인",
    Code: "개발",
    Web: "웹",
    Integration: "도구 연결",
    Delivery: "개발·배포",
    Documents: "문서",
};

const descriptionsKo: Readonly<Record<string, string>> = {
    claude: "추론과 창작 협업",
    codex: "에이전트 기반 코딩과 구현",
    blender: "3차원 장면과 시각 자료 제작",
    figma: "인터페이스 디자인과 프로토타입",
    figjam: "사용자 여정·기획·와이어프레임",
    illustrator: "벡터 작업과 그래픽 디자인",
    vscode: "코드 편집과 개발",
    cursor: "인공지능과 함께하는 개발",
    chatgpt: "자료 조사·기획·검토",
    magnific: "이미지 제작과 보정",
    html: "의미를 담은 문서 구조",
    css: "반응형 화면 구성과 스타일",
    javascript: "브라우저 동작과 인터랙션",
    typescript: "타입을 명시한 애플리케이션 개발",
    react: "재사용 가능한 인터페이스와 상태 관리",
    nextjs: "페이지 경로와 운영용 빌드",
    motion: "조작에 반응하는 애니메이션과 인터랙션",
    python: "자동화와 데이터 작업",
    cpp: "네이티브 변환 엔진",
    webassembly: "브라우저에서 실행하는 네이티브 엔진",
    mcp: "인공지능 작업 흐름에 도구 연결",
    git: "변경 이력과 작은 단위의 커밋",
    github: "소스 코드·리뷰·프로젝트 기록",
    cloudflare: "자동 빌드와 웹 배포",
    powerpoint: "발표 자료 디자인과 발표",
    excel: "스프레드시트와 데이터 정리",
    hancom: "문서·프레젠테이션·스프레드시트 작성",
    markdown: "읽기 좋은 개발기 작성",
};

export function localizeToolDetails(tool: PortfolioTool, locale: PortfolioLocale) {
    return locale === "ko"
        ? { category: categoriesKo[tool.category] ?? tool.category, detail: descriptionsKo[tool.id] ?? tool.detail }
        : { category: tool.category, detail: tool.detail };
}
