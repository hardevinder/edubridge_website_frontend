import dynamic from 'next/dynamic';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, MessageSquare, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import HeroConsole from '../components/visitor/HeroConsole';
import { FeatureList, Head, StatusTag } from '../components/invigilation/ui';
import * as d from '../data/visitorManagement';
import { openDemo, track } from '../utils/track';

// Below-the-fold demos: rendered on the server for crawlers, their scripts split out of the main bundle.
const Dashboard = dynamic(() => import('../components/visitor/Dashboard'));
const Journey = dynamic(() => import('../components/visitor/Journey'));
const Registration = dynamic(() => import('../components/visitor/DeskDemos').then((m) => m.Registration));
const IdScan = dynamic(() => import('../components/visitor/DeskDemos').then((m) => m.IdScan));
const Categories = dynamic(() => import('../components/visitor/DeskDemos').then((m) => m.Categories));
const HostReply = dynamic(() => import('../components/visitor/FlowDemos').then((m) => m.HostReply));
const PassStates = dynamic(() => import('../components/visitor/FlowDemos').then((m) => m.PassStates));
const RoleTabs = dynamic(() => import('../components/visitor/FlowDemos').then((m) => m.RoleTabs));
const VisitHistory = dynamic(() => import('../components/visitor/FlowDemos').then((m) => m.VisitHistory));
const GatePass = dynamic(() => import('../components/visitor/FlowDemos').then((m) => m.GatePass));
const Analytics = dynamic(() => import('../components/visitor/FlowDemos').then((m) => m.Analytics));

const base = 'https://www.edubridgeerp.in';
const path = '/visitor-management';
const pageUrl = `${base}${path}`;
const title = 'Visitor Management System for Schools & Colleges | EduBridge ERP';
const description = 'Manage campus visitors with digital registration, AI-assisted ID scanning, host approvals, printable passes and meeting records in EduBridge ERP. Book a free demo.';
const ogImage = '/images/og-visitor-management.jpg';

