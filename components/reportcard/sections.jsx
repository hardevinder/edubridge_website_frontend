import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check, FileText, Smartphone, Undo2 } from 'lucide-react';
import { contexts, designs, flow, options, reality, scales, stages, students, terms } from '../../data/reportCards';
import { build, defaults, editKey, r1 } from './model';
import { Growth, Months, Ring, SubjectChart, Wheel } from './charts';
import { CardButton, LazySheet } from './Sheet';
import { Seg } from './Studio';
import Portrait from './Portrait';
import s from '../../styles/ReportCards.module.css';

const with_ = (o, x) => ({ ...x, school: o.school, address: o.address, logo: o.logo, session: o.session });
const tones = { '--a': '#0f5c57', '--b': '#c2570c', '--at': '#0f5c57', '--bt': '#a8480a' };
const hues = ['#c2452d', '#17768a', '#5b3fa8', '#2b7a3d', '#a86400', '#b02a68', '#2f5fa8'];
const field = 'h-11 rounded-xl border border-slate-300 bg-white px-3 text-base font-semibold text-slate-950 md:text-sm';

export function Collections({ o, onOpen }) {
  const [id, setId] = useState('pre'); const [stream, setStream] = useState('rhea');
  return (
    <div>
      <div className={`${s.scroll} flex gap-2 overflow-x-auto pb-2`} role="tablist" aria-label="Report cards by stage">{stages.map((x) => <button key={x.id} type="button" role="tab" id={`tab-${x.id}`} aria-controls={`stage-${x.id}`} aria-selected={id === x.id} onClick={() => setId(x.id)} className={`min-h-[52px] shrink-0 rounded-2xl px-5 py-2 text-left ${id === x.id ? 'bg-[#0f3f3a] text-white' : 'bg-white text-slate-800 hover:bg-white/60'}`}><b className="block text-[15px]">{x.name}</b><span className="text-xs">{x.classes}</span></button>)}</div>
      {stages.map((x) => <div key={x.id} id={`stage-${x.id}`} role="tabpanel" aria-labelledby={`tab-${x.id}`} hidden={id !== x.id} className="mt-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[.85fr_1.150fr] lg:gap-16">
          <div><h3 className="text-balance text-3xl font-black leading-tight tracking-tight text-slate-950">{x.title}</h3><p className="mt-4 text-lg leading-8 text-slate-700">{x.text}</p>
            {x.id === 'senior' && <div className="mt-6 max-w-lg"><Seg label="Stream" items={x.students.map((i) => [i, students[i].stream])} value={stream} onChange={setStream} /></div>}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">{x.points.map((p) => <li key={p} className="flex gap-2.5 text-[15px] leading-6 text-slate-800"><Check size={18} className="mt-0.5 shrink-0 text-[#0f5c57]" aria-hidden="true" />{p}</li>)}</ul></div>
          {id === x.id && <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 md:gap-7">{(x.id === 'senior' ? ['senior', 'excellence'] : x.designs.slice(0, 2)).map((d, i) => <CardButton key={d} o={with_(o, { ...defaults(x.id, d), student: x.id === 'senior' ? stream : x.students[i] })} onOpen={onOpen} className={i ? 'mt-10' : 'mb-10'} />)}</div>}
        </div></div>)}
    </div>
  );
}

export function MarksDemo({ base, onOpen }) {
  const start = { ...defaults('secondary', 'excellence'), chart: 'compare' };
  const [o, setO] = useState(start); const view = with_(base, o); const m = useMemo(() => build(o), [o]);
  const edit = (r, c, v, max) => setO((p) => ({ ...p, edits: { ...p.edits, [editKey(p.student, p.term, r, c)]: Math.min(max, Math.max(0, Math.round(Number(v) || 0))) } }));
  const changed = Object.keys(o.edits).length > 0;
  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.080fr_.92fr] lg:gap-14">
      <div className="min-w-0 rounded-[26px] bg-white p-4 text-slate-900 shadow-xl md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-xl font-black">{m.name}, Class {m.cls}</h3><p className="text-sm text-slate-600">{terms[o.term]}. Change any mark.</p></div><div className="flex items-center gap-2"><label className="text-sm font-semibold text-slate-700">Grades <select value={o.scale} onChange={(e) => setO({ ...o, scale: e.target.value })} className={`ml-1 ${field}`}>{Object.entries(scales).filter(([, x]) => x.stage === 'marks').map(([k, x]) => <option key={k} value={k}>{x.name}</option>)}</select></label></div></div>
        <table className="mt-5 w-full border-collapse text-[12.5px] min-[380px]:text-sm"><thead><tr className="border-b-2 border-slate-900 text-left"><th className="pb-2">Subject</th>{m.cols.map((c) => <th key={c.name} className="pb-2 text-center">{c.name}<small className="block font-normal text-slate-600">out of {c.max}</small></th>)}<th className="pb-2 text-right">Total</th><th className="pb-2 text-right">Grade</th></tr></thead>
          <tbody>{m.rows.map((r, i) => <tr key={r.name} className="border-b border-slate-200"><td className="py-2 pr-1 font-bold">{r.name}</td>{r.marks.map((v, c) => <td key={c} className="px-0.5 py-2 text-center"><input type="number" inputMode="numeric" min={0} max={r.max[c]} value={v} aria-label={`${r.name} ${m.cols[c].name}, out of ${r.max[c]}`} onFocus={(e) => e.target.select()} onChange={(e) => edit(i, c, e.target.value, r.max[c])} className="h-11 w-11 rounded-xl min-[380px]:w-[58px] border border-slate-300 text-center text-base font-bold tabular-nums focus:border-[#0f5c57] focus:outline-none focus:ring-2 focus:ring-[#0f5c57]/30 md:w-20" /></td>)}<td className="py-2 text-right text-base font-black tabular-nums">{r.total}</td><td className="py-2 text-right font-black text-[#0f5c57]">{r.grade}</td></tr>)}</tbody></table>
        <dl className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#0f3f3a] p-4 text-white" aria-live="polite">{[['Total', `${m.total} / ${m.full}`], ['Percentage', `${m.pct.toFixed(2)}%`], ['Overall grade', m.grade]].map(([k, v]) => <div key={k}><dt className="text-xs text-white/85">{k}</dt><dd className="mt-1 text-lg font-black tabular-nums md:text-2xl">{v}</dd></div>)}</dl>
        <p className="mt-4 text-sm leading-6 text-slate-700">Strongest: <b>{m.strong[0].name}</b>, {m.strong[0].reading.toLowerCase()}. Needs most attention: <b>{m.focus[0].name}</b>, {m.focus[0].reading.toLowerCase()}.</p>
        <button type="button" disabled={!changed} onClick={() => setO({ ...o, edits: {} })} className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-slate-800 disabled:text-slate-500"><Undo2 size={17} aria-hidden="true" />Restore the sample marks</button>
      </div>
      <div className="mx-auto w-full max-w-[540px]"><CardButton o={view} onOpen={onOpen} /><p className="mt-4 text-sm leading-6 text-white/90">In the ERP, teachers enter marks once for the whole class. The same marks feed results, analysis and every report card.</p></div>
    </div>
  );
}

