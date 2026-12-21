import Link from 'next/link';
import LiteYouTube from './LiteYouTube';
import TransportVideo from './TransportVideo';
import SubstitutionVideo from './SubstitutionVideo';
import { ArrowRight, BrainCircuit, CheckCircle2, GraduationCap, Layers3, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import FinalCTA from './FinalCTA';
import BrochureCTA, { BrochurePairCTA } from './brochure/BrochureCTA';
import { collegeErpBrochure } from '../data/brochures';
import SEOHead from './SEOHead';
import { seoLandingPages } from '../data/seoLandingPages';

const base = 'https://www.edubridgeerp.in';

const videoMeta = {
  'Mrq-GG5RZnQ': {
    title: 'Digital Marks Entry, Report Cards & Performance Analytics',
    description: 'Follow the examination workflow from subject-wise marks entry to PDF report cards and comparisons across assessments such as PT-1 and Half-Yearly. See how student progress, class trends and teacher assessment completion help staff review academic outcomes.',
    chapters: [
      { seconds: 0, time: '0:00', label: 'Digital marks entry and subject-wise records' },
      { seconds: 41, time: '0:41', label: 'Generate, compare and distribute PDF report cards' },
      { seconds: 71, time: '1:11', label: 'Compare student progress across examinations' },
    ],
    links: [
      { href: '/school-exam-marks-entry-software', label: 'Explore digital marks entry' },
      { href: '/school-report-card-software', label: 'Explore report card software' },
      { href: '/exam-result-analysis-software', label: 'Explore exam result analysis' },
    ],
  },
  ObbbYkWbT5U: {
    title: 'Connected Examination Management Workflow',
    description: 'See how EduBridge brings examination schedules, assessments, marks entry and performance analytics into one platform. This overview demonstrates AI-assisted seating plans with mobile seat assignments, invigilator tools for attendance and student verification, evaluation progress tracking, and customized, branded report cards.',
    chapters: [
      { seconds: 0, time: '0:00', label: 'Examination planning and assessment schedules' },
      { seconds: 13, time: '0:13', label: 'Student and class performance insights' },
      { seconds: 22, time: '0:22', label: 'Smart seating plans and mobile seat assignments' },
      { seconds: 34, time: '0:34', label: 'Invigilator tools and evaluation progress' },
      { seconds: 48, time: '0:48', label: 'Customized, branded report cards' },
    ],
    links: [
      { href: '/exam-seating-plan-software', label: 'Explore exam seating plan software' },
      { href: '/school-report-card-software', label: 'Explore report-card workflows' },
    ],
  },
  jX8am6fMDHk: {
    title: 'AI-Assisted Assessment & Answer Evaluation',
    description: 'Create tests, scan handwritten answer sheets, review AI-assisted evaluation and publish detailed student results.',
  },
  JGlX1PpvmOI: {
    title: 'AI-Powered Exam Seating & Invigilator Allocation',
    description: 'Build smart examination seating plans with room, student and invigilator workflows.',
  },
  '3VY6eYMfHro': {
    title: 'AI-Powered Entrance & Admission Assessments',
    description: 'Create class and subject-based school entrance assessments with AI-assisted question generation.',
  },
};

export default function SearchLandingPage({ data, children }) {
  const pageUrl = `${base}${data.path}`;
  const faqs = data.faqs || [];
  const linkedPages = Object.values(seoLandingPages)
    .filter((item) => item.path !== data.path)
    .sort((a, b) => Number(b.path.includes('transport')) - Number(a.path.includes('transport')))
    .slice(0, 5);

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: data.title,
    description: data.description,
    isPartOf: { '@id': `${base}/#website` },
    about: { '@id': data.transportSections ? `${pageUrl}#software` : `${base}/#software` },
    inLanguage: 'en-IN',
    ...(data.transportSections ? {
      mainEntity: { '@id': `${pageUrl}#software` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    } : {}),
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': data.transportSections ? `${pageUrl}#software` : `${base}/#software`,
    name: data.transportSections ? 'EduBridge School & College Transport Management Software' : 'EduBridge ERP + LMS',
    url: data.transportSections ? pageUrl : `${base}/`,
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: data.transportSections ? 'School, College and University Transport Management' : 'School and College ERP + LMS',
    operatingSystem: 'Web, Android, iOS',
    description: data.description,
    provider: {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: 'EduBridge ERP',
      url: `${base}/`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'SAS Nagar',
        addressRegion: 'Punjab',
        addressCountry: 'IN',
      },
    },
    areaServed: { '@type': 'Country', name: 'India' },
    featureList: data.highlights,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: data.transportSections ? 'School & college transport software' : data.eyebrow, item: pageUrl },
    ],
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={data.title} description={data.description} path={data.path} keywords={data.keywords} exactTitle={data.exactTitle} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />
      <main>
        {children || <>
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#f97316_0,transparent_30%),radial-gradient(circle_at_85%_10%,#0ea5e9_0,transparent_27%)]" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span><span className="text-orange-300">{data.eyebrow}</span>
            </div>
            {data.topLink && (
              <Link href={data.topLink.href} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-black text-white hover:bg-orange-600">
                {data.topLink.label} <ArrowRight size={18} />
              </Link>
            )}
            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/10 px-4 py-2 text-xs font-black uppercase tracking-[.15em] text-orange-300">
                  <Sparkles size={14} /> {data.eyebrow}
                </div>
                <h1 className="mt-6 max-w-5xl text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">{data.h1}</h1>
                <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{data.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-black text-white hover:bg-orange-600">Request a Live Demo <ArrowRight size={18} /></Link>
                  {data.transportSections && <a href="#transport-video" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-black text-white hover:bg-white/5">Watch Transport Video</a>}
                  <Link href={data.transportSections ? "/school-management-software" : data.path === "/ai-school-management-software" ? "/modules/ai-assistant" : "/ai-school-management-software"} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-black text-white hover:bg-white/5">{data.transportSections ? "Explore School ERP" : "Explore AI Workflows"}</Link>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/[.055] p-7 shadow-2xl backdrop-blur md:p-8">
                <div className="flex items-center gap-3 text-orange-300"><MapPin size={20} /><span className="text-xs font-black uppercase tracking-[.16em]">Built in Punjab · Serving India</span></div>
                <h2 className="mt-5 text-2xl font-black">Who this page is for</h2>
                <p className="mt-3 leading-7 text-slate-300">{data.audience}</p>
                <div className="mt-7 space-y-4">
                  {data.highlights.slice(0, 4).map((item) => (
                    <div key={item} className="flex gap-3 text-sm leading-6 text-slate-200"><CheckCircle2 className="mt-1 shrink-0 text-orange-400" size={17} /><span>{item}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {data.substitutionVideo && <SubstitutionVideo />}

        <section className="border-b border-slate-100 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                [BrainCircuit, 'Practical AI', 'AI assistance is connected to real academic and management workflows.'],
                [GraduationCap, 'ERP + LMS', 'Academic, assessment and operational data stays connected.'],
                [ShieldCheck, 'Human review', 'Teachers and authorized users stay in control of important outcomes.'],
                [Layers3, 'Full platform', 'Fees, exams, HR, transport and campus operations continue beyond AI.'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={20} /></span>
                  <h2 className="mt-5 font-black text-slate-950">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">What EduBridge covers</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{data.coverageHeading || (data.transportSections ? "GPS tracking, bus arrival alerts, fuel expense records and transport fees in one system." : "A connected education platform, not another isolated tool.")}</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {data.highlights.map((item, index) => (
                <div key={item} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white">{String(index + 1).padStart(2, '0')}</span>
                  <p className="font-bold leading-6 text-slate-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {data.detailSections?.length > 0 && (
          <section className="py-16 md:py-24" aria-labelledby="school-guide-heading">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <h2 id="school-guide-heading" className="max-w-4xl text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{data.detailHeading}</h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {data.detailSections.map((section) => (
                  <article key={section.title} className="rounded-3xl border border-slate-200 p-6 md:p-8">
                    <h3 className="text-xl font-black text-slate-950">{section.title}</h3>
                    <p className="mt-4 leading-7 text-slate-600">{section.text}</p>
                    <Link href={section.href} className="mt-5 inline-flex items-center gap-2 font-bold text-orange-700 underline underline-offset-4">{section.label}<ArrowRight size={16} className="shrink-0" aria-hidden="true" /></Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {data.admissionSections?.length > 0 && (
          <section className="py-16 md:py-24" aria-label="School admission workflow">
            <div className="mx-auto max-w-7xl px-5 md:px-8"><span className="brand-kicker">Complete admission journey</span><h2 className="mt-4 max-w-4xl text-3xl font-black text-slate-950 md:text-5xl">Enquiry → Follow-up → AI Test → Online Attempt → Results → Admission</h2><p className="mt-5 max-w-3xl leading-8 text-slate-600">Track prospective families, test readiness and confirmed admissions in a connected school workflow.</p><div className="mt-10 grid gap-6 md:grid-cols-2">{data.admissionSections.map((step,index) => <article key={step.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><span className="text-xs font-black uppercase tracking-widest text-orange-600">Step {index+1}</span><h3 className="mt-3 text-xl font-black text-slate-950">{step.title}</h3><p className="mt-3 leading-7 text-slate-600">{step.text}</p><ul className="mt-5 space-y-2">{step.bullets.map(bullet => <li key={bullet} className="flex gap-2 text-sm font-semibold text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-orange-500" size={17}/>{bullet}</li>)}</ul></article>)}</div><p className="mt-8 text-sm text-slate-600">Explore the <Link href="/admission-crm" className="font-bold text-orange-700 underline">admission CRM for schools and colleges</Link> or <Link href="/contact" className="font-bold text-orange-700 underline">request a live demo</Link>.</p></div>
          </section>
        )}

        {data.examSections?.length > 0 && (
          <section className="py-16 md:py-24" aria-label={data.examKicker || "Examination lifecycle workflows"}>
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-4xl"><span className="brand-kicker">{data.examKicker || "Complete examination lifecycle"}</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{data.examHeading || "Plan, conduct, evaluate and publish—one connected examination system."}</h2><p className="mt-5 leading-7 text-slate-600">{data.examIntro || "AI helps staff prepare and review examination workflows; authorized users retain final control over academic and administrative decisions."}</p></div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {data.examSections.map((section, index) => <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><span className="text-sm font-black text-orange-600">{data.examLabel || "STEP"} {String(index + 1).padStart(2, '0')}</span><h3 className="mt-3 text-xl font-black text-slate-950">{section.title}</h3><p className="mt-3 leading-7 text-slate-600">{section.text}</p><ul className="mt-5 space-y-3">{section.bullets.map((item) => <li key={item} className="flex gap-2 text-sm font-semibold text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-orange-500" size={16} />{item}</li>)}</ul></article>)}
              </div>
              <div className="mt-10 rounded-3xl bg-slate-950 p-7 text-white"><h3 className="text-xl font-black">{data.examRelatedHeading || "Explore each examination workflow"}</h3><div className="mt-5 flex flex-wrap gap-3">{(data.examRelated || []).map((item) => { const [path, label] = Array.isArray(item) ? item : [item, item.split('/').pop().replaceAll('-', ' ').replace('software', '').trim()]; return <Link key={path} href={path} className="rounded-xl border border-white/20 px-4 py-3 text-sm font-bold text-white hover:bg-white/10">{label} →</Link>; })}</div></div>
            </div>
          </section>
        )}

        {data.locationLinks?.length > 0 && (
          <section className="bg-slate-50 py-14" aria-label="Cities">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <h2 className="text-2xl font-black text-slate-950 md:text-3xl">{data.locationLinksHeading || 'EduBridge in your city'}</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {data.locationLinks.map(([href, label]) => <Link key={href} href={href} className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-bold text-slate-800 hover:border-orange-300 hover:text-orange-700">{label} →</Link>)}
              </div>
            </div>
          </section>
        )}

        {data.feeSections?.length > 0 && (
          <section className="py-16 md:py-24" aria-label="School fee management workflows">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-4xl">
                <span className="brand-kicker">Fee collection workflows in detail</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">From fee setup, online payments and reminders to pending dues and reports.</h2>
                <p className="mt-5 leading-7 text-slate-600">See how EduBridge connects school and college accounts, student records and transport collections.</p>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {data.feeSections.map((section) => (
                  <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                    <h3 className="text-xl font-black text-slate-950">{section.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{section.text}</p>
                    <ul className="mt-5 space-y-3">{section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-sm font-semibold leading-6 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-orange-500" size={17}/><span>{bullet}</span></li>
                    ))}</ul>
                  </article>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="rounded-xl bg-orange-500 px-6 py-3 font-black text-white hover:bg-orange-600">Request a Fee Management Demo</Link>
                <Link href="/school-college-transport-management-software" className="rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-900 hover:bg-slate-50">Explore Transport Management</Link>
              </div>
            </div>
          </section>
        )}

        {data.collegeSections?.length > 0 && (
          <section className="py-16 md:py-24" aria-label="College ERP and LMS workflows">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-3xl"><span className="brand-kicker">College workflows in detail</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Built around how colleges teach, manage and grow.</h2></div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {data.collegeSections.map((section) => <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><h3 className="text-xl font-black text-slate-950">{section.title}</h3><p className="mt-3 leading-7 text-slate-600">{section.text}</p><ul className="mt-5 space-y-3">{section.bullets.map((item) => <li key={item} className="flex gap-2 font-semibold text-slate-700"><CheckCircle2 size={17} className="mt-1 shrink-0 text-orange-500" />{item}</li>)}</ul></article>)}
              </div>
              <p className="mt-8 text-sm leading-7 text-slate-600">Looking for a walkthrough tailored to your college, university department or education group? <Link href="/contact" className="font-bold text-orange-700 underline">Request a college ERP + LMS demonstration</Link>.</p>
            </div>
          </section>
        )}

        {data.roleCards?.length > 0 && (
          <section className="bg-slate-50 py-16 md:py-24" aria-label={data.roleCardsKicker || 'Roles'}>
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-4xl">
                <span className="brand-kicker">{data.roleCardsKicker || 'Roles'}</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{data.roleCardsHeading}</h2>
                {data.roleCardsIntro && <p className="mt-5 max-w-3xl leading-7 text-slate-600">{data.roleCardsIntro}</p>}
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {data.roleCards.map(([name, tagline, points]) => (
                  <article key={name} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                    <h3 className="text-2xl font-black text-slate-950">{name}</h3>
                    <p className="mt-2 font-semibold text-orange-700">{tagline}</p>
                    <ul className="mt-5 space-y-3">
                      {points.map((item) => <li key={item} className="flex gap-2 leading-6 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-orange-500" size={16} /><span>{item}</span></li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {!data.examSections?.length && data.examRelated?.length > 0 && (
          <section className="pb-16" aria-label={data.examRelatedHeading || 'Related features'}>
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="rounded-3xl bg-slate-950 p-7 text-white"><h2 className="text-xl font-black">{data.examRelatedHeading || 'Related features'}</h2><div className="mt-5 flex flex-wrap gap-3">{data.examRelated.map(([path, label]) => <Link key={path} href={path} className="rounded-xl border border-white/20 px-4 py-3 text-sm font-bold text-white hover:bg-white/10">{label} →</Link>)}</div></div>
            </div>
          </section>
        )}

        {data.inventorySections?.length > 0 && (
          <section className="py-16 md:py-24" aria-label="Inventory operations and stock workflows">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-3xl"><span className="brand-kicker">Inventory workflows</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Stock accountability from receipt to return.</h2></div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {data.inventorySections.map((section) => <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><h3 className="text-xl font-black text-slate-950">{section.title}</h3><p className="mt-3 leading-7 text-slate-600">{section.text}</p><ul className="mt-5 space-y-3">{section.bullets.map((item) => <li key={item} className="flex gap-2 font-semibold text-slate-700"><CheckCircle2 size={17} className="mt-1 shrink-0 text-orange-500" />{item}</li>)}</ul></article>)}
              </div>
              <p className="mt-8 text-sm leading-7 text-slate-600">Want to see stock issue, returns and department workflows in your institution? <Link href="/contact" className="font-bold text-orange-700 underline">Request an inventory management demo</Link>.</p>
            </div>
          </section>
        )}

        {data.transportApps?.length > 0 && (
          <section className="py-16 md:py-24" aria-label="Transport mobile apps">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-4xl">
                <span className="brand-kicker">Three mobile apps</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">A transport app for admins, drivers, and students and parents.</h2>
                <p className="mt-5 max-w-3xl leading-7 text-slate-600">Each person gets the app they need, all connected to the same routes, buses and student records.</p>
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {data.transportApps.map(([name, tagline, points]) => (
                  <article key={name} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                    <h3 className="text-2xl font-black text-slate-950">{name}</h3>
                    <p className="mt-2 font-semibold text-orange-700">{tagline}</p>
                    <ul className="mt-5 space-y-3">
                      {points.map((item) => <li key={item} className="flex gap-2 leading-6 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-orange-500" size={16} /><span>{item}</span></li>)}
                    </ul>
                  </article>
                ))}
              </div>
              {data.transportAudiences?.length > 0 && (
                <div className="mt-12 grid gap-6 md:grid-cols-2">
                  {data.transportAudiences.map(([kicker, heading, points]) => (
                    <article key={heading} className="rounded-3xl bg-slate-50 p-7">
                      <span className="text-xs font-black uppercase tracking-wider text-orange-600">{kicker}</span>
                      <h3 className="mt-3 text-2xl font-black text-slate-950">{heading}</h3>
                      <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-slate-600">{points.map((item) => <li key={item}>{item}</li>)}</ul>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {data.transportSections?.length > 0 && <TransportVideo />}

        {data.transportSections?.length > 0 && (
          <section className="py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-4xl">
                <span className="brand-kicker">How the transport workflow works</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Live bus tracking, automatic arrival alerts, driver attendance, route distance, transport fees and fuel records in one system.</h2>
                <p className="mt-5 max-w-3xl leading-7 text-slate-600">EduBridge is designed to give transport administrators, drivers, students and parents the right information at the right stage of the journey.</p>
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {data.transportSections.map((section, index) => (
                  <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-black text-white">{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className="text-xl font-black leading-7 text-slate-950">{section.title}</h3>
                        <p className="mt-3 leading-7 text-slate-600">{section.text}</p>
                      </div>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <div key={item} className="flex gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm font-bold leading-5 text-slate-700">
                          <CheckCircle2 className="mt-0.5 shrink-0 text-orange-500" size={16} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TRANSPORT_SEO_V3: contextual links to existing, relevant pages (no new URLs) */}
        {data.transportSections?.length > 0 && (
          <section className="bg-slate-50 py-14" aria-label="Explore transport management modules">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <h2 className="text-2xl font-black text-slate-950 md:text-3xl">Explore EduBridge transport workflows</h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">Explore connected transport capabilities or request a demonstration suited to your school, college or university.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ['/modules/live-bus-tracking', 'Live school bus tracking app'],
                  ['/modules/transport-attendance', 'Bus pickup and drop attendance'],
                  ['/modules/transport-expenses', 'Transport fuel and expense management'],
                  ['/modules/transport-staff', 'Driver and conductor management'],
                  ['/contact', 'Request a transport software demo'],
                ].map(([href, label]) => (
                  <Link key={href} href={href} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-900 transition hover:border-orange-300 hover:text-orange-700">
                    <span>{label}</span><ArrowRight size={18} className="shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {data.transportSections?.length > 0 && (
          <section className="border-y border-orange-100 bg-orange-50/50 py-14" aria-label="Transport management live demonstration">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
              <div><h2 className="text-2xl font-black text-slate-950 md:text-3xl">See the transport dashboard, driver app and student tracking in a live demo</h2><p className="mt-3 max-w-3xl leading-7 text-slate-700">Ask us to demonstrate GPS tracking, proximity alerts, route distance, pickup attendance, transport fees and fuel receipt uploads using your institution’s requirements.</p></div>
              <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-black text-white hover:bg-orange-700">Book Transport Demo <ArrowRight size={18} /></Link>
            </div>
          </section>
        )}

        {data.videos?.length > 0 && (
          <section className="py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div className="max-w-3xl">
                <span className="brand-kicker">Product proof</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Watch the workflows working inside EduBridge.</h2>
                <p className="mt-5 leading-7 text-slate-600">These videos demonstrate real EduBridge ERP + LMS workflows so schools can evaluate the product beyond feature-list claims.</p>
              </div>
              <div className={`mt-10 grid gap-6 ${data.videos.length === 1 ? 'max-w-3xl' : 'lg:grid-cols-2'}`}>
                {data.videos.map((id) => {
                  const video = videoMeta[id];
                  return (
                    <article key={id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                      <div className="aspect-video bg-slate-950">
                        <LiteYouTube id={id} title={video.title} className="h-full w-full" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-black text-slate-950">{video.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-slate-600">{video.description}</p>
                        {video.chapters?.length > 0 && (
                          <div className="mt-5">
                            <h4 className="font-bold text-slate-950">Jump to a workflow on YouTube</h4>
                            <ul className="mt-3 space-y-3">
                              {video.chapters.map((chapter) => (
                                <li key={chapter.seconds}>
                                  <a href={`https://www.youtube.com/watch?v=${id}&t=${chapter.seconds}s`} className="text-sm font-semibold text-orange-700 underline underline-offset-4">{chapter.time} — {chapter.label}</a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {video.links?.length > 0 && (
                          <ul className="mt-5 space-y-3 border-t border-slate-200 pt-5">
                            {video.links.map((link) => (
                              <li key={link.href}><Link href={link.href} className="text-sm font-bold text-orange-700 underline underline-offset-4">{link.label}</Link></li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* contextLinks: hand-picked contextual links to closely related product pages */}
        {data.contextLinks?.length > 0 && (
          <section className="border-t border-slate-100 bg-white py-14" aria-labelledby="context-links-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <h2 id="context-links-title" className="text-2xl font-black text-slate-950 md:text-3xl">{data.contextLinksTitle || 'Works together with'}</h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.contextLinks.map(({ href, label, text }) => (
                  <Link key={href} href={href} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-orange-300">
                    <span className="flex items-center justify-between gap-3 font-black text-slate-900 group-hover:text-orange-700">{label}<ArrowRight size={18} className="shrink-0" /></span>
                    {text && <span className="mt-2 text-sm leading-6 text-slate-600">{text}</span>}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-slate-950 py-16 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div><span className="brand-kicker brand-kicker-dark">Related solutions</span><h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Continue your ERP research.</h2><p className="mt-5 leading-7 text-slate-300">Explore related modules and solutions for schools, colleges, institution groups and AI-assisted workflows.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                {linkedPages.map((item) => (
                  <Link key={item.path} href={item.path} className="group rounded-2xl border border-white/10 bg-white/[.055] p-5 hover:bg-white/[.08]">
                    <p className="text-xs font-black uppercase tracking-[.12em] text-orange-300">{item.eyebrow}</p>
                    <h3 className="mt-2 font-black leading-6 group-hover:text-orange-300">{item.h1}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="text-center"><span className="brand-kicker">FAQ</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Questions institutions commonly ask</h2></div>
            <div className="mt-10 space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7"><h3 className="text-lg font-black text-slate-950">{item.q}</h3><p className="mt-3 leading-7 text-slate-600">{item.a}</p></div>
              ))}
            </div>
          </div>
        </section>

        {/* School pages promote the School ERP brochure, college pages the College ERP brochure, shared pages both. */}
        {/school/.test(data.path) && !/college/.test(data.path) && <BrochureCTA location="module_page" className="py-12" />}
        {/college/.test(data.path) && !/school/.test(data.path) && <BrochureCTA brochure={collegeErpBrochure} location="college_module_page" className="py-12" />}
        {/school/.test(data.path) && /college/.test(data.path) && <BrochurePairCTA location="module_page" className="py-12" />}
        <FinalCTA />
        </>}
      </main>
      <Footer />
    </div>
  );
}
