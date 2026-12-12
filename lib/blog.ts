import { readFileSync } from "node:fs";
import { join } from "node:path";

export type BlogPostData = {
    slug: string;
    title: string;
    date: string;
    description: string;
    lang: "ko" | "en";
    headings: readonly { id: string; text: string }[];
};

export function getBlogPosts(): BlogPostData[] {
    return JSON.parse(readFileSync(join(process.cwd(), "artifacts", "blog-posts.json"), "utf8"));
}

export function postDate(date: string, lang: "ko" | "en" = "ko") {
    return new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-GB", {
        year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Seoul",
    }).format(new Date(`${date}T00:00:00+09:00`));
}
