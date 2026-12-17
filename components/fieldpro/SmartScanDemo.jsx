import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, Check, CheckCircle2, Copy, Database, FileImage, Pencil, RotateCcw, ScanLine, ShieldCheck, Smartphone, UserCheck } from 'lucide-react';

// Illustrative SmartScan → approval → CRM pipeline. Fictional students; numbers use the
// 90000 test series. Runs entirely in the browser: nothing is uploaded or stored.
const ROWS = [
  { id: 1, name: 'Ishaan Verma', guardian: 'Rakesh Verma', phone: '90000 20101', cls: '12th', city: 'Samplepur', course: 'BCA' },
  { id: 2, name: 'Meher Kaur', guardian: 'Gurpreet Singh', phone: '90000 20102', cls: '12th', city: 'Testnagar', course: 'B.Com' },
  { id: 3, name: 'Kabir Malhotra', guardian: 'Anil Malhotra', phone: '90000 20103', cls: '12th', city: 'Demoganj', course: 'B.Sc.', unclear: { city: 'Demogarh?' } },
  { id: 4, name: 'Tanya Joshi', guardian: 'Sunil Joshi', phone: '90000 10004', cls: '12th', city: 'Samplepur', course: 'BBA', duplicate: true },
];

const STEPS = ['Handwritten register', 'AI SmartScan', 'Extracted records', 'Executive verification', 'Manager approval', 'Admissions CRM'];