const live = (...lists) => lists.flat().filter((f) => f[1] === 'live').map((f) => f[0]);
const schemas = [
  {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description,
    isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN',
  },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Visitor Management', url: pageUrl,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'Visitor management software', operatingSystem: 'Web, iOS, Android',
    image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' },
    isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge ERP', url: `${base}/` },
    featureList: live(d.registrationFeatures, d.scanFeatures, d.passFeatures, d.meetingFeatures, d.campusFeatures), // available features only
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [['Home', `${base}/`], ['School Management System', `${base}/school-management-system`], ['Visitor Management System', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => { track('cta_click', { cta: `visitor_${where}_demo` }); openDemo(`visitor_management_${where}`); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';
const twoCol = 'mt-10 md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:!border-t md:[&>li]:border-slate-200';

export default function VisitorManagementPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title} exactTitle description={description} path={path} image={ogImage}
        keywords={['visitor management system for schools and colleges', 'school visitor management software', 'college visitor management system', 'university visitor management software', 'digital visitor management system', 'visitor pass management software', 'school front office management software', 'paperless visitor registration', 'multi-campus visitor management software', 'visitor management software India']}
      />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="overflow-hidden bg-slate-950 text-white">
            <div className={`${wrap} grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <Link href="/school-management-system" className="hover:text-white">School Management System</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">Visitor Management</span></nav>
                <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-5xl lg:text-[3.6rem]">Smart Visitor Management System for Schools &amp; Colleges</h1>
                <p className="mt-6 text-xl font-bold leading-8 text-orange-300">From campus entry to exit, every visit digitally managed.</p>
                <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">Reception registers the visitor, the host answers from a phone, and the pass, meeting and check-out stay on one record. Try it: accept the request on the phone.</p>
                <div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Live Demo</button><a href="#how-it-works" className="btn-secondary-dark">Explore How It Works</a></div>
                <ul className="mt-9 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">{d.heroPoints.map((x) => <li key={x} className="flex items-center gap-2 font-semibold text-slate-200"><Check size={17} className="shrink-0 text-orange-400" aria-hidden="true" />{x}</li>)}</ul>
              </div>
              <HeroConsole />
            </div>
          </section>

          <section className={sec} aria-labelledby="what-title">
            <div className={`${wrap} grid gap-12 lg:grid-cols-[1.15fr_.85fr]`}>
              <Reveal><h2 id="what-title" className="text-balance text-3xl font-black tracking-tight text-slate-950 md:text-[2.75rem] md:leading-[1.1]">What is a visitor management system for schools and colleges?</h2>{d.definition.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{p}</p>)}
                <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-slate-200 pt-6"><p className="w-full font-bold text-slate-950">Labels on this page</p><p className="text-sm text-slate-700"><StatusTag status="live" className="mr-2" />Working in EduBridge today.</p><p className="text-sm text-slate-700"><StatusTag status="planned" className="mr-2" />Not released yet, no date promised.</p></div></Reveal>
              <Reveal delay={0.08}><dl className="rounded-3xl bg-orange-50 px-6 py-3 md:px-8">{d.quickFacts.map(([k, v]) => <div key={k} className="border-b border-orange-200 py-4 last:border-0"><dt className="font-black text-slate-950">{k}</dt><dd className="mt-1 leading-7 text-slate-700">{v}</dd></div>)}</dl></Reveal>
            </div>
          </section>

          <section id="dashboard" className={`${sec} bg-slate-100`} aria-labelledby="dash-title">
            <div className={wrap}><Head id="dash-title" sub="Who is inside, who is still waiting and who should have left by now. Switch campus to see the numbers change.">Know who is on campus right now</Head><Reveal delay={0.05} className="mt-10"><Dashboard /></Reveal><FeatureList items={d.dashboardStatus} className={twoCol} /></div>
          </section>

          <section id="how-it-works" className={`${sec} bg-slate-950`} aria-labelledby="flow-title">
            <div className={wrap}><Head id="flow-title" dark sub="Follow one visit through eleven steps. Watch the pass fill in as reception, the host and the gate each do their part.">How a visit works, from arrival to record</Head><div className="mt-12"><Journey /></div></div>
          </section>

          <section id="registration" className={sec} aria-labelledby="reg-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-2`}>
              <Reveal className="min-w-0 lg:sticky lg:top-28"><Registration /></Reveal>
              <div><Head id="reg-title" sub="Name, reason and host are enough to begin. Ask for more only when your policy needs it.">Paperless visitor registration at the front desk</Head><FeatureList items={d.registrationFeatures} className="mt-8" /></div>
            </div>
          </section>

          <section id="id-scanning" className={`${sec} border-y border-orange-100 bg-orange-50`} aria-labelledby="scan-title">
            <div className={wrap}>
              <Head id="scan-title" sub="Photograph the document, and AI fills in the form. A person always checks it before the visit is saved.">AI-assisted ID scanning, checked by your staff</Head>
              <div className="mt-12 grid gap-14 lg:grid-cols-[1.15fr_.85fr]"><IdScan /><FeatureList items={d.scanFeatures} className="self-center" /></div>
              <p className="mt-8 max-w-3xl leading-7 text-slate-700">The AI only reads text from the photo. It does not confirm that a document is genuine, and we do not guarantee results for any particular type of ID.</p>
            </div>
          </section>

          <section id="host-approval" className={`${sec} bg-slate-100`} aria-labelledby="host-title">
            <div className={wrap}>
              <Head id="host-title" sub="Reception does not have to ring the staff room. The host answers once, and everyone works from that answer.">Host approval without the phone calls</Head>
              <Reveal delay={0.05} className="mt-10"><HostReply /></Reveal>
              <h3 className="mt-12 text-xl font-black text-slate-950">How the host is told</h3><FeatureList items={d.channels} className={twoCol.replace('mt-10', 'mt-4')} />
              <p className="mt-6 max-w-3xl leading-7 text-slate-700">Push notifications reach hosts who are signed in to the staff app. EduBridge uses WhatsApp and SMS elsewhere in the ERP, but not for visitor requests yet.</p>
            </div>
          </section>

          <section id="visitor-pass" className={sec} aria-labelledby="pass-title">
            <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]`}>
              <div><Head id="pass-title" sub="A pass with your name and logo looks professional, and it tells staff who the visitor came to meet.">Visitor pass management, from print to QR</Head><FeatureList items={d.passFeatures} className="mt-8" /></div>
              <Reveal className="rounded-[2.5rem] bg-[linear-gradient(160deg,#ffedd5,#fed7aa)] px-5 py-12"><PassStates /></Reveal>
            </div>
          </section>

          <section id="roles" className={`${sec} border-t border-slate-200`} aria-labelledby="roles-title">
            <div className={wrap}><Head id="roles-title" sub="Each person sees the part of the visit they are responsible for.">A screen for everyone involved</Head><div className="mt-10"><RoleTabs /></div></div>
          </section>

          <section id="meetings" className={`${sec} bg-slate-100`} aria-labelledby="meet-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[.85fr_1.15fr]`}>
              <div><Head id="meet-title" sub="When a parent asks about a meeting last month, search for it. The times are already there.">Meeting records you can find later</Head><FeatureList items={d.meetingFeatures} className="mt-8" /></div>
              <Reveal className="min-w-0"><VisitHistory /></Reveal>
            </div>
          </section>

          <section id="visitors" className={sec} aria-labelledby="cat-title">
            <div className={wrap}><Head id="cat-title" sub="Choose a type of visitor to see how the pass changes. Purpose is free text, so you are not limited to this list.">One desk for every kind of guest</Head><div className="mt-10"><Categories /></div></div>
          </section>

          <section id="admissions" className={`${sec} border-t border-orange-100 bg-orange-50`} aria-labelledby="crm-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-2`}>
              <div><Head id="crm-title" sub="For a family choosing a school or college, reception is the first impression. Their visit should lead to a follow-up.">When a visitor is a future admission</Head>
                <p className="mt-6 text-lg leading-8 text-slate-700">Reception checks the family in and adds their enquiry to the <Link href="/admission-crm" className={link}>EduBridge Admission CRM</Link>. A counsellor then takes over: notes, next call, entrance test and admission.</p>
                <ol className="mt-8 grid gap-4 sm:grid-cols-4">{['Campus visit', 'Enquiry added', 'Counsellor follows up', 'Admission'].map((x, i) => <li key={x} className="border-t-4 border-[#cc4a10] pt-3 font-black leading-6 text-slate-950"><span className="block text-sm font-bold text-orange-800">Step {i + 1}</span>{x}</li>)}</ol></div>
              <FeatureList items={d.crmFeatures} />
            </div>
          </section>

          <section id="gate-pass" className={`${sec} bg-slate-950 text-white`} aria-labelledby="gate-title">
            <div className={wrap}>
              <Head id="gate-title" dark sub="A visitor pass covers someone coming in. A gate pass covers a student or staff member going out during the day. Both sit in the same front office.">Visitor passes and gate passes, side by side</Head>
              <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.2fr_.8fr]">
                <div className="min-w-0">
                  <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Visitor pass and gate pass compared"><table className="w-full min-w-[520px] text-left"><thead><tr className="text-sm"><td /><th scope="col" className="pb-3 pr-4 text-orange-300">Visitor pass</th><th scope="col" className="pb-3 text-orange-300">Gate pass</th></tr></thead><tbody>{d.passCompare.map(([k, a, b]) => <tr key={k} className="border-t border-white/20 align-top"><th scope="row" className="py-3.5 pr-4 font-bold">{k}</th><td className="py-3.5 pr-4 leading-6 text-slate-200">{a}</td><td className="py-3.5 leading-6 text-slate-200">{b}</td></tr>)}</tbody></table></div>
                  <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">{d.gateFeatures.map(([t, st]) => <li key={t} className="flex items-start justify-between gap-3 border-t border-white/20 py-3 font-semibold leading-6">{t}<StatusTag status={st} className="mt-0.5 self-start" /></li>)}</ul>
                  <p className="mt-6"><Link href="/modules/gate-pass" className="font-bold text-orange-300 underline underline-offset-4 hover:text-orange-200">See Gate Pass Management</Link></p>
                </div>
                <GatePass />
              </div>
            </div>
          </section>

          <section id="reports" className={sec} aria-labelledby="rep-title">
            <div className={wrap}><Head id="rep-title" sub="Search and status filters work today. This is where we want to take visitor analytics next.">Visitor reports for management</Head><Reveal delay={0.05} className="mt-10"><Analytics /></Reveal><FeatureList items={d.reportFeatures} className={twoCol} /></div>
          </section>

          <section id="multi-campus" className={`${sec} bg-slate-100`} aria-labelledby="campus-title">
            <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
              <div><Head id="campus-title" sub="For school groups, universities, group institutions and administrative offices with more than one gate.">Multi-campus visitor management</Head><FeatureList items={d.campusFeatures} className="mt-8" /><p className="mt-6 leading-7 text-slate-700">Running several colleges? See <Link href="/group-of-colleges-management-software" className={link}>group of colleges management software</Link>.</p></div>
              <div><h2 className="text-balance text-3xl font-black tracking-tight text-slate-950 md:text-[2.75rem] md:leading-[1.1]">Privacy and accountability</h2><p className="mt-4 text-lg leading-8 text-slate-600">Visitor data is personal data. Collect what you need, limit who sees it and remove it when it is no longer needed.</p><FeatureList items={d.securityFeatures} className="mt-8" /></div>
            </div>
          </section>

          <section id="compare" className={sec} aria-labelledby="compare-title">
            <div className={wrap}>
              <Head id="compare-title">Visitor register or EduBridge?</Head>
              <div className="mt-10 hidden grid-cols-[.7fr_1fr_1.2fr] gap-8 px-6 pb-3 font-bold md:grid" aria-hidden="true"><span /><span className="text-slate-600">Paper register</span><span className="text-orange-800">EduBridge Visitor Management</span></div>
              <dl className="mt-8 md:mt-0">{d.comparison.map(([k, a, b]) => <div key={k} className="grid gap-2 border-t border-slate-200 py-4 md:grid-cols-[.7fr_1fr_1.2fr] md:gap-8 md:px-6"><dt className="font-black text-slate-950">{k}</dt><dd className="flex items-start gap-2 leading-7 text-slate-600"><X size={17} className="mt-1.5 shrink-0" aria-hidden="true" /><span><span className="sr-only">Paper register: </span>{a}</span></dd><dd className="flex items-start gap-2 font-semibold leading-7 text-slate-950"><Check size={17} className="mt-1.5 shrink-0 text-orange-700" aria-hidden="true" /><span><span className="sr-only">EduBridge: </span>{b}</span></dd></div>)}</dl>
            </div>
          </section>

          <section className="border-t border-slate-200 py-16 md:py-20" aria-labelledby="rel-title">
            <div className={wrap}><Head id="rel-title">Connected to the rest of EduBridge</Head><ul className="mt-8 grid gap-x-12 md:grid-cols-2">{d.related.map(([href, t, x]) => <li key={href} className="border-t border-slate-200"><Link href={href} className="group flex items-center justify-between gap-4 py-4"><span><b className="block text-slate-950 group-hover:text-orange-800">{t}</b><span className="leading-6 text-slate-600">{x}</span></span><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-hover:translate-x-1" aria-hidden="true" /></Link></li>)}</ul></div>
          </section>

          <section id="faq" className={`${sec} bg-slate-50`} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about visitor management</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div>
          </section>

          <section className="bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}>
              <h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Every Visitor Accounted For. Every Campus Better Managed.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8">Replace handwritten registers with a connected, digital visitor management experience built specifically for educational institutions.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Request a Free Demo</button><Link href="/contact" onClick={() => track('cta_click', { cta: 'visitor_final_contact' })} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50"><MessageSquare size={18} aria-hidden="true" /> Talk to Our Team</Link><Link href="/features" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline underline-offset-4">Explore EduBridge ERP <ArrowRight size={17} aria-hidden="true" /></Link></div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