const Panel = ({ title, note, children, className = '' }) => <section className={`min-w-0 rounded-[26px] bg-white p-5 md:p-7 ${className}`}><h3 className="text-lg font-black text-slate-950">{title}</h3>{note && <p className="mt-1 text-sm text-slate-600">{note}</p>}<div className="mt-7">{children}</div></section>;
export function Insights() {
  const kinds = [['pre', 'Nursery'], ['primary', 'Primary'], ['middle', 'Middle'], ['senior', 'Senior']];
  const [stage, setStage] = useState('middle'); const [who, setWho] = useState('aarav'); const [term, setTerm] = useState(2);
  const list = stages.find((x) => x.id === stage).students;
  const m = useMemo(() => build({ ...defaults(stage), student: who, term }), [stage, who, term]);
  const last = m.change === null || !m.rows ? null : [...m.rows].sort((a, b) => b.change - a.change)[0];
  return (
    <div style={tones} className="text-slate-900">
      <div className="grid gap-3 lg:grid-cols-[1.200fr_auto_1fr]"><Seg label="Stage" items={kinds} value={stage} onChange={(v) => { setStage(v); setWho(stages.find((x) => x.id === v).students[0]); }} /><label className="flex items-center gap-2 text-sm font-semibold">Student <select value={who} onChange={(e) => setWho(e.target.value)} className={`flex-1 ${field}`}>{list.map((i) => <option key={i} value={i}>{students[i].name}, {students[i].cls}</option>)}</select></label><Seg label="Term" items={terms.map((t, i) => [i, t])} value={term} onChange={setTerm} /></div>
      {m.areas ? <div className="mt-6 grid gap-5 lg:grid-cols-[1.500fr_1fr]">
        <Panel title={`How ${m.name.split(' ')[0]} is growing`} note="Each row moves from Beginning to Confident. There are no marks and no ranks."><div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">{m.areas.map((d) => <div key={d.name}><p className="flex justify-between gap-2 text-[15px] font-bold">{d.name}<span style={{ color: d.color }}>{['Beginning', 'Growing', 'Confident'][d.level - 1]}</span></p><span className="relative mt-3 block h-3 rounded-full" style={{ background: d.soft }} role="img" aria-label={`${d.name}: average stage ${r1(d.mean)} of 3`}><span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(d.mean / 3) * 100}%`, background: d.color, transition: 'width .5s ease' }} /></span></div>)}</div></Panel>
        <div className="space-y-5"><Panel title="Days at school" note={`${m.attendance.present} of ${m.attendance.working} days`}><Months days={m.attendance.days} h={110} size={13} color="var(--a)" /></Panel><Panel title="Newly achieved"><ul className="space-y-2 text-[15px]">{m.milestones.map((x) => <li key={x} className="flex gap-2"><Check size={19} className="mt-0.5 shrink-0 text-[#0f5c57]" aria-hidden="true" />{x}</li>)}</ul></Panel></div>
      </div> : stage === 'primary' ? <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.200fr]">
        <Panel title="Every subject around the child" note="The filled area of each wedge is the percentage."><div className="flex flex-wrap items-center justify-center gap-6"><Wheel rows={m.rows} colors={hues} size={250} hole={0.36}><Portrait look={m.look} name={m.name} className="h-full w-full" /></Wheel><ul className="space-y-1.5 text-sm">{m.rows.map((r, i) => <li key={r.name} className="flex items-center gap-2"><i className="h-3 w-3 rounded-full" style={{ background: hues[i] }} />{r.name} <b className="tabular-nums">{Math.round(r.pct)}%</b></li>)}</ul></div></Panel>
        <div className="grid gap-5 sm:grid-cols-2"><Panel title="Overall"><div className="flex items-center gap-4"><Ring value={m.pct} size={92} width={11}><b className="text-lg">{Math.round(m.pct)}%</b></Ring><p className="text-[15px]">{m.total} of {m.full}<br />Grade <b>{m.grade}</b></p></div></Panel><Panel title="Attendance"><Months days={m.attendance.days} h={96} size={12} /></Panel><Panel title="Learning progress" className="sm:col-span-2"><Growth series={m.series} labels={terms} h={150} size={13} /></Panel></div>
      </div> : <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Panel title={stage === 'senior' ? 'Change in each paper' : 'Last term and this term'} note={m.change === null ? 'Term 1 is the starting point, so there is nothing to compare yet.' : undefined}><SubjectChart rows={m.rows} type={stage === 'senior' ? 'dots' : 'compare'} h={250} size={12} /></Panel>
        <Panel title="Academic growth" note={`${m.total} of ${m.full} marks, ${r1(m.pct)}%, grade ${m.grade}`}><Growth series={m.series} labels={terms} h={226} size={13} color="var(--b)" /></Panel>
        <Panel title="Strengths and next focus" className="lg:col-span-2"><div className="grid gap-6 text-[15px] sm:grid-cols-3"><div><p className="font-bold text-[#0f5c57]">Strongest subjects</p>{m.strong.map((r) => <p key={r.name} className="mt-1">{r.name}, {r1(r.pct)}%</p>)}</div><div><p className="font-bold text-[#a8480a]">Next focus</p>{m.focus.map((r) => <p key={r.name} className="mt-1">{r.name}, {r1(r.pct)}%</p>)}</div><div><p className="font-bold">Most improved</p><p className="mt-1">{last && last.change > 0 ? `${last.name}, up ${r1(last.change)} points` : 'Shown from Term 2'}</p></div></div></Panel>
      </div>}
    </div>
  );
}

