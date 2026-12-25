import { useEffect } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Download, MessageCircle, MousePointerClick } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { Head } from '../components/invigilation/ui';
import { Register, Timetable } from '../components/lectures/Register';
import { Eligibility, Hero, Patterns, Phones, Places, Profile, Reports, Roles, Ticks, Whole, Workflow } from '../components/lectures/Sections';
import { useStore } from '../components/lectures/store';
import { Truth } from '../components/tasks/ui';
import { faqs, path, related } from '../data/lectureAttendance';
import { openDemo, track } from '../utils/track';
import s from '../styles/Lectures.module.css';

const site = 'https://www.edubridgeerp.in';
const pageUrl = `${site}${path}`;
const title = 'College Lecture Attendance Management Software | EduBridge';
const description = 'College lecture attendance software linked to the timetable: lecture-wise registers, subject-wise percentages, shortages, leave and on-duty, and HOD views.';
const ogImage = '/images/og-lecture-attendance.jpg';
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${site}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${site}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge college lecture attendance', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'College attendance management system', operatingSystem: 'Web', description, publisher: { '@id': `${site}/#organization` }, featureList: ['Registers opened from the college timetable', 'Present, absent, late, leave and on-duty status', 'Subject-wise and overall percentages', 'Shortage and lectures needed for each student', 'Leave and on-duty requests that update registers', 'Leadership figures by date, programme, department and campus'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${site}/`], ['College ERP', `${site}/college-erp`], ['Lecture attendance', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];
const demo = (where) => { track('cta_click', { cta: `cla_${where}` }); openDemo(`cla_${where}`, { enquirySource: `lecture-attendance:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge lecture attendance for our college.')}`;
const jump = () => document.getElementById('register').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
const more = 'mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--main)] px-5 font-bold text-white hover:bg-[var(--ink)]';

export default function LectureAttendancePage() {
  const [st, act, v] = useStore(); const p = { st, act, v };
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
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['college lecture attendance software', 'college attendance management system', 'lecture-wise attendance software', 'subject-wise attendance management software', 'student attendance software for colleges', 'college attendance tracking system', 'college timetable and attendance software', 'semester-wise attendance management system', 'college attendance shortage management', 'faculty lecture attendance software', 'nursing college attendance software', 'college attendance ERP software India']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.root}>
          <Hero {...p} onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'cla_explore' })} />
          <section id="register" className={`${s.desk} ${sec}`} aria-labelledby="rg-title"><div className={wrap}><Head id="rg-title" sub="Pick any lecture this week, change a few names and save. The dashboard above and every section below recalculate.">Mark a lecture yourself</Head><div className="mt-10"><Register {...p} onSave={() => track('cla_demo', { action: 'save' })} /></div><div className="mt-8"><Truth>This follows the ERP’s own register: five statuses, mark all present, and corrections by saving again. The ERP adds a lecture topic and a remark for each student. Photos and the filter by status are part of this demonstration.</Truth></div></div></section>
          <section id="timetable" className={sec} aria-labelledby="tt-title"><div className={wrap}><Head id="tt-title" sub="Teachers do not create registers. The college timetable already knows who teaches what, to whom and when.">The timetable opens the register</Head><div className="mt-10 rounded-3xl bg-[#e8f0ef] p-3 md:p-6"><Timetable {...p} jump={jump} /></div><p className="mt-6 max-w-3xl leading-7">Up to five teachers and papers can share a period, for electives or split laboratory batches. In an elective, only students with approved registration appear. Rooms are not allocated in the timetable module. <Link href="/college-timetable-software" className="font-bold text-[var(--main)] underline underline-offset-4">See the college timetable software</Link></p></div></section>
          <section id="subjects" className={`${s.desk} ${sec}`} aria-labelledby="su-title"><div className={wrap}><Head id="su-title" sub="One overall figure hides the subject that needs attention. The line on each bar is the requirement set by the institution.">Subject-wise attendance for every student</Head><div className="mt-10"><Profile {...p} /></div></div></section>
          <section id="shortage" className={`${s.hall} ${sec}`} aria-labelledby="el-title"><div className={wrap}><Head id="el-title" dark sub="Find it in November, when lectures are still left, instead of on the day the examination list closes.">See an attendance shortage while it can still be fixed</Head><div className="mt-10"><Eligibility {...p} /></div></div></section>
          <section id="dashboards" className={`${s.desk} ${sec}`} aria-labelledby="ro-title"><div className={wrap}><Head id="ro-title">Faculty, HOD and principal look at the same registers</Head><div className="mt-8"><Roles {...p} jump={jump} /></div><button type="button" onClick={() => demo('roles')} className={more}><CalendarCheck size={18} aria-hidden="true" /> See it with your departments</button></div></section>
          <section id="practicals" className={sec} aria-labelledby="pr-title"><div className={wrap}><Head id="pr-title" sub="A missed workshop and a missed lecture are different things, so they are counted apart.">Practicals, laboratories and clinical postings</Head><div className="mt-9"><Places {...p} /></div></div></section>
          <section id="student-360" className={`${s.desk} ${sec}`} aria-labelledby="wh-title"><div className={wrap}><Head id="wh-title">Attendance is one part of a student’s story</Head><div className="mt-10"><Whole {...p} /></div></div></section>
          <section id="insights" className={`${s.hall} ${sec}`} aria-labelledby="in-title"><div className={wrap}><Head id="in-title" dark sub="Percentages say how much. Patterns suggest why, and a person decides what to do.">Notice the pattern, then talk to the student</Head><div className="mt-10"><Patterns {...p} /></div></div></section>
          <section id="mobile" className={`${s.desk} ${sec}`} aria-labelledby="mo-title"><div className={wrap}><Head id="mo-title">Taken on a phone, before the class leaves</Head><div className="mt-10"><Phones {...p} /></div></div></section>
          <section id="reports" className={sec} aria-labelledby="re-title"><div className={wrap}><Head id="re-title" sub="Ten sample reports, built from the same registers you have been changing.">College attendance reports, from one day to one semester</Head><div className="mt-10"><Reports {...p} onUse={(action) => track('cla_demo', { action })} /></div></div></section>
          <section id="quality" className={`${s.desk} ${sec}`} aria-labelledby="qa-title"><div className={wrap}><Head id="qa-title">Records that support IQAC and NAAC work</Head><div className="mt-9 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div><h3 className="text-2xl font-black">For IQAC</h3><Ticks list={['Compare departments before a review meeting', 'Record the decision and follow the action to its date', 'Show how students with a shortage were supported']} /><Link href="/iqac-management-software" className={more}>IQAC management software <ArrowRight size={17} aria-hidden="true" /></Link></div>
            <div><h3 className="text-2xl font-black">For NAAC</h3><Ticks list={['Keep teaching and learning records by date and subject', 'Attach supporting documents to a criterion', 'Trace a statement back to a register']} /><Link href="/naac-record-keeping-software" className={more}>NAAC record-keeping software <ArrowRight size={17} aria-hidden="true" /></Link></div></div><div className="mt-10"><Truth>Attendance figures do not move into the IQAC or NAAC modules by themselves. Your team chooses what to cite and attaches it. EduBridge is not affiliated with NAAC.</Truth></div></div></section>
          <section id="workflow" className={`${s.hall} ${sec}`} aria-labelledby="wo-title"><div className={wrap}><Head id="wo-title" dark>From the timetable to the principal’s desk</Head><div className="mt-10"><Workflow {...p} /></div></div></section>
          <section id="related" className={sec} aria-labelledby="li-title"><div className={wrap}><Head id="li-title">What lecture attendance connects to</Head><ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(([h, a, t]) => <li key={h} className="border-t border-slate-400"><Link href={h} className="block py-4 hover:underline"><b className="block text-lg text-slate-950">{a}</b><span className="text-slate-700">{t}</span></Link></li>)}</ul></div></section>
          <section id="faq" className={`${s.desk} ${sec}`} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about college lecture attendance</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], n) => <details key={q} className="home-faq group" open={n === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 leading-7 text-slate-700">{a}</p></details>)}</div></div></section>
          <section className={`${s.hall} py-16 md:py-24`} aria-labelledby="cta-title"><div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Bring one week of your timetable.</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">We will set up a department with it, mark a few lectures together and show your HOD what they would see.</p><div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[var(--mark)] px-6 font-bold text-slate-950 hover:bg-white"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href="#register" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-white px-6 font-bold text-slate-950 hover:bg-slate-100"><MousePointerClick size={18} aria-hidden="true" /> Explore Interactive Demo</a><Link href="/college-erp-brochure" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl px-5 font-bold ring-1 ring-inset ring-white/60 hover:bg-white/10"><Download size={18} aria-hidden="true" /> Download College ERP Brochure</Link><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline underline-offset-4"><MessageCircle size={18} aria-hidden="true" /> WhatsApp +91 9417873297</a></div></div></section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
