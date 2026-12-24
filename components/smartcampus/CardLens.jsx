import { useState } from 'react';
import { EyeOff } from 'lucide-react';
import { lenses, student } from '../../data/smartCampus';
import { Tabs, panelProps } from '../invigilation/ui';
import { CodeArt, Tag } from './ui';

// One sample student card; the chosen department decides what appears beside it.
export default function CardLens() {
  const [id, setId] = useState('teacher');
  return (
    <div className="min-w-0">
      <div className="grid overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40 sm:grid-cols-[13rem_1fr]">
        <div className="flex items-center gap-4 bg-[#cc4a10] p-5 text-white sm:flex-col sm:items-start sm:justify-between">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-xl font-black text-[#a83a08]" aria-hidden="true">{student.initials}</div>
          <div className="min-w-0 flex-1 sm:flex-none"><p className="text-lg font-black leading-6">{student.name}</p><p className="mt-1 text-sm font-semibold">{student.cls}</p><p className="text-sm font-semibold">Adm. {student.adm}</p></div>
          <CodeArt className="h-20 w-20 shrink-0 rounded-lg bg-white p-2 text-slate-950 sm:h-28 sm:w-28" />
        </div>
        <div {...panelProps('lens', id)} className="min-w-0 p-5 md:p-7">
          {lenses.map((l) => (
            <div key={l.id} hidden={l.id !== id}>
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-lg font-black text-slate-950">{l.label} sees</p><Tag status={l.status} /></div>
              <dl className="mt-4">{l.rows.map(([k, v]) => <div key={k} className="border-t border-slate-200 py-3"><dt className="text-sm text-slate-600">{k}</dt><dd className="font-black leading-6 text-slate-950">{v}</dd></div>)}</dl>
              <p className="flex items-start gap-2 border-t border-slate-200 pt-3 text-sm leading-6 text-slate-700"><EyeOff size={16} className="mt-1 shrink-0" aria-hidden="true" /><span><b>Not shown:</b> {l.hidden}</span></p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5"><Tabs tabs={lenses} value={id} onChange={setId} label="Choose a department" idBase="lens" dark /></div>
      <p className="mt-3 text-sm leading-6 text-slate-300">Illustration with sample data. The department views are what is available now. The QR code on the card is a scoped implementation, and this pattern is not a working code.</p>
    </div>
  );
}