export function Customise({ o }) {
  const [on, setOn] = useState('header'); const x = with_(o, { ...defaults('secondary', 'classic'), logo: '' });
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-16">
      <ul className="order-2 lg:order-1">{options.map(([k, n, t]) => <li key={k} className="border-b border-slate-300/80"><button type="button" aria-expanded={on === k} onClick={() => setOn(k)} onMouseEnter={() => setOn(k)} className="block w-full py-3.5 text-left"><b className={`text-xl font-black tracking-tight ${on === k ? 'text-[#a8480a]' : 'text-slate-950'}`}>{n}</b><span className={`mt-1 block text-[15px] leading-6 text-slate-700 ${on === k ? '' : 'lg:sr-only'}`}>{t}</span></button></li>)}</ul>
      <div className={`order-1 mx-auto w-full max-w-[480px] lg:order-2 ${s.paper}`}><LazySheet o={with_(o, x)} hl={on} /></div>
    </div>
  );
}

export function Reality() {
  return <div className="overflow-hidden rounded-[26px] border border-white/25"><table className="w-full border-collapse text-left text-white max-md:block"><thead className="max-md:sr-only"><tr className="bg-white/10"><th scope="col" className="w-[42%] p-5 text-lg font-black">In this demonstration</th><th scope="col" className="p-5 text-lg font-black">In the EduBridge designer</th></tr></thead><tbody className="max-md:block">{reality.map(([a, b]) => <tr key={a} className="border-t border-white/20 align-top max-md:block"><td className="p-5 leading-7 text-white/85 max-md:block max-md:pb-1"><span className="block text-xs font-bold text-orange-300 md:hidden">This demonstration</span>{a}</td><td className="p-5 font-semibold leading-7 max-md:block max-md:pt-2"><span className="block text-xs font-bold text-orange-300 md:hidden">The EduBridge designer</span>{b}</td></tr>)}</tbody></table></div>;
}

