import { Growth, Months, Ring, SubjectChart, Wheel } from './charts';
import Portrait from './Portrait';
import { initials, r1 } from './model';
import { designOf, scales, terms } from '../../data/reportCards';

// Every design receives m (the calculated report) and o (the visitor's settings).
// data-part marks a region so the customisation list can point to it.
const hues = ['#c2452d', '#17768a', '#5b3fa8', '#2b7a3d', '#a86400', '#b02a68', '#2f5fa8'];
const num = 'tabular-nums';

export function Logo({ o, size = 60 }) {
  if (o.logo) return <img src={o.logo} alt={`${o.school} logo`} style={{ width: size, height: size, objectFit: 'contain' }} />;
  const t = initials(o.school);
  return <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Sample school crest" className="shrink-0"><path d="M32 3 57 11v20c0 16-11 26-25 30C18 57 7 47 7 31V11Z" fill="var(--a)" /><path d="M32 8.500 52.500 15v16c0 13-9 21-20.500 24.700C20.500 52 11.500 44 11.500 31V15Z" fill="none" stroke="var(--ai)" strokeOpacity=".7" strokeWidth="1.500" /><text x="32" y={t.length > 2 ? 35 : 37} textAnchor="middle" fontSize={t.length > 2 ? 16 : 21} fontWeight="700" fill="var(--ai)">{t}</text><path d="M22 43q5-3 10 0 5-3 10 0v5q-5-3-10 0-5-3-10 0Z" fill="var(--b)" /></svg>;
}

const Photo = ({ m, o, w, h, className = '', style }) => (!o.show.photo ? null : o.photo ? <img src={o.photo} alt={`Photograph chosen for ${m.name}`} className={`shrink-0 object-cover ${className}`} style={{ width: w, height: h, ...style }} /> : <Portrait look={m.look} name={m.name} className={`block shrink-0 ${className}`} style={{ width: w, height: h, ...style }} />);

const facts = (m, o) => [['Name', m.name], ['Class', m.cls], ['Roll no.', m.roll], ...(o.show.admission ? [['Admission no.', m.adm]] : []), ...(o.show.dob ? [['Date of birth', m.dob]] : []), ...(o.show.parents ? [['Father', m.father], ['Mother', m.mother]] : [])];
const Signs = ({ o, names = ['Class Teacher', 'Principal', 'Parent / Guardian'], className = '' }) => (o.show.signs ? <div data-part="signs" className={`flex justify-between gap-12 text-center text-[11px] ${className}`}>{names.map((n) => <span key={n} className="flex-1 border-t border-current pt-1">{n}</span>)}</div> : null);
const Foot = ({ o, className = '' }) => (o.show.footer ? <p data-part="signs" className={`text-center text-[10px] ${className}`}>{o.address}</p> : null);
const change = (n) => (n === null ? '' : `${n >= 0 ? '▲' : '▼'} ${Math.abs(r1(n))}`);
const Key = ({ m, className = '' }) => <span className={className}>{m.bands.map(([min, g], i) => `${g} ${min}${i ? `–${m.bands[i - 1][0] - 1}` : '+'}`).join('  ·  ')}</span>;
const Title = ({ o, className = '', as }) => <p className={className} style={as}>{o.title}</p>;

