import { useState } from 'react';
import Portrait from '../reportcard/Portrait';
import { factors, groups } from '../../data/appraisal';
import { Bar, field, line, panel, pick, solid } from '../tasks/ui';
import { r1 } from './store';
import s from '../../styles/Appraisal.module.css';

export { Bar, field, line, panel, pick, solid };
export const color = Object.fromEntries(groups.map((g) => [g[0], g[2]]));
export const dark = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-slate-950 hover:bg-slate-200';
export const H = ({ children, className = '' }) => <h3 className={`text-lg font-black leading-snug ${className}`}>{children}</h3>;
export const Face = ({ t, className }) => <Portrait look={t.look} name={t.name} className={className} />;
export const Dot = ({ c }) => <span aria-hidden="true" className="inline-block h-3 w-3 shrink-0 rounded-sm" style={{ background: c }} />;

export function TeacherPicker({ list, id, onPick, label = 'Choose a sample teacher' }) {
  return <div className="flex flex-wrap gap-2" role="group" aria-label={label}>{list.map((t) => <button key={t.id} type="button" aria-pressed={id === t.id} onClick={() => onPick(t.id)} className={`flex min-h-[52px] items-center gap-2.5 rounded-full py-1 pl-1 pr-4 text-left text-sm font-bold ${id === t.id ? 'bg-[var(--main)] text-white' : 'bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'}`}><span aria-hidden="true"><Face t={t} className="h-11 w-11 rounded-full" /></span><span>{t.name}<span className="block font-normal">{t.subjects.split(',')[0]}</span></span></button>)}</div>;
}

/* Weight wheel. Every arc is a factor: length is weight, coloured depth is score. */
const at = (r, a) => [150 + r * Math.sin(a), 150 - r * Math.cos(a)].map((v) => v.toFixed(2));
const ring = (r0, r1x, a, b) => { const big = b - a > Math.PI ? 1 : 0; const [x1, y1] = at(r1x, a); const [x2, y2] = at(r1x, b); const [x3, y3] = at(r0, b); const [x4, y4] = at(r0, a); return `M${x1} ${y1}A${r1x} ${r1x} 0 ${big} 1 ${x2} ${y2}L${x3} ${y3}A${r0} ${r0} 0 ${big} 0 ${x4} ${y4}Z`; };
export function Wheel({ ev, w, on, onPick, children, size = 320, label }) {
  const list = factors.filter((f) => w[f.id] > 0); const all = list.reduce((a, f) => a + w[f.id], 0) || 1; let turn = 0;
  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: size }}>
      <svg viewBox="0 0 300 300" role="img" aria-label={label || `Weight wheel. ${list.map((f) => `${f.name}, weight ${w[f.id]}%, ${ev[f.id].score === null ? 'no evidence' : `score ${ev[f.id].score}`}`).join('; ')}.`}>
        {list.map((f) => { const a = turn; const b = turn + (w[f.id] / all) * Math.PI * 2; turn = b; const gap = list.length > 1 ? 0.018 : 0.0005; const v = ev[f.id].score; return (
          <g key={f.id} className={`${s.arc} ${on && on !== f.id ? s.dim : ''}`} onClick={onPick ? () => onPick(f.id) : undefined}><title>{`${f.name}: weight ${w[f.id]}%, ${v === null ? 'no evidence in this period' : `score ${v}`}`}</title>
            <path d={ring(96, 146, a + gap, b - gap)} fill={color[f.group]} opacity=".2" />{v !== null && <path d={ring(96, 96 + (50 * v) / 100, a + gap, b - gap)} fill={color[f.group]} />}</g>); })}
      </svg>
      <div className="pointer-events-none absolute inset-[21%] flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}