export function Import({ o }) {
  const [cut, setCut] = useState(46); const x = with_(o, defaults('secondary', 'classic'));
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[.95fr_1.050fr] lg:gap-16">
      <div><div className={`relative mx-auto w-full max-w-[470px] ${s.paper}`}><div className={s.blocks}><LazySheet o={x} label={false} /></div><div className={`${s.scan} absolute inset-0`} style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }} aria-hidden="true"><LazySheet o={x} label={false} /></div><span className="pointer-events-none absolute inset-y-0 w-1 bg-orange-600" style={{ left: `calc(${cut}% - 2px)` }} /></div>
        <label className="mx-auto mt-5 flex max-w-[470px] items-center gap-3 text-sm font-semibold text-slate-800">Paper<input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(+e.target.value)} className={`${s.range} h-11 flex-1`} aria-label="Slide between the scanned report card and the editable design" />Editable</label></div>
      <div><ol className="space-y-6 text-lg leading-8 text-slate-700">{[['Upload what you use today', 'A PDF, Word file, JPG or PNG of your current report card.'], ['AI rebuilds the layout', 'It looks for student fields, the marks table and bar graphs, and keeps your visual style if you want it to.'], ['Your team checks and finishes', 'Everything arrives as movable blocks. You review the fields, columns and positions before the design is used.']].map(([t, d], i) => <li key={t} className="flex gap-5"><b className="text-4xl font-black leading-none text-[#0f5c57]">{i + 1}</b><span><b className="block text-xl font-black text-slate-950">{t}</b>{d}</span></li>)}</ol><p className="mt-7 border-l-4 border-[#0f5c57] pl-4 text-[15px] leading-7 text-slate-700">Prefer to keep the exact page? Upload it as the background and place live student fields on top. The picture here is an illustration of the result.</p></div>
    </div>
  );
}

