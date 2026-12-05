export type DemoTrain = Readonly<{
    minute: number;
    kind: "KTX" | "KTX-산천" | "ITX-새마을" | "무궁화호";
    number: string;
    destination: string;
    english: string;
    via: readonly string[];
    platform: number;
}>;

export const DEMO_START = 10 * 60 + 14;
export const BOARDING_WINDOW = 15;
export const DEMO_DURATION = 20;
export const VISIBLE_TRAINS = 8;

// Synthetic departures. No connection to live railway services or station routing.
export const demoTrains: readonly DemoTrain[] = [
    { minute: 623, kind: "ITX-새마을", number: "1901", destination: "부산", english: "Busan", via: ["수원", "대전", "동대구"], platform: 3 },
    { minute: 628, kind: "KTX", number: "901", destination: "부산", english: "Busan", via: ["대전", "동대구"], platform: 5 },
    { minute: 632, kind: "KTX-산천", number: "902", destination: "목포", english: "Mokpo", via: ["익산", "광주송정"], platform: 9 },
    { minute: 643, kind: "KTX-산천", number: "903", destination: "포항", english: "Pohang", via: ["대전", "동대구"], platform: 7 },
    { minute: 645, kind: "KTX", number: "904", destination: "진주", english: "Jinju", via: ["밀양", "창원중앙"], platform: 8 },
    { minute: 648, kind: "KTX-산천", number: "905", destination: "동대구", english: "Dongdaegu", via: ["대전", "김천구미"], platform: 6 },
    { minute: 658, kind: "KTX", number: "906", destination: "부산", english: "Busan", via: ["대전", "동대구"], platform: 4 },
    { minute: 659, kind: "ITX-새마을", number: "1902", destination: "익산", english: "Iksan", via: ["수원", "천안"], platform: 10 },
    { minute: 668, kind: "KTX", number: "907", destination: "강릉", english: "Gangneung", via: ["청량리", "평창"], platform: 11 },
    { minute: 677, kind: "KTX-산천", number: "908", destination: "여수EXPO", english: "Yeosu EXPO", via: ["전주", "순천"], platform: 12 },
    { minute: 689, kind: "KTX", number: "909", destination: "부산", english: "Busan", via: ["대전", "동대구"], platform: 5 },
];

export function formatTime(minute: number) {
    const normalized = ((minute % 1440) + 1440) % 1440;
    return String(Math.floor(normalized / 60)).padStart(2, "0") + ":" + String(normalized % 60).padStart(2, "0");
}

export function boardRows(now: number, trains = demoTrains) {
    return trains.filter((train) => train.minute >= now)
        .slice().sort((a, b) => a.minute - b.minute)
        .slice(0, VISIBLE_TRAINS)
        .map((train) => ({
            ...train,
            boarding: train.minute - now <= BOARDING_WINDOW,
        }));
}
