import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarCheck, FileText, Layers3, LayoutDashboard, School } from 'lucide-react';
import Reveal from '../home/Reveal';
import BrochureBook from './BrochureBook';
import BrochureDownloadButton from './BrochureDownloadButton';
import { trackBrochure, trackBrochureOnce } from './brochureAnalytics';
import { schoolErpBrochure as b } from '../../data/brochures';
import { openDemo } from '../../utils/track';

const highlights = [
  [Layers3, `${b.moduleCount} integrated modules`, `Grouped into ${b.functionalAreas} functional areas, from admissions to report cards.`],
  [FileText, `${b.pages.length}-page product brochure`, 'One chapter per department, with the complete module directory.'],
  [LayoutDashboard, 'Features and dashboards', `See the principal command center, fee ledger, timetable and ${b.roleDashboards} role dashboards.`],
  [School, 'Built for Indian schools', 'Web, iOS and Android, with apps that carry your school’s name and logo.'],
];

export default function HomeBrochureSection() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackBrochureOnce('brochure_section_view', { cta_location: 'home_brochure_section' });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="school-erp-brochure" className="relative overflow-hidden bg-[#0b1736] py-16 text-white md:py-24" aria-labelledby="home-brochure-title">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" style={{ background: 'radial-gradient(60% 60% at 18% 40%, rgba(37,72,150,.55), transparent 70%), radial-gradient(40% 40% at 90% 10%, rgba(245,158,11,.12), transparent 70%)' }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
        <Reveal y={30} className="mx-auto w-full max-w-[280px] sm:max-w-sm lg:max-w-none">
          <Link href={b.landingPath} aria-label="Open the interactive School ERP brochure" onClick={() => trackBrochure('brochure_cta_click', { cta_location: 'home_brochure_cover' })} className="block rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
            <BrochureBook badge={`${b.moduleCount} Modules`} />
          </Link>
        </Reveal>

        <Reveal>
          <span className="brand-kicker brand-kicker-dark">Explore EduBridge ERP</span>
          <h2 id="home-brochure-title" className="mt-4 text-3xl font-black leading-tight tracking-tight md:text-5xl">
            {b.moduleCount} Modules. <span className="text-amber-400">One Powerful School ERP.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-300">
            See how EduBridge ERP brings admissions, academics, attendance, fees, examinations, communication, transport and administration together on one connected platform. The free brochure walks through every department, page by page.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map(([Icon, title, desc]) => (
              <li key={title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400"><Icon size={20} aria-hidden="true" /></span>
                <span>
                  <b className="block text-sm">{title}</b>
                  <span className="mt-1 block text-sm leading-6 text-slate-400">{desc}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={b.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: 'home_brochure_section' })} className="btn-primary hx-btn-glow">
              <BookOpen size={18} aria-hidden="true" /> View Interactive Brochure
            </Link>
            <BrochureDownloadButton location="home_brochure_section" className="btn-secondary-dark gap-2" />
          </div>
          <button
            type="button"
            onClick={() => {
              trackBrochure('brochure_demo_cta_click', { cta_location: 'home_brochure_section' });
              openDemo('home_brochure_section');
            }}
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-300 underline-offset-4 hover:underline"
          >
            <CalendarCheck size={16} aria-hidden="true" /> Schedule a live demo <ArrowRight size={15} aria-hidden="true" />
          </button>
          <p className="mt-4 text-xs text-slate-400">PDF · {b.pages.length} pages · {b.pdfSizeLabel} · no sign-up needed</p>
        </Reveal>
      </div>
    </section>
  );
}