const tests = [['Fractions test', 'Mathematics', 'zoya', 14, 20, 'working with unlike fractions'], ['Light and reflection quiz', 'Science', 'aarav', 23, 25, 'drawing ray diagrams'], ['Map skills check', 'Social Science', 'armaan', 11, 20, 'reading scale and direction']];
const draft = ([, , who, got, out, topic]) => { const n = students[who].name.split(' ')[0]; const p = got / out; return p >= 0.85 ? `Excellent work, ${n}. You are confident in ${topic}. Try a few challenge questions next.` : p >= 0.65 ? `Good effort, ${n}. You understand the main idea. A little more practice in ${topic} will make it secure.` : `${n}, you have made a start. Let us go over ${topic} together, then try five short questions.`; };
export function Remarks() {
  const [i, setI] = useState(0); const [text, setText] = useState(draft(tests[0])); const [ok, setOk] = useState(false);
  const pick = (n) => { setI(n); setText(draft(tests[n])); setOk(false); };
  const t = tests[i];
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[.8fr_1.200fr] lg:gap-14">
      <div className="space-y-2" role="group" aria-label="Class tests">{tests.map((x, n) => <button key={x[0]} type="button" aria-pressed={i === n} onClick={() => pick(n)} className={`flex w-full items-center gap-4 rounded-2xl p-3 text-left ${i === n ? 'bg-white text-slate-950' : 'text-white hover:bg-white/10'}`}><Portrait look={students[x[2]].look} name={students[x[2]].name} className="h-14 w-12 rounded-lg" /><span className="flex-1"><b className="block">{x[0]}</b><span className="text-sm">{students[x[2]].name}, {x[1]}</span></span><b className="tabular-nums">{x[3]}/{x[4]}</b></button>)}</div>
      <div className="rounded-[26px] bg-white p-5 text-slate-900 md:p-7"><label className="block text-lg font-black">Drafted remark<textarea rows={5} value={text} maxLength={300} onChange={(e) => { setText(e.target.value); setOk(false); }} className="mt-3 w-full rounded-2xl border border-slate-300 p-4 text-base font-normal leading-7 focus:border-[#0f5c57] focus:outline-none focus:ring-2 focus:ring-[#0f5c57]/30" /></label><div className="mt-3 flex flex-wrap items-center gap-4"><button type="button" onClick={() => setOk(true)} disabled={!text.trim()} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0f3f3a] px-6 font-bold text-white hover:bg-[#0a2c29]"><Check size={18} aria-hidden="true" />{ok ? 'Approved by teacher' : 'Approve remark'}</button><p role="status" className="text-sm text-slate-700">{ok ? `Ready to save with ${t[0].toLowerCase()}.` : 'Edit any word. Nothing is final until the teacher says so.'}</p></div><p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">Sample wording prepared for this page. In EduBridge, this AI drafts remarks for class tests. Report card remarks are written by the teacher.</p></div>
    </div>
  );
}

export function Gallery({ o, onOpen, onEdit }) {
  return <ul className={`${s.scroll} -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-14 md:overflow-visible md:px-0 xl:grid-cols-4`}>{designs.map((d) => { const x = with_(o, { ...defaults(d.stage, d.id), student: d.student }); return <li key={d.id} className="flex w-[76vw] max-w-[320px] shrink-0 snap-center flex-col md:w-auto md:max-w-none"><CardButton o={x} onOpen={onOpen} /><h3 className="mt-5 text-xl font-black">{d.name}</h3><p className="mt-1 flex-1 text-[15px] leading-6 text-white/85">{d.look}</p><button type="button" onClick={() => onEdit(x)} className="mt-3 inline-flex min-h-[44px] w-fit items-center gap-2 font-bold text-orange-300 underline decoration-2 underline-offset-4 hover:text-white">Customise {d.name}</button></li>; })}</ul>;
}

