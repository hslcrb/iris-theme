import type { Viewport } from "next";

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#090a0c" };

export default function ThirdPortfolioLayout({ children }: { children: React.ReactNode }) {
    return children;
}
