export const lastFrame = 210;

export const chapters = [
    { name: "첫 신호", english: "First light", text: "너를 만나 빛이 된 우리.", detail: "서로 다른 수평선에서 출발한 두 빛이 처음으로 상대를 발견한다.", start: 0, settle: 0, leave: 22, end: 29 },
    { name: "개화", english: "In bloom", text: "마침내, 너.", detail: "별가루가 여섯 장의 꽃잎으로 모인다.", start: 29, settle: 50, leave: 51, end: 59 },
    { name: "공전", english: "An orbit for two", text: "나란한 궤도", detail: "흩어졌던 입자들이 기울어진 고리에 모여 같은 중심을 돈다.", start: 56, settle: 80, leave: 91, end: 99 },
    { name: "비상", english: "On your wings", text: "네가 날 때", detail: "나비의 네 날개 사이로 가느다란 빛줄기가 이어진다.", start: 103, settle: 137, leave: 147, end: 154 },
    { name: "결정", english: "Held in light", text: "더 단단하게", detail: "서로를 지나던 빛이 투명한 결정의 모서리에 차곡차곡 맺힌다.", start: 154, settle: 172, leave: 174, end: 181 },
    { name: "퀘이사", english: "Under one sky", text: "이제, 같은 하늘로.", detail: "늦게 온 빛을 기다렸다가 함께 달린 두 별이 한 구체 안에서 빛난다.", start: 189, settle: 210, leave: 211, end: 212 },
] as const;

export function easeInOut(start: number, end: number, value: number) {
    const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
}

export function chapterAt(frame: number) {
    let index = 0;
    for (let i = 1; i < chapters.length; i++) {
        if (frame >= chapters[i].start) index = i;
    }
    return index;
}

export function captionOpacity(index: number, frame: number) {
    const chapter = chapters[index];
    const arrival = index === 0 ? 1 : easeInOut(chapter.start, chapter.start + 7, frame);
    return arrival * (1 - easeInOut(chapter.leave, chapter.end, frame));
}

export function settleScroll(current: number, target: number, elapsed: number) {
    const delta = target - current;
    return Math.abs(delta) < 0.00012 ? target : current + delta * -Math.expm1(-elapsed / 78);
}