export function Contexts({ o, onOpen }) {
  const [on, setOn] = useState('print'); const x = with_(o, defaults('middle', 'excellence')); const c = contexts.find(([k]) => k === on);
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[.75fr_1.250fr] lg:gap-16">
      <div><div className="flex flex-wrap gap-2 lg:flex-col lg:items-start" role="group" aria-label="Where the report card is seen">{contexts.map(([k, n]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => setOn(k)} className={`min-h-[48px] rounded-full px-5 text-left font-bold ${on === k ? 'bg-[#0f3f3a] text-white' : 'bg-white text-slate-800 hover:bg-slate-50'}`}>{n}</button>)}</div><p className="mt-6 min-h-[112px] text-lg leading-8 text-slate-700" role="status">{c[2]}</p></div>
      <div className={`${s.mat} flex min-h-[460px] items-center justify-center overflow-hidden rounded-[30px] p-6 md:min-h-[620px]`}>
        {on === 'print' && <div className="w-[min(370px,78%)] -rotate-3"><CardButton o={x} onOpen={onOpen} /></div>}
        {on === 'desktop' && <div className="w-full max-w-[640px]"><div className="overflow-hidden rounded-t-2xl border-[10px] border-b-0 border-[#1d2523] bg-[#dfe4e2]"><p className="flex items-center justify-between bg-white px-4 py-2 text-xs font-bold text-slate-800"><span>Report Card Preview</span><span>A4 portrait</span></p><div className="h-[270px] overflow-hidden px-[18%] pt-5 md:h-[360px]"><CardButton o={x} onOpen={onOpen} /></div></div><div className="mx-[-4%] h-4 rounded-b-2xl bg-[#c5ccc9]" /></div>}
        {on === 'phone' && <div className="w-[262px] rounded-[38px] bg-[#111816] p-2.5 shadow-2xl"><div className="overflow-hidden rounded-[30px] bg-white text-slate-900"><p className="flex items-center gap-2 px-4 pb-3 pt-6 text-sm font-black"><Smartphone size={16} aria-hidden="true" />Documents</p><div className="mx-3 flex items-center gap-3 rounded-2xl bg-slate-100 p-3 text-xs"><FileText size={22} className="text-[#a8480a]" aria-hidden="true" /><span><b className="block text-sm">Term 2 Report Card</b>{x.session}, PDF</span></div><div className="p-3 pb-6"><CardButton o={x} onOpen={onOpen} /></div></div></div>}
        {on === 'pdf' && <div className="w-full max-w-[560px] overflow-hidden rounded-2xl bg-[#3b4442] shadow-2xl"><p className="flex justify-between bg-[#222928] px-4 py-3 text-xs font-semibold"><span>Aarav Nair, Term 2.pdf</span><span>Zoomed in</span></p><div className="h-[330px] overflow-hidden md:h-[440px]"><div className="mt-[-46%] w-[210%]"><LazySheet o={x} label={false} /></div></div></div>}
      </div>
    </div>
  );
}

export function Workflow() {
  return <div className="relative"><motion.span aria-hidden="true" className="absolute left-[23px] top-2 hidden h-1 w-[calc(100%-46px)] origin-left rounded bg-[#c2570c] lg:block lg:top-[22px]" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 2.4, ease: 'easeInOut' }} /><ol className="relative grid gap-7 lg:grid-cols-6 lg:gap-5">{flow.map(([t, d, href, link], i) => <motion.li key={t} className="grid grid-cols-[48px_1fr] gap-x-4 lg:block" initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.3, duration: 0.4 }}><span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#c2570c] bg-white text-lg font-black text-slate-950">{i + 1}</span><div><h3 className="text-lg font-black leading-tight text-slate-950 lg:mt-5">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate-700">{d}</p><Link href={href} className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0f5c57] underline underline-offset-4">{link}<ArrowRight size={15} aria-hidden="true" /></Link></div></motion.li>)}</ol></div>;
}
