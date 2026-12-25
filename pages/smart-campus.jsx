import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowRight, CalendarCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import { Head } from '../components/invigilation/ui';
import { Points, Tag } from '../components/smartcampus/ui';
import CardLens from '../components/smartcampus/CardLens';
import RemarkDemo from '../components/smartcampus/RemarkDemo';
import CanteenDemo from '../components/smartcampus/CanteenDemo';
import * as d from '../data/smartCampus';
import { openDemo, track } from '../utils/track';

const base = 'https://www.edubridgeerp.in';
const path = '/smart-campus';
const pageUrl = `${base}${path}`;
const title = 'Smart Campus Solution for Schools & Colleges | EduBridge';
const description = 'EduBridge Smart Campus connects Student 360°, department-wise access, digital teacher remarks and parent and staff apps in one ERP. Book a live demo.';
const ogImage = '/images/og-smart-campus.jpg';

// Structured data describes available features only; scoped items and answers are left out.
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Smart Campus', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Smart campus software', operatingSystem: 'Web, iOS, Android', image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge ERP', url: `${base}/` }, featureList: d.capabilities.filter((c) => c[2] === 'live').map((c) => c[1]) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['EduBridge Smart Campus', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: d.faqs.filter((f) => !f.scoped).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => { track('cta_click', { cta: `smart_campus_${where}_demo` }); openDemo(`smart_campus_${where}`, { product: 'EduBridge Smart Campus', enquirySource: `smart-campus:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';

