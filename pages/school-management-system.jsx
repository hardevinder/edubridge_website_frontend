import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarCheck, Check, Download, MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import CommandCenter from '../components/school-system/CommandCenter';
import SectionNav from '../components/school-system/SectionNav';
import { Heading } from '../components/school-system/ui';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import { trackBrochure } from '../components/brochure/brochureAnalytics';
import { schoolErpBrochure as brochure } from '../data/brochures';
import { aiGroups, alsoUseful, approvals, checks, commandViews, comparison, erpVsLms, examSteps, faqs, flows, guide, heroFacts, liveFeed, moduleGroups, rollout, sections, smartRules, videos, workspaces } from '../data/schoolSystem';
import { openDemo, track } from '../utils/track';
import s from '../styles/SchoolSystem.module.css';

// Separate chunks, server-rendered. Do not wrap these in <Suspense>: React then moves their HTML out of <main> into
// hidden blocks that need JavaScript, so crawlers and no-JS readers lose the content.
const Ecosystem = dynamic(() => import('../components/school-system/Ecosystem'));
const SchoolDay = dynamic(() => import('../components/school-system/SchoolDay'));
const Flows = dynamic(() => import('../components/school-system/Flows'));
const LessonDemo = dynamic(() => import('../components/school-system/AiStudio').then((m) => m.LessonDemo));
const AiByRole = dynamic(() => import('../components/school-system/AiStudio').then((m) => m.AiByRole));
const ModuleFinder = dynamic(() => import('../components/school-system/ModuleFinder'));
const ExamLifecycle = dynamic(() => import('../components/school-system/Lifecycles').then((m) => m.ExamLifecycle));
const AdmissionPipeline = dynamic(() => import('../components/school-system/Lifecycles').then((m) => m.AdmissionPipeline));
const FinanceDesk = dynamic(() => import('../components/school-system/FinanceDesk'));
const BusMap = dynamic(() => import('../components/school-system/BusMap'));
const Workspaces = dynamic(() => import('../components/school-system/Workspaces'));
const Videos = dynamic(() => import('../components/school-system/Videos'));

const base = 'https://www.edubridgeerp.in';
const path = '/school-management-system';
const pageUrl = `${base}${path}`;
const ogImage = '/images/school-system/og-school-management-system.jpg';
const title = 'AI-Powered School Management System in India | EduBridge';
const description = 'Manage admissions, attendance, fees, exams, LMS, HR, transport and parent communication with EduBridge’s AI-powered school management system.';

