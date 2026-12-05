import type { Viewport } from "next";
import { automaticThemeColors } from "@/lib/color-mode";
import "./portfolio-font.css";

export const viewport: Viewport = { colorScheme: "light dark", themeColor: automaticThemeColors };

export default function ThirdPortfolioLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <link rel="preload" href="/fonts/pretendard-gov/PretendardGOVVariable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
            <div id="third-portfolio-font-scope">{children}</div>
        </>
    );
}