/* 1. Little Learners */
function Flower({ level, color, size = 21 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="12" cy="5.800" rx="3.300" ry="4.700" transform={`rotate(${a} 12 12)`} fill={level ? color : 'none'} stroke={level ? 'none' : '#a8a29a'} strokeWidth="1" />)}<circle cx="12" cy="12" r="3.200" fill={level ? '#ffd45c' : '#fff'} stroke={level ? 'none' : '#a8a29a'} /></svg>;
}
const icons = {
  Talking: <path d="M4 5h16v11h-8l-5 4v-4H4z" />, Sounds: <path d="M5 19 10 5h2l5 14M7 14h8M19 9v8" />, Numbers: <path d="M5 7l3-2v14M13 7c4-4 8 1 4 5l-5 7h8" />,
  Creating: <path d="M4 20c1-6 4-6 5-3s-2 4-5 3zM9 16 19 4l2 2-10 11" />, Feelings: <path d="M12 20S3 15 3 9a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 21 9c0 6-9 11-9 11z" />, Moving: <path d="M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM4 10l8-1 7-3M12 9l-1 6-4 6M11 15l5 5" />,
};
const Icon = ({ d, size = 24 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={d.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[d.short]}</svg>;

function Little({ m, o }) {
  return (
    <div className="flex min-h-full flex-col bg-[#fffaf0]">
      <header data-part="header" className="relative h-[236px] overflow-hidden bg-[var(--a)] text-[var(--ai)]">
        <svg className="absolute inset-0" width="794" height="236" viewBox="0 0 794 236" aria-hidden="true"><circle cx="86" cy="206" r="150" fill="none" stroke="#ef6b57" strokeWidth="14" opacity=".9" /><circle cx="86" cy="206" r="135" fill="none" stroke="#f7c948" strokeWidth="14" opacity=".9" /><circle cx="86" cy="206" r="120" fill="none" stroke="#7cc47f" strokeWidth="14" opacity=".9" /><g fill="#fff" opacity=".9"><path d="M578 54a16 16 0 0 1 30-7 13 13 0 0 1 23 8 10 10 0 0 1 1 20h-52a11 11 0 0 1-2-21z" /><path d="M205 40a11 11 0 0 1 21-5 9 9 0 0 1 16 6 7 7 0 0 1 0 14h-36a8 8 0 0 1-1-15z" opacity=".7" /></g><path d="M0 200q200-52 400-14t394-20v70H0z" fill="#8ccb8a" /><path d="M0 220q220-38 430-10t364-14v40H0z" fill="#fffaf0" />{[[508, 178], [548, 186], [250, 178], [716, 172]].map(([x, y], i) => <g key={x}><path d={`M${x} ${y + 24}v-18`} stroke="#3c7a43" strokeWidth="3" /><circle cx={x} cy={y} r="8" fill={['#ef6b57', '#f7c948', '#c96bb0', '#fff'][i]} /><circle cx={x} cy={y} r="3" fill="#7a4a12" /></g>)}</svg>
        <div className="relative flex h-full items-start justify-between px-9 pt-7">
          <span className="w-[150px]">{o.show.photo && <Photo m={m} o={o} w={142} h={142} className="mt-3 rounded-full border-[7px] border-white" />}</span>
          <div className="flex-1 px-4 text-center"><p className="text-[27px] font-semibold leading-[1.100]">{o.school}</p><Title o={o} className="mx-auto mt-2 w-fit rounded-full bg-[var(--b)] px-6 py-1 text-[19px] font-semibold text-[var(--bi)]" /><p className="mt-2 text-[14px]">{m.exam} · {o.session}</p></div>
          <span className="flex w-[110px] justify-end"><Logo o={o} size={76} /></span>
        </div>
      </header>
      <div className="flex flex-1 flex-col px-9 pb-6">
        <div data-part="student" className="flex items-end justify-between gap-6"><p className="whitespace-nowrap text-[31px] font-semibold leading-none text-[var(--at)]">Hello, I’m {m.name.split(' ')[0]}!</p><p className="text-right text-[12.500px] leading-[1.500]">{facts(m, o).filter(([k]) => k !== 'Name').map(([k, v]) => `${k}: ${v}`.replace(/ /g, '\u00a0')).join('  ·  ')}</p></div>
        <div data-part="marks" className="mt-4 grid flex-1 grid-cols-2 gap-3">{m.areas.map((d) => (
          <section key={d.name} className="rounded-[22px] px-4 py-2.5" style={{ background: d.soft }}>
            <div className="flex items-center gap-2 text-[16px] font-semibold" style={{ color: d.color }}><Icon d={d} />{d.name}</div>
            <ul className="mt-1">{d.skills.map((k) => <li key={k.name} className="flex items-center justify-between py-[var(--rp)] text-[13px]"><span>{k.name}{o.show.grades && <small className="block text-[11px] leading-tight text-black/65">{k.label}</small>}</span>{o.show.chart && <span className="flex shrink-0" role="img" aria-label={`${k.label}, ${k.level} of 3`}>{[1, 2, 3].map((n) => <Flower key={n} level={n <= k.level} color={d.color} />)}</span>}</li>)}</ul>
          </section>))}</div>
        <div className="mt-3 grid grid-cols-[1.150fr_1fr] gap-3 text-[13px]">
          {o.show.cosch && <section data-part="cosch" className="rounded-[22px] border-2 border-dashed border-[var(--b)] px-4 py-2.5"><div className="text-[15px] font-semibold text-[var(--at)]">Look what I can do now</div><ul className="mt-1 leading-[1.500]">{m.milestones.map((x) => <li key={x}>★ {x}</li>)}</ul></section>}
          {o.show.attendance && <section data-part="attendance" className="rounded-[22px] bg-white px-4 py-2.5"><div className="text-[15px] font-semibold text-[var(--at)]">I came to school {m.attendance.present} of {m.attendance.working} days</div><Months days={m.attendance.days} color="var(--b)" h={66} /></section>}
        </div>
        {o.show.remarks && <section data-part="remarks" className="mt-3 rounded-[22px] bg-white px-5 py-3 text-[14px] leading-[1.450]"><b className="font-semibold text-[var(--at)]">A note from {m.teacher}</b><p>{m.remark}</p></section>}
        <Signs o={o} className="mt-9" /><Foot o={o} className="mt-2" />
      </div>
    </div>
  );
}

/* 2. Bright Beginnings */
const Plant = ({ level, size = 38 }) => <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><path d="M5 34q15-6 30 0z" fill="#8a5a33" /><path d={level > 1 ? 'M20 32V14' : 'M20 32v-7'} stroke="#2f7a45" strokeWidth="2.600" strokeLinecap="round" /><path d="M20 26q-9 0-9-7 9 0 9 7zM20 23q8 0 9-7-9 0-9 7z" fill="#58a765" opacity={level > 1 ? 1 : 0.55} transform={level > 1 ? '' : 'translate(5 9) scale(.75)'} />{level > 2 && <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="20" cy="6" rx="3.600" ry="5" transform={`rotate(${a} 20 12)`} fill="#ef6c35" />)}<circle cx="20" cy="12" r="3.600" fill="#ffd45c" /></g>}</svg>;

