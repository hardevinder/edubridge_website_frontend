import { useEffect, useReducer, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import { CardStudio, KidPicker, startBrand } from '../components/healthpe/Card';
import { Dashboard, Hero, ParentPhone, Privacy, Profile, Workflow } from '../components/healthpe/Health';
import { Pitch, Reports, Roles, SportsCalendar, SportsDesk, Stages } from '../components/healthpe/Sports';
import { initial, reducer } from '../components/healthpe/store';
import { Truth } from '../components/tasks/ui';
import { beside, connections, faqs } from '../data/healthPe';
import { openDemo, track } from '../utils/track';
import s from '../styles/HealthPe.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/health-physical-education-software';
const pageUrl = `${base}${path}`;
const title = 'Student Health & Physical Education Software | EduBridge ERP';
const description = 'Manage student health records, verified health cards, school health check-ups, PE activities and sports participation with EduBridge ERP.';
const ogImage = '/images/og-health-pe.jpg';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge student health and physical education for our school.')}`;

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Student Health and Physical Education', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School health and physical education software', operatingSystem: 'Web, Android, iOS', description, publisher: { '@id': `${base}/#organization` }, featureList: ['Student health profile', 'Dated measurements and dental, vision, hearing and general screenings', 'Verification of health information sent by families', 'Health card PDF', 'Health record in the parent app', 'PE activities with class rosters and participation', 'Sports competitions with position, award and certificate reference'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Modules', `${base}/modules`], ['Health and Physical Education', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];

const demo = (where) => { track('cta_click', { cta: `hpe_${where}` }); openDemo(`hpe_${where}`, { enquirySource: `health-pe:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const Links = ({ items }) => <ul className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">{items.map(([href, t, x]) => <li key={href} className="border-t border-slate-300"><Link href={href} className="group flex h-full items-start justify-between gap-4 py-4"><span><b className="block text-lg text-slate-950 group-hover:underline">{t}</b><span className="leading-7 text-slate-700">{x}</span></span><ArrowRight size={18} aria-hidden="true" className="mt-1.5 shrink-0 text-[var(--main)]" /></Link></li>)}</ul>;

export default function HealthPePage() {
  const [st, act] = useReducer(reducer, null, initial);
  const [open, setOpen] = useState('meher'); const [card, setCard] = useState('harjot'); const [flow, setFlow] = useState('kabir'); const [child, setChild] = useState('arjun'); const [brand, setBrand] = useState(startBrand);
  const phone = (id, place, small) => <ParentPhone place={place} st={st} act={act} id={id} brand={brand} small={small} />;
  // On smaller laptops the WhatsApp button would sit on the demo controls, so it steps aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1439px)');
    const set = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); set(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main [data-nosnippet]').forEach((x) => io.observe(x)); narrow.addEventListener('change', set);
    return () => { io.disconnect(); narrow.removeEventListener('change', set); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['student health record management software', 'school health management software', 'physical education management software', 'sports management software for schools', 'student health card software', 'HPE management software for schools', 'school health check-up software India']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.page}>
          <Hero st={st} onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'hpe_explore' })} />

          <section id="dashboard" className={`${s.tint} ${sec}`} aria-labelledby="dash-title">
            <div className={wrap}><Head id="dash-title" sub="A working sample with a fictional school. No real student record is used, and nothing you enter is saved or sent.">School health <span className="whitespace-nowrap">check-ups</span>, class by class</Head><div className="mt-10"><Dashboard st={st} onOpen={setOpen} /></div></div>
          </section>

          <section id="profile" className={sec} aria-labelledby="prof-title">
            <div className={wrap}><Head id="prof-title" sub="Check-ups, observations and follow-ups in date order, open only to the people who care for the student.">One digital health record for each student</Head><div className="mt-10"><Profile st={st} act={act} id={open} setId={setOpen} /></div></div>
          </section>

          <section id="workflow" className={`${s.dark} ${sec}`} aria-labelledby="flow-title">
            <div className={wrap}><Head id="flow-title" dark sub="Take a sample student through all five steps and watch the counts change.">From <span className="whitespace-nowrap">check-up</span> to health card</Head><div className="mt-10"><Workflow st={st} act={act} id={flow} setId={(id) => { setFlow(id); setCard(id); }} onCard={setCard} onStep={(step) => track('hpe_demo_step', { step })} /></div></div>
          </section>

          <section id="health-card" className={`bg-[#dcebe4] ${sec}`} aria-labelledby="card-title">
            <div className={wrap}><Head id="card-title" sub="Add your school’s name, logo and colour, then print it or open it full screen.">The student health card, with your school’s name on it</Head><div className="mt-10"><CardStudio st={st} id={card} setId={setCard} brand={brand} setBrand={setBrand} onPrint={() => track('hpe_demo_print')} phone={phone(card, 'health card section', true)} /></div>
              <div className="mt-10"><button type="button" onClick={() => demo('card')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button></div></div>
          </section>

          <section id="sports" className={`${s.dark} ${sec}`} aria-labelledby="pe-title">
            <div className={wrap}>
              <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]"><Head id="pe-title" dark sub="Create an activity, take the roster and record who joined in. The register, the figures and the calendar move together.">Physical education and sports, without paper registers</Head>
                <div className="grid grid-cols-3 gap-3">{[['basketball', 'A basketball dropping towards an outdoor hoop'], ['shuttle', 'A shuttlecock on a badminton racket'], ['chess', 'Metal chess pieces on a board']].map(([f, alt]) => <img key={f} src={`/images/health-pe/${f}-500.webp`} alt={alt} width="500" height="360" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />)}</div></div>
              <div className="mt-10"><SportsDesk st={st} act={act} onCreate={(sport) => track('hpe_demo_activity', { sport })} /></div></div>
          </section>

          <section id="calendar" className={`${s.tint} ${sec}`} aria-labelledby="cal-title">
            <div className={wrap}><Head id="cal-title" sub="From a Tuesday PE period to the annual meet. Select an event for its roster and record.">A sports calendar the whole school can follow</Head><div className="mt-10"><SportsCalendar st={st} /></div></div>
          </section>

          <section id="stages" className={`bg-[#f3efe6] ${sec}`} aria-labelledby="stage-title">
            <div className={wrap}><Head id="stage-title" sub="The school decides what suits each age and ability. EduBridge keeps the record of what was offered and who took part.">Physical education that grows with the student</Head><div className="mt-10"><Stages /></div></div>
          </section>

          <section id="roles" className={sec} aria-labelledby="role-title">
            <div className={wrap}><Head id="role-title">Five people, five different screens</Head><div className="mt-8"><Roles st={st} act={act} onOpen={(id) => { setOpen(id); setFlow(id); }} phone={phone('anaya', 'roles section', true)} onPick={(role) => track('hpe_demo_role', { role })} /></div></div>
          </section>

          <section id="parents" className={`bg-[#e3eaf7] ${sec}`} aria-labelledby="par-title">
            <div className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_330px] lg:gap-20`}>
              <div><Head id="par-title" sub="After a check-up, parents get an alert and open the record in the app they already use for fees and attendance.">Parents see the <span className="whitespace-nowrap">check-up</span>, not just hear about it</Head>
                <div className="mt-8"><KidPicker kids={st.students} id={child} onPick={setChild} label="Whose parent?" /></div>
                <ul className="mt-9 max-w-2xl text-lg">{['Recent screenings and any follow-up advised', 'Allergies, emergency instructions and contact', 'A family update that the school then verifies', 'School circulars and notices in the same app'].map((t) => <li key={t} className="border-t border-slate-400 py-3">{t}</li>)}</ul>
                <div className="mt-7"><Truth>The PDF health card is downloaded by the school, not from the parent’s app. PE and sports participation are not shown in the parent app yet.</Truth></div>
                <Link href="/parent-app-for-schools" className="mt-5 inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4">Explore the parent app</Link></div>
              <div data-nosnippet="">{phone(child, 'parents section')}</div>
            </div>
          </section>

          <section id="development" className={sec} aria-labelledby="dev-title">
            <div className={wrap}><Head id="dev-title" sub="A mark sheet shows one side of a child. Taking part, helping a team, making something and feeling well matter too, and each student’s path is their own.">Student development is more than examination marks</Head><div className="mt-10"><Pitch /></div><p className="mt-6 max-w-3xl leading-7 text-slate-700">Each area has its own module. The Student 360° view brings together the parts that your role is allowed to open.</p></div>
          </section>

          <section id="reports" className={`${s.tint} ${sec}`} aria-labelledby="rep-title">
            <div className={wrap}><Head id="rep-title" sub="Totals only. No student is named, ranked or compared.">Reports that show where to help next</Head><div className="mt-6"><Reports st={st} /></div></div>
          </section>

          <section id="privacy" className={`bg-[#f3efe6] ${sec}`} aria-labelledby="priv-title">
            <div className={wrap}><Head id="priv-title" sub="Five people ask for the same record. Choose one to see what opens.">Health information stays with the right people</Head><div className="mt-8"><Privacy st={st} /></div></div>
          </section>

          <section id="erp" className={sec} aria-labelledby="erp-title">
            <div className={wrap}><Head id="erp-title">Connected to your school ERP</Head><h3 className="mt-10 text-xl font-black text-slate-950">Shares records with health and PE</h3><div className="mt-4"><Links items={connections} /></div><h3 className="mt-12 text-xl font-black text-slate-950">Works beside them, in the same platform</h3><div className="mt-4"><Links items={beside} /></div></div>
          </section>

          <section id="faq" className={`${s.tint} ${sec}`} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions schools ask</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], i) => <details key={q} className="home-faq group" open={i === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition group-open:rotate-45">+</span></summary><p>{a}</p></details>)}</div></div>
          </section>

          <BrochurePairCTA location="health_pe_page" className="bg-[var(--tint)] pb-16 md:pb-24" />

          <section className="bg-[var(--track)] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Marks, health and a good game of football, on one student record</h2><p className="mt-6 max-w-2xl text-lg leading-8">Show us your check-up register and your sports file. We will show you both inside EduBridge.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-slate-100"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href="#dashboard" onClick={() => track('cta_click', { cta: 'hpe_explore_final' })} className="inline-flex min-h-[52px] items-center rounded-full px-6 font-bold ring-1 ring-inset ring-white/70 hover:bg-white/10">Explore Interactive Experience</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 font-bold ring-1 ring-inset ring-white/70 hover:bg-white/10"><MessageCircle size={18} aria-hidden="true" /> WhatsApp Us</a><a href="tel:+919417873297" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline-offset-4 hover:underline"><Phone size={18} aria-hidden="true" /> +91 94178 73297</a></div></div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
