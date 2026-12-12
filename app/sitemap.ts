import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const origin = "https://iristheme.rhee.life";
    return [
        { url: `${origin}/`, changeFrequency: "weekly", priority: 1 },
        ...["", "en/", "ko/"].map(locale => ({ url: `${origin}/development/${locale}`, changeFrequency: "weekly" as const, priority: 0.8 })),
        ...getBlogPosts().map(post => ({ url: `${origin}/${post.slug}/`, lastModified: `${post.date}T00:00:00+09:00`, priority: 0.7 })),
    ];
}
