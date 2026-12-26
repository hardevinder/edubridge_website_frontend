import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, MapPin, MessageCircle, Phone, PlayCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import BrochureCTA from '../components/brochure/BrochureCTA';
import Flows from '../components/school-system/Flows';
import SectionNav from '../components/school-system/SectionNav';
import Videos from '../components/school-system/Videos';
import { Heading } from '../components/school-system/ui';
import PunjabMap from '../components/punjab/PunjabMap';
import { boards, checks, cities, faqs, flows, languages, related, sections, steps, videos } from '../data/punjab';
import { openDemo, track } from '../utils/track';
import s from '../styles/Punjab.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/best-school-erp-punjab';
const pageUrl = `${base}${path}`;
const ogImage = '/images/og-school-erp-punjab.jpg';
const title = 'School ERP in Punjab | School Management Software | EduBridge';
const description = 'School ERP for Punjab, supported from Mohali: fees, attendance, exams, transport and parent app for PSEB, CBSE and ICSE schools. Request a live demo.';
const address = 'NEXT57 Coworking, Plot F88, Industrial Area Phase 7, Sector 73, SAS Nagar, Mohali 160055';
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const org = { '@id': `${base}/#organization` };
const iso = (n) => `PT${Math.floor(n / 60)}M${n % 60}S`;
const schemas = [
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#service` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  {
    '@type': 'Service', '@id': `${pageUrl}#service`, name: 'School management software in Punjab', serviceType: 'School ERP and school management software', url: pageUrl, description,
    provider: { '@type': 'Organization', ...org, name: 'EduBridge ERP', url: `${base}/`, address: { '@type': 'PostalAddress', streetAddress: 'NEXT57 Coworking, Plot F88, Industrial Area Phase 7, Sector 73', addressLocality: 'SAS Nagar', addressRegion: 'Punjab', postalCode: '160055', addressCountry: 'IN' } },
    areaServed: { '@type': 'State', name: 'Punjab' },
  },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'School ERP in Punjab', item: pageUrl }] },
  ...videos.map((v) => ({ '@type': 'VideoObject', '@id': `${pageUrl}#video-${v.id}`, name: v.title, description: v.text, thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`], uploadDate: v.date, duration: iso(v.sec), embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, publisher: org })),
  { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => {
  track('cta_click', { cta: `punjab_erp_${where}_demo` });
  openDemo(`punjab_erp_${where}`, { product: 'School ERP', institutionGroup: 'SCHOOL', enquirySource: `best-school-erp-punjab:${where}` });
};
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const pad = 'py-16 md:py-24';
const More = ({ href, children }) => <Link href={href} className={s.link}>{children} <ArrowRight size={15} aria-hidden="true" /></Link>;
const Demo = ({ where }) => <button type="button" onClick={() => demo(where)} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>;

export default function SchoolErpPunjab() {
  const [pick, setPick] = useState(null);
  const watch = (id, label) => <a href="#videos" onClick={() => setPick({ id })} className="hx-btn-light gap-2"><PlayCircle size={18} aria-hidden="true" /> {label}</a>;
  return (
    <div className={`bg-white text-slate-700 ${s.page}`}>
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['school ERP in Punjab', 'school management software in Punjab', 'school ERP Mohali', 'PSEB school software', 'ERP for schools in Punjab']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }) }} />
      <Navbar />
      <main>
        <section className={s.hero} aria-labelledby="page-title">
          <div className={`${wrap} pb-14 pt-8 md:pb-16 md:pt-10`}>
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-600"><Link href="/" className="hover:text-slate-950">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-slate-950">School ERP in Punjab</span></nav>
            <div className="mt-8 grid items-center gap-10 lg:mt-2 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
              <div className="min-w-0">
                <h1 id="page-title" className="text-balance text-4xl font-black leading-[1.06] tracking-tight text-[#0b1736] md:text-5xl lg:text-[3.5rem]">School ERP for Punjab, <span className="text-[#b8400c]">set up and supported from Mohali</span></h1>
                <p className="mt-5 max-w-xl text-lg leading-8">EduBridge is school management software for PSEB, CBSE and ICSE schools. It connects fees, attendance, academics, buses and parents, with a team in your own state.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Demo where="hero" />
                  <Link href="/school-management-software" className="hx-btn-light">Explore the School ERP</Link>
                </div>
                <p className="mt-6">Or <a href="#videos" className={s.link}>watch the videos</a>, <a href="#brochure" className={s.link}>get the brochure</a> or <a href="tel:+919417873297" className={s.link}>call +91 94178 73297</a></p>
              </div>
              <PunjabMap />
            </div>
          </div>
        </section>

        <SectionNav sections={sections} />

        <section id="connected" className={pad} aria-labelledby="connected-title">
          <div className={wrap}>
            <Heading id="connected-title" title="One school day, one connected system" sub="Fees, transport, attendance, academics and parent communication share the same student record. Choose a moment and see where it goes." className="mb-10" />
            <Flows flows={flows} />
            <div className="mt-8">{watch('8um_6WRSo7s', 'Watch transport and the parent app')}</div>
          </div>
        </section>

        <section id="mohali" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="mohali-title">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
            <div>
              <Heading id="mohali-title" title="Implementation and support from Mohali" sub="Our team works from SAS Nagar and stays with your school from the first demo to daily use." />
              <address className="mt-7 grid gap-3 not-italic leading-7">
                <a href={maps} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-slate-950"><MapPin size={20} className="mt-1 shrink-0 text-[#cc4a10]" aria-hidden="true" /><span>{address}<b className="block text-[#a83a0a] underline underline-offset-4">Open in Google Maps</b></span></a>
                <a href="tel:+919417873297" className="flex min-h-[32px] items-center gap-3 font-bold text-[#0b1736]"><Phone size={20} className="shrink-0 text-[#cc4a10]" aria-hidden="true" />+91 94178 73297</a>
              </address>
              <div className="mt-7"><Demo where="mohali" /></div>
            </div>
            <ol className={`${s.steps} ${s.rise}`}>{steps.map(([t, x]) => <li key={t}><b>{t}</b><p className="mt-1 leading-7">{x}</p></li>)}</ol>
          </div>
        </section>

        <section id="boards" className={pad} aria-labelledby="boards-title">
          <div className={wrap}>
            <Heading id="boards-title" title="Set up for your board, not a fixed template" sub="Punjab schools follow different boards, and some groups run more than one. Terms, subjects, marks, grades and report cards are configured for each school." />
            <div className={`mt-10 grid gap-8 md:grid-cols-3 md:gap-10 ${s.rise}`}>
              {boards.map(([t, x, h, l]) => <div key={t} className="border-t-4 border-[#0b1736] pt-5"><h3 className="text-xl font-black text-[#0b1736]">{t}</h3><p className="mb-2 mt-2 leading-7">{x}</p><More href={h}>{l}</More></div>)}
            </div>
          </div>
        </section>

        <section id="languages" className={`bg-[#0b1736] text-slate-200 ${pad}`} aria-labelledby="languages-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
            <div>
              <p className="text-5xl font-black leading-tight text-amber-300 md:text-6xl"><span lang="pa">ਪੰਜਾਬੀ</span> <span lang="hi">हिन्दी</span></p>
              <Heading dark id="languages-title" title="Punjabi and Hindi, where they help most" sub="The ERP screens are in English. These tools also work in Punjabi and Hindi." className="mt-5" />
            </div>
            <ul className="grid content-center">
              {languages.map((x) => <li key={x.t} className="border-t border-white/20 py-5"><h3 className="text-xl font-black text-white">{x.t}</h3><p className="mt-1 leading-7">{x.x}</p><Link href={x.href} className="mt-1 inline-flex min-h-[32px] items-center gap-2 font-bold text-white underline decoration-amber-400 underline-offset-4">{x.link} <ArrowRight size={15} aria-hidden="true" /></Link></li>)}
            </ul>
          </div>
        </section>

        <section id="cities" className={pad} aria-labelledby="cities-title">
          <div className={wrap}>
            <Heading id="cities-title" title="School ERP in Punjab cities" sub="Each city page covers local boards, common needs and nearby areas." className="mb-10" />
            <ul className={s.cities}>
              {cities.map((c) => <li key={c.slug}><Link href={`/locations/${c.slug}`}><h3>{c.name} <ArrowRight size={19} aria-hidden="true" /></h3><p className="mt-2 leading-7">{c.text}</p></Link></li>)}
            </ul>
            <div className="mt-7"><More href="/locations">See all EduBridge locations</More></div>
          </div>
        </section>

        <section id="choose" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="choose-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <Heading id="choose-title" title="Choosing the best school ERP for your school" sub="No single system is right for every school. Take these six questions to every demo, including ours." />
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><Demo where="choose" /><More href="/how-to-choose-school-erp">Read the full buying guide</More></div>
            </div>
            <ul className={s.checks}>{checks.map(([q, x]) => <li key={q}><h3 className="text-lg font-black leading-snug text-[#0b1736]">{q}</h3><p className="leading-7">{x}</p></li>)}</ul>
          </div>
        </section>

        <section id="videos" className={`bg-[#071026] ${pad}`} aria-labelledby="videos-title">
          <div className={wrap}>
            <Heading dark id="videos-title" title="See the school ERP at work" sub="Product demonstrations of the platform, buses, fees, assessment and exams. Nothing loads from YouTube until you press play." className="mb-10" />
            <Videos videos={videos} pick={pick} />
          </div>
        </section>

        <section id="brochure" className="pt-16"><BrochureCTA location="punjab_erp_page" /></section>

        <section id="faq" className={pad} aria-labelledby="faq-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <div className="lg:sticky lg:top-40 lg:self-start">
              <Heading id="faq-title" title="Questions from Punjab schools" />
              <p className="mt-4 leading-7">Something else? <Link href="/contact" className={s.link}>Ask our team</Link></p>
              <p className="leading-7">Comparing costs? <Link href="/pricing" className={s.link}>See pricing</Link></p>
            </div>
            <div className="grid content-start gap-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="home-faq group" open={i === 0}>
                  <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-[#cc4a10] transition group-open:rotate-90" aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <h3 className="mt-8 font-black text-[#0b1736]">Related solutions</h3>
              <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">{related.map(([h, l]) => <li key={h}><Link href={h} className={s.link}>{l}</Link></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bg-[#0b1736] py-16 text-white md:py-20" aria-labelledby="demo-title">
          <div className={`${wrap} grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]`}>
            <Heading dark id="demo-title" title="Talk to the team in Mohali" sub="Bring your fee structure, a bus route and last year’s report card. We will show you how they work in EduBridge." />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Demo where="final" />
              <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source: 'punjab_erp_final' })} className="btn-secondary-dark gap-2"><MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
