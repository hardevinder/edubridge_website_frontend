import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import {
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ZoomIn, ZoomOut, RotateCcw, Maximize2, Minimize2,
  Download, Share2, Link2, ExternalLink, LayoutGrid, Check, AlertTriangle, MessageCircle,
} from 'lucide-react';
import styles from '../../styles/Brochure.module.css';
import { schoolErpBrochure, SITE_URL } from '../../data/brochures';
import { trackBrochure as trackAny, trackBrochureOnce as trackOnceAny } from './brochureAnalytics';

const ZOOMS = [1, 1.5, 2, 2.5, 3];
const FLIP_MS = 700;


// Spreads in book mode: the cover alone on the right, then 2–3 … 18–19, the back cover alone on the left.
function buildSpreads(total) {
  const s = [[null, 1]];
  for (let p = 2; p < total; p += 2) s.push([p, p + 1 <= total ? p + 1 : null]);
  if (total % 2 === 0) s.push([total, null]);
  return s;
}

function useMediaQuery(q) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [q]);
  return match;
}

function PageImage({ page, hd, side, eager, pdf }) {
  const [state, setState] = useState('loading');
  const src = hd ? page.hd : page.image;
  useEffect(() => setState('loading'), [src]);
  return (
    <div className={`${styles.page} ${side === 'left' ? styles.pageLeft : side === 'right' ? styles.pageRight : ''}`}>
      {state === 'loading' && <div className={styles.loading} aria-hidden="true">Loading page {page.number}…</div>}
      {state === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-100 p-4 text-center text-sm font-semibold text-slate-600">
          <AlertTriangle size={22} className="text-amber-600" aria-hidden="true" />
          Page {page.number} could not load.
          <a className="text-orange-700 underline" href={`${pdf}#page=${page.number}`} target="_blank" rel="noopener noreferrer">Open it in the PDF</a>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`Brochure page ${page.number}: ${page.title}`}
          width={hd ? 1656 : 1000}
          height={hd ? 2339 : 1412}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
        />
      )}
    </div>
  );
}

