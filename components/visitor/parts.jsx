import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import s from '../../styles/Visitor.module.css';

const tones = {
  Waiting: 'bg-amber-100 text-amber-900', Inside: 'bg-emerald-100 text-emerald-900', 'In meeting': 'bg-sky-100 text-sky-900',
  'Meeting done': 'bg-sky-100 text-sky-900', 'Checked out': 'bg-slate-200 text-slate-800', Declined: 'bg-rose-100 text-rose-900', Cancelled: 'bg-rose-100 text-rose-900',
};
export const Status = ({ children }) => <span className={`inline-flex shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ${tones[children] || 'bg-slate-200 text-slate-800'}`}>{children}</span>;

// Counts from the old number to the new one when a filter changes. The first number is in the HTML.
export function Count({ value }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  const reduce = useReducedMotion();
  useEffect(() => {
    const a = from.current;
    from.current = value;
    if (a === value || reduce) { setShown(value); return undefined; }
    const t0 = performance.now();
    let id = requestAnimationFrame(function tick(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 500));
      setShown(Math.round(a + (value - a) * (1 - (1 - k) ** 3)));
      if (k < 1) id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [value, reduce]);
  return <span className="tabular-nums">{shown}</span>;
}

// Column chart, one measure and one colour. Values are always printed, so no tooltip is needed to read it.
export function Columns({ points, label }) {
  const max = Math.max(...points.map((p) => p[1]));
  return (
    <figure>
      <figcaption className="text-sm font-black text-slate-950">{label}</figcaption>
      <ol className="mt-4 flex h-44 items-end gap-1.5 border-b border-slate-300 sm:gap-3">
        {points.map(([k, v]) => (
          <li key={k} className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end" title={`${k}: ${v} visitors`}>
            <span className="sr-only">{k}: {v} visitors</span>
            <span aria-hidden="true" className={`mb-1 text-xs tabular-nums ${v === max ? 'font-black text-slate-950' : 'font-semibold text-slate-600'}`}>{v}</span>
            <span aria-hidden="true" className={`${s.bar} w-full max-w-[36px] rounded-t bg-[#cc4a10] group-hover:bg-[#9a3412]`} style={{ height: `${(v / max) * 78}%` }} />
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="mt-2 flex gap-1.5 sm:gap-3">{points.map(([k]) => <span key={k} className="min-w-0 flex-1 text-center text-[11px] font-semibold leading-4 text-slate-600">{k}</span>)}</div>
    </figure>
  );
}

export function Rows({ items, label, unit = '' }) {
  const max = Math.max(...items.map((x) => x[1]));
  return (
    <figure>
      <figcaption className="text-sm font-black text-slate-950">{label}</figcaption>
      <dl className="mt-3 grid gap-2.5">
        {items.map(([k, v]) => (
          <div key={k}>
            <div className="flex justify-between gap-3 text-sm"><dt className="font-semibold text-slate-700">{k}</dt><dd className="font-black tabular-nums text-slate-950">{v}{unit}</dd></div>
            <div aria-hidden="true" className="mt-1 h-2"><div className={`${s.bar} h-full rounded-r bg-[#cc4a10]`} style={{ width: `${(v / max) * 100}%` }} /></div>
          </div>
        ))}
      </dl>
    </figure>
  );
}

// Decorative pattern only: it has no finder squares or data, so it cannot be scanned.
export function SampleCode({ size = 88 }) {
  const cells = [];
  let n = 7;
  for (let i = 0; i < 169; i += 1) { n = (n * 73 + 41) % 1009; if (n % 9 < 4) cells.push(<rect key={i} x={i % 13} y={Math.floor(i / 13)} width="1" height="1" />); }
  return (
    <svg width={size} height={size} viewBox="-.5 -.5 14 14" role="img" aria-label="Sample QR code, not scannable" className="shrink-0 rounded-lg bg-white">
      <g fill="#0f172a">{cells}</g><rect x="1" y="4.9" width="11" height="3.2" rx=".6" fill="#fff" /><text x="6.5" y="7.4" textAnchor="middle" fontSize="2.5" fontWeight="800" fill="#9a3412">SAMPLE</text>
    </svg>
  );
}

// The visitor pass. Pass only the fields known so far; the rest show as empty lines.
export function Pass({ name, no, purpose, host, date, status, code = false, className = '' }) {
  const row = (k, v) => <div className="border-t border-slate-200 py-2"><dt className="text-[11px] font-semibold text-slate-600">{k}</dt><dd className="min-h-[1.25rem] text-sm font-bold leading-5 text-slate-950">{v ? <span key={v} className={`${s.pop} block`}>{v}</span> : <span aria-label="Not filled in yet" className="mt-1.5 block h-2 w-2/3 rounded bg-slate-100" />}</dd></div>;
  return (
    <div className={`${s.badge} mx-auto w-full max-w-[300px] p-5 pt-10 ${className}`}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9a3412] text-sm font-black text-white">GV</span>
        <div><p className="text-sm font-black leading-5 text-slate-950">Green Valley School</p><p className="text-xs font-bold text-orange-800">Visitor pass</p></div>
      </div>
      <p className="mt-4 min-h-[2rem] text-2xl font-black leading-8 text-slate-950">{name || <span aria-label="Not filled in yet" className="block h-5 w-1/2 rounded bg-slate-100" />}</p>
      <dl className="mt-2">{row('Visit number', no)}{row('Purpose', purpose)}{row('To meet', host)}{row('Date and time', date)}</dl>
      <div className="flex min-h-[2.75rem] items-center justify-between gap-3 border-t border-slate-200 pt-3">{status ? <Status>{status}</Status> : <span className="text-xs font-semibold text-slate-600">Not issued yet</span>}{code && <SampleCode size={76} />}</div>
    </div>
  );
}
