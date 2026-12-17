import { useState } from 'react';
import { Check, ClipboardList, LogIn, LogOut, MapPin, RotateCcw } from 'lucide-react';

// Illustrative visit workflow in a phone frame. Fictional institution; no location is read.
const OUTCOMES = [['POSITIVE', 'Positive'], ['FOLLOWUP_REQUIRED', 'Follow-up required'], ['NOT_INTERESTED', 'Not interested'], ['COMPLETED', 'Completed']];
const STEPS = ['Check in', 'Meeting details', 'Visit report', 'Check out'];

export default function VisitDemo() {
  const [step, setStep] = useState(0);
  const [withLocation, setWithLocation] = useState(true);
  const [form, setForm] = useState({ outcome: 'FOLLOWUP_REQUIRED', students: '45', remarks: 'Seminar for Class XII. Principal asked for BCA and B.Com details.', next: 'Next Tuesday' });
  const [error, setError] = useState('');
  const reset = () => { setStep(0); setError(''); };

  const toReport = () => {
    if (form.outcome === 'FOLLOWUP_REQUIRED' && !form.next) return setError('Choose the next visit date');
    setError(''); setStep(2);
  };

  return (
    <div className="grid items-center gap-8 md:grid-cols-[.9fr_1.1fr]">
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined} className={`flex items-center gap-3 rounded-2xl border p-4 transition ${i === step ? 'border-orange-300 bg-orange-50' : i < step ? 'border-emerald-200 bg-emerald-50/60' : 'border-slate-200'}`}>
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black ${i < step ? 'bg-emerald-600 text-white' : i === step ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-500'}`}>{i < step ? <Check size={16} /> : i + 1}</span>
            <span><b className="block text-slate-950">{s}</b><span className="text-sm text-slate-600">{['Arrive at the school and tap Check in.', 'Outcome, students met and remarks.', 'Review the report before leaving.', 'Check out; the visit is saved to history.'][i]}</span></span>
          </li>
        ))}
        <li className="pt-1 text-xs leading-5 text-slate-500">Location is read once at check-in and check-out, only if the executive leaves “attach location” on. FieldPro never tracks location in the background.</li>
      </ol>

      <div className="mx-auto w-full max-w-[320px] rounded-[2.4rem] border-[10px] border-slate-900 bg-slate-900 shadow-2xl">
        <div className="min-h-[520px] overflow-hidden rounded-[1.8rem] bg-slate-50" aria-live="polite">
          <div className="flex items-center justify-between bg-white px-4 py-3 text-sm font-black text-slate-900"><span>Field visits</span><span className="text-[10px] font-bold text-amber-700">DEMO</span></div>
          <div className="p-4">
            {step === 0 && (
              <div>
                <div className="rounded-2xl bg-gradient-to-br from-indigo-700 to-blue-600 p-4 text-white">
                  <p className="font-black">Arrived at an institution?</p>
                  <p className="text-xs text-blue-100">Check in to start your visit report.</p>
                </div>
                <label className="mt-4 block text-xs font-bold text-slate-600">Institution
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-900"><option>Sunrise Sr. Sec. School (fictional)</option><option>Bright Path Coaching (fictional)</option></select>
                </label>
                <label className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-700">Attach location (once) <input type="checkbox" checked={withLocation} onChange={(e) => setWithLocation(e.target.checked)} className="h-4 w-4 accent-orange-600" /></label>
                <button type="button" onClick={() => setStep(1)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-700 py-3 text-sm font-bold text-white hover:bg-orange-800"><LogIn size={16} /> Check in</button>
              </div>
            )}
            {step === 1 && (
              <div>
                <p className="flex items-center gap-1.5 rounded-xl bg-indigo-700 p-3 text-xs font-bold text-white"><MapPin size={14} /> Visit in progress · Sunrise Sr. Sec. School{withLocation ? ' · location attached' : ''}</p>
                <p className="mt-3 text-xs font-bold text-slate-600">Outcome</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {OUTCOMES.map(([v, l]) => <button key={v} type="button" aria-pressed={form.outcome === v} onClick={() => setForm({ ...form, outcome: v })} className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${form.outcome === v ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-300 bg-white text-slate-700'}`}>{l}</button>)}
                </div>
                <label className="mt-3 block text-xs font-bold text-slate-600">Students met<input inputMode="numeric" value={form.students} onChange={(e) => setForm({ ...form, students: e.target.value.replace(/\D/g, '').slice(0, 4) })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-900" /></label>
                <label className="mt-3 block text-xs font-bold text-slate-600">Remarks<textarea rows={3} maxLength={200} value={form.remarks} onChange={(e) => setForm({ ...form, remarks: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-900" /></label>
                {form.outcome === 'FOLLOWUP_REQUIRED' && (
                  <label className="mt-3 block text-xs font-bold text-slate-600">Next visit
                    <select value={form.next} onChange={(e) => setForm({ ...form, next: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-900"><option value="">Choose a date</option><option>Next Tuesday</option><option>In two weeks</option></select>
                  </label>
                )}
                {error && <p role="alert" className="mt-2 text-xs font-bold text-red-700">{error}</p>}
                <button type="button" onClick={toReport} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 py-3 text-sm font-bold text-white"><ClipboardList size={16} /> Review visit report</button>
              </div>
            )}
            {step === 2 && (
              <div>
                <p className="font-black text-slate-950">Visit report</p>
                <dl className="mt-3 space-y-2 rounded-2xl bg-white p-3 text-sm shadow-sm">
                  {[['Institution', 'Sunrise Sr. Sec. School'], ['Outcome', OUTCOMES.find((o) => o[0] === form.outcome)[1]], ['Students met', form.students || '0'], ['Next visit', form.outcome === 'FOLLOWUP_REQUIRED' ? form.next : '—'], ['Location', withLocation ? 'Attached at check-in' : 'Not attached']].map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-slate-500">{k}</dt><dd className="text-right font-bold text-slate-900">{v}</dd></div>)}
                </dl>
                <p className="mt-3 rounded-xl bg-white p-3 text-xs leading-5 text-slate-600">{form.remarks}</p>
                <button type="button" onClick={() => setStep(3)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-700 py-3 text-sm font-bold text-white hover:bg-orange-800"><LogOut size={16} /> Check out & save</button>
                <button type="button" onClick={() => setStep(1)} className="mt-2 w-full text-xs font-bold text-slate-500">Edit details</button>
              </div>
            )}
            {step === 3 && (
              <div className="pt-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><Check size={28} /></span>
                <p className="mt-4 font-black text-slate-950">Checked out · report saved</p>
                <p className="mt-2 text-xs leading-5 text-slate-600">The visit appears in the executive’s history and in the manager’s team visits{form.outcome === 'FOLLOWUP_REQUIRED' ? ', with the next visit scheduled' : ''}.</p>
                <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"><RotateCcw size={13} /> Start again</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
