"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { chapters } from "./score";
import { useQuasarStage } from "./useQuasarStage";
import styles from "./Quasar.module.css";

const song = "https://www.youtube.com/watch?v=nIVWsVFtPOk";
const imageCredit = "https://unsplash.com/photos/VM4v2biiS_g";
const twoDigits = (value: number) => String(value).padStart(2, "0");

export default function Quasar() {
    const { track, stage, canvas, captions, chapter: currentChapter, fallback, staticMotion, goTo, toggle } = useQuasarStage();
    const notes = useRef<HTMLDialogElement>(null);
    const active = chapters[currentChapter];

    return (
        <main ref={track} className={styles.track} lang="ko" aria-label="퀘이사 스크롤 작품">
            <div ref={stage} className={styles.stage} data-chapter={currentChapter}>
                <div className={styles.water} aria-hidden="true" />
                {fallback && <picture>
                    <source media="(orientation: portrait)" srcSet={`/images/quasar/portrait/${currentChapter}.webp`} />
                    <Image className={styles.poster} src={`/images/quasar/${currentChapter}.webp`} alt="" fill sizes="100vw" unoptimized />
                </picture>}
                <canvas className={styles.canvas} ref={canvas} aria-hidden="true" hidden={fallback} />
                <div className={styles.vignette} aria-hidden="true" />

                <header className={styles.mast}>
                    <Link href="/third-portfolio/ko/" className={styles.brand} aria-label="퀘이사 · 제3 포트폴리오로">
                        <span className={styles.mark} aria-hidden="true">✳</span><span lang="en">Quasar</span>
                    </Link>
                    <span className={styles.chapterName} lang="en"><i aria-hidden="true" />{active.english}</span>
                    <a className={styles.listen} href={song} target="_blank" rel="noopener noreferrer" aria-label="윤하 퀘이사 원곡 듣기 (새 탭)">
                        <span className={styles.signal} aria-hidden="true"><i /><i /><i /><i /></span>원곡 듣기 ↗
                    </a>
                </header>

                <p className={styles.sr}>윤하의 〈퀘이사〉에서 영감을 받은 여섯 장면. 화면을 스크롤하거나 장면 목록에서 이동할 수 있습니다.</p>
                <div className={styles.captions}>
                    {chapters.map((chapter, index) => (
                        <div key={chapter.name} className={`${styles.caption} ${index === 0 ? styles.opening : index === 5 ? styles.closing : styles.middle}`}
                            ref={element => { captions.current[index] = element; }} aria-hidden={index !== currentChapter}>
                            {index === 0 ? <>
                                <h1><span>너를 만나</span><span>빛이 된</span><span>우리.</span></h1>
                                <p className={styles.intro}><span>윤하 〈퀘이사〉에 부쳐</span>한 박자 늦은 별을 기다리면<br />혼자서는 그릴 수 없는 궤도가 생긴다.</p>
                            </> : index === 5 ? <h2>이제,<br />같은 하늘로.</h2> :
                                <h2>{chapter.text}<sup aria-hidden="true">({twoDigits(index)})</sup></h2>}
                            <span className={styles.sr}>{chapter.detail}</span>
                        </div>
                    ))}
                </div>

                <nav className={styles.index} aria-label="장면 선택">
                    {chapters.map((chapter, index) => (
                        <button key={chapter.name} type="button" onClick={() => goTo(index)}
                            aria-label={`${twoDigits(index)} ${chapter.name}`} aria-current={index === currentChapter ? "step" : undefined}>
                            <span className={styles.indexName}>{chapter.name}</span><span className={styles.number}>{twoDigits(index)}</span><i />
                        </button>
                    ))}
                </nav>
                {currentChapter === 5 && <button className={styles.replay} onClick={() => goTo(0)}>처음부터 다시 <span aria-hidden="true">↺</span></button>}
                <footer className={styles.footer}>
                    <button onClick={() => notes.current?.showModal()}>작품 노트 <span aria-hidden="true">＋</span></button>
                    {currentChapter === 0 && <button className={styles.scrollHint} onClick={() => goTo(1)}>스크롤 <span aria-hidden="true">↓</span></button>}
                    <button aria-pressed={staticMotion} onClick={toggle}>{staticMotion ? "움직임 켜기" : "움직임 줄이기"}</button>
                </footer>
                <div className={styles.meter} aria-hidden="true" />
            </div>
            <dialog ref={notes} className={styles.notes} aria-labelledby="quasar-notes" onClick={event => { if (event.target === notes.current) notes.current?.close(); }}>
                <div>
                    <form method="dialog"><button aria-label="작품 노트 닫기">닫기 ×</button></form>
                    <h2 id="quasar-notes">두 빛의 속도</h2>
                    <p>윤하의 〈퀘이사〉를 듣다 먼저 간 사람이 걸음을 늦추는 순간을 떠올렸다. 이 작품에서 두 빛은 서로 다른 곳에서 출발한다. 마지막 별은 둘이 다시 만난 자리다.</p>
                    <p>물결 위의 흰빛은 2026년 Cloud Dancer에서 시작해, 2027년 Aqua Splash의 맑은 청록으로 물든다.</p>
                    <p><a href={song} target="_blank" rel="noreferrer">윤하 · 퀘이사 원곡 ↗</a><br /><a href={imageCredit} target="_blank" rel="noreferrer">바다 사진 · Ivan Bandura / Unsplash ↗</a></p>
                </div>
            </dialog>
            <noscript>
                <style>{`.${styles.track}{height:auto}.${styles.stage}{display:none}`}</style>
                <article className={styles.staticStory}><h1>퀘이사</h1><p>윤하의 〈퀘이사〉에서 시작한 두 빛의 여행.</p>
                    {chapters.map(chapter => <section key={chapter.name}><h2>{chapter.text}</h2><p>{chapter.detail}</p></section>)}
                    <a href={song}>윤하의 퀘이사 듣기 ↗</a>
                </article>
            </noscript>
        </main>
    );
}
