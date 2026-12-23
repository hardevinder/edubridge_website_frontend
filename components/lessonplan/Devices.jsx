import { BookOpenCheck, Sparkles } from 'lucide-react';
import { Phone, SampleTag } from '../invigilation/ui';
import { lessons } from '../../data/lessonPlan';
import s from '../../styles/LessonPlan.module.css';

const x = lessons[2];

// Static mock-ups of the web form and the staff app.
export default function Devices() {
  return (
    <div className="relative min-w-0 pb-8 lg:pb-16 lg:pr-24">
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-xl">
        <div className="flex items-center gap-1.5 bg-slate-200 px-4 py-2.5" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-400" />)}</div>
        <div className="p-5"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-black text-slate-950">Lesson notebook</p><SampleTag /></div>
          <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">{[['Class', x.cls], ['Subject', x.subject], ['Term', 'Term 1']].map(([k, v]) => <div key={k}><dt className="text-slate-600">{k}</dt><dd className="font-bold text-slate-950">{v}</dd></div>)}</dl>
          <div className={`${s.sheet} mt-4 rounded-lg pb-8 pr-3 text-sm lg:pr-[11rem]`}><p className="font-black text-slate-950">{x.topic}</p>{x.goals.map((g) => <p key={g[0]}>{g[0]}</p>)}<p><b>Remedial plan:</b> factor pairs beside each question</p></div>
        </div>
      </div>
      <div className="relative -mt-10 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[250px]">
        <Phone label="Staff app, sample data">
          <p className="flex items-center gap-2 text-sm font-black text-slate-950"><BookOpenCheck size={16} className="text-orange-700" aria-hidden="true" /> My Lesson Plans</p>
          {[[x.topic, 'Published'], [lessons[3].topic, 'Hidden']].map(([t, st]) => <div key={t} className="mt-2.5 rounded-xl bg-white p-3 ring-1 ring-slate-200"><p className="text-sm font-bold leading-5 text-slate-950">{t}</p><p className="mt-1 text-xs text-slate-600">{x.cls}, {x.subject}</p><p className={`mt-1.5 text-xs font-bold ${st === 'Published' ? 'text-emerald-800' : 'text-slate-600'}`}>{st}</p></div>)}
          <p className="mt-3 flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#cc4a10] text-sm font-bold text-white"><Sparkles size={15} aria-hidden="true" /> Create with AI</p>
        </Phone>
      </div>
    </div>
  );
}
