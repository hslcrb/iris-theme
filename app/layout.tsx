import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { DeepModeEasterEgg } from "@/components/deep-mode-easter-egg";
import { automaticThemeColors, deepModeBootstrap } from "@/lib/color-mode";
import "./globals.css";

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
    metadataBase: new URL("https://iristheme.rhee.life"),
    title: "IRIS — The world of Rhee",
    description:
        "Thought, art, and things made real. An unfolding introduction to Rhee Creative, also known as IRIS — a thinker, artist, and maker.",
    alternates: { canonical: "/" },
    icons: { icon: "/images/iris-hero.webp" },
    openGraph: {
        title: "IRIS — The world of Rhee",
        description: "A mind in motion. A world in the making.",
        type: "website",
        locale: "en_US",
        images: [{ url: "/images/iris-color.webp", width: 2000, height: 3000, alt: "An iris in bloom" }],
    },
    twitter: { card: "summary_large_image", title: "IRIS — The world of Rhee" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
            <head>
                <script id="iris-color-mode" dangerouslySetInnerHTML={{ __html: deepModeBootstrap }} />
            </head>
            <body>
                <DeepModeEasterEgg />
                {children}
            </body>
        </html>
    );
}
