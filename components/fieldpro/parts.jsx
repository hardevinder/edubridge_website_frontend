import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight, BarChart3, BellRing, CalendarCheck, CheckCircle2, ExternalLink, FileScan, LayoutDashboard, Map, MapPin, Mic, Play,
  QrCode, Receipt, ScanLine, Settings, ShieldCheck, Sparkles, Target, Users, UsersRound,
} from 'lucide-react';

export const ICONS = { LayoutDashboard, ScanLine, FileScan, Mic, Users, UsersRound, MapPin, CalendarCheck, QrCode, Receipt, Target, Sparkles, Settings, ShieldCheck, Map, BarChart3, BellRing };

export function youtubeId(url) {
  const m = String(url || '').match(/(?:v=|shorts\/|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : '';
}

// Phone frame around a real app screenshot. Plain <img> so CMS-uploaded images work without the optimizer.
export function Phone({ shot, className = '', priority = false }) {
  if (!shot) return null;
  return (
    <figure className={`overflow-hidden rounded-[2.2rem] border-[9px] border-slate-900 bg-slate-900 shadow-2xl shadow-slate-900/30 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} alt={shot.alt} width={shot.w || 540} height={shot.h || 1140} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" className="block h-auto w-full rounded-[1.6rem]" />
    </figure>
  );
}

// Vertical (9:16) click-to-play YouTube card. With no URL it shows a "coming soon" card, never a broken embed.
export function VideoCard({ video, label, fallbackShot, onDemo }) {
  const [play, setPlay] = useState(false);
  const [thumb, setThumb] = useState('oar2');
  const id = youtubeId(video?.url);
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl">
      <div className="relative mx-auto mt-5 aspect-[9/16] w-[78%] max-w-[300px] overflow-hidden rounded-[1.6rem] bg-slate-950">
        {id && play ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : id ? (
          <button type="button" onClick={() => setPlay(true)} aria-label={`Play video: ${video.title}`} className="group absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/${thumb}.jpg`} onError={() => setThumb('hqdefault')} alt={`${video.title} (video thumbnail)`} loading="lazy" decoding="async" width="405" height="720" className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100" />
            <span className="absolute inset-0 flex items-center justify-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#cc4a10] text-white shadow-2xl transition group-hover:scale-110"><Play size={28} className="ml-1" fill="currentColor" /></span></span>
          </button>
        ) : (
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {fallbackShot && <img src={fallbackShot.src} alt={fallbackShot.alt} loading="lazy" width={fallbackShot.w || 540} height={fallbackShot.h || 1140} className="h-full w-full object-cover object-top opacity-40" />}
            <span className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm font-bold text-white">Video coming soon</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-black uppercase tracking-[.18em] text-orange-700">{label}</p>
        <h3 className="mt-2 text-lg font-black text-slate-950">{video.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{video.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {id && <button type="button" onClick={() => setPlay(true)} className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-800"><Play size={15} /> Watch video</button>}
          {id && <a href={video.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-slate-500">YouTube <ExternalLink size={14} /></a>}
          <button type="button" onClick={onDemo} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-bold text-orange-700 hover:underline">Book a demo <ArrowRight size={14} /></button>
        </div>
      </div>
    </article>
  );
}

// Feature cards for one app. Always fully rendered (no tabs), so every feature is indexable.
export function FeatureGrid({ features, highlight, prefix }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {features.map((f) => {
        const Icon = ICONS[f.icon] || CheckCircle2;
        const big = f.key === highlight;
        return (
          <article key={f.key || f.title} id={f.key ? `${prefix}-${f.key}` : undefined} className={`rounded-3xl border p-6 ${big ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-white md:col-span-2 xl:row-span-2' : 'border-slate-200 bg-white'}`}>
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${big ? 'bg-orange-600 text-white' : 'bg-indigo-50 text-indigo-700'}`}><Icon size={20} /></span>
            <h3 className={`mt-4 font-black text-slate-950 ${big ? 'text-2xl' : 'text-lg'}`}>{f.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
            <ul className={`mt-4 gap-x-6 gap-y-2 text-sm text-slate-700 ${big ? 'grid sm:grid-cols-2' : 'space-y-2'}`}>
              {f.points.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />{p}</li>)}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

// Role switcher: a summary view per role. The full feature lists live in their own always-visible sections.
export function RoleSwitcher({ content, onDemo }) {
  const [role, setRole] = useState('executive');
  const roles = {
    executive: { label: 'Field Executive', anchor: '#field-executive', shots: content.screenshots.executive, features: content.executiveFeatures, benefits: ['Scan a whole register instead of typing it', 'Plan, visit, report and follow up from one app', 'Works offline in low-network areas', 'Own targets and performance always visible'], cta: 'Explore the Field Executive app' },
    manager: { label: 'Field Manager', anchor: '#field-manager', shots: content.screenshots.manager, features: content.managerFeatures, benefits: ['See who is in the field and where they checked in', 'Approve scans and expenses from the phone', 'Plan activities and set targets per executive', 'Alerts for overdue follow-ups and idle days'], cta: 'Explore the Field Manager app' },
  };
  const r = roles[role];
  return (
    <div>
      <div role="tablist" aria-label="Choose an app" className="mx-auto flex w-fit rounded-full border border-slate-200 bg-white p-1.5 shadow-lg">
        {Object.entries(roles).map(([k, v]) => (
          <button key={k} id={`role-tab-${k}`} role="tab" type="button" aria-selected={role === k} aria-controls="role-panel" onClick={() => setRole(k)} className={`rounded-full px-5 py-2.5 text-sm font-black transition sm:px-7 ${role === k ? 'bg-slate-950 text-white shadow' : 'text-slate-600 hover:text-slate-950'}`}>{v.label}</button>
        ))}
      </div>
      <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${role}`} className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div key={role} className="eb-msg-in flex justify-center gap-4">
          {r.shots.slice(0, 2).map((s, i) => <Phone key={s.src} shot={s} className={`w-[46%] max-w-[230px] ${i === 1 ? 'mt-10' : ''}`} />)}
        </div>
        <div key={`${role}-text`} className="eb-msg-in">
          <p className="text-xs font-black uppercase tracking-[.18em] text-orange-700">{r.label} app</p>
          <p className="mt-3 text-2xl font-black text-slate-950 md:text-3xl">{role === 'executive' ? 'Everything a field executive does, in one Android app.' : 'A command centre for the admission field manager.'}</p>
          <ul className="mt-5 space-y-2.5">{r.benefits.map((b) => <li key={b} className="flex gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />{b}</li>)}</ul>
          <div className="mt-5 flex flex-wrap gap-2">{r.features.slice(0, 8).map((f) => <span key={f.title} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">{f.title}</span>)}</div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={r.anchor} className="btn-primary">{r.cta} <ArrowRight size={18} /></Link>
            <button type="button" onClick={onDemo} className="hx-btn-light">Book a live demo</button>
          </div>
        </div>
      </div>
    </div>
  );
}
