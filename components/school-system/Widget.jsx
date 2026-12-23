import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import s from '../../styles/SchoolSystem.module.css';

// One dashboard block. Types and their data:
//   kpis     items [[label, value, note]]        bars   data [[label, number]], unit?, min?
//   progress rows [[label, percent]]             line   labels [], data []
//   list     rows [[lead, text]]                 table  cols [], rows [[]]
//   stops    rows [[name, time, done|now|next]]  queue  rows [[text, meta]], action
//   insight  title, text
function Bars({ data, unit = '', min = 0 }) {
  const max = Math.max(...data.map((d) => d[1]));
  return (
    <div className={s.bars}>
      {data.map(([label, v]) => (
        <div key={label}>
          <b>{v}{unit}</b>
          <span className={v === max ? s.barTop : ''} style={{ height: `${Math.max(8, ((v - min) / (max - min)) * 92)}px` }} />
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

function Line({ labels, data }) {
  const lo = Math.min(...data);
  const span = Math.max(...data) - lo || 1;
  const pts = data.map((v, i) => [20 + (i * 260) / (data.length - 1), Math.round(76 - ((v - lo) / span) * 48)]);
  return (
    <div>
      <svg viewBox="0 0 300 92" className="w-full" role="img" aria-label={labels.map((l, i) => `${l}: ${data[i]}`).join(', ')}>
        <path d="M20 86H280" stroke="#e2e8f0" />
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#2f5fc4" strokeWidth="2.5" strokeLinejoin="round" pathLength="1" className={s.draw} />
        {pts.map(([x, y], i) => (
          <g key={labels[i]}><circle cx={x} cy={y} r="4" fill="#fff" stroke="#2f5fc4" strokeWidth="2.5" /><text x={x} y={y - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b1736">{data[i].toLocaleString('en-IN')}</text></g>
        ))}
      </svg>
      <div className="flex justify-between text-xs text-slate-600" aria-hidden="true">{labels.map((l) => <span key={l}>{l}</span>)}</div>
    </div>
  );
}

function Queue({ rows, action }) {
  const [done, setDone] = useState([]);
  return (
    <ul className={s.rows}>
      {rows.map(([text, meta], i) => {
        const on = done.includes(i);
        return (
          <li key={text} className="flex items-center gap-3">
            <span className="min-w-0 flex-1"><b className="block font-bold text-[#0b1736]">{text}</b><small className="block text-slate-600">{meta}</small></span>
            <button type="button" aria-pressed={on} aria-label={`${action}: ${text}`} onClick={() => setDone((d) => (on ? d.filter((x) => x !== i) : [...d, i]))} className={`${s.act} ${on ? s.actOn : ''}`}>
              {on ? <Check size={15} aria-hidden="true" /> : action}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function body(w) {
  switch (w.type) {
    case 'kpis': return <dl className={s.kpis}>{w.items.map(([l, v, n]) => <div key={l}><dt>{l}</dt><dd><b>{v}</b>{n && <small>{n}</small>}</dd></div>)}</dl>;
    case 'bars': return <Bars {...w} />;
    case 'line': return <Line {...w} />;
    case 'progress': return <ul className={s.progress}>{w.rows.map(([l, p]) => <li key={l}><span>{l}</span><b>{p}%</b><i><u style={{ width: `${p}%` }} /></i></li>)}</ul>;
    case 'list': return <ul className={s.rows}>{w.rows.map(([a, b]) => <li key={a + b} className="flex gap-3"><b className="w-[5.2rem] shrink-0 font-bold text-[#0b1736]">{a}</b><span className="min-w-0 text-slate-700">{b}</span></li>)}</ul>;
    case 'table': return (
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={w.title}>
        <table className={s.table}><thead><tr>{w.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{w.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={w.cols[i]}>{c}</td>)}</tr>)}</tbody></table>
      </div>
    );
    case 'stops': return <ol className={s.stops}>{w.rows.map(([n, t, st]) => <li key={n} data-state={st}><b>{n}</b><span>{t}</span>{st === 'now' && <em>Now</em>}</li>)}</ol>;
    case 'queue': return <Queue {...w} />;
    default: return <p className="leading-6 text-slate-700">{w.text}</p>;
  }
}

export default function Widget({ w }) {
  return (
    <div className={`${s.widget} ${w.wide ? 'sm:col-span-2' : ''} ${w.type === 'insight' ? s.insight : ''} ${w.type === 'kpis' ? s.kpiBox : ''}`}>
      {w.title && <p className={s.widgetTitle}>{w.type === 'insight' && <Sparkles size={15} aria-hidden="true" />}{w.title}</p>}
      {body(w)}
    </div>
  );
}

export function WidgetGrid({ widgets }) {
  return <div className="grid min-w-0 gap-3 sm:grid-cols-2">{widgets.map((w, i) => <Widget key={w.title || i} w={w} />)}</div>;
}
