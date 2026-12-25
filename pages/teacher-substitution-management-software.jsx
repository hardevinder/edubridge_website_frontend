import { useEffect } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { CalendarCheck, Download, MessageCircle, MousePointerClick } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import LiteYouTube from '../components/LiteYouTube';
import { Head } from '../components/invigilation/ui';
import { Compare, Flow, Hero, Kinds, Load, Phones, Reasons, Reports, Roles, Simulator, Situations } from '../components/cover/Sections';
import { useCover } from '../components/cover/engine';
import { Truth } from '../components/tasks/ui';
import { faqs, path, related } from '../data/substitution';
import { openDemo, track } from '../utils/track';
import s from '../styles/Cover.module.css';

const site = 'https://www.edubridgeerp.in';
const pageUrl = `${site}${path}`;
const title = 'Teacher Substitution Management Software | EduBridge ERP';
const description = 'Teacher substitution software for schools and colleges: find free teachers from the timetable, compare subject and workload, assign cover and alert staff.';
const ogImage = '/images/og-teacher-substitution.jpg';
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${site}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${site}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Smart Substitution Management', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Teacher substitution management software', operatingSystem: 'Web, Android, iOS', description, publisher: { '@id': `${site}/#organization` }, featureList: ['Teacher unavailability for a full day or chosen periods', 'Affected lessons read from the timetable', 'Suggested substitutes with reasons and score', 'Limits for daily periods, covers and periods in a row', 'Clash check when cover is saved', 'App alerts to both teachers', 'Daily substitution report as PDF', 'Change history'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${site}/`], ['Timetable software', `${site}/school-timetable-software`], ['Teacher substitution', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];
const demo = (where) => { track('cta_click', { cta: `sub_${where}` }); openDemo(`sub_${where}`, { enquirySource: `teacher-substitution:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge teacher substitution for our institution.')}`;

export default function TeacherSubstitutionPage() {
  const [st, act, v] = useCover(); const p = { st, act, v };
  // Below 1600 px the WhatsApp button and the analyzer link would sit on the demo controls, so they step aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1599px)');
    const apply = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); apply(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main [data-nosnippet]').forEach((x) => io.observe(x)); narrow.addEventListener('change', apply);
    return () => { io.disconnect(); narrow.removeEventListener('change', apply); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['teacher substitution management software', 'school teacher substitution software', 'substitute teacher scheduling software', 'school teacher replacement management software', 'school substitution timetable software', 'teacher absence management software', 'teacher timetable adjustment software', 'faculty substitution management system', 'school timetable and substitution software', 'teacher workload management software']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.root}>
          <Hero {...p} onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'sub_simulator' })} />
          <section id="simulator" className={sec} aria-labelledby="si-title"><div className={wrap}><Head id="si-title" sub="Mark a teacher unavailable, choose a substitute, confirm. It takes three steps here and three in the ERP.">Arrange a substitute teacher now</Head><div className="mt-10"><Simulator {...p} /></div><div className="mt-8"><Truth>All teachers, classes and lessons here are sample data. The suggestions follow the same written scoring rules and limits as the ERP. In the ERP, changes stay on your screen until you save, and saving sends the alerts.</Truth></div></div></section>
          <section id="matching" className={`${s.paper} ${sec}`} aria-labelledby="re-title"><div className={wrap}><Head id="re-title" sub="A score is only useful when you can see where it came from. This is a written rule, not AI, and the final choice stays with you.">Why this teacher and not another</Head><div className="mt-10"><Reasons {...p} /></div></div></section>
          <section id="before-after" className={sec} aria-labelledby="ba-title"><div className={wrap}><Head id="ba-title">The same day, before and after cover</Head><div className="mt-9"><Compare {...p} /></div></div></section>
          <section id="leave" className={`${s.wall} ${sec}`} aria-labelledby="le-title"><div className={wrap}><Head id="le-title" dark sub="Leave, staff attendance, timetable and substitution are parts of one ERP. Some steps are done for you and some wait for a person.">From “not coming in” to “class covered”</Head><div className="mt-10"><Flow {...p} /></div><p className="mt-8 flex flex-wrap gap-x-7 gap-y-2 font-bold">{[['/school-hr-payroll-software', 'HR, leave and payroll'], ['/modules/employee-attendance', 'Teacher attendance'], ['/school-timetable-software', 'School timetable software']].map(([h, t]) => <Link key={h} href={h} className="inline-flex min-h-[44px] items-center underline underline-offset-4">{t}</Link>)}</p></div></section>
          <section id="workload" className={`${s.paper} ${sec}`} aria-labelledby="wl-title"><div className={wrap}><Head id="wl-title" sub="The most willing teacher should not end up with every free period taken.">Share the extra periods fairly</Head><div className="mt-9"><Load {...p} /></div></div></section>
          <section id="roles" className={sec} aria-labelledby="ro-title"><div className={wrap}><Head id="ro-title">What each person sees</Head><div className="mt-8"><Roles {...p} /></div><button type="button" onClick={() => demo('roles')} className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--main)] px-5 font-bold text-white hover:bg-[var(--ink)]"><CalendarCheck size={18} aria-hidden="true" /> See it with your timetable</button></div></section>
          <section id="mobile" className={`${s.paper} ${sec}`} aria-labelledby="mo-title"><div className={wrap}><Head id="mo-title">The new timetable is already in their pocket</Head><div className="mt-10"><Phones {...p} /></div></div></section>
          <section id="situations" className={`${s.wall} ${sec}`} aria-labelledby="ca-title"><div className={wrap}><Head id="ca-title" dark>Nine ordinary days</Head><div className="mt-9"><Situations {...p} /></div></div></section>
          <section id="schools-colleges" className={`${s.paper} ${sec}`} aria-labelledby="sc-title"><div className={wrap}><Head id="sc-title">Teacher substitution for schools and colleges</Head><div className="mt-8"><Kinds {...p} /></div></div></section>
          <section id="reports" className={sec} aria-labelledby="rp-title"><div className={wrap}><Head id="rp-title" sub="Seven sample reports from the day you have been arranging.">Substitution reports and history</Head><div className="mt-9"><Reports {...p} onUse={(action) => track('sub_demo', { action })} /></div></div></section>
          <section id="substitution-video" className={`${s.wall} ${sec}`} aria-labelledby="vi-title"><div className={`${wrap} grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_.65fr]`}><div className="aspect-video overflow-hidden rounded-2xl bg-black"><LiteYouTube id="jG-uM6xrF3s" title="EduBridge Smart Substitution Management demonstration" className="h-full w-full" /></div><div><Head id="vi-title" dark>Watch the real screen</Head><p className="mt-4 text-lg leading-8 text-white/90">A walkthrough of about a minute and a half: Smart Pick, the reasons, the alert to the teacher and the daily report.</p></div></div></section>
          <section id="related" className={sec} aria-labelledby="li-title"><div className={wrap}><Head id="li-title">What substitution connects to</Head><ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(([h, a, t]) => <li key={h} className="border-t border-slate-400"><Link href={h} className="block py-4 hover:underline"><b className="block text-lg text-slate-950">{a}</b><span className="text-slate-700">{t}</span></Link></li>)}</ul></div></section>
          <section id="faq" className={`${s.paper} ${sec}`} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about teacher substitution</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], n) => <details key={q} className="home-faq group" open={n === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 leading-7 text-slate-700">{a}</p></details>)}</div></div></section>
          <section className={`${s.wall} py-16 md:py-24`} aria-labelledby="cta-title"><div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Who covers tomorrow’s first period?</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">Bring your timetable to a demo. We will take one teacher out of it and fill the day with you.</p><div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[var(--mark)] px-6 font-bold text-slate-950 hover:bg-white"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href="#simulator" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-white px-6 font-bold text-slate-950 hover:bg-slate-100"><MousePointerClick size={18} aria-hidden="true" /> Try Interactive Substitution Demo</a><Link href="/school-erp-brochure" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl px-5 font-bold ring-1 ring-inset ring-white/60 hover:bg-white/10"><Download size={18} aria-hidden="true" /> Download ERP Brochure</Link><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline underline-offset-4"><MessageCircle size={18} aria-hidden="true" /> WhatsApp +91 9417873297</a></div></div></section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