export default function SmartCampusPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['smart campus solution', 'smart campus software for schools', 'smart campus management system', 'smart campus ERP India', 'student information access', 'digital teacher remarks']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="overflow-hidden bg-slate-950 text-white">
            <div className={`${wrap} grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">EduBridge Smart Campus</span></nav>
                <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-5xl lg:text-[3.6rem]">EduBridge Smart Campus</h1>
                <p className="mt-6 text-balance text-xl font-bold leading-8 text-orange-300 md:text-2xl">One student record. The right view for everyone who helps.</p>
                <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">Teachers, accounts, the library and parents work from the same EduBridge ERP, and each sees only what their role allows. Choose a department to see its view.</p>
                <div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Live Demo</button><a href="#explore" onClick={() => track('cta_click', { cta: 'smart_campus_hero_explore' })} className="btn-secondary-dark gap-2">Explore Smart Campus <ArrowDown size={17} aria-hidden="true" /></a></div>
              </div>
              <CardLens />
            </div>
          </section>

          <section id="explore" className={sec} aria-labelledby="explore-title">
            <div className={`${wrap} grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
              <div><Head id="explore-title">A connected campus, built on your ERP</Head>{d.definition.map((p) => <p key={p} className="mt-5 text-lg leading-8 text-slate-700">{p}</p>)}
                <div className="mt-8 space-y-3 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-700"><p><Tag status="live" className="mr-2" />Working in EduBridge today.</p><p><Tag status="scoped" className="mr-2" />{d.scopedLine}</p></div></div>
              <ul>{d.capabilities.map(([id, name, status, text]) => <li key={id} className="border-t border-slate-200 last:border-b"><a href={`#${id}`} className="group flex items-start justify-between gap-4 py-5"><span><span className="flex flex-wrap items-center gap-x-3 gap-y-1.5"><b className="text-lg leading-6 text-slate-950 group-hover:text-orange-800">{name}</b><Tag status={status} /></span><span className="mt-1.5 block leading-7 text-slate-700">{text}</span></span><ArrowDown size={18} className="mt-1 shrink-0 text-orange-700" aria-hidden="true" /></a></li>)}</ul>
            </div>
          </section>

          <section id="student-360" className={`${sec} bg-orange-50`} aria-labelledby="s360-title">
            <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
              <div><Head id="s360-title" sub="Before a parent meeting or an important decision, open one timeline instead of five registers.">Smart Student 360°</Head><p className="mt-6"><Tag status="live" /></p><p className="mt-6"><Link href="/student-360-view" className={link}>See Student 360° in detail</Link></p></div>
              <Points items={d.student360Points} className="[&>div]:border-orange-200 md:grid md:grid-cols-2 md:gap-x-10" />
            </div>
          </section>

          <section id="departments" className={sec} aria-labelledby="dep-title">
            <div className={wrap}>
              <Head id="dep-title" sub="Access follows the person’s role and, for teachers, the classes assigned to them.">Department-Wise Student Information Access</Head>
              <Reveal delay={0.05} className="mt-10"><div className="overflow-x-auto" tabIndex={0} role="region" aria-label="What each department can see"><table className="w-full min-w-[680px] text-left"><thead><tr className="border-b-2 border-slate-950 text-sm text-slate-700"><th scope="col" className="py-3 pr-6">Department</th><th scope="col" className="py-3 pr-6">Works with</th><th scope="col" className="py-3 pr-6">Not part of their view</th><th scope="col" className="py-3">Status</th></tr></thead><tbody>{d.departments.map(([who, sees, not, status]) => <tr key={who} className="border-b border-slate-200 align-top leading-6"><th scope="row" className="py-4 pr-6 font-black text-slate-950">{who}</th><td className="py-4 pr-6">{sees}</td><td className="py-4 pr-6 text-slate-600">{not}</td><td className="py-4"><Tag status={status} /></td></tr>)}</tbody></table></div></Reveal>
            </div>
          </section>

          <section id="remarks" className={`${sec} bg-slate-100`} aria-labelledby="rem-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-2 lg:gap-16`}>
              <div><Head id="rem-title" sub="A useful remark is specific, dated and easy to find months later. Teachers can write one on the web or in the staff app.">Digital Teacher Remarks</Head><p className="mt-6"><Tag status="live" /></p><Points items={d.remarkSteps} className="mt-6 [&>div]:border-slate-300" /></div>
              <Reveal className="min-w-0 lg:sticky lg:top-28"><RemarkDemo /></Reveal>
            </div>
          </section>

          <section id="apps" className={sec} aria-labelledby="apps-title">
            <div className={wrap}>
              <Head id="apps-title" sub="Smart Campus reaches people where they are: a parent at work, a teacher between periods.">Integrated Parent and Staff Mobile Applications</Head><p className="mt-6"><Tag status="live" /></p>
              <div className="mt-10 grid gap-12 md:grid-cols-2">{[['For parents', d.parentApp], ['For staff', d.staffApp]].map(([t, items]) => <div key={t}><h3 className="border-b-2 border-slate-950 pb-3 text-xl font-black text-slate-950">{t}</h3><ul>{items.map((x) => <li key={x} className="border-b border-slate-200 py-3 font-semibold leading-6 text-slate-800">{x}</li>)}</ul></div>)}</div>
              <p className="mt-8"><Link href="/branded-mobile-apps-for-schools-colleges" className={link}>See the branded mobile apps</Link></p>
            </div>
          </section>

          <section id="qr-identity" className={`${sec} bg-slate-950 text-white`} aria-labelledby="qr-title">
            <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
              <div><Head id="qr-title" dark sub="The student’s ID card becomes a quick way into the record, for people who are already allowed to see it.">Intelligent QR Student Identity</Head><p className="mt-6"><Tag status="scoped" /></p><p className="mt-3 leading-7 text-slate-200">{d.scopedLine} Printed <Link href="/modules/student-id-cards" className="font-bold text-orange-300 underline underline-offset-4 hover:text-orange-200">student ID cards</Link> are available now.</p></div>
              <Points items={d.qrPoints} dark className="md:grid md:grid-cols-2 md:gap-x-10" />
            </div>
          </section>

          <section id="canteen" className={`${sec} bg-orange-50`} aria-labelledby="can-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-2 lg:gap-16`}>
              <div><Head id="can-title" sub="Students buy lunch without carrying cash, and parents know what was bought.">Cashless Canteen Management</Head><p className="mt-6"><Tag status="scoped" /></p><p className="mt-3 leading-7 text-slate-700">{d.scopedLine}</p><Points items={d.canteenPoints} className="mt-6 [&>div]:border-orange-200" /></div>
              <Reveal className="min-w-0 lg:sticky lg:top-28"><CanteenDemo /></Reveal>
            </div>
          </section>

          <section id="scope" className={sec} aria-labelledby="scope-title">
            <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
              <Head id="scope-title" sub="QR identity and the canteen touch cards, devices and money. We settle these points with you, in writing, before work starts.">What we confirm with your institution</Head>
              <Points items={d.scopeItems} className="md:grid md:grid-cols-2 md:gap-x-10" />
            </div>
          </section>

          <section id="faq" className={`${sec} bg-slate-50`} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about Smart Campus</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div>
          </section>

          <section className="py-16 md:py-20" aria-labelledby="rel-title">
            <div className={wrap}><Head id="rel-title">More from the EduBridge ERP</Head><ul className="mt-8 grid gap-x-12 md:grid-cols-2">{d.related.map(([href, t, x]) => <li key={href} className="border-t border-slate-200"><Link href={href} className="group flex items-center justify-between gap-4 py-4"><span><b className="block text-slate-950 group-hover:text-orange-800">{t}</b><span className="leading-6 text-slate-600">{x}</span></span><ArrowRight size={18} className="shrink-0 text-orange-700" aria-hidden="true" /></Link></li>)}</ul></div>
          </section>

          <section className="bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}>
              <h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">See Smart Campus with your own roles in mind</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8">Tell us who works with your students. We will show you what each of them would see.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Book a Live Demo</button><a href="#explore" onClick={() => track('cta_click', { cta: 'smart_campus_final_explore' })} className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50">Explore Smart Campus</a></div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
