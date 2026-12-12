import type { SceneTiming } from "./presentation-timeline";

export type PortfolioClaim = {
    title: string;
    detail: string;
    source: string;
};

type SceneBase = SceneTiming & {
    title: string;
    label: string;
    narration: string;
};

export type ProjectScene = SceneBase & {
    kind: "project";
    project: "sejong" | "hetras";
    phase: "WHY" | "HOW" | "WHAT";
    projectName: string;
    subtitle: string;
    claims: readonly [PortfolioClaim, PortfolioClaim, PortfolioClaim];
    image: string;
    imageAlt: string;
    imageCaption: string;
    imageWidth?: number;
    imageHeight?: number;
    imagePosition?: string;
    imageMode?: "portrait" | "wide";
    secondaryImage?: string;
    secondaryAlt?: string;
    diagram: readonly [string, string, string];
    href: string;
};

export type PortfolioScene = ProjectScene | (SceneBase & { kind: "intro" }) | (SceneBase & { kind: "closing" });

const sejongSource = "https://github.com/hslcrb/resejongnewpac-himedia";
const hetrasSource = "https://github.com/hslcrb/hifive-himedia-sangse/blob/main/docs/presentation-flow.md";

export const portfolioScenes: readonly PortfolioScene[] = [
    {
        id: "iris",
        kind: "intro",
        label: "SELECTED WORK / 2026",
        title: "IRIS",
        durationMs: 12000,
        cueTimesMs: [0, 2000, 6500],
        narration: "I'm IRIS, also known as Rhee. I design and build interfaces. These two projects ask one question: what does someone need to see before taking the next step?",
    },
    {
        id: "sejong-why",
        kind: "project",
        project: "sejong",
        phase: "WHY",
        projectName: "Sejong Center",
        label: "01 / CULTURE & THE WEB",
        title: "Start with\nthe visit.",
        subtitle: "A renewal of the route from interest to attendance.",
        durationMs: 30000,
        cueTimesMs: [0, 2500, 11000, 20500],
        claims: [
            { title: "Different visitors need different routes.", detail: "Attending a performance and hiring a venue are separate tasks.", source: "Original Sejong analysis PDF, pp. 43–44, 50." },
            { title: "A program needs a clear first place.", detail: "The analysis identified a risk: several entry points competing for attention.", source: "Original Sejong analysis PDF and docs/pdf-analysis.md." },
            { title: "The visit starts before the booking.", detail: "Venue, seating, and arrival information belong in the same journey.", source: "Original Sejong analysis PDF, visitor and rental journeys." },
        ],
        image: "/images/portfolio/sejong-home-ilmu.webp",
        imageWidth: 1440,
        imageHeight: 1000,
        imageAlt: "Current Sejong Center renewal homepage with performance artwork and program information.",
        imageCaption: "Current renewal · homepage",
        diagram: ["Find a program", "Understand the visit", "Take the next step"],
        href: "https://renewsejongpac.rhee.life/",
        narration: "Sejong Center was my starting point. In the original analysis, I saw a risk: visitor and venue-rental goals were mixed together, with several entry points competing for attention. I separated those intentions. Someone choosing a performance needs the program first, followed by the venue and the practical details of getting there. That gave the renewal a clear order: discover, understand, then act.",
    },
    {
        id: "sejong-how",
        kind: "project",
        project: "sejong",
        phase: "HOW",
        projectName: "Sejong Center",
        label: "01 / CULTURE & THE WEB",
        title: "Give each\nchoice a place.",
        subtitle: "Program information leads. Search and shortcuts follow intent.",
        durationMs: 30000,
        cueTimesMs: [0, 2500, 11000, 20500],
        claims: [
            { title: "Lead with the performance.", detail: "Artwork, date, and venue sit beside detail and booking actions.", source: `${sejongSource}/blob/main/components/HeroSlide.tsx` },
            { title: "Search across the whole program.", detail: "Filter performances, exhibitions, and classes; search beyond the title.", source: `${sejongSource}/blob/main/app/programs/page.tsx` },
            { title: "Give specific tasks a direct route.", detail: "Schedules, group visits, and venue hire have their own shortcuts.", source: `${sejongSource}/blob/main/components/HomePathways.tsx` },
        ],
        image: "/images/portfolio/sejong-programs.webp",
        imageAlt: "Current Sejong program catalog showing categories, search, and program cards.",
        imageCaption: "Current renewal · program discovery",
        diagram: ["Artwork + essentials", "Search + filter", "Detail + booking"],
        href: "https://renewsejongpac.rhee.life/programs/",
        narration: "The homepage gives a performance room to lead, but keeps its date, venue, detail page, and booking action close. The catalog then supports another way in: filtering by performance, exhibition, or class, and searching across program information. Specific tasks such as group visits or venue hire have direct shortcuts. The visual hierarchy follows what the visitor is trying to do.",
    },
    {
        id: "sejong-what",
        kind: "project",
        project: "sejong",
        phase: "WHAT",
        projectName: "Sejong Center",
        label: "01 / CULTURE & THE WEB",
        title: "The route\nbecomes a site.",
        subtitle: "The current build brings the renewal into one application.",
        durationMs: 30000,
        cueTimesMs: [0, 2500, 11000, 20500],
        claims: [
            { title: "One current Next.js application.", detail: "The current work lives at the root, after earlier versioned studies.", source: `${sejongSource}/blob/main/README.md` },
            { title: "Connected discovery and visit pages.", detail: "Programs and practical visit information share the same navigation.", source: `${sejongSource}/blob/main/README.md` },
            { title: "Booking states have clear boundaries.", detail: "The sample flow separates seat holds from unpaid reservations.", source: `${sejongSource}/blob/main/src/booking/experience-gateway.ts` },
        ],
        image: "/images/portfolio/sejong-visit.webp",
        imageAlt: "Current Sejong visit information page with venue and visitor guidance.",
        imageCaption: "Current renewal · planning the visit",
        diagram: ["Programs", "Shared interface", "Visit information"],
        href: "https://renewsejongpac.rhee.life/visit/",
        narration: "That structure now lives in one Next.js application, following the earlier versioned studies. Programs and visit information share navigation and components. A separate booking demonstration models seat holds and unpaid reservations without issuing a real ticket. The screenshots show the current build. I can connect the original information problem to a visible decision, and then to the code that implements it.",
    },
    {
        id: "hetras-why",
        kind: "project",
        project: "hetras",
        phase: "WHY",
        projectName: "Hetras",
        label: "02 / PRODUCT DETAIL STUDY",
        title: "How do you\nchoose a scent?",
        subtitle: "The screen cannot offer a sample. It can make comparison clearer.",
        durationMs: 22000,
        cueTimesMs: [0, 2000, 8000, 14500],
        claims: [
            { title: "Show the product before the store.", detail: "The original opening delayed the hand cream's identity.", source: hetrasSource },
            { title: "Give an unseen quality familiar words.", detail: "Scent needs useful descriptions when a physical sample is absent.", source: hetrasSource },
            { title: "Give the existing notes more room.", detail: "Fig's three scent stages were compressed beside another fragrance.", source: hetrasSource },
        ],
        image: "/images/portfolio/figma-hetras-before-cards.webp",
        imageAlt: "Source comparison in Figma showing the original compact fig and santal scent descriptions.",
        imageCaption: "Research evidence · original scent comparison",
        imageMode: "portrait",
        imageWidth: 800,
        imageHeight: 1600,
        diagram: ["Recognise the product", "Picture the scent", "Compare the options"],
        href: "https://first.sangse.rhee.life/detail",
        narration: "Hetras asks a different question: how do you choose a scent you cannot smell? The original page introduced the store before clearly introducing the hand cream. Fig's three stages of scent notes were also cramped beside another fragrance. I kept that information, but changed its order and the space it received.",
    },
    {
        id: "hetras-how",
        kind: "project",
        project: "hetras",
        phase: "HOW",
        projectName: "Hetras",
        label: "02 / PRODUCT DETAIL STUDY",
        title: "Let the notes\nunfold.",
        subtitle: "A product-first opening, followed by a readable scent sequence.",
        durationMs: 22000,
        cueTimesMs: [0, 2000, 8000, 14500],
        claims: [
            { title: "Make the product immediately identifiable.", detail: "The tube, No.17, and 50 mL lead in cream and brown.", source: hetrasSource },
            { title: "Give fig one full-width scene.", detail: "Coconut, lily of the valley, and wood read in sequence.", source: hetrasSource },
            { title: "Make use and selection concrete.", detail: "Three use steps, a scent index, and a direct unscented entry.", source: hetrasSource },
        ],
        image: "/images/portfolio/figma-hetras-notes.webp",
        imageAlt: "Hetras Figma design expanding fig's coconut, lily of the valley, and woody notes into a single sequence.",
        imageCaption: "Figma design · the fig scent sequence",
        imageWidth: 860,
        imageHeight: 660,
        imageMode: "wide",
        diagram: ["Coconut", "Lily of the valley", "Wood"],
        href: "https://first.sangse.rhee.life/detail",
        narration: "The revised opening puts the tube, No.17, and fifty millilitres first, while keeping the cream and brown palette. Fig then gets a full-width sequence: coconut, lily of the valley, and wood. Simple use steps and a grouped scent index help someone continue from understanding the product to choosing an option.",
    },
    {
        id: "hetras-what",
        kind: "project",
        project: "hetras",
        phase: "WHAT",
        projectName: "Hetras",
        label: "02 / PRODUCT DETAIL STUDY",
        title: "From the frame\nto the browser.",
        subtitle: "A detail page with a visible trail of decisions.",
        durationMs: 22000,
        cueTimesMs: [0, 2000, 8000, 14500],
        claims: [
            { title: "A working product-detail page.", detail: "The design is available as a live browser experience.", source: "https://first.sangse.rhee.life/detail" },
            { title: "Copy remains readable web content.", detail: "Notes and actions are presented as text, not one flattened poster.", source: "https://first.sangse.rhee.life/detail" },
            { title: "Each decision has a source.", detail: "Research, an eleven-section plan, an 860px wireframe, and final Figma frames.", source: hetrasSource },
        ],
        image: "/images/portfolio/hetras-desktop.webp",
        imageAlt: "Live Hetras hand-cream detail page in a desktop browser.",
        imageCaption: "Live implementation · desktop and mobile",
        secondaryImage: "/images/portfolio/hetras-mobile.webp",
        secondaryAlt: "The same live Hetras detail page at a mobile viewport.",
        diagram: ["Research", "Figma", "Working page"],
        href: "https://first.sangse.rhee.life/detail",
        narration: "The result is a live detail page with readable web text and a traceable process. The research, eleven-section plan, eight-hundred-and-sixty-pixel wireframe, and final Figma frames show how it developed. It lets me explain a decision with the source, the screen, and the implementation together.",
    },
    {
        id: "next",
        kind: "closing",
        label: "IRIS / RHEE",
        title: "See the work.\nAsk me why.",
        durationMs: 12000,
        cueTimesMs: [0, 2500, 7000],
        narration: "Two projects, one working habit: find the difficult choice, give it a clear place, and build the route around it. I'm IRIS. Let's look at the work together.",
    },
];

export const portfolioTimings = portfolioScenes.map(({ id, durationMs, cueTimesMs }) => ({ id, durationMs, cueTimesMs }));
