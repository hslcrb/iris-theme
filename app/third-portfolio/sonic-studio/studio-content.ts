export const imageRoot = "/images/portfolio";
export const photos = "/third-portfolio/projects/github/arc-reference";
export const gallery = [
    [
        { title: "Hetras · product experience", image: imageRoot+"/hetras-desktop.webp", href: "#project-1" },
        { title: "IRIS · digital world", image: "/images/architecture.webp", href: "#project-3" },
        { title: "Sejong · cultural experience", image: imageRoot+"/sejong-home.webp", href: "#project-2" },
        { title: "Visual research", image: photos+"/photo-3.webp", href: "#project-3" },
    ],
    [
        { title: "Sejong · visitor journeys", image: imageRoot+"/sejong-programs.webp", href: "#project-2" },
        { title: "Hetras · visual language", image: imageRoot+"/figma-hetras-hero.webp", href: "#project-1" },
        { title: "Design systems", image: imageRoot+"/figma-hetras-scents.webp", href: "#project-1" },
        { title: "Digital landscapes", image: "/images/nature.webp", href: "#project-3" },
    ],
] as const;
export const services = [
    ["3D MODELING", "공간과 오브젝트를 웹에서 탐색할 수 있는 입체적 경험으로 설계합니다."],
    ["RENDERING", "빛과 색, 재질과 셰이더를 통해 디지털 공간의 분위기를 조율합니다."],
    ["MOTION DESIGN", "스크롤, 포인터, 전환에 반응하는 움직임으로 사용자 경험을 연결합니다."],
    ["BRANDING", "그래픽과 타이포그래피, 시각적 언어를 하나의 일관된 시스템으로 구성합니다."],
    ["WEB DESIGN", "UX/UI부터 React 기반 프런트엔드 구현까지 설계와 개발을 연결합니다."],
] as const;
export const projects = [
    { kind:"PORTFOLIO", title:"Hetras · Product Experience", href:"https://github.com/hslcrb/hifive-himedia-sangse", images:[imageRoot+"/figma-hetras-hero.webp",imageRoot+"/figma-hetras-scents.webp",imageRoot+"/hetras-desktop.webp"], alt:["헤트라스 상세페이지 디자인","향기 정보 디자인","헤트라스 웹 구현"] },
    { kind:"PORTFOLIO", title:"Sejong Center · Renewal", href:"https://github.com/hslcrb/resejongnewpac-himedia", images:[imageRoot+"/sejong-programs.webp",imageRoot+"/sejong-visit.webp",imageRoot+"/sejong-home.webp"], alt:["공연 정보 화면","방문 안내 화면","세종문화회관 메인 화면"] },
    { kind:"PERSONAL", title:"IRIS · A Digital World", href:"https://github.com/hslcrb/iris-theme", images:["/images/nature.webp","/images/water.webp","/images/architecture.webp"], alt:["자연 시각 자료","물 시각 자료","건축 시각 자료"] },
] as const;
