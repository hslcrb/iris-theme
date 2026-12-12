declare module "fullpage.js" {
    type Section = { index: number; item: HTMLElement };

    export default class FullPage {
        constructor(selector: string | HTMLElement, options: {
            licenseKey: string;
            anchors: string[];
            sectionSelector: string;
            autoScrolling: boolean;
            fitToSection: boolean;
            keyboardScrolling: boolean;
            scrollBar: boolean;
            scrollOverflow: boolean;
            verticalCentered: boolean;
            navigation: boolean;
            controlArrows: boolean;
            recordHistory: boolean;
            scrollingSpeed: number;
            observer: boolean;
            credits: { enabled: boolean; label: string; position: string };
            afterLoad: (origin: Section | null, destination: Section) => void;
            onLeave: (origin: Section, destination: Section) => void;
        });
        moveTo(section: number): void;
        silentMoveTo(section: number): void;
        setAllowScrolling(enabled: boolean): void;
        setKeyboardScrolling(enabled: boolean): void;
        setScrollingSpeed(milliseconds: number): void;
        destroy(type: "all"): void;
    }
}
