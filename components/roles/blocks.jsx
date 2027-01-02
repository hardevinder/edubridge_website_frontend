import { useId, useState } from 'react';
import { ArrowRight, Minus, Plus, Search } from 'lucide-react';
import { inr } from './store';
import s from '../../styles/Roles.module.css';

const Head = ({ b, children }) => <div className={s.head}><h3>{b.title}</h3>{children}</div>;
const toneOf = (b, status) => (status === b.stop ? 'bad' : status === b.steps[0][0] ? 'wait' : status === b.steps.at(-1)[0] ? 'good' : 'mid');

/* A list whose records move from one status to the next. */
function Records({ b, api }) {
  const rows = api.get(b.k);
  const [show, setShow] = useState('All');
  const [q, setQ] = useState('');
  const [adding, setAdding] = useState(false);
  const names = [...b.steps.map((x) => x[0]), ...(b.stop ? [b.stop] : [])];
  const seen = rows.filter((r) => (show === 'All' || r.status === show) && r.cells.join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  const move = (r, status) => { api.set(b.k, (all) => all.map((x) => (x.id === r.id ? { ...x, status } : x))); api.say(`${r.cells[0]}: ${status}.`, b.tell); };
  const add = (e) => {
    e.preventDefault();
    const cells = b.cols.map((c, i) => String(new FormData(e.currentTarget).get(`f${i}`) || '').trim() || '–');
    api.set(b.k, (all) => [{ id: all.length, cells, status: b.steps[0][0] }, ...all]);
    api.say(`${cells[0]} added.`, b.tell); setAdding(false); setShow('All'); setQ('');
  };
  return (
    <>
      <Head b={b}>{b.add && <button type="button" className={s.add} aria-expanded={adding} onClick={() => setAdding(!adding)}><Plus size={15} aria-hidden="true" /> {b.add}</button>}</Head>
      {adding && (
        <form className={s.addForm} onSubmit={add}>
          {b.cols.map((c, i) => <label key={c}>{c}<input name={`f${i}`} required={i === 0} maxLength={40} autoComplete="off" /></label>)}
          <button type="submit" className={s.go}>Save</button>
        </form>
      )}
      <div className={s.filters}>
        <div role="group" aria-label={`Filter ${b.title}`}>
          {['All', ...names].map((n) => <button key={n} type="button" aria-pressed={show === n} onClick={() => setShow(n)}>{n} <em>{n === 'All' ? rows.length : rows.filter((r) => r.status === n).length}</em></button>)}
        </div>
        {b.find && <label className={s.find}><Search size={15} aria-hidden="true" /><span className="sr-only">Search {b.title}</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" /></label>}
      </div>
      <div className={s.scroll} tabIndex={0} role="region" aria-label={`${b.title} table`}>
        <table>
          <thead><tr>{b.cols.map((c) => <th key={c} scope="col">{c}</th>)}<th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead>
          <tbody>
            {seen.map((r) => {
              const i = b.steps.findIndex((x) => x[0] === r.status);
              const [, act, to = b.steps[i + 1]?.[0]] = b.steps[i] || []; // a step may name its own next status
              return (
                <tr key={r.id}>
                  {r.cells.map((c, i) => (i ? <td key={b.cols[i]}>{c}</td> : <th key={b.cols[i]} scope="row">{c}</th>))}
                  <td><span className={`${s.badge} ${s[toneOf(b, r.status)]}`}>{r.status}</span></td>
                  <td className={s.acts}>
                    {act && to && <button type="button" onClick={() => move(r, to)} aria-label={`${act}: ${r.cells[0]}`}>{act}</button>}
                    {act && b.stopAct && <button type="button" className={s.quiet} onClick={() => move(r, b.stop)} aria-label={`${b.stopAct}: ${r.cells[0]}`}>{b.stopAct}</button>}
                  </td>
                </tr>
              );
            })}
            {!seen.length && <tr><td colSpan={b.cols.length + 2}>Nothing here. Choose another filter.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* Attendance, roll call or a check list: one mark for each person. */
function Register({ b, api }) {
  const rows = api.get(b.k);
  const [sent, setSent] = useState(false);
  const mark = (name, status) => { setSent(false); api.set(b.k, (all) => all.map((x) => (x.name === name ? { ...x, status } : x))); };
  return (
    <>
      <Head b={b}><span className={s.tally}>{b.marks.map(([m]) => `${m} ${rows.filter((r) => r.status === m).length}`).join(' · ')}</span></Head>
      <ul className={s.register}>
        {rows.map((r) => (
          <li key={r.name}><span>{r.name}</span>
            <span role="group" aria-label={r.name}>{b.marks.map(([m, tone]) => <button key={m} type="button" aria-pressed={r.status === m} className={r.status === m ? s[tone] : ''} onClick={() => mark(r.name, m)}>{m}</button>)}</span>
          </li>
        ))}
      </ul>
      <button type="button" className={s.go} disabled={sent} onClick={() => { setSent(true); api.say(b.saved || 'Register saved.', b.tell); }}>{sent ? 'Saved' : b.done}</button>
    </>
  );
}

const grade = (p) => (p >= 91 ? 'A1' : p >= 81 ? 'A2' : p >= 71 ? 'B1' : p >= 61 ? 'B2' : p >= 51 ? 'C1' : p >= 41 ? 'C2' : p >= 33 ? 'D' : 'E');
function Marks({ b, api }) {
  const [rows, setRows] = useState(b.rows.map(([name, ...m]) => [name, ...m.map(String)]));
  const max = b.parts.reduce((n, p) => n + p[1], 0);
  const bad = (v, i) => v === '' || !Number.isFinite(+v) || +v < 0 || +v > b.parts[i][1];
  const good = rows.filter((r) => !r.slice(1).some(bad));
  const pct = (r) => (r.slice(1).reduce((n, v) => n + +v, 0) / max) * 100;
  const avg = good.length ? Math.round(good.reduce((n, r) => n + pct(r), 0) / good.length) : 0;
  return (
    <>
      <Head b={b}><span className={s.tally}>Class average {avg}%</span></Head>
      <div className={s.scroll} tabIndex={0} role="region" aria-label={`${b.title} table`}>
        <table>
          <thead><tr><th scope="col">Student</th>{b.parts.map(([p, m]) => <th key={p} scope="col">{p} / {m}</th>)}<th scope="col">Total</th><th scope="col">Grade</th></tr></thead>
          <tbody>{rows.map((r, ri) => {
            const ok = !r.slice(1).some(bad);
            return <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((v, i) => <td key={b.parts[i][0]}><input className={s.mark} inputMode="numeric" aria-label={`${r[0]}, ${b.parts[i][0]}`} aria-invalid={bad(v, i)} value={v} onChange={(e) => setRows(rows.map((x, n) => (n === ri ? x.map((y, c) => (c === i + 1 ? e.target.value.slice(0, 4) : y)) : x)))} /></td>)}<td>{ok ? Math.round(pct(r)) : '–'}</td><td><b>{ok ? grade(pct(r)) : '–'}</b></td></tr>;
          })}</tbody>
        </table>
      </div>
      <button type="button" className={s.go} disabled={good.length !== rows.length} onClick={() => api.say('Marks saved for the class.', b.tell)}>{good.length === rows.length ? 'Save marks' : 'A mark is missing or above the maximum'}</button>
      <p className={s.small}>Example grade bands. Your own bands are set in the ERP.</p>
    </>
  );
}

function Chart({ b }) {
  const names = Object.keys(b.views);
  const [view, setView] = useState(names[0]);
  const data = b.views[view];
  const max = Math.max(...data.map((d) => d[1]));
  const text = (v) => `${b.pre || ''}${v}${b.unit || ''}`;
  const lo = b.line ? Math.min(...data.map((d) => d[1])) : 0;
  const xy = data.map((d, i) => [26 + (i * 288) / Math.max(1, data.length - 1), 92 - ((d[1] - lo) / (max - lo || 1)) * 62]);
  return (
    <>
      <Head b={b}>{names.length > 1 && <div className={s.seg} role="group" aria-label={`${b.title} view`}>{names.map((n) => <button key={n} type="button" aria-pressed={n === view} onClick={() => setView(n)}>{n}</button>)}</div>}</Head>
      {b.line ? (
        <svg className={s.line} viewBox="0 0 340 120" role="img" aria-label={data.map(([l, v]) => `${l} ${text(v)}`).join(', ')}>
          <path d="M26 98H314" /><polyline points={xy.map((p) => p.join(',')).join(' ')} />
          {data.map(([l, v], i) => <g key={l}><circle cx={xy[i][0]} cy={xy[i][1]} r="4" /><text x={xy[i][0]} y={xy[i][1] - 10}>{text(v)}</text><text x={xy[i][0]} y="114" className={s.axis}>{l}</text></g>)}
        </svg>
      ) : (
        <ul className={s.bars}>{data.map(([l, v]) => <li key={l}><span>{l}</span><i aria-hidden="true"><b style={{ width: `${Math.max(3, (v / (b.max || max)) * 100)}%` }} /></i><em>{text(v)}</em></li>)}</ul>
      )}
      {b.read && <p className={s.small}>{typeof b.read === 'string' ? b.read : b.read[view]}</p>}
    </>
  );
}

/* Press a row to see what is behind the percentage. */
function Progress({ b }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <Head b={b} />
      <ul className={s.progress}>{b.rows.map(([l, v, more], i) => (
        <li key={l}><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{l}</span><em>{v}%</em><i aria-hidden="true"><b style={{ width: `${v}%` }} /></i></button>{open === i && <p>{more}</p>}</li>
      ))}</ul>
    </>
  );
}

/* Fill in, then see the document or record it makes. */
function Form({ b, api }) {
  const id = useId();
  const [val, setVal] = useState(() => b.fields.map(([, o, first]) => (Array.isArray(o) ? o[0] : first || '')));
  const [on, setOn] = useState(() => (b.items || []).map((x) => x[2] !== 0));
  const [made, setMade] = useState(null);
  const total = (b.items || []).reduce((n, x, i) => n + (on[i] ? x[1] : 0), 0);
  const submit = (e) => {
    e.preventDefault();
    const n = (b.k ? api.get(b.k).length : 0) + 1;
    const doc = { no: `${b.doc.no}${String((b.doc.from || 418) + n).padStart(4, '0')}`, rows: b.fields.map(([l], i) => [l, val[i] || '–']), items: (b.items || []).filter((x, i) => on[i]), total };
    setMade(doc);
    if (b.k) api.set(b.k, (all) => [...all, { total }]);
    api.say(`${b.doc.title} ${doc.no} is ready.`, b.tell);
  };
  return (
    <>
      <Head b={b} />
      <div className={s.formGrid}>
        <form onSubmit={submit}>
          {b.fields.map(([l, o], i) => (
            <label key={l} htmlFor={`${id}${i}`}>{l}
              {Array.isArray(o) ? <select id={`${id}${i}`} value={val[i]} onChange={(e) => setVal(val.map((v, n) => (n === i ? e.target.value : v)))}>{o.map((x) => <option key={x}>{x}</option>)}</select>
                : <input id={`${id}${i}`} value={val[i]} maxLength={60} onChange={(e) => setVal(val.map((v, n) => (n === i ? e.target.value : v)))} />}
            </label>
          ))}
          {b.items && <fieldset><legend>{b.itemsTitle || 'Items'}</legend>{b.items.map(([l, amt], i) => <label key={l} className={s.tick}><input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((v, n) => (n === i ? !v : v)))} /><span>{l}</span>{amt > 0 && <em>{inr(amt)}</em>}</label>)}</fieldset>}
          <button type="submit" className={s.go} disabled={!!b.items && !on.some(Boolean)}>{b.button}{total > 0 ? ` ${inr(total)}` : ''}</button>
        </form>
        <div className={`${s.paper} ${made ? '' : s.empty}`}>
          {made ? <><p className={s.paperHead}><b>{b.doc.title}</b><span>{made.no}</span></p><dl>{made.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>{made.items.length > 0 && <ul>{made.items.map(([l, a]) => <li key={l}><span>{l}</span>{a > 0 && <span>{inr(a)}</span>}</li>)}</ul>}{made.total > 0 && <p className={s.sum}><span>Total</span><b>{inr(made.total)}</b></p>}<small>{b.doc.foot || 'Specimen. Not a valid document.'}</small></> : <p>{b.blank || `The ${b.doc.title.toLowerCase()} appears here.`}</p>}
        </div>
      </div>
    </>
  );
}

function Profile({ b }) {
  const [who, setWho] = useState(0);
  const [name, sub, parts] = b.people[who];
  const keys = Object.keys(parts);
  const [part, setPart] = useState(keys[0]);
  return (
    <>
      <Head b={b} />
      <div className={s.people} role="group" aria-label="Choose a person">{b.people.map(([n], i) => <button key={n} type="button" aria-pressed={i === who} onClick={() => setWho(i)}>{n}</button>)}</div>
      <p className={s.person}><i aria-hidden="true">{name.split(' ').map((x) => x[0]).join('').slice(0, 2)}</i><span><b>{name}</b>{sub}</span></p>
      <div className={s.seg} role="group" aria-label="Part of the record">{keys.map((k) => <button key={k} type="button" aria-pressed={k === part} onClick={() => setPart(k)}>{k}</button>)}</div>
      <dl className={s.facts}>{parts[part].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </>
  );
}

/* Beds, halls or desks. Press a tile to change its state. */
function Tiles({ b, api }) {
  const rows = api.get(b.k);
  const turn = (r) => {
    const i = b.states.findIndex((x) => x[0] === r.status);
    const status = b.states[(i + 1) % b.states.length][0];
    api.set(b.k, (all) => all.map((x) => (x.id === r.id ? { ...x, status } : x)));
    api.say(`${r.id}: ${status.toLowerCase()}.`, b.tell);
  };
  return (
    <>
      <Head b={b} />
      <ul className={s.legend}>{b.states.map(([n, tone]) => <li key={n}><i className={s[tone]} aria-hidden="true" />{n} <b>{rows.filter((r) => r.status === n).length}</b></li>)}</ul>
      {b.groups.map(([g]) => (
        <div key={g} className={s.tileRow}><span>{g}</span><div>{rows.filter((r) => r.group === g).map((r) => <button key={r.id} type="button" className={s[b.states.find((x) => x[0] === r.status)[1]]} onClick={() => turn(r)} aria-label={`${r.id}, ${r.status}. Press to change`}>{r.id}</button>)}</div></div>
      ))}
    </>
  );
}

function Trip({ b, api }) {
  const { at, on } = api.get(b.k);
  const over = at >= b.stops.length;
  const put = (next) => api.set(b.k, (x) => ({ ...x, ...next }));
  const go = () => {
    put({ at: at + 1 });
    api.say(at < 0 ? 'Trip started. The phone is sharing the bus location.' : at + 1 >= b.stops.length ? 'Trip ended. Location sharing has stopped.' : `Next stop: ${b.stops[at + 1][0]}.`, at < 0 ? b.tell : '');
  };
  const flip = (n) => { const was = on.includes(n); put({ on: was ? on.filter((x) => x !== n) : [...on, n] }); api.say(`${n}: ${was ? 'not on board' : 'on board'}.`, 'Saved in the trip attendance.'); };
  return (
    <>
      <Head b={b}><span className={s.tally}>{over ? 'Finished' : at < 0 ? 'Not started' : 'On the road'} · {on.length} on board</span></Head>
      <ol className={s.trip}>{b.stops.map(([name, time, kids], i) => (
        <li key={name} className={i < at ? s.passed : i === at ? s.here : ''} aria-current={i === at ? 'step' : undefined}>
          <p><b>{name}</b><span>{time}</span></p>
          {i === at && <div>{kids.map((n) => <label key={n} className={s.tick}><input type="checkbox" checked={on.includes(n)} onChange={() => flip(n)} /><span>{n}</span></label>)}</div>}
        </li>
      ))}</ol>
      <button type="button" className={s.go} disabled={over} onClick={go}>{at < 0 ? 'Start trip' : over ? 'Trip finished' : at === b.stops.length - 1 ? 'End trip' : 'Next stop'} <ArrowRight size={15} aria-hidden="true" /></button>
    </>
  );
}

const Day = ({ b }) => <><Head b={b} /><ol className={s.day}>{b.rows.map(([time, what, where], i) => <li key={time + what} className={i === b.now ? s.now : i < b.now ? s.passed : ''} aria-current={i === b.now ? 'time' : undefined}><time>{time}</time><span><b>{what}</b>{where}</span>{i === b.now && <em>Now</em>}</li>)}</ol></>;
const List = ({ b }) => <><Head b={b} /><ul className={s.list}>{b.rows.map(([lead, text]) => <li key={lead + text}><b>{lead}</b><span>{text}</span></li>)}</ul></>;

function Ask({ b }) {
  const [i, setI] = useState(0);
  return <><Head b={b} /><div className={s.ask} role="group" aria-label="Questions">{b.qa.map(([q], n) => <button key={q} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{q}</button>)}</div><div className={s.answer} aria-live="polite"><p>{b.qa[i][1]}</p><small>Source: {b.qa[i][2]}</small></div></>;
}

function Matrix({ b, api }) {
  const [on, setOn] = useState(b.rows.map((r) => r[1]));
  const flip = (r, c) => { setOn(on.map((x, i) => (i === r ? x.map((y, n) => (n === c ? +!y : y)) : x))); api.say(`${b.who}: ${b.cols[c].toLowerCase()} ${on[r][c] ? 'removed from' : 'allowed in'} ${b.rows[r][0]}.`, b.tell); };
  return (
    <><Head b={b}><span className={s.tally}>{b.who}</span></Head>
      <div className={s.scroll} tabIndex={0} role="region" aria-label={`${b.title} table`}><table className={s.matrix}><thead><tr><th scope="col">Module</th>{b.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{b.rows.map(([m], r) => <tr key={m}><th scope="row">{m}</th>{b.cols.map((c, n) => <td key={c}><input type="checkbox" checked={!!on[r][n]} onChange={() => flip(r, n)} aria-label={`${m}: ${c}`} /></td>)}</tr>)}</tbody></table></div></>
  );
}

function Stock({ b, api }) {
  const rows = api.get(b.k);
  const change = (r, d) => {
    api.set(b.k, (all) => all.map((x) => { if (x.id !== r.id) return x; const qty = Math.max(0, x.qty + d); return { ...x, qty, status: qty < x.min ? 'Low' : 'Enough' }; }));
    api.say(`${r.item}: 5 ${r.unit} ${d > 0 ? 'received' : 'issued'}.`, b.tell);
  };
  return (
    <><Head b={b} />
      <div className={s.scroll} tabIndex={0} role="region" aria-label={`${b.title} table`}><table><thead><tr><th scope="col">Item</th><th scope="col">Kept in</th><th scope="col">Balance</th><th scope="col">Level</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id}><th scope="row">{r.item}</th><td>{r.place}</td><td>{r.qty} {r.unit}</td><td><span className={`${s.badge} ${r.status === 'Low' ? s.bad : s.good}`}>{r.status}</span></td><td className={s.acts}><button type="button" onClick={() => change(r, 5)} aria-label={`Receive 5 ${r.item}`}><Plus size={13} aria-hidden="true" /> Receive</button><button type="button" className={s.quiet} disabled={r.qty < 5} onClick={() => change(r, -5)} aria-label={`Issue 5 ${r.item}`}><Minus size={13} aria-hidden="true" /> Issue</button></td></tr>)}</tbody></table></div></>
  );
}

export const blocks = { records: Records, register: Register, marks: Marks, chart: Chart, progress: Progress, form: Form, profile: Profile, tiles: Tiles, trip: Trip, day: Day, list: List, ask: Ask, matrix: Matrix, stock: Stock };