export default function SmartScanDemo() {
  const [stage, setStage] = useState(0); // index in STEPS
  const [records, setRecords] = useState(() => ROWS.map((r) => ({ ...r, city: r.unclear ? r.unclear.city : r.city, state: 'pending' })));
  const [open, setOpen] = useState(3);
  const [scanPct, setScanPct] = useState(0);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const scan = () => {
    setStage(1); setScanPct(0);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer.current = setInterval(() => setScanPct((p) => {
      const n = p + (reduce ? 100 : 7);
      if (n >= 100) { clearInterval(timer.current); setTimeout(() => setStage(2), 150); return 100; }
      return n;
    }), 60);
  };
  const update = (id, patch) => setRecords((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const verifiedCount = records.filter((r) => r.state === 'verified').length;
  const skipped = records.filter((r) => r.state === 'skipped').length;
  const allDone = records.every((r) => r.state !== 'pending');
  const shown = stage === 2 && records.some((r) => r.state !== 'pending') ? 3 : stage;
  const reset = () => { clearInterval(timer.current); setStage(0); setScanPct(0); setOpen(3); setRecords(ROWS.map((r) => ({ ...r, city: r.unclear ? r.unclear.city : r.city, state: 'pending' }))); };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
      <ol className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 p-3" aria-label="SmartScan steps">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === shown ? 'step' : undefined} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${i === shown ? 'bg-slate-950 text-white' : i < shown ? 'bg-emerald-100 text-emerald-800' : 'text-slate-500'}`}>
            {i < shown || (stage === 5 && i === 5) ? <Check size={13} /> : <span>{i + 1}</span>}{s}{i < STEPS.length - 1 && <ArrowRight size={12} className="ml-1 opacity-40" />}
          </li>
        ))}
      </ol>
      <p className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-[11px] font-bold text-amber-900">Illustrative demo with fictional students · nothing is uploaded or saved</p>

      <div className="grid gap-0 lg:grid-cols-[.95fr_1.05fr]">
        {/* Register page */}
        <div className="relative border-b border-slate-200 bg-[#fdfbf3] p-5 lg:border-b-0 lg:border-r">
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500"><FileImage size={14} /> Page 1 of 1 · photo from phone</p>
          <div className="relative mt-3 overflow-hidden rounded-xl border border-amber-200 bg-[repeating-linear-gradient(#fdfbf3_0_27px,#dbeafe_27px_28px)] p-3 shadow-inner" style={{ transform: 'rotate(-0.6deg)' }}>
            <p className="text-center text-sm font-bold text-slate-700" style={{ fontFamily: '"Segoe Print","Bradley Hand","Comic Sans MS",cursive' }}>Sunrise Sr. Sec. School (fictional) · Class XII Register</p>
            <table className="mt-2 w-full text-left text-[12px] leading-7 text-blue-900" style={{ fontFamily: '"Segoe Print","Bradley Hand","Comic Sans MS",cursive' }}>
              <thead><tr className="text-[11px] text-slate-600"><th className="font-bold">Name</th><th className="font-bold">Father</th><th className="font-bold">Mobile</th><th className="hidden font-bold sm:table-cell">City</th></tr></thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.id} className={stage >= 2 && records.find((x) => x.id === r.id)?.state === 'verified' ? 'bg-emerald-100/60' : ''}>
                    <td>{r.name}</td><td>{r.guardian}</td><td className="whitespace-nowrap">{r.phone}</td><td className={`hidden sm:table-cell ${r.unclear ? 'opacity-50 blur-[0.6px]' : ''}`}>{r.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {stage === 1 && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-orange-400/40 to-transparent" style={{ top: `${scanPct}%` }} />}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">Quality check: sharp</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">Brightness OK</span>
          </div>
          {stage === 0 && <button type="button" onClick={scan} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-700 px-4 py-3 text-sm font-bold text-white hover:bg-orange-800"><ScanLine size={18} /> Scan this register with AI</button>}
          {stage === 1 && <p role="status" className="mt-4 text-center text-sm font-bold text-slate-700">Reading the page… {scanPct}%</p>}
        </div>

        {/* Records / approval / CRM */}
        <div className="min-w-0 p-5" aria-live="polite">
          {stage < 2 && <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center text-sm text-slate-500"><Smartphone size={28} className="text-slate-300" /><p className="mt-3 max-w-xs">Extracted student records appear here for the executive to review.</p></div>}

          {(stage === 2 || stage === 3) && (
            <div>
              <div className="flex items-center justify-between gap-3"><p className="font-black text-slate-950">4 records extracted</p><p className="text-xs font-bold text-slate-500">{verifiedCount} verified · {skipped} skipped</p></div>
              <ul className="mt-3 space-y-2">
                {records.map((r) => (
                  <li key={r.id} className={`rounded-2xl border p-3 ${r.state === 'verified' ? 'border-emerald-200 bg-emerald-50/60' : r.state === 'skipped' ? 'border-slate-200 bg-slate-50 opacity-60' : 'border-slate-200'}`}>
                    <button type="button" onClick={() => setOpen(open === r.id ? 0 : r.id)} aria-expanded={open === r.id} className="flex w-full items-center justify-between gap-2 text-left">
                      <span className="min-w-0"><b className="block truncate text-sm text-slate-900">{r.name}</b><span className="text-xs text-slate-500">{r.phone} · {r.course}</span></span>
                      <span className="flex shrink-0 gap-1">
                        {r.unclear && r.city !== ROWS[2].city && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-800">1 unclear</span>}
                        {r.duplicate && <span className="flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-black text-rose-800"><Copy size={10} /> Possible duplicate</span>}
                        {r.state !== 'pending' && <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ${r.state === 'verified' ? 'bg-emerald-200 text-emerald-900' : 'bg-slate-200 text-slate-700'}`}>{r.state}</span>}
                      </span>
                    </button>
                    {open === r.id && (
                      <div className="mt-3 border-t border-slate-200 pt-3">
                        {r.duplicate && <p className="mb-3 flex gap-2 rounded-xl bg-rose-50 p-2.5 text-xs text-rose-900"><AlertTriangle size={15} className="shrink-0" /> 90000 10004 already belongs to an enquiry in your CRM. Skip it, or verify to let the manager decide.</p>}
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {[['Student', 'name'], ['Father / guardian', 'guardian'], ['Mobile', 'phone'], ['Class', 'cls'], ['City', 'city'], ['Course', 'course']].map(([label, k]) => (
                            <label key={k} className="block font-bold text-slate-500">{label}
                              <input value={r[k]} onChange={(e) => update(r.id, { [k]: e.target.value.slice(0, 40) })} disabled={r.state !== 'pending'} className={`mt-1 w-full rounded-lg border px-2 py-1.5 text-sm font-semibold text-slate-900 ${k === 'city' && r.unclear && r.city === r.unclear.city ? 'border-amber-400 bg-amber-50' : 'border-slate-200 bg-white'}`} />
                            </label>
                          ))}
                        </div>
                        {r.unclear && r.city === r.unclear.city && <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-amber-800"><Pencil size={12} /> City is unclear on the page. Correct it to “Demoganj” before verifying.</p>}
                        {r.state === 'pending' && (
                          <div className="mt-3 flex gap-2">
                            <button type="button" onClick={() => { update(r.id, { state: 'verified' }); setOpen(records.find((x) => x.id !== r.id && x.state === 'pending')?.id || 0); }} disabled={!!r.unclear && r.city === r.unclear.city} className="flex-1 rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40">Save and verify</button>
                            <button type="button" onClick={() => update(r.id, { state: 'skipped' })} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">Skip</button>
                          </div>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setRecords((rs) => rs.map((r) => (r.state === 'pending' && !r.duplicate && !(r.unclear && r.city === r.unclear.city) ? { ...r, state: 'verified' } : r)))} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">Verify all valid records</button>
                <button type="button" disabled={!allDone || !verifiedCount} onClick={() => setStage(4)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"><UserCheck size={14} /> Submit {verifiedCount} for manager approval</button>
              </div>
              {!allDone && <p className="mt-2 text-xs text-slate-500">Verify or skip every record to submit.</p>}
            </div>
          )}

          {stage === 4 && (
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-700"><ShieldCheck size={14} /> Field Manager app · Approvals</p>
              <div className="mt-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
                <p className="font-black text-slate-950">Class XII register · Sunrise Sr. Sec. School</p>
                <p className="mt-1 text-xs text-slate-600">Submitted by Exec One · {verifiedCount} verified, {skipped} skipped{records.find((r) => r.duplicate && r.state === 'verified') ? ' · 1 possible duplicate' : ''}</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {records.filter((r) => r.state === 'verified').map((r) => <li key={r.id} className="flex items-center justify-between gap-2"><span className="truncate">{r.name} · {r.city}</span>{r.duplicate ? <span className="shrink-0 text-[11px] font-bold text-rose-700">duplicate: skip on import</span> : <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />}</li>)}
                </ul>
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => setStage(5)} className="flex-1 rounded-lg bg-indigo-700 py-2.5 text-sm font-bold text-white hover:bg-indigo-800">Approve import</button>
                  <button type="button" onClick={() => setStage(2)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-700 hover:bg-white">Send back</button>
                </div>
              </div>
            </div>
          )}

          {stage === 5 && (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><Database size={26} /></span>
              <p className="mt-4 text-lg font-black text-slate-950">{records.filter((r) => r.state === 'verified' && !r.duplicate).length} new enquiries imported into the Admissions CRM</p>
              <p className="mt-2 max-w-sm text-sm text-slate-600">Each one is linked to the executive, ready for follow-up by the field team and counsellors. Duplicates were not imported.</p>
            </div>
          )}

          {stage > 0 && <button type="button" onClick={reset} className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"><RotateCcw size={13} /> Start again</button>}
        </div>
      </div>
    </div>
  );
}