function Bright({ m, o }) {
  return (
    <div className="grid min-h-full grid-cols-[246px_1fr] bg-white">
      <div className="flex flex-col bg-[var(--a)] px-6 pb-6 pt-8 text-[var(--ai)]">
        <div data-part="header" className="text-center"><span className="mx-auto flex w-fit rounded-2xl bg-white p-2"><Logo o={o} size={58} /></span><p className="mt-3 text-[20px] font-semibold leading-[1.150]">{o.school}</p></div>
        {o.show.photo && <div className="mx-auto mt-6 -rotate-3 bg-white p-2.5 pb-2 text-center text-[#222]"><Photo m={m} o={o} w={156} h={172} /><p className="mt-1.5 text-[15px] font-semibold">{m.name.split(' ')[0]}, {o.session}</p></div>}
        <dl data-part="student" className="mt-6 space-y-1.5 text-[12.500px]">{facts(m, o).map(([k, v]) => <div key={k}><dt className="inline opacity-90">{k}: </dt><dd className="inline font-semibold">{v}</dd></div>)}</dl>
        {o.show.cosch && <div data-part="cosch" className="mt-5 rounded-2xl bg-white p-3.5 text-[12.500px] text-[#222]"><p className="text-[14px] font-semibold text-[var(--at)]">I joined in</p>{m.joined.map((x) => <p key={x} className="mt-1">● {x}</p>)}</div>}
        {o.show.attendance && <div data-part="attendance" className="mt-3 rounded-2xl bg-white p-3.5 text-[#222]"><p className="text-[14px] font-semibold text-[var(--at)]">Days at school</p><p className="mb-1 text-[12px]">{m.attendance.present} of {m.attendance.working} days</p><Months days={m.attendance.days} color="var(--a)" h={62} /></div>}
      </div>
      <div className="flex flex-col px-8 pb-6 pt-8">
        <Title o={o} className="text-[33px] font-semibold leading-none text-[var(--at)]" /><p className="mt-2 text-[14px]">My learning path · {m.exam}</p>
        <div data-part="marks" className="relative mt-5 flex-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 484 700" preserveAspectRatio="none" aria-hidden="true"><path d="M44 0C44 60 96 60 96 118S44 176 44 234s52 58 52 116-52 58-52 116 52 58 52 118-52 56-52 116" fill="none" stroke="var(--b)" strokeWidth="13" strokeLinecap="round" /><path d="M44 0C44 60 96 60 96 118S44 176 44 234s52 58 52 116-52 58-52 116 52 58 52 118-52 56-52 116" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="7 9" vectorEffect="non-scaling-stroke" /></svg>
          <ol className="relative flex h-full flex-col justify-between">{m.areas.map((d, i) => (
            <li key={d.name} className="flex items-center gap-4" style={{ paddingLeft: i % 2 ? 60 : 8 }}>
              <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full border-4 bg-white" style={{ borderColor: d.color }}>{o.show.chart ? <Plant level={d.level} size={46} /> : <Icon d={d} size={34} />}</span>
              <div className="flex-1 rounded-2xl px-4 py-[calc(3px+var(--rp))]" style={{ background: d.soft }}><div className="text-[15px] font-semibold" style={{ color: d.color }}>{d.name}</div>{d.skills.map((k) => <p key={k.name} className="flex justify-between gap-3 text-[12.500px] leading-[1.550]"><span>{k.name}</span>{o.show.grades && <b className="whitespace-nowrap font-semibold">{k.level > k.was ? '↑ ' : ''}{k.label}</b>}</p>)}</div>
            </li>))}</ol>
        </div>
        {o.show.remarks && <section data-part="remarks" className="mt-4 border-l-[6px] border-[var(--b)] pl-4 text-[14px] leading-[1.450]"><p>{m.remark}</p><p className="mt-1 font-semibold">{m.teacher}, class teacher</p></section>}
        <Signs o={o} names={['Class Teacher', 'Principal', 'Parent']} className="mt-9 !gap-6" /><Foot o={o} className="mt-2" />
      </div>
    </div>
  );
}

