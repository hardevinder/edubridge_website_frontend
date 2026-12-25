import { r1 } from './model';

// Vector charts, built from shapes and text so they stay sharp on paper and at any zoom.
const ease = 'width .5s ease, height .5s ease, left .5s ease, bottom .5s ease';
const short = (n) => ({ 'Mathematics': 'Maths', 'Computer': 'Comp.', 'Sanskrit': 'Sansk.', 'Social Science': 'Soc. Sci.', 'Social Studies': 'Soc. Stud.', 'Computer Science': 'Comp. Sci.', 'English Core': 'English', 'Political Science': 'Pol. Sci.', 'Business Studies': 'Business', 'Information Tech.': 'IT', 'Physical Education': 'Phys. Ed.', 'Applied Maths': 'App. Maths', 'Accountancy': 'Accounts' }[n] || n);
const lines = [0, 25, 50, 75, 100];

export function SubjectChart({ rows, type = 'bars', color = 'var(--a)', colors, h = 150, size = 10 }) {
  const c = (i) => (colors ? colors[i % colors.length] : color);
  const label = rows.map((r) => `${r.name} ${r1(r.pct)}%`).join(', ');
  const hasWas = rows[0].was !== null;
  if (type === 'hbars' || (type === 'dots' && !hasWas)) return (
    <div role="img" aria-label={`Marks by subject: ${label}`} style={{ fontSize: size }}>{rows.map((r, i) => <div key={r.name} className="flex items-center gap-2" style={{ height: h / rows.length }}><span className="w-[27%] shrink-0 truncate text-right">{short(r.name)}</span><span className="relative h-[52%] flex-1 bg-black/[.06]"><span className="absolute inset-y-0 left-0 rounded-r" style={{ width: `${r.pct}%`, background: c(i), transition: ease }} /></span><b className="w-[4.200em] shrink-0 tabular-nums">{r1(r.pct)}</b></div>)}</div>
  );
  if (type === 'dots') return (
    <div role="img" aria-label={`Change since last term: ${rows.map((r) => `${r.name} from ${r1(r.was)} to ${r1(r.pct)}`).join(', ')}`} style={{ fontSize: size }}>
      {rows.map((r, i) => <div key={r.name} className="flex items-center gap-2" style={{ height: (h - 16) / rows.length }}><span className="w-[27%] shrink-0 truncate text-right">{short(r.name)}</span><span className="relative h-full flex-1 border-l border-black/20"><span className="absolute inset-x-0 top-1/2 h-px bg-black/10" /><span className="absolute top-1/2 h-[3px] -translate-y-1/2" style={{ left: `${Math.min(r.was, r.pct)}%`, width: `${Math.abs(r.pct - r.was)}%`, background: c(i), transition: ease }} /><span className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white" style={{ left: `${r.was}%`, borderColor: '#6b7280', transition: ease }} /><span className="absolute top-1/2 h-[11px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white" style={{ left: `${r.pct}%`, background: c(i), transition: ease }} /></span><b className="w-[4.200em] shrink-0 tabular-nums">{r1(r.pct)}</b></div>)}
      <p className="h-4 pl-[29%] text-[.86em] text-black/65">Hollow: last term. Solid: this term.</p>
    </div>
  );
  const pair = type === 'compare' && hasWas;
  return (
    <div role="img" aria-label={`Marks by subject: ${label}`} style={{ fontSize: size }}>
      <div className="relative ml-[2.400em]" style={{ height: h - 18 - (pair ? 14 : 0) }}>
        {lines.map((l) => <span key={l} className="absolute inset-x-0 border-t border-black/10" style={{ bottom: `${l}%` }}><i className="absolute right-full -translate-y-1/2 pr-1 text-[.82em] not-italic leading-none text-black/60">{l}</i></span>)}
        <div className="absolute inset-0 flex justify-around">{rows.map((r, i) => <div key={r.name} className="relative flex h-full w-[58%] max-w-[42px] items-end justify-center gap-[2px]">
          {pair && <span className="w-1/2 rounded-t-[3px] bg-[#a5abb3]" style={{ height: `${r.was}%`, transition: ease }} />}
          <span className="relative rounded-t-[3px]" style={{ height: `${r.pct}%`, width: pair ? '50%' : '74%', background: c(i), transition: ease }}><b className="absolute bottom-full left-1/2 -translate-x-1/2 pb-[2px] text-[.9em] leading-none tabular-nums">{Math.round(r.pct)}</b></span>
        </div>)}</div>
      </div>
      <div className="ml-[2.400em] flex justify-around pt-1 text-[.86em] leading-none">{rows.map((r) => <span key={r.name} className="w-[58%] max-w-[58px] whitespace-nowrap text-center" style={{ marginInline: -8 }}>{short(r.name)}</span>)}</div>
      {pair && <p className="ml-[2.400em] mt-1 flex h-[10px] items-center gap-3 text-[.86em] text-black/65"><span><i className="mr-1 inline-block h-2 w-2 bg-[#a5abb3]" />Last term</span><span><i className="mr-1 inline-block h-2 w-2" style={{ background: color }} />This term</span></p>}
    </div>
  );
}

export function Growth({ series, labels, color = 'var(--a)', h = 110, size = 10 }) {
  const lo = Math.max(0, Math.floor((Math.min(...series) - 6) / 10) * 10); const hi = 100;
  const x = (i) => (labels.length === 1 ? 50 : 12 + (i * 76) / (labels.length - 1)); const y = (v) => 100 - ((v - lo) / (hi - lo)) * 100;
  return (
    <div role="img" aria-label={`Overall percentage: ${series.map((v, i) => `${labels[i]} ${r1(v)}%`).join(', ')}`} style={{ fontSize: size }}>
      <div className="relative ml-[2.400em]" style={{ height: h - 18 }}>
        {[lo, (lo + hi) / 2, hi].map((l) => <span key={l} className="absolute inset-x-0 border-t border-black/10" style={{ top: `${y(l)}%` }}><i className="absolute right-full -translate-y-1/2 pr-1 text-[.82em] not-italic leading-none text-black/60">{l}</i></span>)}
        <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={series.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
        {series.map((v, i) => <span key={labels[i]} className="absolute h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white" style={{ left: `${x(i)}%`, top: `${y(v)}%`, background: color, transition: 'top .5s ease' }}><b className="absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap pb-[3px] leading-none tabular-nums">{r1(v)}</b></span>)}
      </div>
      <div className="relative ml-[2.400em] h-[18px]">{labels.map((l, i) => <span key={l} className={`absolute top-1 -translate-x-1/2 whitespace-nowrap text-[.86em] leading-none ${i < series.length ? '' : 'text-black/55'}`} style={{ left: `${x(i)}%` }}>{l}</span>)}</div>
    </div>
  );
}

export function Ring({ value, size = 74, width = 8, color = 'var(--a)', children }) {
  const r = (size - width) / 2; const c = 2 * Math.PI * r;
  return <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}><svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#0000001a" strokeWidth={width} /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={width} strokeDasharray={`${(c * value) / 100} ${c}`} style={{ transition: 'stroke-dasharray .6s ease' }} /></svg><span className="relative text-center leading-none">{children}</span></span>;
}

export function Months({ days, color = 'var(--b)', h = 70, size = 10 }) {
  return <div className="flex items-end gap-2" style={{ height: h, fontSize: size }} role="img" aria-label={`Days present: ${days.map((d) => `${d.month} ${d.present} of ${d.n}`).join(', ')}`}>{days.map((d) => <span key={d.month} className="flex h-full flex-1 flex-col items-center justify-end"><b className="leading-none tabular-nums">{d.present}/{d.n}</b><span className="relative mt-1 w-full max-w-[34px] rounded-t bg-black/10" style={{ height: `${(d.n / 24) * 58}%` }}><span className="absolute inset-x-0 bottom-0 rounded-t" style={{ height: `${(d.present / d.n) * 100}%`, background: color, transition: ease }} /></span><span className="pt-1 leading-none">{d.month}</span></span>)}</div>;
}

// Area of each wedge follows the score, so the wheel does not exaggerate high marks.
export function Wheel({ rows, colors, size = 330, hole = 0.3, children }) {
  const R = size / 2; const n = rows.length; const step = (Math.PI * 2) / n; const inner = R * hole;
  const at = (rad, a) => `${R + rad * Math.sin(a)} ${R - rad * Math.cos(a)}`;
  const wedge = (rad, i) => { const p = 0.025; const a = i * step + p; const b = (i + 1) * step - p; return `M${at(inner, a)} L${at(rad, a)} A${rad} ${rad} 0 0 1 ${at(rad, b)} L${at(inner, b)} A${inner} ${inner} 0 0 0 ${at(inner, a)}Z`; };
  return <span className="relative inline-block" style={{ width: size, height: size }} role="img" aria-label={`Progress wheel: ${rows.map((r) => `${r.name} ${Math.round(r.pct)}%`).join(', ')}`}><svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">{rows.map((r, i) => <g key={r.name}><path d={wedge(R, i)} fill="#0000000d" /><path d={wedge(Math.sqrt(inner ** 2 + ((R ** 2 - inner ** 2) * r.pct) / 100), i)} fill={colors[i % colors.length]} /></g>)}</svg><span className="absolute inset-0 m-auto overflow-hidden rounded-full" style={{ width: inner * 1.86, height: inner * 1.86 }}>{children}</span></span>;
}
