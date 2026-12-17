// Public originals by Hose Rhee. The five files under prints/ retain these Git blob IDs.
// https://github.com/hslcrb/asciil-land (works.json, DEVLOG.md)
//   originals/gwangan.webp → boat.webp 800569fb3d59275a841a1ad754e1e0a7afaa3fe6
//   gwangan.jpg                         b1cda3ea792579141e94987e598f61cc25130320
// https://github.com/hslcrb/gyeongju-digital-twin/tree/main/docs/renders/photo-essay
//   essay-02-woljeonggyo-bridgebank.webp → woljeonggyo.webp 5c84110b4c3d730f33b1d987dcc46f35c40a8c31
//   essay-03-songdaemal-reef.webp → songdaemal.webp         4a289d931433e470ca7f451a6ccdf1e117d07dba
// https://github.com/hslcrb/wayglass
//   assets/logo/wayglass-256.png → wayglass.png 774d86fa3a404ca9151c5a9864b73f63817463a5
// Hanbom type prints use the two documented NEIS routes from https://github.com/hslcrb/mcp-for-hanbom.
// The coursework stills and their credits live under public/third-portfolio/projects/*/SOURCES.md.

const prints = "/third-portfolio/motion-atlas/prints/";

export type Print = {
    caption: string;
    src?: string;
    type?: string;
    paper?: string;
};

type Work = {
    name: string;
    subject: string;
    medium: string;
    note: string;
    href: string;
    action: string;
    pair: [Print, Print];
};

export const atlasWorks: Work[] = [
    {
        name: "ASCII LAND", subject: "Gwangan Bridge", medium: "Type in motion",
        note: "On our school trip to Busan, I took this photo from a boat. The clouds were real. Later, I opened a gap in them for the Milky Way and rebuilt the night in characters.",
        href: "https://asciiland.rhee.life/gwangan/", action: "Watch the bridge",
        pair: [
            { caption: "Busan, 15 October 2025 · My photograph", src: prints + "boat.webp" },
            { caption: "Gwangan Bridge · AI-assisted reconstruction in type", src: prints + "gwangan.jpg" },
        ],
    },
    {
        name: "Hanbom Data", subject: "My school day", medium: "Web, REST, MCP",
        note: "What’s for lunch? Which class is next? I built an unofficial service around those two questions. The dashboard and my MCP tools read the same public school data.",
        href: "https://data.hanbom.rhee.life/neis", action: "Open school data",
        pair: [
            { caption: "Lunch · GET /api/neis/meals", type: "What’s for\nlunch?", paper: "#ffd39c" },
            { caption: "Timetable · GET /api/neis/timetable", type: "Which class\nis next?", paper: "#bae1d7" },
        ],
    },
    {
        name: "Gyeongju", subject: "A walk to the sea", medium: "Blender, GLB",
        note: "It started as a birthday gift. I wanted someone to be able to walk from low tiled roofs to the sea, so I laid out Gyeongju in Blender using public maps and terrain data.",
        href: "https://twin.gyeongju.rhee.life/?place=woljeonggyo", action: "Walk through Gyeongju",
        pair: [
            { caption: "Woljeonggyo at dusk · 3D still", src: prints + "woljeonggyo.webp" },
            { caption: "Songdaemal rocky shore · 3D still", src: prints + "songdaemal.webp" },
        ],
    },
    {
        name: "Sejong Center", subject: "Two entrances", medium: "UX, web design",
        note: "I drew two paths through the same building. One person needs a seat for tonight, the other needs a hall for a production. In my coursework redesign, they part ways at the first menu.",
        href: "/third-portfolio/en/work/sejong/", action: "Read the case study",
        pair: [
            { caption: "Planning · Visiting and hiring a venue", src: "/third-portfolio/projects/sejong/01-visitor-journeys.webp" },
            { caption: "Independent redesign · Home page", src: "/third-portfolio/projects/sejong/03-home.webp" },
        ],
    },
    {
        name: "Hetras", subject: "A scent on screen", medium: "Figma, web design",
        note: "How do you show what a hand cream smells like? For this class project I gave the scent its own sequence, from the first note to the one that lingers.",
        href: "/third-portfolio/en/work/hetras/", action: "Read the case study",
        pair: [
            { caption: "No. 17 Fig · Product study", src: "/third-portfolio/projects/hetras/01-product.webp" },
            { caption: "First, middle and base notes · Figma layout", src: "/third-portfolio/projects/hetras/02-scent-notes.webp" },
        ],
    },
    {
        name: "Wayglass", subject: "Pages in time", medium: "Rust, WACZ",
        note: "A screenshot keeps the shape of a page. I wanted to keep the feeling of opening it again, fonts, scripts and all. Wayglass packs the files together so the page can play back locally.",
        href: "https://github.com/hslcrb/wayglass", action: "Explore the source",
        pair: [
            { caption: "Wayglass · Archive mark", src: prints + "wayglass.png", paper: "#111" },
            { caption: "Local replay · wayglass serve example.wacz", type: "Play it\nback.", paper: "#ebedf6" },
        ],
    },
    {
        name: "Quasar", subject: "Two lights", medium: "Scroll composition",
        note: "I listened to Younha’s Quasar and drew two lights that wait for one another. With each turn of the wheel, the same particles find another shape, from petals to the wings of a butterfly.",
        href: "/third-portfolio/quasar/", action: "Follow the lights",
        pair: [
            { caption: "Quasar · In bloom", src: "/images/quasar/1.webp" },
            { caption: "Quasar · On your wings", src: "/images/quasar/3.webp" },
        ],
    },
    {
        name: "IRIS", subject: "Four seasons", medium: "Blender, WebGL",
        note: "The trees in this landscape began in my own schoolyard model. I brought them into IRIS and let a single scroll take them through a year.",
        href: "/third-portfolio/en/#seasons-world", action: "Travel through the seasons",
        pair: [
            { caption: "IRIS · Winter landscape", src: "/third-portfolio/seasons/winter-poster.webp" },
            { caption: "IRIS · Palace render", src: "/images/development/2026-12-04-seasons-palace-render.webp" },
        ],
    },
];
