import type { Metadata, Viewport } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import SiteAnnouncement from "@/components/site-announcement";
import { readJournalAnnouncements } from "@/lib/journal-announcements.mjs";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { DeepModeEasterEgg } from "@/components/deep-mode-easter-egg";
import { automaticThemeColors, deepModeBootstrap } from "@/lib/color-mode";
import { getBlogPosts } from "@/lib/blog";
import "./globals.css";
import "./development/development.css";
import "./blog.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "500"],
    style: ["normal", "italic"],
    variable: "--font-serif",
    display: "swap",
});

export const viewport: Viewport = {
    colorScheme: "light dark",
    themeColor: automaticThemeColors,
};

export const metadata: Metadata = {
    metadataBase: new URL("https://blog.rhee.life"),
    title: { default: "IRIS Journal / 아이리스 블로그", template: "%s / IRIS" },
    description:
        "글을 쓰고, 화면을 고치고, 공개하기까지. 아이리스 블로그를 만드는 과정을 한국어와 영어로 기록합니다.",
    alternates: { canonical: "/" },
    icons: { icon: "/icon.svg" },
    openGraph: {
        title: "IRIS Journal",
        description: "아이리스 블로그를 만드는 과정과 그때의 선택을 기록합니다.",
        type: "website",
        locale: "ko_KR",
    },
    twitter: { card: "summary", title: "IRIS Journal" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const source = readFileSync(join(process.cwd(), "docs", "portfolio-development-log.md"), "utf8");
    const announcement = readJournalAnnouncements(source).latest;
    const postLanguages = Object.fromEntries(getBlogPosts().map(post => [`/${post.slug}/`, post.lang]));
    return (
        <html lang="ko" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
            <head>
                <script id="iris-color-mode" dangerouslySetInnerHTML={{ __html: deepModeBootstrap }} />
            </head>
            <body>
                <SiteAnnouncement announcement={announcement} postLanguages={postLanguages} />
                <DeepModeEasterEgg />
                {children}
            </body>
        </html>
    );
}