const org = { '@id': `${base}/#organization` };
const iso = (n) => `PT${Math.floor(n / 60)}M${n % 60}S`;
const schemas = [
  { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91-94178-73297', address: { '@type': 'PostalAddress', streetAddress: 'NEXT57 Coworking, Plot F88, Industrial Area Phase 7, Sector 73', addressLocality: 'SAS Nagar', addressRegion: 'Punjab', postalCode: '160055', addressCountry: 'IN' }, sameAs: ['https://www.youtube.com/@EduBridgeERP'] },
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${base}/#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, publisher: org, inLanguage: 'en-IN' },
  {
    '@type': 'SoftwareApplication', '@id': `${base}/#software`, name: 'EduBridge ERP + LMS', url: `${base}/`, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School Management System', operatingSystem: 'Web, Android, iOS', image: `${base}/og-image.png`, description, provider: org,
    areaServed: { '@type': 'Country', name: 'India' },
    offers: { '@type': 'Offer', price: '10000', priceCurrency: 'INR', description: 'Per month, up to 1,000 students, all modules and branded apps included' },
    featureList: moduleGroups.map((g) => g.name),
  },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'School Management System', item: pageUrl }] },
  ...videos.map((v) => ({ '@type': 'VideoObject', '@id': `${pageUrl}#video-${v.id}`, name: v.title, description: v.text, thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`], uploadDate: v.date, duration: iso(v.sec), embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, publisher: org })),
  { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => {
  track('cta_click', { cta: `school_system_${where}_demo` });
  openDemo(`school_system_${where}`, { product: 'School ERP', institutionGroup: 'SCHOOL', enquirySource: `school-management-system:${where}` });
};
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const pad = 'py-16 md:py-24';

export async function getStaticProps() {
  // Imported here so the full catalog stays out of the browser bundle.
  const { modules } = await import('../data/moduleCatalog');
  const { moduleSeo } = await import('../data/moduleSeo');
  const bySlug = Object.fromEntries(modules.map((m) => [m.slug, m]));
  const listed = moduleGroups.flatMap((g) => g.slugs);
  if (listed.length !== modules.length || listed.some((x) => !bySlug[x])) throw new Error('data/schoolSystem.js moduleGroups must list every module in data/moduleCatalog.js exactly once');
  return {
    props: {
      total: modules.length,
      groups: moduleGroups.map(({ slugs, ...g }) => ({ ...g, modules: slugs.map((x) => ({ title: bySlug[x].title, summary: bySlug[x].summary, href: moduleSeo[x]?.canonicalPath || `/modules/${x}` })) })),
    },
  };
}

export default function SchoolManagementSystem({ groups, total }) {
  return (
    <div className={`bg-white text-slate-700 ${s.page}`}>
      <SEOHead
        title={title} exactTitle description={description} path={path} image={ogImage}
        keywords={['school management system', 'AI-powered school management system', 'school management system in India', 'online school management system', 'school administration software', 'integrated school ERP and LMS', 'multi-branch school management system']}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }) }} />

      <Navbar />
      <main>
        <section className={s.hero} aria-labelledby="page-title">
          <div className={`${wrap} pt-8 md:pt-12`}>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">School Management System</span></nav>
            <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <h1 id="page-title" className="text-balance text-4xl font-black leading-[1.06] tracking-tight md:text-5xl lg:text-[3.6rem]">AI-Powered School Management System for Modern Schools</h1>
                <p className="mt-5 text-xl font-bold text-amber-300">One intelligent platform. Your entire school connected.</p>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200">EduBridge brings management, principals, teachers, students, parents, admissions, fees, examinations, transport and campus work onto one platform. Something entered once is there for everyone allowed to see it.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>
                  <a href="#modules" className="btn-secondary-dark">Explore All Features</a>
                  <BrochureDownloadButton location="school_system_hero" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-white underline decoration-amber-400 underline-offset-4"><Download size={17} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton>
                </div>
              </div>
              <dl className={s.facts}>{heroFacts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
            <div className="mt-12"><CommandCenter name="School command center" views={commandViews} approvals={approvals} feed={liveFeed} /></div>
          </div>
        </section>

        <SectionNav sections={sections} />

        <section id="what-is" className={pad} aria-labelledby="what-title">
          <div className={wrap}>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <Heading id="what-title" title="What is a school management system?" />
                <p className="mt-5 text-lg leading-8">A school management system is software that keeps a school’s students, staff, academics, fees and daily operations in one place. It replaces separate registers, spreadsheets and apps with shared records that each person opens according to their role.</p>
                <p className="mt-4 leading-8">It is also called a school ERP, a school information management system or school administration software. The idea is the same: one record, many users.</p>
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-[#0b1736] md:text-3xl">How does a school management system work?</h2>
                <ol className="mt-5 grid gap-5">
                  {[['One record is created', 'An admission creates the student. Hiring creates the employee.'], ['Each department adds its part', 'Teachers add attendance and marks. Accounts add receipts. Transport adds the bus and stop.'], ['Roles decide who sees what', 'A parent sees one child. A principal sees the school. A director sees every campus.'], ['Reports build themselves', 'Dashboards, report cards and dues lists read the entries staff have already made.']].map(([t, x], i) => (
                    <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-3"><span className="text-2xl font-black leading-7 text-[#cc4a10]">{i + 1}</span><p className="leading-7"><b className="text-[#0b1736]">{t}.</b> {x}</p></li>
                  ))}
                </ol>
              </div>
            </div>
            <div className={`mt-16 ${s.rise}`}>
              <h2 className="text-2xl font-black tracking-tight text-[#0b1736] md:text-3xl">What is the difference between a school ERP and an LMS?</h2>
              <p className="mt-3 max-w-3xl leading-8">An ERP runs the school. An LMS runs learning. Schools need both, and most of the extra typing comes from keeping them apart.</p>
              <div className="mt-6 overflow-x-auto" tabIndex={0} role="group" aria-label="School ERP and LMS compared">
                <table className={`${s.compare} ${s.comparePlain}`}><thead><tr><th scope="col"><span className="sr-only">Point</span></th><th scope="col">School ERP</th><th scope="col">LMS</th></tr></thead><tbody>{erpVsLms.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td data-label="School ERP">{b}</td><td data-label="LMS">{c}</td></tr>)}</tbody></table>
              </div>
            </div>
          </div>
        </section>

        <section id="connected" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="connected-title">
          <div className={wrap}>
            <Heading id="connected-title" title="Every department, connected to the others" sub="Choose a department to see its day, what it passes on and what it gets back." className="mb-10" />
            <Ecosystem />
            <div className="mt-20 border-t border-slate-300 pt-14">
              <h3 className="mb-6 text-2xl font-black tracking-tight text-[#0b1736] md:text-3xl">Follow one piece of work across the school</h3>
              <Flows flows={flows} />
            </div>
          </div>
        </section>

        <section id="school-day" className={pad} aria-labelledby="day-title">
          <div className={wrap}>
            <Heading id="day-title" title="Experience a day in an EduBridge-powered school" sub="An illustrative day, from the first bus to the principal’s last approval. Pick a time or let it run." className="mb-10" />
            <SchoolDay />
          </div>
        </section>

        <section id="ai" className={`bg-[#0b1736] ${pad}`} aria-labelledby="ai-title">
          <div className={wrap}>
            <Heading dark id="ai-title" title="Artificial intelligence built into everyday school operations" sub="The AI sits inside the screens staff already use. It prepares a draft, reads a scan or answers a question. An authorised teacher or administrator always makes the academic decision." className="mb-10" />
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
              <LessonDemo />
              <div className="min-w-0">
                <AiByRole groups={aiGroups} />
                <Link href="/ai-school-management-software" className="btn-primary mt-6">Explore AI Capabilities <ArrowRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="mt-14 border-t border-white/20 pt-8">
              <h3 className="text-xl font-black text-white">Smart, but not AI</h3>
              <p className="mt-2 max-w-3xl leading-7 text-slate-300">Some of the most useful automation follows clear rules that you can read and check. We do not call it artificial intelligence.</p>
              <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">{smartRules.map(([t, x, h]) => <li key={t}><Link href={h} className="font-bold text-white underline decoration-amber-400 underline-offset-4">{t}</Link><p className="mt-1 leading-6 text-slate-300">{x}</p></li>)}</ul>
            </div>
          </div>
        </section>

        <section id="modules" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="modules-title">
          <div className={wrap}>
            <Heading id="modules-title" title={`All ${total} modules, by department`} sub="Search for a task or browse a category. Every module opens its own page." className="mb-8" />
            <ModuleFinder groups={groups} />
            <Link href="/modules" className={`${s.link} mt-8`}>Explore all {total} modules in the directory <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>

        <section id="examinations" className={`bg-[#101f47] ${pad}`} aria-labelledby="exam-title">
          <div className={wrap}>
            <Heading dark id="exam-title" title="Complete examination management, in thirteen steps" sub="Each step uses what the step before it recorded. Move through a full examination." className="mb-10" />
            <ExamLifecycle steps={examSteps} />
          </div>
        </section>

        <section id="admissions" className={pad} aria-labelledby="admission-title">
          <div className={wrap}>
            <Heading id="admission-title" title="From website enquiry to student profile" sub="Follow one applicant. The record grows at each stage, and it becomes the student’s ERP profile on admission." className="mb-10" />
            <AdmissionPipeline />
            <div className="mt-12 grid gap-8 border-t border-slate-300 pt-8 md:grid-cols-3">
              {[['/admission-crm', 'Admissions CRM', 'Counsellor dashboards, follow-ups, QR registration, campaigns and admission analytics.'], ['/whatsapp-admission-marketing', 'WhatsApp admission marketing', 'Approved templates sent from your own WhatsApp Business account to families who have opted in.'], ['/ai-chatbot', 'AI website chatbot', 'Answers parents day and night and takes their details. Automatic transfer of chatbot leads to the CRM is in development.']].map(([h, t, x]) => (
                <p key={h} className="leading-7"><Link href={h} className={s.link}>{t}</Link><br />{x}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="fees" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="fees-title">
          <div className={wrap}>
            <Heading id="fees-title" title="Fees that add up at the end of the day" sub="Counter and online payments share one ledger. Collect a sample fee to see what changes." className="mb-10" />
            <FinanceDesk />
            <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">{['Class-wise structures, instalments and late fees', 'Individual and bulk concessions', 'HDFC SmartGateway and PayU online payments', 'Reminders by app, SMS, email and WhatsApp', 'Opening balances and cancelled-receipt control', 'Fee certificates and transport fees'].map((x) => <li key={x} className="flex gap-2 leading-7"><Check size={18} className="mt-1 shrink-0 text-[#cc4a10]" aria-hidden="true" />{x}</li>)}</ul>
            <Link href="/school-fee-management-software" className={`${s.link} mt-6`}>Fee management software <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>

        <section id="transport" className={`bg-[#0b1736] ${pad}`} aria-labelledby="bus-title">
          <div className={wrap}>
            <Heading dark id="bus-title" title="Know where every school bus is" sub="The driver’s phone shares its GPS during the trip. The office sees the fleet, and each family sees its own bus." className="mb-10" />
            <BusMap />
            <p className="mt-8 max-w-4xl leading-8 text-slate-200">Routes, stops, student allocation, driver records, fuel, repairs, document expiry and transport fees are managed in the same place. See <Link href="/school-college-transport-management-software" className="font-bold text-white underline decoration-amber-400 underline-offset-4">transport management software</Link>.</p>
          </div>
        </section>

        <section id="roles" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="roles-title">
          <div className={wrap}>
            <Heading id="roles-title" title="One platform. A dedicated workspace for every role." sub="Eighteen roles, eighteen different working days. Choose one to see its desktop screen and its phone." className="mb-8" />
            <Workspaces workspaces={workspaces} start="coordinator" />
          </div>
        </section>

        <section id="why" className={pad} aria-labelledby="why-title">
          <div className={wrap}>
            <Heading id="why-title" title="Why EduBridge ERP?" sub="What changes when a school moves from registers and separate software to one connected system." className="mb-8" />
            <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Traditional school management compared with EduBridge">
              <table className={s.compare}><thead><tr><th scope="col"><span className="sr-only">Area</span></th><th scope="col">Traditional school management</th><th scope="col">EduBridge AI-powered school management</th></tr></thead><tbody>{comparison.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td data-label="Traditional">{b}</td><td data-label="EduBridge">{c}</td></tr>)}</tbody></table>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={() => demo('compare')} className="btn-primary">Request a Live Demo</button>
              <a href="tel:+919417873297" className={s.link}><Phone size={16} aria-hidden="true" /> Talk to our ERP specialist: <span className="whitespace-nowrap">+91 94178 73297</span></a>
            </div>
          </div>
        </section>

        <section id="videos" className={`bg-[#071026] ${pad}`} aria-labelledby="videos-title">
          <div className={wrap}>
            <Heading dark id="videos-title" title="Watch EduBridge at work" sub="Recorded product demonstrations. Nothing loads from YouTube until you press play." className="mb-10" />
            <Videos videos={videos} />
          </div>
        </section>

        <section id="guide" className={pad} aria-labelledby="guide-title">
          <div className={wrap}>
            <Heading id="guide-title" title="A practical guide for school leaders" sub="Short answers to the questions schools ask before choosing a system." className="mb-10" />
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
              {guide.map((g) => (
                <article key={g.q}>
                  <h3 className="text-xl font-black leading-snug text-[#0b1736]">{g.q}</h3>
                  {g.a.map((p) => <p key={p} className="mt-3 leading-7">{p}</p>)}
                  <Link href={g.link[0]} className={`${s.link} mt-3`}>{g.link[1]} <ArrowRight size={15} aria-hidden="true" /></Link>
                </article>
              ))}
            </div>
            <div className={`mt-16 rounded-3xl bg-[#f4f6fb] p-6 md:p-10 ${s.rise}`}>
              <h3 className="text-2xl font-black tracking-tight text-[#0b1736] md:text-3xl">How can a school migrate from manual systems to an ERP?</h3>
              <p className="mt-3 max-w-3xl leading-8">Move in stages and keep the old records until the new ones have been checked. A new session or a new term is a good time to begin.</p>
              <ol className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">{rollout.map(([t, x], i) => <li key={t}><p className="font-black text-[#0b1736]"><span className="mr-2 text-[#cc4a10]">{i + 1}</span>{t}</p><p className="mt-1 leading-7">{x}</p></li>)}</ol>
              <h4 className="mt-10 text-lg font-black text-[#0b1736]">What to check before each department goes live</h4>
              <dl className="mt-3">{checks.map(([who, what, h, l]) => <div key={who} className="grid gap-x-6 gap-y-1 border-t border-slate-300 py-3 md:grid-cols-[9rem_1fr_auto]"><dt className="font-bold text-[#0b1736]">{who}</dt><dd className="leading-7">{what}</dd><dd><Link href={h} className={s.link}>{l}</Link></dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section id="brochure" className="border-t border-slate-200 bg-[#fff8e8] py-16" aria-labelledby="brochure-title">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
            <div className={s.fan}>
              {[4, 1, 10].map((n) => { const p = brochure.pages[n - 1]; return <Image key={n} src={p.image} alt={n === 1 ? brochure.coverAlt : `Brochure page ${n}: ${p.title}`} width={1000} height={1412} sizes="230px" loading="lazy" />; })}
            </div>
            <div>
              <Heading id="brochure-title" title="Take the School ERP brochure to your next meeting" sub={`${brochure.pages.length} pages on every department, with the full directory of ${total} modules. PDF, ${brochure.pdfSizeLabel}, no sign-up.`} />
              <div className="mt-7 flex flex-wrap gap-3">
                <BrochureDownloadButton location="school_system_brochure"><Download size={18} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton>
                <Link href={brochure.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: 'school_system_brochure' })} className="hx-btn-light gap-2"><BookOpen size={18} aria-hidden="true" /> Read it online</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={pad} aria-labelledby="faq-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <div className="lg:sticky lg:top-40 lg:self-start">
              <Heading id="faq-title" title="Questions about EduBridge" />
              <p className="mt-4 leading-7">Something else? <Link href="/contact" className={s.link}>Ask our team</Link>.</p>
            </div>
            <div className="grid content-start gap-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="home-faq group" open={i === 0}>
                  <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-[#cc4a10] transition group-open:rotate-90" aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <h3 className="mt-8 font-black text-[#0b1736]">Also useful</h3>
              <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">{alsoUseful.map(([h, l]) => <li key={h}><Link href={h} className={s.link}>{l}</Link></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bg-[#0b1736] py-16 text-white md:py-20" aria-labelledby="demo-title">
          <div className={`${wrap} grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]`}>
            <Heading dark id="demo-title" title="See your own school in EduBridge" sub="Tell us how your school works today. We will show you the same work in EduBridge, from the admission office to the last bus." />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <button type="button" onClick={() => demo('final')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>
              <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" className="btn-secondary-dark gap-2"><MessageCircle size={18} aria-hidden="true" /> Talk to Our ERP Specialist</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