/* 3. Primary Achievement */
function Primary({ m, o }) {
  return (
    <div className="flex min-h-full flex-col bg-white">
      <header className="relative flex items-center gap-5 overflow-hidden bg-[var(--a)] px-9 py-6 text-[var(--ai)]">
        <svg className="absolute right-0 top-0 h-full" width="330" viewBox="0 0 330 170" preserveAspectRatio="none" aria-hidden="true"><path d="M90 0h240v170H0z" fill="var(--b)" /></svg>
        <div data-part="header" className="relative flex flex-1 items-center gap-4"><span className="rounded-2xl bg-white p-2"><Logo o={o} size={66} /></span><div className="max-w-[330px]"><p className="text-[25px] font-semibold leading-[1.100]">{o.school}</p><p className="mt-1.5 text-[14px]">{o.title} · {m.exam} · {o.session}</p></div></div>
        {o.show.photo && <Photo m={m} o={o} w={112} h={126} className="relative rounded-2xl border-[5px] border-white" />}
      </header>
      <div className="flex flex-1 flex-col px-9 pb-6 pt-5">
        <div data-part="student" className="flex items-end justify-between gap-6"><p className="text-[29px] font-semibold leading-none">{m.name}</p><p className="max-w-[440px] text-right text-[12.500px] leading-[1.500]">{facts(m, o).filter(([k]) => k !== 'Name').map(([k, v]) => `${k}: ${v}`.replace(/ /g, '\u00a0')).join('  ·  ')}</p></div>
        <div data-part="marks" className="mt-4 grid grid-cols-3 gap-3">{m.rows.map((r, i) => (
          <section key={r.name} className="rounded-2xl px-4 py-[calc(6px+var(--rp))] text-white" style={{ background: hues[i] }}>
            <div className="flex items-center justify-between"><div className="text-[16px] font-semibold leading-tight">{r.name}</div>{o.show.grades && <b data-part="grades" className={`rounded-full bg-white px-2.5 py-0.5 font-semibold ${r.grade.length > 3 ? 'text-[11px]' : 'text-[17px]'}`} style={{ color: hues[i] }}>{r.grade}</b>}</div>
            {o.show.marks && <><p className={`mt-1 text-[30px] font-semibold leading-none ${num}`}>{r.total}<small className="text-[14px] font-medium"> / {r.full}</small></p><p className="mt-1.5 text-[11px]">{m.cols.map((c, k) => `${c.name} ${r.marks[k]}/${c.max}`).join(' · ')}</p></>}
            {o.show.chart && <span className="mt-2 block h-[7px] rounded-full bg-white/30"><span className="block h-full rounded-full bg-white" style={{ width: `${r.pct}%`, transition: 'width .5s ease' }} /></span>}
          </section>))}</div>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-[var(--tint)] px-5 py-3">
          <div className="flex items-center gap-4">{o.show.chart && <Ring value={m.pct} size={72} width={9}><b className={`text-[17px] font-semibold ${num}`}>{Math.round(m.pct)}%</b></Ring>}<p className="text-[15px] leading-[1.400]">{o.show.marks && <><b className="text-[21px] font-semibold">{m.total} out of {m.full}</b><br /></>}{r1(m.pct)}% overall{o.show.grades && <> · Grade <b className="font-semibold">{m.grade}</b></>}</p></div>
          {o.show.chart && <div className="w-[270px]"><Growth series={m.series} labels={terms} h={84} color="var(--at)" /></div>}
        </div>
        <div className="mt-4 grid flex-1 grid-cols-2 gap-6">
          <section><div className="text-[16px] font-semibold text-[var(--at)]">Skills behind the marks</div>{(m.levels.length ? m.levels : m.rows.slice(0, 4).map((r) => ({ name: r.name, level: Math.max(1, Math.round(r.pct / 33.400)) }))).map((k) => <div key={k.name} className="mt-2 text-[13px]"><p className="flex justify-between"><span>{k.name}</span><b className="font-semibold">{['Beginning', 'Growing', 'Confident'][k.level - 1]}</b></p><span className="mt-1 grid grid-cols-3 gap-1">{[1, 2, 3].map((n) => <span key={n} className="h-[9px] rounded-full" style={{ background: n <= k.level ? 'var(--b)' : '#00000014' }} />)}</span></div>)}
            {o.show.chart && <div data-part="chart" className="mt-4"><SubjectChart rows={m.rows} type={o.chart} colors={hues} color="var(--a)" h={128} /></div>}</section>
          <section>
            {o.show.cosch && <div data-part="cosch"><div className="text-[16px] font-semibold text-[var(--at)]">Beyond the classroom</div><div className="mt-2 grid grid-cols-2 gap-2">{m.cosch.map(([k, g], i) => <p key={k} className="flex items-center gap-2 text-[13px]"><b className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] text-[15px] font-semibold" style={{ borderColor: hues[i], color: hues[i] }}>{g}</b>{k}</p>)}</div></div>}
            {o.show.attendance && <div data-part="attendance" className="mt-4"><div className="text-[16px] font-semibold text-[var(--at)]">Attendance: {m.attendance.present} of {m.attendance.working} days</div><Months days={m.attendance.days} h={74} /></div>}
          </section>
        </div>
        {o.show.remarks && <section data-part="remarks" className="mt-3 rounded-2xl border-2 border-[var(--b)] px-5 py-3 text-[14px] leading-[1.450]"><b className="font-semibold">{m.teacher} writes:</b> {m.remark}</section>}
        <Signs o={o} className="mt-9" /><Foot o={o} className="mt-2" />
      </div>
    </div>
  );
}

/* 4. Holistic Progress */
function Holistic({ m, o }) {
  return (
    <div className="flex min-h-full flex-col bg-[#fbfaf7] px-10 pb-6 pt-8">
      <header data-part="header" className="flex items-center justify-between"><div className="flex items-center gap-4"><Logo o={o} size={58} /><div className="max-w-[360px]"><p className="text-[21px] font-bold leading-tight">{o.school}</p><p className="text-[12px]">{o.session} · {m.exam}</p></div></div><Title o={o} className="max-w-[260px] text-right text-[25px] font-bold leading-[1.050] text-[var(--at)]" /></header>
      <div className="mt-6 grid grid-cols-[1fr_372px] items-center gap-7">
        <div data-part="student"><p className="text-[40px] font-bold leading-[.98] tracking-tight">{m.name}</p><dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">{facts(m, o).filter(([k]) => k !== 'Name').map(([k, v]) => <div key={k}><dt className="text-[11px] text-black/65">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
          <p className="mt-5 border-t-2 border-[var(--a)] pt-3 text-[14px] leading-[1.500]">{o.show.marks && <><b className={num}>{m.total} of {m.full}</b> marks, </>}<b>{r1(m.pct)}%</b> overall{o.show.grades && <>, grade <b>{m.grade}</b></>}.{o.show.attendance && <span data-part="attendance"> Present on {m.attendance.present} of {m.attendance.working} days ({Math.round(m.attendance.pct)}%).</span>}</p></div>
        {o.show.chart ? <div data-part="chart"><Wheel rows={m.rows} colors={hues} size={372} hole={0.36}>{o.show.photo ? <Photo m={m} o={o} w="100%" h="100%" /> : <span className="flex h-full items-center justify-center bg-white text-[27px] font-bold">{Math.round(m.pct)}%</span>}</Wheel></div> : <Photo m={m} o={o} w={230} h={270} className="justify-self-center rounded-[40px]" />}
      </div>
      <table data-part="marks" className="mt-6 w-full border-collapse text-[13.500px]"><thead><tr className="border-b-2 border-black/80 text-left text-[11.500px]"><th className="pb-1.5 font-semibold">Area of learning</th>{o.show.marks && m.cols.map((c) => <th key={c.name} className="pb-1.5 text-right font-semibold">{c.name}{c.max ? ` (${c.max})` : ''}</th>)}{o.show.marks && <th className="pb-1.5 text-right font-semibold">Total</th>}{o.show.grades && <th className="pb-1.5 pl-3 text-right font-semibold">Grade</th>}<th className="pb-1.5 pl-6 font-semibold">Where they are now</th></tr></thead>
        <tbody>{m.rows.map((r, i) => <tr key={r.name} className="border-b border-black/10"><td className="py-[calc(3px+var(--rp))] font-semibold"><i className="mr-2 inline-block h-3 w-3 rounded-full align-[-1px]" style={{ background: hues[i] }} />{r.name}</td>{o.show.marks && r.marks.map((v, k) => <td key={k} className={`text-right ${num}`}>{v ?? '–'}</td>)}{o.show.marks && <td className={`text-right font-bold ${num}`}>{r.total}</td>}{o.show.grades && <td data-part="grades" className="pl-3 text-right font-bold">{r.grade}</td>}<td className="pl-6 text-[12.500px]">{r.reading}</td></tr>)}</tbody></table>
      <div className="mt-6 grid flex-1 grid-cols-3 gap-6 text-[13px]">
        {o.show.cosch && <section data-part="cosch"><div className="border-b-2 border-[var(--b)] pb-1 text-[15px] font-bold">Life and co-scholastic skills</div>{m.cosch.map(([k, g]) => <p key={k} className="flex justify-between border-b border-black/10 py-1.5"><span>{k}</span><b>{g}</b></p>)}</section>}
        <section><div className="border-b-2 border-[var(--b)] pb-1 text-[15px] font-bold">Shining in</div>{m.strong.map((r) => <p key={r.name} className="mt-2 leading-[1.400]"><b>{r.name}</b><br />{r.reading}{r.change !== null && `, ${change(r.change)} since last term`}</p>)}</section>
        <section><div className="border-b-2 border-[var(--b)] pb-1 text-[15px] font-bold">Next to grow</div>{m.focus.map((r) => <p key={r.name} className="mt-2 leading-[1.400]"><b>{r.name}</b><br />A little practice each day at home</p>)}</section>
      </div>
      {o.show.remarks && <section data-part="remarks" className="mt-4 rounded-[26px] bg-[var(--a)] px-6 py-4 text-[14.500px] leading-[1.450] text-[var(--ai)]"><p>{m.remark}</p><p className="mt-1 text-[12px] font-semibold">{m.teacher}, class teacher</p></section>}
      <Signs o={o} className="mt-10" /><Foot o={o} className="mt-2" />
    </div>
  );
}

/* 5. Academic Excellence */
function Excellence({ m, o }) {
  const w = o.wide;
  const kpi = [...(o.show.marks ? [['Marks', `${m.total} / ${m.full}`]] : []), ['Percentage', `${r1(m.pct)}%`], ...(o.show.grades ? [['Grade', m.grade]] : []), ...(o.show.attendance ? [['Attendance', `${Math.round(m.attendance.pct)}%`]] : [])];
  const table = (
    <table data-part="marks" className="w-full border-collapse text-[13px]"><thead><tr className="bg-[var(--a)] text-left text-[11.500px] text-[var(--ai)]"><th className="px-3 py-2 font-semibold">Subject</th>{o.show.marks && m.cols.map((c) => <th key={c.name} className="px-2 text-right font-semibold">{c.name}{c.max ? ` / ${c.max}` : ''}</th>)}{o.show.marks && <th className="px-2 text-right font-semibold">Total</th>}{o.show.grades && <th className="px-2 text-center font-semibold">Grade</th>}{m.change !== null && <th className="px-3 text-right font-semibold">Since last term</th>}</tr></thead>
      <tbody>{m.rows.map((r, i) => <tr key={r.name} className={i % 2 ? 'bg-black/[.035]' : ''}><td className="px-3 py-[calc(5px+var(--rp))] font-semibold">{r.name}</td>{o.show.marks && r.marks.map((v, k) => <td key={k} className={`px-2 text-right ${num}`}>{v === null ? 'N/A' : v}{!m.cols[k].max && v !== null ? <small className="text-black/60">/{r.max[k]}</small> : null}</td>)}{o.show.marks && <td className={`px-2 text-right font-bold ${num}`}>{r.total}</td>}{o.show.grades && <td data-part="grades" className="px-2 text-center font-bold">{r.grade}</td>}{m.change !== null && <td className={`px-3 text-right font-semibold ${num}`} style={{ color: r.change >= 0 ? '#1d6b39' : '#a3341c' }}>{change(r.change)}</td>}</tr>)}</tbody></table>);
  const charts = o.show.chart && <><section data-part="chart" className="rounded-xl border border-black/15 p-3"><div className="mb-4 text-[14px] font-bold">{o.chart === 'dots' ? 'Change since last term' : o.chart === 'compare' ? 'Last term and this term' : 'Performance by subject'}</div><SubjectChart rows={m.rows} type={o.chart} h={w ? 112 : 168} /></section><section className="rounded-xl border border-black/15 p-3"><div className="mb-4 text-[14px] font-bold">Overall growth</div><Growth series={m.series} labels={terms} color="var(--at)" h={w ? 96 : 168} /></section></>;
  const lists = <><section className="text-[13px]"><div className="text-[14px] font-bold text-[var(--at)]">Academic strengths</div>{m.strong.map((r) => <p key={r.name} className="mt-1">{r.name}, {r1(r.pct)}%</p>)}<div className="mt-3 text-[14px] font-bold text-[var(--at)]">Areas to improve</div>{m.focus.map((r) => <p key={r.name} className="mt-1">{r.name}, {r1(r.pct)}%</p>)}</section>{o.show.cosch && <section data-part="cosch" className="text-[13px]"><div className="text-[14px] font-bold text-[var(--at)]">Co-scholastic areas</div>{m.cosch.map(([k, g]) => <p key={k} className="mt-1 flex justify-between border-b border-black/10 pb-1"><span>{k}</span><b>{g}</b></p>)}</section>}</>;
  const remark = o.show.remarks && <section data-part="remarks" className="border-l-4 border-[var(--b)] bg-[var(--tint)] px-4 py-3 text-[13.500px] leading-[1.450]"><b>Teacher’s recommendation.</b> {m.remark}</section>;
  return (
    <div className="flex min-h-full flex-col bg-white">
      <header className="bg-[var(--a)] text-[var(--ai)]"><div className={`flex items-center gap-5 px-9 ${w ? 'py-4' : 'pb-5 pt-7'}`}>
        <span data-part="header" className="flex flex-1 items-center gap-4"><span className="rounded-xl bg-white p-1.5"><Logo o={o} size={w ? 50 : 60} /></span><span><b className="block text-[23px] font-bold leading-tight">{o.school}</b><span className="text-[13px]">{o.title} · {m.exam} · {o.session}</span></span></span>
      </div></header>
      <div className={`flex items-center gap-5 px-9 ${w ? 'pt-4' : 'pt-5'}`}>
        <Photo m={m} o={o} w={w ? 82 : 100} h={w ? 96 : 118} className="rounded-xl" />
        <div data-part="student" className="flex-1"><p className="text-[27px] font-bold leading-none tracking-tight">{m.name}</p><p className="mt-2 max-w-[330px] text-[12px] leading-[1.550]">{facts(m, o).filter(([k]) => k !== 'Name').map(([k, v]) => `${k}: ${v}`.replace(/ /g, '\u00a0')).join('  ·  ')}</p></div>
        <dl className="flex gap-2">{kpi.map(([k, v], i) => <div key={k} className={`rounded-xl px-3 py-3 text-center ${i ? 'bg-[var(--tint)]' : 'bg-[var(--b)] text-[var(--bi)]'}`}><dt className="text-[11px]">{k}</dt><dd className={`mt-1 whitespace-nowrap font-bold leading-none ${num} ${String(v).length > 9 ? 'text-[14px]' : 'text-[19px]'}`}>{v}</dd></div>)}</dl>
      </div>
      {w ? <div className="grid flex-1 grid-cols-[1.250fr_1fr] gap-7 px-9 pt-4"><div className="space-y-4">{table}<div className="grid grid-cols-2 gap-6">{lists}</div></div><div className="space-y-3">{charts}{remark}</div></div>
        : <div className="flex flex-1 flex-col px-9 pt-5">{table}<div className="mt-5 grid grid-cols-2 gap-5">{charts}</div><div className="mt-5 grid grid-cols-2 gap-8">{lists}</div><div className="mt-5">{remark}</div></div>}
      <div className={`px-9 ${w ? 'pb-4 pt-7' : 'pb-6 pt-10'}`}><Signs o={o} /><Foot o={o} className="mt-2" /></div>
    </div>
  );
}

/* 6. Classic School Report */
function Classic({ m, o }) {
  const cell = 'border border-black/70 px-2 py-[calc(4px+var(--rp))]';
  const head = `${cell} bg-[var(--tint)] font-semibold`;
  return (
    <div className="flex min-h-full bg-[#fffefa] p-5"><div className="flex w-full flex-col border-[3px] border-double border-[var(--a)] px-8 pb-5 pt-6">
      <header data-part="header" className="text-center"><span className="mx-auto flex w-fit"><Logo o={o} size={72} /></span><p className="mt-2 text-[31px] font-bold leading-tight text-[var(--at)]">{o.school}</p><p className="text-[13px]">{o.address}</p><div className="mx-auto mt-3 flex w-fit items-center gap-4"><i className="h-px w-24 bg-[var(--b)]" /><Title o={o} className="text-[20px] font-semibold" /><i className="h-px w-24 bg-[var(--b)]" /></div><p className="text-[14px]">{m.exam}, Academic Session {o.session}</p></header>
      <div data-part="student" className="mt-5 flex gap-7"><dl className="grid flex-1 grid-cols-2 content-between gap-x-7 gap-y-2 text-[14px]">{facts(m, o).map(([k, v]) => <div key={k} className="flex items-baseline border-b border-dotted border-black/60 pb-0.5"><dt className="w-[112px] shrink-0 text-[13px]">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl><Photo m={m} o={o} w={104} h={126} className="border border-black/70 p-[3px]" /></div>
      <table data-part="marks" className="mt-5 w-full border-collapse text-[14px]"><thead><tr><th className={`${head} text-left`}>Subject</th>{o.show.marks && m.cols.map((c) => <th key={c.name} className={head}>{c.name}{c.max && <small className="block text-[11px] font-normal">Max. {c.max}</small>}</th>)}{o.show.marks && <><th className={head}>Maximum</th><th className={head}>Obtained</th></>}{o.show.grades && <th className={head}>Grade</th>}</tr></thead>
        <tbody className="text-center">{m.rows.map((r) => <tr key={r.name}><td className={`${cell} text-left font-semibold`}>{r.name}</td>{o.show.marks && r.marks.map((v, k) => <td key={k} className={`${cell} ${num} ${v === null ? 'bg-black/[.05]' : ''}`}>{v ?? 'N/A'}</td>)}{o.show.marks && <><td className={`${cell} ${num}`}>{r.full}</td><td className={`${cell} font-bold ${num}`}>{r.total}</td></>}{o.show.grades && <td data-part="grades" className={`${cell} font-bold`}>{r.grade}</td>}</tr>)}
          <tr className="font-bold"><td className={`${head} text-left`}>Total</td>{o.show.marks && m.cols.map((c, k) => <td key={c.name} className={`${head} ${num}`}>{m.rows.reduce((t, r) => t + (r.marks[k] || 0), 0)}</td>)}{o.show.marks && <><td className={`${head} ${num}`}>{m.full}</td><td className={`${head} ${num}`}>{m.total}</td></>}{o.show.grades && <td className={head}>{m.grade}</td>}</tr></tbody></table>
      <p className="mt-2 flex justify-between text-[14px]"><span>Overall percentage: <b>{m.pct.toFixed(2)}%</b></span>{o.show.attendance && <span data-part="attendance">Attendance: <b>{m.attendance.present} of {m.attendance.working} days</b></span>}</p>
      <div className="mt-5 grid flex-1 grid-cols-[.9fr_1.100fr] gap-7">
        <div>{o.show.cosch && <table data-part="cosch" className="w-full border-collapse text-[13px]"><thead><tr><th className={`${head} text-left`}>Co-scholastic area</th><th className={head}>Grade</th></tr></thead><tbody>{m.cosch.map(([k, g]) => <tr key={k}><td className={cell}>{k}</td><td className={`${cell} text-center font-bold`}>{g}</td></tr>)}</tbody></table>}</div>
        <div>{o.show.chart && <div data-part="chart" className="border border-black/70 p-3"><p className="mb-4 text-center text-[13px] font-semibold">Subject-wise percentage</p><SubjectChart rows={m.rows} type={o.chart} h={150} /></div>}</div>
      </div>
      {o.show.remarks && <p data-part="remarks" className="mt-4 text-[14px] leading-[1.500]"><b>Class teacher’s remarks:</b> <span className="italic">{m.remark}</span></p>}
      {o.show.grades && <p data-part="grades" className="mt-3 border-t border-[var(--b)] pt-2 text-center text-[11px]"><Key m={m} /></p>}
      <Signs o={o} names={['Class Teacher', 'Examination In-charge', 'Principal']} className="mt-11 !text-[13px]" />
    </div></div>
  );
}

/* 7. Senior Secondary */
const next = { Physics: 'Solve five numericals a day and check units first.', Chemistry: 'Revise organic conversions with a one-page map.', Mathematics: 'Write one timed paper each week.', 'English Core': 'Practise one long answer a week and ask for feedback.', Economics: 'Add a labelled diagram to every long answer.', 'Applied Maths': 'Rework past questions on probability and rates.', Geography: 'Spend ten minutes a day on map work.', 'Business Studies': 'Use case studies to practise applying terms.', Accountancy: 'Practise final accounts against the clock.', History: 'Build a timeline for each theme.' };
function Senior({ m, o }) {
  return (
    <div className="flex min-h-full flex-col bg-white px-10 pb-6 pt-8">
      <header className="flex items-start justify-between border-b-[5px] border-[var(--a)] pb-5"><div data-part="header" className="flex gap-4"><Logo o={o} size={70} /><div className="max-w-[390px]"><p className="text-[26px] font-bold leading-[1.080] text-[var(--at)]">{o.school}</p><p className="mt-1 text-[12.500px]">{o.address}</p></div></div><div className="text-right"><Title o={o} className="text-[20px] font-bold" /><p className="text-[13px]">{m.exam}, {o.session}</p>{m.stream && <p className="ml-auto mt-2 w-fit bg-[var(--b)] px-3 py-1 text-[13px] font-semibold text-[var(--bi)]">{m.stream} stream</p>}</div></header>
      <div className="mt-5 grid flex-1 grid-cols-[172px_1fr] gap-8">
        <div className="flex flex-col text-[12.500px]"><Photo m={m} o={o} w={172} h={204} />
          <dl data-part="student" className="mt-4 space-y-2">{facts(m, o).map(([k, v]) => <div key={k}><dt className="text-[11px] text-black/65">{k}</dt><dd className={k === 'Name' ? 'text-[19px] font-bold leading-tight' : 'font-semibold'}>{v}</dd></div>)}</dl>
          {o.show.attendance && <div data-part="attendance" className="mt-4 border-t border-black/20 pt-3"><p className="text-[11px] text-black/65">Attendance</p><p className="text-[19px] font-bold leading-tight">{Math.round(m.attendance.pct)}%</p><p>{m.attendance.present} of {m.attendance.working} days</p></div>}
          {o.show.cosch && <div data-part="cosch" className="mt-4 border-t border-black/20 pt-3">{m.cosch.map(([k, g]) => <p key={k} className="flex justify-between py-0.5"><span>{k}</span><b>{g}</b></p>)}</div>}
        </div>
        <div className="flex flex-col">
          <table data-part="marks" className="w-full border-collapse text-[13.500px]"><thead><tr className="border-b-2 border-[var(--a)] text-right text-[12px]"><th className="pb-1.5 text-left font-semibold">Subject</th>{o.show.marks && m.cols.map((c) => <th key={c.name} className="pb-1.5 font-semibold">{c.name}</th>)}{o.show.marks && <th className="pb-1.5 font-semibold">Total</th>}{o.show.grades && <th className="pb-1.5 font-semibold">Grade</th>}</tr></thead>
            <tbody>{m.rows.map((r) => <tr key={r.name} className="border-b border-black/15 text-right"><td className="py-[calc(8px+var(--rp))] text-left font-semibold">{r.name}</td>{o.show.marks && r.marks.map((v, k) => <td key={k} className={num}>{v === null ? <span className="text-black/60">–</span> : <>{v}<small className="text-black/60"> /{r.max[k]}</small></>}</td>)}{o.show.marks && <td className={`font-bold ${num}`}>{r.total}</td>}{o.show.grades && <td data-part="grades" className="font-bold text-[var(--at)]">{r.grade}</td>}</tr>)}</tbody></table>
          <div className="mt-4 flex items-center justify-between bg-[var(--a)] px-5 py-3 text-[var(--ai)]"><span className="text-[14px]">Aggregate{o.show.marks && <b className={`ml-3 text-[21px] ${num}`}>{m.total} / {m.full}</b>}</span><span className="text-[14px]"><b className={`text-[25px] ${num}`}>{r1(m.pct)}%</b>{o.show.grades && <> &nbsp; Grade <b className="text-[19px]">{m.grade}</b></>}</span></div>
          {o.show.chart && <div className="mt-5 grid grid-cols-[1.450fr_1fr] gap-6"><div data-part="chart"><div className="mb-4 text-[14px] font-bold">Subject-wise performance</div><SubjectChart rows={m.rows} type={o.chart} h={146} /></div><div><div className="mb-4 text-[14px] font-bold">Term by term</div><Growth series={m.series} labels={terms} color="var(--bt)" h={146} /></div></div>}
          <div className="mt-5 text-[13px]"><div className="text-[14px] font-bold">Subject analysis</div>{m.rows.map((r) => <p key={r.name} className="flex justify-between gap-4 border-b border-black/10 py-[calc(3px+var(--rp))]"><span>{r.name}: {r.reading.toLowerCase()}</span><b className={num}>{r.change === null ? '' : `${change(r.change)} since last term`}</b></p>)}</div>
          <div className="mt-4 flex-1 text-[13px]"><div className="text-[14px] font-bold">Suggested next step</div>{m.focus.map((r) => <p key={r.name} className="mt-1">{r.name}: {next[r.name] || 'Set aside a fixed hour for this subject each week.'}</p>)}</div>
        </div>
      </div>
      {o.show.remarks && <p data-part="remarks" className="mt-3 border-t border-black/20 pt-3 text-[14px] leading-[1.450]"><b>Teacher’s remarks.</b> {m.remark} <span className="whitespace-nowrap text-[12px]">({m.teacher})</span></p>}
      <Signs o={o} names={['Class Teacher', 'Head of Department', 'Principal']} className="mt-10" />
    </div>
  );
}

/* 8. Modern Minimalist */
function Minimal({ m, o }) {
  const w = o.wide;
  const table = <table data-part="marks" className="w-full border-collapse text-[14px]"><tbody>{m.rows.map((r) => <tr key={r.name} className="border-t border-black/20"><td className="py-[calc(7px+var(--rp))]">{r.name}</td>{o.show.marks && <td className={`text-right text-[12px] text-black/65 ${num}`}>{m.cols.map((c, k) => (r.marks[k] === null ? null : `${c.name} ${r.marks[k]}`)).filter(Boolean).join('   ')}</td>}{o.show.marks && <td className={`w-[84px] text-right font-semibold ${num}`}>{r.total}/{r.full}</td>}{o.show.grades && <td data-part="grades" className={`text-right font-semibold ${r.grade.length > 3 ? 'w-[92px]' : 'w-[52px]'}`}>{r.grade}</td>}</tr>)}</tbody></table>;
  const big = <div><p className={`font-semibold leading-[.8] tracking-[-.05em] ${num} ${w ? 'text-[128px]' : 'text-[176px]'}`}>{r1(m.pct).toFixed(1)}<span className="align-super text-[.34em] tracking-normal text-[var(--bt)]">%</span></p><p className="mt-6 text-[14px]">{o.show.marks && <>{m.total} of {m.full} marks</>}{o.show.grades && <>{o.show.marks ? ', ' : ''}grade {m.grade}</>}{m.change !== null && <>, {m.change >= 0 ? 'up' : 'down'} {Math.abs(r1(m.change))} points since last term</>}</p></div>;
  const chart = o.show.chart && <div data-part="chart"><SubjectChart rows={m.rows} type={o.chart} h={w ? 150 : 158} color="var(--b)" size={11} /></div>;
  const small = <div className="space-y-4 text-[13px] leading-[1.500]">{o.show.remarks && <p data-part="remarks"><b className="font-semibold">Remarks</b><br />{m.remark}</p>}{o.show.cosch && <p data-part="cosch"><b className="font-semibold">Co-scholastic</b><br />{m.cosch.map(([k, g]) => `${k} ${g}`).join(', ')}</p>}{o.show.attendance && <p data-part="attendance"><b className="font-semibold">Attendance</b><br />{m.attendance.present} of {m.attendance.working} days</p>}</div>;
  const who = <div data-part="student" className="flex items-start gap-5"><Photo m={m} o={o} w={92} h={112} /><div><p className="text-[25px] font-semibold leading-none tracking-tight">{m.name}</p><p className="mt-3 max-w-[420px] text-[12.500px] leading-[1.600]">{facts(m, o).filter(([k]) => k !== 'Name').map(([k, v]) => `${k} ${v}`.replace(/ /g, '\u00a0')).join(', ')}</p></div></div>;
  return (
    <div className={`flex min-h-full flex-col bg-white ${w ? 'px-12 pb-6 pt-8' : 'px-14 pb-8 pt-11'}`}>
      <header data-part="header" className="flex items-center justify-between text-[13px]"><span className="flex items-center gap-3 text-[16px] font-semibold"><Logo o={o} size={38} />{o.school}</span><span className="text-right">{o.title}<br />{m.exam}, {o.session}</span></header>
      {w ? <div className="mt-9 grid flex-1 grid-cols-[1fr_1.100fr] gap-14"><div className="flex flex-col justify-between">{big}{who}{small}</div><div className="flex flex-col justify-between">{table}{chart}</div></div>
        : <><div className={m.rows.length > 6 ? 'mt-9' : 'mt-14'}>{big}</div><div className={m.rows.length > 6 ? 'mt-8' : 'mt-12'}>{who}</div><div className={m.rows.length > 6 ? 'mt-6' : 'mt-9'}>{table}</div><div className="mt-7 grid flex-1 grid-cols-2 gap-10">{chart}{small}</div></>}
      <Signs o={o} className={w ? 'mt-10' : 'mt-12'} /><Foot o={o} className="mt-3" />
    </div>
  );
}

export const templates = { little: Little, bright: Bright, primary: Primary, holistic: Holistic, excellence: Excellence, classic: Classic, senior: Senior, minimal: Minimal };
export const describe = (m, o) => `${designOf(o.design).name} report card for ${m.name}, ${m.cls}, ${m.exam}${m.rows ? `: ${m.total} out of ${m.full}, ${r1(m.pct)} percent, grade ${m.grade}` : ', showing progress in six development areas'}. Fictional sample. Grading: ${scales[m.scale].name}.`;
