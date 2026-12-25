import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, Minus, Plus, Printer, X } from 'lucide-react';
import { asText, build, inkOn } from './model';
import { describe, templates } from './templates';
import { designOf } from '../../data/reportCards';
import s from '../../styles/ReportCards.module.css';

export const canWide = (o) => Boolean(designOf(o.design).wide);
const dims = (o) => (o.wide && canWide(o) ? [1123, 794] : [794, 1123]);

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function Page({ o }) {
  const fit = useRef(null);
  const d = designOf(o.design); const m = useMemo(() => build(o), [o]); const Card = templates[o.design];
  const a = o.a || d.a; const b = o.b || d.b; const [w, h] = dims(o);
  const opts = { ...o, wide: w > h };
  // Long names, extra subjects or long remarks: scale the whole layout down a little instead of cutting it off.
  useLayout(() => {
    const el = fit.current; let live = true;
    const run = () => { if (!live) return; for (let f = 1; f > 0.7; f -= 0.02) { Object.assign(el.style, { width: `${w / f}px`, height: `${h / f}px`, transform: `scale(${f})` }); if (el.scrollHeight <= el.clientHeight + 1) break; } };
    run(); document.fonts?.ready.then(run);
    return () => { live = false; };
  }, [o, w, h]);
  const own = d.stage === 'pre' || d.id === 'primary' ? s.round : ['classic'].includes(d.id) ? s.serif : s.sans;
  const font = { auto: own, sans: s.sans, serif: s.serif, round: s.round }[o.font];
  return <div data-page className={`${s.page} ${font} ${o.border !== 'none' ? s[o.border] : ''}`} style={{ width: w, height: h, '--a': a, '--b': b, '--ai': inkOn(a), '--bi': inkOn(b), '--at': asText(a), '--bt': asText(b), '--tint': `color-mix(in srgb, ${a} 9%, white)`, '--rp': o.tight ? '0px' : m.rows?.length > 6 ? '1px' : '3px' }}><div ref={fit} data-fit className={s.fit}><Card m={m} o={opts} /></div></div>;
}

// Scales an A4 page to its container. The CSS formula works before JavaScript; the observer covers older browsers.
export function Sheet({ o, className = '', label = true, hl }) {
  const ref = useRef(null); const [w, h] = dims(o); const [k, setK] = useState(null);
  useEffect(() => { const el = ref.current; const fit = () => setK(el.clientWidth / w); fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect(); }, [w]);
  return <div ref={ref} data-hl={hl} data-nosnippet="" className={`${s.sheet} ${className}`} style={{ aspectRatio: `${w} / ${h}` }} {...(label ? { role: 'img', 'aria-label': describe(build(o), o) } : {})}><div className={s.scaler} style={{ '--w': `${w}px`, ...(k ? { transform: `scale(${k})` } : {}) }}><Page o={o} /></div></div>;
}

// Renders below-the-fold cards only when they are close to the screen.
export function LazySheet(props) {
  const ref = useRef(null); const [on, setOn] = useState(false); const [w, h] = dims(props.o);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '700px' }); io.observe(ref.current); return () => io.disconnect(); }, []);
  return <div ref={ref} className="w-full bg-white" style={{ aspectRatio: `${w} / ${h}` }}>{on && <Sheet {...props} />}</div>;
}

// Prints only the A4 page. Choosing "Save as PDF" in the print window keeps text and charts as vectors.
export function usePrint() {
  const [job, setJob] = useState(null);
  useEffect(() => {
    if (!job) return undefined;
    const title = document.title; document.title = `${job.school} ${job.title} sample`.replace(/[^\p{L}\p{N} -]/gu, '');
    const done = () => setJob(null); window.addEventListener('afterprint', done);
    const t = setTimeout(async () => { await Promise.all([...document.querySelectorAll('[data-print] img')].map((i) => i.decode?.().catch(() => {}))); window.print(); }, 60);
    return () => { clearTimeout(t); document.title = title; window.removeEventListener('afterprint', done); };
  }, [job]);
  const node = job && createPortal(<div data-print className={s.print}><style>{`@media print{@page{size:A4 ${dims(job)[0] > 800 ? 'landscape' : 'portrait'};margin:0}body>*:not([data-print]){display:none!important}html,body{margin:0!important;padding:0!important;background:#fff!important}}`}</style><Page o={job} /></div>, document.body);
  return [setJob, node];
}

export function Viewer({ o, onClose, onPrint, onEdit }) {
  const ref = useRef(null); const box = useRef(null); const [z, setZ] = useState(1); const [fit, setFit] = useState(700);
  const [w, h] = o ? dims(o) : [794, 1123];
  useEffect(() => { const d = ref.current; if (o && !d.open) d.showModal(); if (!o && d.open) d.close(); }, [o]);
  useEffect(() => { if (!o) return undefined; setZ(1); const size = () => { const r = box.current; if (r) setFit(Math.max(240, Math.min(r.clientWidth - 24, window.innerWidth < 768 ? 9999 : ((r.clientHeight - 24) * w) / h))); }; size(); window.addEventListener('resize', size); return () => window.removeEventListener('resize', size); }, [o, w, h]);
  const b = 'inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full px-3 font-semibold hover:bg-white/15';
  const step = (n) => setZ((x) => Math.min(4, Math.max(1, Math.round((x + n) * 100) / 100)));
  return (
    <dialog ref={ref} className={s.viewer} aria-label="Report card, full screen" onClose={onClose} onKeyDown={(e) => { if (e.key === '+' || e.key === '=') step(0.25); if (e.key === '-') step(-0.25); }}>
      {o && <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-1 bg-[#0b2b28] px-3 py-2 text-white md:px-6"><p className="font-bold">{designOf(o.design).name}<span className="ml-2 hidden font-normal text-white/80 sm:inline">Demonstration design, fictional student</span></p>
          <div className="flex items-center"><button type="button" className={b} onClick={() => step(-0.25)} disabled={z <= 1} aria-label="Zoom out"><Minus size={19} aria-hidden="true" /></button><output className="w-14 text-center text-sm tabular-nums" aria-live="polite">{Math.round(z * 100)}%</output><button type="button" className={b} onClick={() => step(0.25)} disabled={z >= 4} aria-label="Zoom in"><Plus size={19} aria-hidden="true" /></button>
            {onPrint && <button type="button" className={b} onClick={() => onPrint(o)} aria-label="Print or save as PDF"><Printer size={18} aria-hidden="true" /><span className="hidden md:inline">Print or save PDF</span></button>}{onEdit && <button type="button" className={`${b} bg-[#c2410c] hover:!bg-[#9a3412]`} onClick={() => onEdit(o)}>Customise</button>}<button type="button" className={b} onClick={onClose} aria-label="Close"><X size={21} aria-hidden="true" /></button></div></div>
        <div ref={box} className="flex-1 overflow-auto overscroll-contain p-3" tabIndex={0} role="region" aria-label="Report card page"><div className="mx-auto shadow-2xl shadow-black/50" style={{ width: fit * z }}><Sheet o={o} label={false} /></div></div>
      </div>}
    </dialog>
  );
}

export function CardButton({ o, onOpen, className = '', lazy = true, name }) {
  const S = lazy ? LazySheet : Sheet;
  return <button type="button" onClick={() => onOpen(o)} className={`group/card relative block w-full bg-white text-left ${s.paper} ${className}`} aria-label={`Open the ${name || designOf(o.design).name} report card in full screen`}><S o={o} label={false} /><span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0b2b28] text-white transition group-hover/card:scale-110" aria-hidden="true"><Maximize2 size={17} /></span></button>;
}