/* Line chart with up to three named lines, a pointer and keyboard readout, and gaps where there is no evidence. */
export function Lines({ names, series, height = 210, label, min = 0, unit = '', dark: onDark }) {
  const [at_, setAt] = useState(null); const n = names.length; const X = (i) => (n > 1 ? (i * 100) / (n - 1) : 50); const Y = (v) => ((v - min) / (100 - min)) * 100; const i = at_ ?? n - 1; const ticks = min ? [min, (min + 100) / 2, 100] : [0, 50, 100];
  const move = (e) => { const b = e.currentTarget.getBoundingClientRect(); setAt(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - b.left) / b.width) * (n - 1))))); };
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); setAt(Math.max(0, Math.min(n - 1, i + d))); } };
  const ink = onDark ? 'text-white/85' : 'text-slate-600'; const grid = onDark ? 'border-white/20' : 'border-slate-200';
  const read = `${names[i]}: ${series.map((x) => `${x.name} ${x.data[i] === null ? 'no evidence' : `${x.data[i]}${unit}`}`).join(', ')}`;
  return (
    <div>
      <p className={`min-h-[3rem] text-sm font-semibold sm:min-h-[1.5rem] ${onDark ? 'text-white' : 'text-slate-900'}`} aria-live={at_ === null ? 'off' : 'polite'}><b>{names[i]}</b>{series.map((x) => <span key={x.name} className="ml-3 inline-flex items-center gap-1.5"><Dot c={x.color} />{x.name} <b className="tabular-nums">{x.data[i] === null ? 'none' : `${x.data[i]}${unit}`}</b></span>)}</p>
      <div className="pl-9 pr-3 pt-3">
        <div role="slider" tabIndex={0} aria-label={`${label}. Use the arrow keys to read each month.`} aria-valuemin={1} aria-valuemax={n} aria-valuenow={i + 1} aria-valuetext={read} onKeyDown={key} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)} className="relative touch-pan-y" style={{ height }}>
          {ticks.map((v) => <span key={v} aria-hidden="true" className={`absolute inset-x-0 border-t ${grid}`} style={{ bottom: `${Y(v)}%` }}><span className={`absolute -left-9 -top-2.5 text-sm tabular-nums ${ink}`}>{v}</span></span>)}
          <span aria-hidden="true" className={`absolute inset-y-0 border-l-2 ${onDark ? 'border-white/40' : 'border-slate-300'}`} style={{ left: `${X(i)}%` }} />
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`${s.line} absolute inset-0 h-full w-full overflow-visible`}>{series.map((x) => { let d = ''; let pen = false; x.data.forEach((v, k) => { if (v === null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${X(k)} ${100 - Y(v)}`; pen = true; }); return <path key={x.name} d={d} fill="none" stroke={x.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />; })}</svg>
          {series.map((x) => x.data.map((v, k) => v !== null && <span key={`${x.name}${names[k]}`} aria-hidden="true" className={`absolute -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ${onDark ? 'ring-[var(--ink)]' : 'ring-white'} ${k === i ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5'}`} style={{ left: `${X(k)}%`, bottom: `${Y(v)}%`, background: x.color }} />))}
        </div>
        <div aria-hidden="true" className={`relative mt-2.5 h-5 text-sm ${ink}`}>{names.map((m, k) => <span key={m} className={`absolute -translate-x-1/2 ${k % 3 && n > 6 ? 'hidden sm:inline' : ''}`} style={{ left: `${X(k)}%` }}>{m}</span>)}</div>
      </div>
    </div>
  );
}

/* One teacher against their own earlier months, never against a colleague. */
export function Radar({ axes, series }) {
  const n = axes.length; const P = (i, v) => { const a = (i / n) * Math.PI * 2; const k = Math.max(0, v - 50) * 2.04; return [150 + k * Math.sin(a), 135 - k * Math.cos(a)].map((x) => x.toFixed(1)); };
  return (
    <svg viewBox="-42 0 384 270" className="mx-auto w-full max-w-[440px]" role="img" aria-label={`Radar chart, centre 50, edge 100. ${series.map((x) => `${x.name}: ${axes.map((a, i) => `${a} ${x.data[i]}`).join(', ')}`).join('. ')}.`}>
      {[62.5, 75, 87.5, 100].map((v) => <polygon key={v} points={axes.map((_, i) => P(i, v).join()).join(' ')} fill="none" stroke="#cbd5e1" />)}{axes.map((a, i) => <line key={a} x1="150" y1="135" x2={P(i, 100)[0]} y2={P(i, 100)[1]} stroke="#e2e8f0" />)}
      {series.map((x) => <g key={x.name}><polygon points={x.data.map((v, i) => P(i, v).join()).join(' ')} fill={x.color} fillOpacity=".12" stroke={x.color} strokeWidth="2.5" strokeLinejoin="round" />{x.data.map((v, i) => <circle key={axes[i]} cx={P(i, v)[0]} cy={P(i, v)[1]} r="4" fill={x.color} stroke="#fff" strokeWidth="1.500"><title>{`${x.name}, ${axes[i]}: ${v}`}</title></circle>)}</g>)}
      {axes.map((a, i) => { const [x, y] = P(i, 107); const dx = x - 150; return <text key={a} x={x} y={Number(y) + 4} textAnchor={Math.abs(dx) < 12 ? 'middle' : dx > 0 ? 'start' : 'end'} fontSize="13" fontWeight="600" fill="#334155">{a}</text>; })}
    </svg>
  );
}

export const Rows = ({ list, max }) => <ul className="space-y-3.5">{list.map(([name, value, text, c]) => <li key={name}><span className="flex justify-between gap-4 text-[15px]"><span className="font-semibold">{name}</span><span className="shrink-0 tabular-nums">{text}</span></span><Bar value={value ?? 0} max={max || 100} color={c} className="mt-1.5" /></li>)}</ul>;
export function Table({ head, rows, label }) {
  return <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={label}><table className="w-full text-left text-[15px]"><thead><tr>{head.map((x) => <th key={x} scope="col" className="border-b-2 border-slate-900 py-2 pr-4 text-sm">{x}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={`${r[0]}${i}`} className="border-b border-slate-200 align-top tabular-nums">{r.map((c, k) => (k ? <td key={k} className="py-2 pr-4">{c ?? 'None'}</td> : <th key={k} scope="row" className="whitespace-nowrap py-2 pr-4">{c}</th>))}</tr>)}</tbody></table></div>;
}
export const show = (v) => (v === null ? 'No evidence' : r1(v).toFixed(1));
export const Tag = ({ state }) => { const [t, c] = { ok: ['Confirmed', 'text-emerald-800'], gap: ['Incomplete', 'text-[#8a4b00]'], none: ['No evidence', 'text-slate-600'] }[state]; return <span className={`whitespace-nowrap text-sm font-bold ${c}`}>{t}</span>; };
