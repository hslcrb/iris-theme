export type PresentationImage = {
    src: string;
    width: number;
    height: number;
    alt: string;
    label: string;
    source: string;
    position?: string;
};

export type PresentationChoice = {
    id: string;
    label: string;
    title: string;
    body: string;
    image?: PresentationImage;
    backImage?: PresentationImage;
    facts?: string[];
    href?: string;
};

export type PresentationBeat = {
    title?: string;
    body?: string;
    highlight?: string;
    choice?: number;
    flipped?: boolean;
    fact?: number;
    comparison?: number;
};

export type PresentationSlide = {
    id: string;
    label: string;
    title: string;
    body: string;
    notes: string;
    kind: "cover" | "focus" | "compare" | "explore" | "sequence" | "map" | "gift" | "booking" | "question" | "outro";
    beats?: PresentationBeat[];
    images?: PresentationImage[];
    choices?: PresentationChoice[];
    facts?: { label: string; value: string }[];
    links?: { label: string; href: string }[];
};

export type PresentationData = {
    id: "hetras" | "sejong";
    name: string;
    subtitle: string;
    description: string;
    liveHref: string;
    sourceHref: string;
    slides: PresentationSlide[];
    next: { label: string; title: string; href: string; image?: PresentationImage };
};
