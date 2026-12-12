import type { ReactNode } from "react";
import BlogHeader from "./blog-header";
import BlogFooter from "./blog-footer";
import { postDate, type BlogPostData } from "@/lib/blog";

export default function BlogPost({ post, children }: { post: BlogPostData; children: ReactNode }) {
    const korean = post.lang === "ko";
    return <div className="journal-page blog-page" id="top" lang={post.lang}>
        <a className="journal-skip" href="#post-body">{korean ? "본문으로 건너뛰기" : "Skip to article"}</a>
        <BlogHeader lang={post.lang} />
        <main className="post-layout">
            <aside className="post-margin">
                <time dateTime={post.date}>{postDate(post.date, post.lang)}</time>
                {post.headings.length > 0 && <details className="reading-index">
                    <summary>{korean ? "이 글의 목차" : "In this article"}</summary>
                    <nav aria-label={korean ? "글 목차" : "Article contents"}>
                        <ol>{post.headings.map(heading => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol>
                    </nav>
                </details>}
            </aside>
            <article className="post-article" aria-labelledby="post-title">
                <header className="post-heading">
                    <h1 id="post-title">{post.title}</h1>
                    <p>{post.description}</p>
                </header>
                <div className="journal-prose post-prose" id="post-body" tabIndex={-1}>{children}</div>
            </article>
        </main>
        <BlogFooter lang={post.lang} />
    </div>;
}
