import Link from "next/link";
import BlogHeader from "@/components/blog-header";
import BlogFooter from "@/components/blog-footer";

export default function NotFound() {
    return <div className="journal-page" id="top" lang="ko">
        <BlogHeader />
        <main className="blog-missing">
            <p>404</p>
            <h1>이 페이지는<br />남아 있지 않습니다.</h1>
            <p>주소가 바뀌었거나 정리된 페이지입니다. 글 목록에서 현재 공개된 기록을 찾을 수 있습니다.</p>
            <Link href="/">글 목록으로</Link>
        </main>
        <BlogFooter />
    </div>;
}
