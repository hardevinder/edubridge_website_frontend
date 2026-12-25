import { useReducer, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import BrochureCTA from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import Hero from '../components/library/Hero';
import Desk from '../components/library/Desk';
import { StatusBars, TitleBars } from '../components/library/Charts';
import { AskAI, Audience, Catalogue, DateSlip, Flow, Links, Roles, StatusList } from '../components/library/sections';
import { initial, reducer } from '../components/library/store';
import * as d from '../data/library';
import { openDemo, track } from '../utils/track';
import s from '../styles/Library.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/library';
const pageUrl = `${base}${path}`;
const title = 'Library Management Software for Schools & Colleges | EduBridge';
const description = 'Manage books, library members, borrowing, returns, overdue records and library reports with EduBridge ERP for schools and colleges. Book a free demo.';
const ogImage = '/images/og-library.jpg';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like a demo of EduBridge library management software.')}`;

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Library Management', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Library management software', operatingSystem: 'Web, Android, iOS', image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge ERP', url: `${base}/` }, featureList: d.features },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Modules', `${base}/modules`], ['Library Management', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => { track('cta_click', { cta: `library_${where}` }); openDemo(`library_${where}`, { enquirySource: `library:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';

export default function LibraryPage() {
  const [st, act] = useReducer(reducer, null, initial);
  const [tab, setTab] = useState('dashboard');
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['library management software for schools', 'library management software for colleges', 'school library management system', 'college library management system', 'library automation software India', 'online library management software', 'library ERP software', 'library circulation management software']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.page}>
          <Hero onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'library_try' })} />

          <section id="desk" className={`${s.dark} scroll-mt-16 border-t border-white/10 py-14 md:py-20`} aria-labelledby="desk-title">
            <div className={wrap}><Head id="desk-title" dark sub="Issue a book, skip a week and return it late. This is an illustrative demo with fictional borrowers. Nothing you do here is saved.">Run the library desk yourself</Head><div className="mt-10"><Desk st={st} act={act} tab={tab} setTab={setTab} /></div><div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><button type="button" onClick={() => demo('desk')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><p className="text-white/85">See it with your own books and classes.</p></div></div>
          </section>

          <section id="catalogue" className={sec} aria-labelledby="cat-title">
            <div className={wrap}><Head id="cat-title" sub="Enter a title once. Every copy gets its own number, its own status and its own history.">A library catalogue that knows every copy</Head><div className="mt-12"><Catalogue /></div></div>
          </section>

          <section id="circulation" className={`${s.dark} ${sec}`} aria-labelledby="cir-title">
            <div className={wrap}><Head id="cir-title" dark sub="Set the rules on the loan. The software counts the days and does the arithmetic.">Library circulation without the fine notebook</Head><div className="mt-12"><DateSlip /></div></div>
          </section>

          <section id="institutions" className={`${s.tint} ${sec}`} aria-labelledby="inst-title">
            <div className={wrap}><Head id="inst-title">One library system for schools and colleges</Head><div className="mt-8"><Audience /></div></div>
          </section>

          <section id="roles" className={sec} aria-labelledby="role-title">
            <div className={wrap}><Head id="role-title" sub="The librarian runs it. Everyone else sees the part that is theirs.">What each person sees</Head><div className="mt-10"><Roles st={st} /></div></div>
          </section>

          <section id="reports" className={`${s.tint} ${sec}`} aria-labelledby="rep-title">
            <div className={wrap}><Head id="rep-title" sub="These charts read the demo above. Issue or return a book and they move.">Library reports you can act on</Head><Reveal className="mt-12 grid grid-cols-1 gap-12 rounded-3xl bg-white p-5 md:p-8 lg:grid-cols-2"><StatusBars st={st} /><TitleBars st={st} /></Reveal><h3 className="mt-14 text-2xl font-black text-slate-950">Six statuses, so stock is never a guess</h3><div className="mt-5"><StatusList /></div></div>
          </section>

          <section id="ai" className={`${s.dark} ${sec}`} aria-labelledby="ai-title">
            <div className={wrap}><Head id="ai-title" dark sub="EduBridge’s AI assistant for principals can answer from the library’s records, in plain language.">Ask for the overdue list</Head><div className="mt-10"><AskAI st={st} /></div></div>
          </section>

          <section id="workflow" className={sec} aria-labelledby="flow-title">
            <div className={wrap}><Head id="flow-title" sub="The accession register, borrower cards and fine notebook become one record that is updated as you work.">From new book to clear picture</Head><div className="mt-14"><Flow /></div></div>
          </section>

          <section id="erp" className={`${s.tint} ${sec}`} aria-labelledby="erp-title">
            <div className={wrap}><Head id="erp-title" sub="The library is part of the ERP, so it starts with your people already in it.">Library software that belongs to your ERP</Head><div className="mt-10"><Links items={d.connections} /></div></div>
          </section>

          <section id="faq" className={sec} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about library management software</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div>
          </section>

          <BrochureCTA location="library_page" className="pb-16 md:pb-24" demo={false} />

          <section className="bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Know where every book is</h2><p className="mt-6 max-w-2xl text-lg leading-8">Tell us how your library works today. We will show you the same day’s work in EduBridge, live.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50"><MessageCircle size={18} aria-hidden="true" /> WhatsApp Us</a><Link href="/contact" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline underline-offset-4"><Phone size={17} aria-hidden="true" /> Talk to Our Team</Link></div></div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
