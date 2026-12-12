import Link from "next/link";
import BlogHeader from "@/components/blog-header";
import BlogFooter from "@/components/blog-footer";
import { getBlogPosts, postDate } from "@/lib/blog";
import { getCompiledDevelopmentJournal } from "@/lib/development-journal";

export default function Home() {
    const posts = getBlogPosts();
    const journal = getCompiledDevelopmentJournal("ko");
    const recent = journal.taskGroups.flatMap(group => group.tasks).slice(-6).reverse();

    return <div className="journal-page blog-home" id="top" lang="ko">
        <a className="journal-skip" href="#writing">글 목록으로 건너뛰기</a>
        <BlogHeader />
        <main className="blog-main">
            <header className="blog-cover">
                <div>
                    <p className="blog-cover-note">작업을 돌아보는 글</p>
                    <h1>IRIS<br />Journal</h1>
                </div>
                <div className="blog-introduction">
                    <p>아이리스 블로그를 만드는 과정.</p>
                    <p>글을 쓰고 화면을 고치며 내린 선택을 남깁니다. 어떤 모습을 원했는지, 무엇을 덜어냈는지, 다음에는 어디를 바꿀지.</p>
                    <a href="#writing">기록 읽기</a>
                </div>
            </header>
            <section className="blog-writing" id="writing" aria-labelledby="writing-title">
                <div className="blog-section-label"><h2 id="writing-title">글 목록</h2><p>개발과 기록</p></div>
                <div className="blog-writing-column">
                    {posts.map(post => <article className="blog-entry" key={post.slug} lang={post.lang}>
                        <time dateTime={post.date}>{postDate(post.date, post.lang)}</time>
                        <h3><Link href={`/${post.slug}/`}>{post.title}</Link></h3>
                        <p>{post.description}</p>
                        <Link className="blog-text-link" href={`/${post.slug}/`}>{post.lang === "ko" ? "글 읽기" : "Read article"}</Link>
                    </article>)}
                    <article className="blog-entry blog-journal-entry">
                        <time className="blog-entry-date" dateTime="2026-12-12">2026년 12월 12일</time>
                        <h3><Link href="/development/ko/">아이리스 블로그 개발기</Link></h3>
                        <p>포트폴리오를 걷어내고 글을 읽는 공간으로 바꾼 과정. Markdown 원본에서 페이지가 만들어지고 블로그를 공개하기까지의 선택을 기록합니다.</p>
                        <div className="blog-editions"><Link href="/development/ko/" hrefLang="ko">한국어로 읽기</Link><Link href="/development/en/" hrefLang="en" lang="en">Read in English</Link></div>
                    </article>
                    <section className="blog-recent" aria-labelledby="recent-title">
                        <h3 id="recent-title">개발기에 최근 남긴 기록</h3>
                        <ol>{recent.map(task => <li key={task.id}><Link href={`/development/ko/#${task.id}`}>{task.title}</Link></li>)}</ol>
                    </section>
                </div>
            </section>
        </main>
        <BlogFooter />
    </div>;
}
