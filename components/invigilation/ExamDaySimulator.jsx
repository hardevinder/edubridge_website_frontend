import { useState } from 'react';
import { AlertTriangle, BarChart3, BellRing, Check, ClipboardCheck, FileStack, LayoutDashboard, LayoutGrid, Smartphone, Sparkles } from 'lucide-react';
import { assign, findIssues, hallStudents, slots, teachers } from './engine';
import HallAttendance, { attendanceCounts } from './HallAttendance';
import HandoverBoard from './HandoverBoard';
import { Phone, SampleTag, Tabs, panelProps } from './ui';

const tabs = [
  { id: 'duty', label: 'Smart duty allocation', icon: Sparkles },
  { id: 'seating', label: 'Seating plan', icon: LayoutGrid },
  { id: 'head', label: 'Examination Head', icon: LayoutDashboard },
  { id: 'phone', label: 'Teacher mobile', icon: Smartphone },
  { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
  { id: 'scripts', label: 'Script handover', icon: FileStack },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];
const blank = { plan: {}, accepted: {}, marks: {}, submitted: {}, scripts: {} };
const teacher = (id) => teachers.find((t) => t.id === id);
const seatTones = ['bg-orange-100 text-orange-950', 'bg-indigo-100 text-indigo-950'];

// One sample examination that runs through every tab: what you do in one shows up in the next.
// Everything stays in this component's state. Nothing is sent or stored.
export default function ExamDaySimulator() {
  const [tab, setTab] = useState('duty');
  const [slotId, setSlotId] = useState(slots[0].id);
  const [hallId, setHallId] = useState('A');
  const [day, setDay] = useState(blank);
  const slot = slots.find((s) => s.id === slotId);
  const hall = slot.halls.find((h) => h.id === hallId) || slot.halls[0];
  const students = hallStudents(hall);
  const issues = findIssues(slot, day.plan);
  const started = Object.values(day.plan).some(Boolean);
  const set = (key, value) => setDay((d) => ({ ...d, [key]: { ...d[key], ...value } }));
  const setDuty = (plan) => setDay((d) => ({ ...d, plan, accepted: Object.fromEntries(Object.entries(d.accepted).filter(([h]) => plan[h] === d.plan[h])) }));
  const chosen = teacher(day.plan[hall.id]);
  const counts = attendanceCounts(students, day.marks);
  const marked = slot.halls.map((h) => attendanceCounts(hallStudents(h), day.marks));
  const sum = (k) => marked.reduce((n, c) => n + c[k], 0);

  const hallPicker = (
    <div role="group" aria-label="Choose a hall" className="mb-4 flex flex-wrap gap-2">{slot.halls.map((h) => <button key={h.id} type="button" aria-pressed={h.id === hall.id} onClick={() => setHallId(h.id)} className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${h.id === hall.id ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{h.name}</button>)}</div>
  );
  const needDuty = <div className="rounded-2xl bg-slate-50 p-8 text-center"><p className="font-bold text-slate-900">{hall.name} has no invigilator yet.</p><button type="button" onClick={() => setTab('duty')} className="mt-3 min-h-[44px] rounded-full bg-slate-950 px-5 text-sm font-bold text-white">Go to duty allocation</button></div>;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
      <div className="flex flex-wrap items-end gap-4 border-b border-slate-200 bg-slate-50 p-5">
        <label className="grid gap-1 text-sm font-bold text-slate-700">Examination
          <select value={slotId} onChange={(e) => { setSlotId(e.target.value); setHallId('A'); setDay(blank); setTab('duty'); }} className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-base font-bold text-slate-950">{slots.map((s) => <option key={s.id} value={s.id}>{s.subject}, {s.day}</option>)}</select>
        </label>
        <p className="mr-auto text-sm leading-6 text-slate-600">{slot.time}<br />{slot.halls.length} halls, {slot.halls.reduce((n, h) => n + h.students, 0)} students</p>
        <SampleTag />
      </div>
      <div className="border-b border-slate-200 px-3 py-2"><Tabs tabs={tabs} value={tab} onChange={setTab} label="Product demonstration" idBase="sim" /></div>

      <div {...panelProps('sim', tab)} className="min-h-[27rem] p-5">
        {tab === 'duty' && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2"><button type="button" onClick={() => setDuty(assign(slot))} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#cc4a10] px-5 text-sm font-bold text-white hover:bg-[#b8400c]"><Sparkles size={16} /> Suggest duties for all halls</button>{started && <button type="button" onClick={() => setDay(blank)} className="min-h-[44px] rounded-full px-4 text-sm font-bold text-slate-700 hover:bg-slate-100">Clear</button>}</div>
              <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {slot.halls.map((h) => {
                  const bad = started && issues.some((x) => x.hall === h.id);
                  return (
                    <li key={h.id} className="grid items-center gap-2 py-3 sm:grid-cols-[1fr_15rem]">
                      <p className="text-sm leading-5 text-slate-600"><b className="block text-base text-slate-950">{h.name}</b>Class {h.classes.join(' and ')}, {h.students} students</p>
                      <select aria-label={`Invigilator for ${h.name}`} value={day.plan[h.id] || ''} onChange={(e) => setDuty({ ...day.plan, [h.id]: e.target.value || null })} className={`min-h-[44px] w-full rounded-xl border bg-white px-3 text-sm font-semibold ${bad ? 'border-rose-500' : 'border-slate-300'}`}><option value="">Choose a teacher</option>{teachers.map((t) => <option key={t.id} value={t.id}>{t.name}, {t.subject}</option>)}</select>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div aria-live="polite" className="rounded-2xl bg-slate-50 p-5">
              <h3 className="font-black text-slate-950">Conflict check</h3>
              {!started && <p className="mt-2 text-sm leading-6 text-slate-600">Ask for suggestions, or choose teachers yourself. Try giving one teacher two halls to see what happens.</p>}
              {started && issues.length === 0 && <p className="mt-2 flex items-start gap-2 text-sm font-bold leading-6 text-emerald-900"><Check size={17} className="mt-0.5 shrink-0" /> Every hall is covered with no conflicts.</p>}
              {started && <ul className="mt-2 grid gap-2">{issues.map((x) => <li key={x.hall + x.text} className={`flex items-start gap-2 text-sm font-semibold leading-5 ${x.level === 'block' ? 'text-rose-900' : 'text-amber-950'}`}><AlertTriangle size={15} className="mt-0.5 shrink-0" />{x.text}</li>)}</ul>}
              <h3 className="mt-5 font-black text-slate-950">Not free for this shift</h3>
              <ul className="mt-2 grid gap-1 text-sm leading-6 text-slate-700">{Object.entries(slot.busy).map(([id, why]) => <li key={id}><b>{teacher(id).name}:</b> {why}</li>)}{slot.leave.map((id) => <li key={id}><b>{teacher(id).name}:</b> approved leave (leave check is planned)</li>)}</ul>
            </div>
          </div>
        )}

        {tab === 'seating' && (
          <>{hallPicker}
            <p className="mb-3 text-sm font-semibold text-slate-700">{hall.students} of {hall.capacity} seats used. Invigilator: <b className="text-slate-950">{chosen ? chosen.name : 'not assigned'}</b></p>
            <div className="grid max-w-2xl grid-cols-6 gap-1.5 sm:gap-2">{Array.from({ length: hall.capacity }, (_, i) => { const s = students[i]; return s ? <span key={i} title={`Seat ${s.seat}, ${s.name}`} className={`flex h-11 flex-col items-center justify-center rounded-lg text-xs font-black tabular-nums ${seatTones[hall.classes.indexOf(s.cls)]}`}>{s.cls}/{String(s.roll).padStart(2, '0')}</span> : <span key={i} className="flex h-11 items-center justify-center rounded-lg border border-dashed border-slate-300 text-[11px] text-slate-500">Free</span>; })}</div>
            <p className="mt-3 text-xs font-semibold text-slate-600">Each seat shows class / roll number.</p>
          </>
        )}

        {tab === 'head' && (
          <div aria-live="polite">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-5">{[['Halls covered', `${slot.halls.filter((h) => day.plan[h.id]).length}/${slot.halls.length}`], ['Duties accepted', Object.values(day.accepted).filter(Boolean).length], ['Present', sum('present') + sum('late')], ['Absent', sum('absent')], ['Scripts received', `${slot.halls.filter((h) => day.scripts[h.id]?.stage === 3).length}/${slot.halls.length}`]].map(([k, v]) => <div key={k} className="bg-white p-4"><dt className="text-xs font-semibold text-slate-600">{k}</dt><dd className="text-2xl font-black tabular-nums text-slate-950">{v}</dd></div>)}</dl>
            <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead className="text-slate-600"><tr>{['Hall', 'Invigilator', 'Duty', 'Attendance', 'Scripts'].map((h) => <th key={h} scope="col" className="py-2 font-bold">{h}</th>)}</tr></thead><tbody>{slot.halls.map((h, i) => { const t = teacher(day.plan[h.id]); const n = marked[i]; return <tr key={h.id} className="border-t border-slate-200"><th scope="row" className="py-3 font-black text-slate-950">{h.name}</th><td>{t?.name || 'Not assigned'}</td><td>{t ? (day.accepted[h.id] ? 'Accepted' : 'Waiting') : '–'}</td><td>{day.submitted[h.id] ? 'Submitted' : `${n.present + n.absent + n.late} of ${h.students}`}</td><td>{['In the hall', 'Counted', 'Handed over', 'Received'][day.scripts[h.id]?.stage || 0]}</td></tr>; })}</tbody></table></div>
            <p className="mt-4 text-sm leading-6 text-slate-600">These numbers come from the other tabs. Accept a duty or mark attendance, then come back.</p>
          </div>
        )}

        {tab === 'phone' && (
          <>{hallPicker}{chosen ? (
            <div className="grid items-center gap-8 md:grid-cols-[290px_1fr]">
              <Phone label={`Sample phone of ${chosen.name}`}><div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"><p className="flex items-center gap-1.5 text-xs font-bold text-orange-800"><BellRing size={13} /> Invigilation Duty Assigned</p><p className="mt-1 text-xl font-black text-slate-950">{slot.subject}</p><p className="text-sm leading-6 text-slate-700">{hall.name}<br />{slot.day}, {slot.time}<br />Main invigilator</p><button type="button" disabled={day.accepted[hall.id]} onClick={() => set('accepted', { [hall.id]: true })} className={`mt-3 min-h-[44px] w-full rounded-xl text-sm font-bold text-white ${day.accepted[hall.id] ? 'bg-emerald-700' : 'bg-[#cc4a10]'}`}>{day.accepted[hall.id] ? 'Duty accepted' : 'Accept duty'}</button></div></Phone>
              <div><h3 className="text-xl font-black text-slate-950">This is what {chosen.name} sees</h3><p className="mt-2 max-w-md leading-7 text-slate-600">The notification opens the duty card. Accepting it updates the examination team, so nobody needs a phone call to confirm.</p></div>
            </div>
          ) : needDuty}</>
        )}

        {tab === 'attendance' && <>{hallPicker}<HallAttendance key={slotId + hall.id} hall={hall} subject={slot.subject} marks={day.marks} onMarks={(m) => { set('marks', m); set('submitted', { [hall.id]: false }); set('scripts', { [hall.id]: undefined }); }} submitted={Boolean(day.submitted[hall.id])} onSubmit={() => set('submitted', { [hall.id]: true })} /></>}

        {tab === 'scripts' && <>{hallPicker}{!day.submitted[hall.id] ? <div className="rounded-2xl bg-slate-50 p-8 text-center"><p className="font-bold text-slate-900">Submit attendance for {hall.name} first.</p><p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-600">Expected scripts are counted from the students who were present or late.</p><button type="button" onClick={() => setTab('attendance')} className="mt-3 min-h-[44px] rounded-full bg-slate-950 px-5 text-sm font-bold text-white">Go to attendance</button></div> : <div className="max-w-xl"><HandoverBoard key={slotId + hall.id} hallName={hall.name} subject={slot.subject} expected={counts.present + counts.late} invigilator={chosen?.name || 'the invigilator'} value={day.scripts[hall.id]} onChange={(v) => set('scripts', { [hall.id]: v })} /></div>}</>}

        {tab === 'analytics' && (
          <div className="max-w-2xl"><h3 className="font-black text-slate-950">Duties per teacher, including this examination</h3>
            <div className="mt-2 flex gap-4 text-xs font-semibold text-slate-600"><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-[#ea580c]" /> Earlier duties</span><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-[#4f46e5]" /> This examination</span></div>
            <ul className="mt-4 grid gap-2.5">{teachers.map((t) => { const now = Object.values(day.plan).filter((id) => id === t.id).length; return <li key={t.id} title={`${t.past} earlier, ${now} in this examination`} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 text-sm"><span className="font-semibold text-slate-800">{t.name}</span><span className="flex items-center gap-2"><span className="flex h-4 gap-0.5" style={{ width: `${((t.past + now) / 10) * 100}%` }}>{t.past > 0 && <i className="bg-[#ea580c] last:rounded-r" style={{ flexGrow: t.past }} />}{now > 0 && <i className="rounded-r bg-[#4f46e5]" style={{ flexGrow: now }} />}</span><b className="tabular-nums text-slate-950">{t.past + now}</b></span></li>; })}</ul>
            <p className="mt-4 text-sm leading-6 text-slate-600">{started ? 'Suggestions go to teachers with fewer earlier duties when they fit the hall.' : 'Allocate duties in the first tab to see them added here.'} The analytics screen is planned; the duty counts already exist in the ERP.</p>
          </div>
        )}
      </div>
    </div>
  );
}
