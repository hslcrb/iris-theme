'use client';

import Image from 'next/image';
import { useId, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import type { PortfolioCopy } from './copy-en';
import styles from './ThirdPortfolio.module.css';

type Artwork = { src: string; alt: string; width: number; height: number };
type Labels = Pick<PortfolioCopy, 'chapters' | 'galleryLabel' | 'galleryOpen' | 'galleryDialog' |
    'galleryClose' | 'galleryPrevious' | 'galleryNext' | 'galleryZoom' | 'galleryViewport'>;
const order = (number: number) => String(number).padStart(2, '0');

export default function ArtworkInspector({ images, labels }: { images: Artwork[]; labels: Labels }) {
    const titleId = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const close = useRef<HTMLButtonElement>(null);
    const opener = useRef<HTMLAnchorElement | null>(null);
    const viewport = useRef<HTMLDivElement>(null);
    const [selected, setSelected] = useState<number | null>(null);
    const [zoomed, setZoomed] = useState(false);
    const item = selected === null ? undefined : images[selected];

    useLayoutEffect(() => {
        const current = dialog.current;
        if (selected === null || !current || current.open) return;
        current.showModal();
        close.current?.focus({ preventScroll: true });
    }, [selected]);

    useLayoutEffect(() => {
        viewport.current?.scrollTo(0, 0);
    }, [selected, zoomed]);

    function inspect(event: MouseEvent<HTMLAnchorElement>, index: number) {
        if (event.defaultPrevented || event.button !== 0 || event.altKey ||
            event.ctrlKey || event.metaKey || event.shiftKey ||
            typeof HTMLDialogElement === 'undefined' ||
            typeof HTMLDialogElement.prototype.showModal !== 'function') return;
        event.preventDefault();
        opener.current = event.currentTarget;
        setZoomed(false);
        setSelected(index);
    }

    function step(delta: number) {
        setSelected(index => index === null ? null : (index + delta + images.length) % images.length);
    }

    return <>
        <ol className={styles['detail-strip']} aria-label={labels.galleryLabel}>
            {images.map((image, index) => (
                <li key={image.src}>
                    <figure>
                        <a href={image.src} onClick={event => inspect(event, index)} className={styles['art-inspect']}
                            aria-label={labels.galleryOpen + ': ' + image.alt}>
                            <Image {...image} alt={image.alt} sizes="(max-width: 720px) 84vw, 29vw" unoptimized />
                        </a>
                        <figcaption><span>{order(index + 1)}</span> {labels.chapters[index]}</figcaption>
                    </figure>
                </li>
            ))}
        </ol>
        {item && selected !== null && <dialog ref={dialog} className={styles['art-dialog']} aria-labelledby={titleId}
            onClose={() => {
                setSelected(null);
                opener.current?.focus({ preventScroll: true });
                opener.current = null;
            }}
            onKeyDown={event => {
                if (event.defaultPrevented || zoomed || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                    event.preventDefault();
                    step(event.key === 'ArrowRight' ? 1 : -1);
                }
            }}>
            <div className={styles['art-dialog-header']}>
                <h4 id={titleId}>{labels.galleryDialog}</h4>
                <button ref={close} type="button" onClick={() => dialog.current?.close()}>{labels.galleryClose}</button>
            </div>
            <div ref={viewport} className={styles['art-viewport']} data-zoomed={zoomed} role="region"
                aria-label={labels.galleryViewport} tabIndex={zoomed ? 0 : undefined}>
                <Image {...item} alt={item.alt} sizes="(max-width: 720px) 84vw, 60vw" unoptimized />
            </div>
            <p className={styles['art-caption']} role="status">{order(selected + 1)} / {order(images.length)} · {labels.chapters[selected]}</p>
            <div className={styles['art-controls']}>
                <button type="button" onClick={() => step(-1)}>{labels.galleryPrevious}</button>
                <button type="button" onClick={() => step(1)}>{labels.galleryNext}</button>
                <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>{labels.galleryZoom}</button>
            </div>
        </dialog>}
    </>;
}
