import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { CalendarCheck, MessageCircle, Phone as Call, Play, Smartphone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import { nameOf, start, tones, useBrand } from '../components/brandapp/brand';
import Phone from '../components/brandapp/Phone';
import { Ai, Alerts, Branding, Ecosystem, Hero, Kinds, Launch, Management, Operations, Platforms, Published, Qr, RoleExplorer, Studio } from '../components/brandapp/Sections';
import { appPage as path, faqs, related } from '../data/brandedApp';
import { openDemo, track } from '../utils/track';
import s from '../styles/BrandedApp.module.css';

const base = 'https://www.edubridgeerp.in';
const pageUrl = `${base}${path}`;
const title = 'Branded Mobile Apps for Schools & Colleges | EduBridge ERP';
const description = 'Launch your institution-branded iOS and Android apps for parents, students, teachers and management, connected to EduBridge ERP.';
const ogImage = '/images/og-branded-apps.jpg';
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge institution-branded mobile apps', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School and college mobile app', operatingSystem: 'Android, iOS', description, publisher: { '@id': `${base}/#organization` }, featureList: ['Institution name, icon, logo and colours', 'Android and iOS apps', 'Separate menus for parents, students, teachers and staff', 'Attendance, diary, timetable and fees', 'Live bus map during GPS trips', 'Marks entry and substitutions for teachers', 'Approvals for principals', 'Notifications that open the related page'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Modules', `${base}/modules`], ['Branded Mobile Apps', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];
const demo = (where) => { track('cta_click', { cta: `bma_${where}` }); openDemo(`bma_${where}`, { enquirySource: `branded-apps:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const dark = 'bg-[#12161c] text-white';
const more = 'inline-flex min-h-[44px] items-center font-bold text-[var(--link)] underline underline-offset-4';
const day = [
  ['parent', 'ios', 'A parent app that answers before you call', 'Attendance, homework, the bus and the next fee are on the first page. The rest is one tap away: circulars, tests, leave, health, library and the report cards the school adds to Documents.', '/parent-app-for-schools', 'See the parent app in detail'],
  ['student', 'android', 'A student app for today, not for the whole term', 'What is next, what is due and a test to try. Assignments go in as files or photos, and results come back with the teacher’s feedback.', '/lms', 'See the LMS behind it'],
  ['teacher', 'ios', 'A teacher app that finishes the register first', 'Choose a class, mark who is absent and submit. The summary updates at once. Covers, diary, marks and exam duties sit in the same app.', '/modules/teacher-app', 'See the teacher app'],
];

export default function BrandedAppsPage() {
  const [b, set, reset] = useBrand(); const [role, setRole] = useState('principal'); const [os, setOs] = useState('ios');
  const own = b.name !== start.name && b.name.trim();
  const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent(`Hi, I would like to see a branded mobile app for ${own ? nameOf(b) : 'our institution'}.`)}`;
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
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['branded mobile apps for schools', 'custom school mobile app', 'white-label school app', 'school ERP mobile app', 'school mobile app development India', 'college mobile app', 'school app with own logo']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.page} style={tones({ ...b, dark: false })}>
          <Hero b={b} set={set} onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'bma_preview' })} />

          <section id="studio" className={`bg-[#e9edf2] ${sec}`} aria-labelledby="st-title">
            <div className={wrap}><Head id="st-title" sub="Enter a name, add your logo and choose two colours. Both phones follow as you type.">Dress the app in your own colours</Head><div className="mt-10"><Studio b={b} set={set} reset={reset} onDemo={() => demo('studio')} onUse={(action) => track('bma_studio', { action })} /></div></div>
          </section>

          <section id="branding" className={sec} aria-labelledby="br-title">
            <div className={wrap}><Head id="br-title" sub="Families look for their school on the phone, not for a software company. A white-label school app carries your identity from the store listing to the last screen.">Your institution, your brand</Head><div className="mt-12"><Branding b={b} /></div></div>
          </section>

          <section id="roles" className={`bg-[#f4f1ea] ${sec}`} aria-labelledby="ro-title">
            <div className={wrap}><Head id="ro-title" sub="Pick a person and use their phone. The buttons, tabs and search inside it work. All names and figures are fictional.">One app. Fourteen different working days.</Head><div className="mt-9"><RoleExplorer b={b} role={role} setRole={(r) => { setRole(r); track('bma_demo_role', { role: r }); }} os={os} setOs={setOs} /></div></div>
          </section>

          <section id="everyday" className={sec} aria-labelledby="da-title">
            <div className={wrap}><Head id="da-title">At home, in class and at the board</Head>
              <div className="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-8">{day.map(([r, o, h, t, href, l]) => <div key={r} className="flex flex-col items-center"><div data-nosnippet=""><Phone b={b} role={r} os={o} label={`Try the ${r} app`} /></div><div className="mt-7 max-w-[340px]"><h3 className="text-2xl font-black leading-tight text-slate-950">{h}</h3><p className="mt-3 leading-7">{t}</p><Link href={href} className={`mt-2 ${more}`}>{l}</Link></div></div>)}</div></div>
          </section>

          <section id="management" className={`${dark} ${sec}`} aria-labelledby="ma-title">
            <div className={wrap}><Head id="ma-title" dark sub="Principals and management see what needs an answer first, then the figures behind it.">Run the morning from your phone</Head><div className="mt-12"><Management b={b} /></div>
              <div className="mt-10 flex flex-wrap items-center gap-5"><button type="button" onClick={() => demo('management')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button><Link href="/roles/principal" className="font-bold underline underline-offset-4">The principal’s web dashboard</Link></div></div>
          </section>

          <section id="staff" className={`bg-[#e6ece8] ${sec}`} aria-labelledby="op-title">
            <div className={wrap}><Head id="op-title" sub="The driver, the fee counter and the gate each get a short menu for the job they do.">For the people who keep the campus running</Head><div className="mt-10"><Operations b={b} /></div></div>
          </section>

          <section id="notifications" className={`bg-[#f4f1ea] ${sec}`} aria-labelledby="no-title">
            <div className={wrap}><Head id="no-title" sub="Choose an event, then tap the alert on the phone.">Your name on every notification</Head><div className="mt-10"><Alerts b={b} os={os} /></div></div>
          </section>

          <section id="platforms" className={`${dark} ${sec}`} aria-labelledby="pl-title">
            <div className={wrap}><Head id="pl-title" dark sub="A school Android app and a school iOS app, each following the habits of its phone.">Android and iPhone, both yours</Head><div className="mt-8"><Platforms b={b} os={os} setOs={setOs} /></div></div>
          </section>

          <section id="published" className={sec} aria-labelledby="pu-title">
            <div className={wrap}><Head id="pu-title" sub="These institution-branded apps run on EduBridge and are listed on both stores.">Already on Google Play and the App Store</Head><div className="mt-12"><Published /></div></div>
          </section>

          <section id="connected" className={`bg-[#e9edf2] ${sec}`} aria-labelledby="ec-title">
            <div className={wrap}><Head id="ec-title" sub="Choose an everyday event and follow it from the ERP to a person’s phone.">The app and the ERP share one record</Head><div className="mt-9"><Ecosystem b={b} /></div></div>
          </section>

          <section id="school-college" className={sec} aria-labelledby="ki-title">
            <div className={wrap}><Head id="ki-title">Schools and colleges need different apps</Head><div className="mt-8"><Kinds b={b} /></div></div>
          </section>

          <section id="smart-campus" className={`bg-[#f4f1ea] ${sec}`} aria-labelledby="qr-title">
            <div className={wrap}><Head id="qr-title" sub="A walk-through with a fictional student. Change who is scanning and see what opens.">A student card that opens only what you may see</Head><div className="mt-9"><Qr b={b} /></div></div>
          </section>

          <section id="ai" className={`${dark} ${sec}`} aria-labelledby="ai-title">
            <div className={wrap}><Head id="ai-title" dark sub="Some AI work suits a phone. Some needs a large screen. Here is which is which.">AI in the pocket, and AI at the desk</Head><div className="mt-10"><Ai /></div></div>
          </section>

          <section id="launch" className={sec} aria-labelledby="la-title">
            <div className={wrap}><Head id="la-title">From your logo to your families’ phones</Head><div className="mt-10"><Launch /></div><button type="button" onClick={() => demo('launch')} className="btn-primary mt-9"><Smartphone size={18} aria-hidden="true" /> Request Your Branded App</button></div>
          </section>

          <section id="related" className={`bg-[#e9edf2] ${sec}`} aria-labelledby="re-title">
            <div className={wrap}><Head id="re-title">What the app connects to</Head><ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(([h, a, t]) => <li key={h} className="border-t border-slate-400"><Link href={h} className="block py-4 hover:underline"><b className="block text-lg text-slate-950">{a}</b><span>{t}</span></Link></li>)}</ul></div>
          </section>

          <section id="faq" className={sec} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about branded apps</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], i) => <details key={q} className="home-faq group" open={i === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition group-open:rotate-45">+</span></summary><p>{a}</p></details>)}</div></div>
          </section>

          <BrochurePairCTA location="branded_apps_page" className="pb-16 md:pb-24" />

          <section className={`${s.brand} py-16 md:py-24`} aria-labelledby="cta-title">
            <div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance break-words text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">{own ? `See ${nameOf(b)} on a real phone.` : 'See your institution on a real phone.'}</h2><p className="mt-6 max-w-2xl text-lg leading-8">Send us your name and logo. In the demo we open the app with your identity on it.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-slate-100"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button>{[['#studio', 'Preview Your Institution App', Smartphone], ['#roles', 'Experience Live Mobile Demo', Play], [whatsapp, 'WhatsApp Us', MessageCircle], ['tel:+919417873297', '+91 9417873297', Call]].map(([h, t, I]) => <a key={h} href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 font-bold ring-1 ring-inset ring-current hover:underline"><I size={18} aria-hidden="true" /> {t}</a>)}</div></div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
