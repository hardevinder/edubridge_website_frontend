import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bell, BusFront, CalendarCheck, Receipt } from 'lucide-react';
import { letters, nameOf, samples, start, tones } from '../brandapp/brand';

const feed = [[CalendarCheck, 'Attendance marked', 'Aarav is present today'], [BusFront, 'School bus approaching', 'Bus 7 is close to your stop'], [Receipt, 'Payment received', 'January instalment'], [Bell, 'New circular', 'Annual sports day schedule']];
// Type a name, pick a colour, and the phone wears them. The full studio is on the branded apps page.
export default function HomeBrandedApp() {
  const [b, set] = useState({ ...start, name: 'Your School' });
  return (
    <section className="apps-section relative overflow-hidden py-16 md:py-24" aria-labelledby="home-apps-title">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr]" style={tones(b)}>
        <div className="order-2 lg:order-1">
          <h2 id="home-apps-title" className="text-balance text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Institution-branded iOS &amp; Android apps.</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">Your name, logo and colours on the phones of parents, students, teachers and staff, connected to EduBridge ERP. Type your school’s name to see it.</p>
          <label className="mt-6 block max-w-md font-bold text-slate-950">Your institution’s name<input value={b.name} maxLength={44} autoComplete="off" onFocus={(e) => e.target.select()} onChange={(e) => set({ ...b, name: e.target.value })} className="mt-2 h-14 w-full rounded-2xl border border-slate-400 bg-white px-4 text-lg font-semibold" /></label>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="App colours">{samples.map(([n, p, x]) => <button key={n} type="button" aria-label={n} aria-pressed={b.p === p} onClick={() => set({ ...b, p, s: x })} className={`h-11 w-11 rounded-full ring-offset-2 ${b.p === p ? 'ring-[3px] ring-slate-950' : 'ring-1 ring-slate-300'}`} style={{ background: `linear-gradient(135deg, ${p} 50%, ${x} 50.5%)` }} />)}</div>
          <Link href="/branded-mobile-apps-for-schools-colleges" className="btn-primary mt-8">Preview your own school app <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="order-1 flex justify-center lg:order-2" data-nosnippet="">
          <div className="phone" role="group" aria-label="Sample parent app in your colours">
            <div className="phone-notch" />
            <div className="phone-head" style={{ background: 'var(--p)', borderRadius: '2.1rem 2.1rem 0 0', marginBottom: '.9rem' }}><span className="phone-logo shrink-0" style={{ background: 'var(--s)', color: 'var(--ons)', boxShadow: 'none' }}>{letters(b)}</span><span className="min-w-0"><b className="line-clamp-2 break-words leading-tight" style={{ color: 'var(--on)' }}>{nameOf(b)}</b><small style={{ color: 'var(--on)' }}>Parent app</small></span></div>
            <div className="phone-feed">{feed.map(([Icon, t, m], i) => <div key={t} className="phone-card" style={{ '--d': `${i * 0.9}s` }}><span style={{ background: 'var(--p)', color: 'var(--on)' }}><Icon size={15} aria-hidden="true" /></span><p><b>{t}</b><small>{m}</small></p></div>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