function LeafFace({ page, back }) {
  return (
    <div className={`${styles.leafFace} ${back ? styles.leafBack : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {page && <img src={page.image} alt="" draggable={false} />}
    </div>
  );
}

export default function FlipbookViewer({ brochure = schoolErpBrochure, initialPage = 1 }) {
  const router = useRouter();
  const pages = brochure.pages;
  const total = pages.length;
  // Every event carries this brochure's product (school-erp / college-erp).
  const trackBrochure = (event, params) => trackAny(event, params, brochure);
  const trackBrochureOnce = (event, params, key) => trackOnceAny(event, params, key, brochure);
  // First real interaction with the viewer counts as one brochure_viewer_open.
  const engaged = useCallback(
    () => trackOnceAny('brochure_viewer_open', { cta_location: 'viewer_interaction' }, 'brochure_viewer_open', brochure),
    [brochure],
  );
  const spreads = useMemo(() => buildSpreads(total), [total]);
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const bookMode = isDesktop;

  const [page, setPage] = useState(() => Math.min(Math.max(initialPage, 1), total));
  const [flip, setFlip] = useState(null); // { dir, from:[l,r], to:[l,r], target }
  const [slideDir, setSlideDir] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [isFs, setIsFs] = useState(false);
  const [fsSupported, setFsSupported] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showThumbs, setShowThumbs] = useState(true);
  const [jump, setJump] = useState('');
  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const thumbsRef = useRef(null);
  const pointer = useRef(null);
  const lastQueryPage = useRef(null);

  const spreadIndex = spreads.findIndex((s) => s.includes(page));
  const current = bookMode ? spreads[spreadIndex] : [page];

  useEffect(() => {
    setFsSupported(Boolean(document.fullscreenEnabled && rootRef.current?.requestFullscreen));
    setCanShare(typeof navigator.share === 'function');
    const onFs = () => setIsFs(document.fullscreenElement === rootRef.current);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Follow ?page=N links clicked elsewhere on the page (shallow route changes).
  useEffect(() => {
    if (!router.isReady) return;
    const q = parseInt(router.query.page, 10);
    if (!Number.isFinite(q) || q === lastQueryPage.current) return;
    lastQueryPage.current = q;
    const target = Math.min(Math.max(q, 1), total);
    setFlip(null);
    setPage(target);
  }, [router.isReady, router.query.page, total]);

  // Keep the address bar shareable: ?page=N (canonical stays the plain landing URL).
  useEffect(() => {
    if (!router.isReady) return undefined;
    const t = setTimeout(() => {
      const url = new URL(window.location.href);
      const has = url.searchParams.get('page');
      if (page === 1 && !has) return;
      if (has === String(page)) return;
      url.searchParams.set('page', String(page));
      lastQueryPage.current = page;
      router.replace(`${url.pathname}${url.search}${url.hash}`, undefined, { shallow: true, scroll: false });
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, router.isReady]);

  // One page_view event per page per visit.
  useEffect(() => {
    current.filter(Boolean).forEach((n) => trackBrochureOnce('brochure_page_view', { page_number: n, brochure_page_number: n, page_title: pages[n - 1].title }, `page_${n}`));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, bookMode]);

  // Preload neighbouring pages only.
  useEffect(() => {
    const near = [page - 2, page - 1, page + 1, page + 2, page + 3].filter((n) => n >= 1 && n <= total);
    near.forEach((n) => { const img = new Image(); img.src = pages[n - 1].image; });
  }, [page, pages, total]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    const el = thumbsRef.current?.querySelector(`[data-page="${page}"]`);
    if (el && thumbsRef.current) {
      const box = thumbsRef.current;
      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }, [page, reduceMotion, showThumbs]);

  const goTo = useCallback(
    (target) => {
      const to = Math.min(Math.max(target, 1), total);
      if (flip) return;
      engaged();
      if (bookMode) {
        const fromIdx = spreads.findIndex((s) => s.includes(page));
        const toIdx = spreads.findIndex((s) => s.includes(to));
        if (fromIdx === toIdx) return setPage(to);
        if (reduceMotion || zoom > 1) return setPage(to);
        const dir = toIdx > fromIdx ? 'next' : 'prev';
        setFlip({ dir, from: spreads[fromIdx], to: spreads[toIdx], target: to });
        setTimeout(() => { setPage(to); setFlip(null); }, FLIP_MS);
      } else {
        if (to === page) return;
        setSlideDir(reduceMotion ? null : to > page ? 'next' : 'prev');
        setPage(to);
      }
    },
    [bookMode, engaged, flip, page, reduceMotion, spreads, total, zoom],
  );

  const step = useCallback(
    (delta) => {
      if (bookMode) {
        const idx = spreads.findIndex((s) => s.includes(page)) + delta;
        if (idx < 0 || idx >= spreads.length) return;
        goTo(spreads[idx].find(Boolean));
      } else goTo(page + delta);
    },
    [bookMode, goTo, page, spreads],
  );

  const atStart = bookMode ? spreadIndex === 0 : page === 1;
  const atEnd = bookMode ? spreadIndex === spreads.length - 1 : page === total;

  const setZoomLevel = (z) => {
    engaged();
    const box = scrollRef.current;
    const ratioX = box ? (box.scrollLeft + box.clientWidth / 2) / (box.scrollWidth || 1) : 0.5;
    const ratioY = box ? (box.scrollTop + box.clientHeight / 2) / (box.scrollHeight || 1) : 0;
    setZoom(z);
    requestAnimationFrame(() => {
      if (!box) return;
      box.scrollLeft = ratioX * box.scrollWidth - box.clientWidth / 2;
      box.scrollTop = ratioY * box.scrollHeight - box.clientHeight / 2;
    });
  };
  const zoomIdx = ZOOMS.indexOf(zoom);
  const zoomIn = () => zoomIdx < ZOOMS.length - 1 && setZoomLevel(ZOOMS[zoomIdx + 1]);
  const zoomOut = () => zoomIdx > 0 && setZoomLevel(ZOOMS[zoomIdx - 1]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await rootRef.current.requestFullscreen();
        trackBrochure('brochure_fullscreen_open', { page_number: page });
      }
    } catch {
      setFsSupported(false);
    }
  };

  const shareUrl = `${SITE_URL}${brochure.landingPath}${page > 1 ? `?page=${page}` : ''}`;
  const shareText = brochure.shareText;

  const copyLink = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(shareUrl);
      ok = true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      trackBrochure('brochure_share', { method: 'copy_link', page_number: page });
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: brochure.title, text: shareText, url: shareUrl });
      trackBrochure('brochure_share', { method: 'native', page_number: page });
    } catch {
      /* cancelled */
    }
  };

  const onKeyDown = (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); step(-1); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(1); }
    else if (e.key === 'End') { e.preventDefault(); goTo(total); }
    else if (e.key === '+' || e.key === '=') zoomIn();
    else if (e.key === '-') zoomOut();
    else if (e.key === '0') setZoomLevel(1);
  };

  // Swipe and click-to-turn only at 100% zoom; when zoomed, dragging pans instead.
  const onPointerDown = (e) => {
    pointer.current = { x: e.clientX, y: e.clientY, sl: scrollRef.current.scrollLeft, st: scrollRef.current.scrollTop, type: e.pointerType };
  };
  const onPointerMove = (e) => {
    const p = pointer.current;
    if (!p || zoom === 1 || p.type !== 'mouse' || !(e.buttons & 1)) return;
    scrollRef.current.scrollLeft = p.sl - (e.clientX - p.x);
    scrollRef.current.scrollTop = p.st - (e.clientY - p.y);
  };
  const onPointerUp = (e) => {
    const p = pointer.current;
    pointer.current = null;
    if (!p || zoom !== 1) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < 6 && Math.abs(dy) < 6 && p.type === 'mouse') {
      const box = e.currentTarget.getBoundingClientRect();
      step(e.clientX - box.left > box.width / 2 ? 1 : -1);
    }
  };

  const submitJump = (e) => {
    e.preventDefault();
    const n = parseInt(jump, 10);
    if (Number.isFinite(n)) goTo(n);
    setJump('');
  };

  const hd = zoom > 1;
  const pageLabel = bookMode && current.filter(Boolean).length === 2 ? `${current[0]}–${current[1]}` : String(page);
  // Width of the book: fit the visible height, never wider than the container; zoom scales both.
  const fitHeight = isFs ? '100vh - 12rem' : '78vh - 2rem';
  const ratio = (bookMode ? 2 : 1) * (1656 / 2339);
  const stageWidth = `min(100%, calc((${fitHeight}) * ${ratio.toFixed(4)} * ${zoom}))`;

  let left = null;
  let right = null;
  if (bookMode) {
    if (flip) {
      left = flip.dir === 'next' ? flip.from[0] : flip.to[0];
      right = flip.dir === 'next' ? flip.to[1] : flip.from[1];
    } else [left, right] = current;
  }

  return (
    <div
      ref={rootRef}
      className={styles.viewer}
      role="region"
      aria-roledescription="brochure viewer"
      aria-label={`${brochure.title}, interactive viewer`}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2 md:px-4">
        <div className="flex w-full items-center justify-between gap-0.5 sm:w-auto sm:justify-start">
          <button type="button" className={`${styles.toolBtn} ${styles.desktopOnly}`} onClick={() => goTo(1)} disabled={atStart || !!flip} aria-label="First page"><ChevronsLeft size={18} /></button>
          <button type="button" className={styles.toolBtn} onClick={() => step(-1)} disabled={atStart || !!flip} aria-label="Previous page"><ChevronLeft size={18} /></button>
          <span className="min-w-[5.5rem] px-1 text-center text-sm font-bold tabular-nums" aria-live="polite">
            <span className="sr-only">Showing page </span>{pageLabel} <span className="text-slate-400">/ {total}</span>
          </span>
          <button type="button" className={styles.toolBtn} onClick={() => step(1)} disabled={atEnd || !!flip} aria-label="Next page"><ChevronRight size={18} /></button>
          <button type="button" className={`${styles.toolBtn} ${styles.desktopOnly}`} onClick={() => goTo(total)} disabled={atEnd || !!flip} aria-label="Last page"><ChevronsRight size={18} /></button>
          <form onSubmit={submitJump} className="ml-1 hidden items-center gap-1 sm:flex">
            <label htmlFor="brochure-jump" className="sr-only">Go to page number</label>
            <input
              id="brochure-jump"
              type="number"
              inputMode="numeric"
              min={1}
              max={total}
              value={jump}
              onChange={(e) => setJump(e.target.value)}
              placeholder="Page"
              className="h-9 w-16 rounded-lg border border-white/15 bg-white/10 px-2 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
            />
            <button type="submit" className={styles.toolBtn}>Go</button>
          </form>
        </div>
        <div className="flex w-full flex-wrap items-center justify-between gap-0.5 sm:w-auto sm:justify-end">
          <button type="button" className={styles.toolBtn} onClick={zoomOut} disabled={zoomIdx === 0} aria-label="Zoom out"><ZoomOut size={18} /></button>
          <span className="hidden w-11 text-center text-xs font-bold tabular-nums text-slate-300 sm:inline" aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button type="button" className={styles.toolBtn} onClick={zoomIn} disabled={zoomIdx === ZOOMS.length - 1} aria-label="Zoom in"><ZoomIn size={18} /></button>
          <button type="button" className={`${styles.toolBtn} ${zoom === 1 ? styles.desktopOnly : ''}`} onClick={() => setZoomLevel(1)} disabled={zoom === 1} aria-label="Reset zoom"><RotateCcw size={16} /></button>
          <button type="button" className={`${styles.toolBtn} ${styles.desktopOnly}`} onClick={() => setShowThumbs((v) => !v)} aria-pressed={showThumbs} aria-label="Show page thumbnails"><LayoutGrid size={17} /></button>
          {fsSupported && (
            <button type="button" className={styles.toolBtn} onClick={toggleFullscreen} aria-label={isFs ? 'Exit full screen' : 'Full screen'}>
              {isFs ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </button>
          )}
          <span className="mx-1 hidden h-6 w-px bg-white/15 md:block" aria-hidden="true" />
          {canShare && (
            <button type="button" className={styles.toolBtn} onClick={nativeShare} aria-label="Share brochure"><Share2 size={17} /></button>
          )}
          <button type="button" className={styles.toolBtn} onClick={copyLink} aria-label={copied ? 'Link copied' : 'Copy link to this page'}>
            {copied ? <Check size={17} className="text-emerald-400" /> : <Link2 size={17} />}
            <span className="hidden lg:inline">{copied ? 'Copied' : 'Copy link'}</span>
          </button>
          <a
            className={styles.toolBtn}
            href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackBrochure('brochure_share', { method: 'whatsapp', page_number: page })}
            aria-label="Share on WhatsApp (opens WhatsApp)"
          >
            <MessageCircle size={17} />
          </a>
          <a className={`${styles.toolBtn} ${styles.desktopOnly}`} href={brochure.pdf} target="_blank" rel="noopener noreferrer" aria-label="Open the original PDF in a new tab">
            <ExternalLink size={17} />
          </a>
          <a
            className={`${styles.toolBtn} bg-[#cc4a10] text-white hover:!bg-[#b8400c]`}
            href={brochure.pdf}
            download={brochure.pdfFileName}
            onClick={() => trackBrochure('brochure_download_click', { cta_location: 'viewer_toolbar', page_number: page })}
            aria-label={`Download PDF (${brochure.pdfSizeLabel})`}
          >
            <Download size={17} /> <span className="hidden sm:inline">PDF</span>
          </a>
        </div>
      </div>

      {/* Stage */}
      <div className="relative">
        <div
          ref={scrollRef}
          className={`${styles.scroller} ${zoom > 1 ? styles.zoomed : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { pointer.current = null; }}
        >
          <div className="px-3 py-4 md:px-14 md:py-6" style={{ width: zoom > 1 ? `${zoom * 100}%` : undefined }}>
            <div className={styles.stage} style={{ width: stageWidth }}>
              {bookMode ? (
                <div className={styles.spread} style={{ width: '100%' }}>
                  <div className={styles.slot}>{left && <PageImage key={`l${left}${hd}`} page={pages[left - 1]} hd={hd} side="left" eager pdf={brochure.pdf} />}</div>
                  <div className={styles.slot}>{right && <PageImage key={`r${right}${hd}`} page={pages[right - 1]} hd={hd} side="right" eager pdf={brochure.pdf} />}</div>
                  {flip && (
                    <div className={`${styles.leaf} ${flip.dir === 'next' ? styles.leafNext : styles.leafPrev}`} aria-hidden="true">
                      <LeafFace page={pages[(flip.dir === 'next' ? flip.from[1] : flip.from[0]) - 1]} />
                      <LeafFace page={pages[(flip.dir === 'next' ? flip.to[0] : flip.to[1]) - 1]} back />
                    </div>
                  )}
                </div>
              ) : (
                <div className={`${styles.spread} ${styles.single}`} style={{ width: '100%' }}>
                  <div key={page} className={`${styles.slot} ${slideDir === 'next' ? styles.slideIn : slideDir === 'prev' ? styles.slideInBack : ''}`}>
                    <PageImage page={pages[page - 1]} hd={hd} eager pdf={brochure.pdf} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <button type="button" className={`${styles.navArrow} left-2 md:left-3`} onClick={() => step(-1)} disabled={atStart || !!flip} aria-label="Previous page"><ChevronLeft size={22} /></button>
        <button type="button" className={`${styles.navArrow} right-2 md:right-3`} onClick={() => step(1)} disabled={atEnd || !!flip} aria-label="Next page"><ChevronRight size={22} /></button>
      </div>

      <p className="px-4 pb-1 text-center text-xs text-slate-400">
        <span className="font-semibold text-slate-200">{pages[(bookMode ? current.find(Boolean) : page) - 1].section}</span>
        <span className="hidden sm:inline"> · Arrow keys or swipe to turn · {zoom > 1 ? 'drag to move around the page' : 'zoom in to read small text'}</span>
      </p>

      {/* Thumbnails */}
      {showThumbs && (
        <nav aria-label="Brochure pages" className="border-t border-white/10 px-3 pb-3 pt-3">
          <div ref={thumbsRef} className={`${styles.thumbs} relative flex gap-2 overflow-x-auto pb-1`}>
            {pages.map((p) => {
              const active = current.includes(p.number);
              return (
                <button
                  key={p.number}
                  type="button"
                  data-page={p.number}
                  onClick={() => goTo(p.number)}
                  className={`${styles.thumb} ${active ? styles.thumbActive : ''}`}
                  aria-label={`Go to page ${p.number}: ${p.title}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.thumb} alt="" width={220} height={311} loading="lazy" decoding="async" />
                  <span className="block bg-black/40 py-0.5 text-center text-[10px] font-bold">{p.number}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
