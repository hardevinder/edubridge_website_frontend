import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { CalendarCheck, Download, MessageCircle, PenLine } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import { Head as Title } from '../components/invigilation/ui';
import { Viewer, usePrint } from '../components/certificates/Paper';
import Studio, { FeeSection } from '../components/certificates/Studio';
import { Bulk, Cards, Collection, Compare, Connected, Deliver, Flow, Hero, Kinds, Register, Roles, Staff, Vault } from '../components/certificates/Sections';
import { base as sample } from '../components/certificates/model';
import { faqs, inst, path, personOf, related } from '../data/certificates';
import { Truth } from '../components/tasks/ui';
import { openDemo, track } from '../utils/track';
import s from '../styles/Certificates.module.css';

const site = 'https://www.edubridgeerp.in';
const pageUrl = `${site}${path}`;
const title = 'School Certificate & TC Generation Software | EduBridge ERP';
const description = 'Generate branded transfer certificates, bonafide certificates, fee certificates, staff documents and student ID cards with EduBridge ERP.';
const ogImage = '/images/og-certificates.jpg';
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${site}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${site}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge certificate and official document management', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School certificate generation software', operatingSystem: 'Web', description, publisher: { '@id': `${site}/#organization` }, featureList: ['Transfer certificates with serial numbers', 'Bonafide certificates', 'Fee certificates from recorded payments', 'Official letters with acknowledgement and history', 'Student and employee ID cards', 'Document vault', 'College student document requests'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${site}/`], ['Modules', `${site}/modules`], ['Certificates', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];
const demo = (where) => { track('cta_click', { cta: `cert_${where}` }); openDemo(`cert_${where}`, { enquirySource: `certificates:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge certificates with our letterhead.')}`;
const jump = (id) => document.getElementById(id).scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

export default function CertificatesPage() {
  const [o, setO] = useState(() => sample('bonafide', 'aarav')); const [full, setFull] = useState(null); const [print, printNode] = usePrint(); const set = (x) => setO((v) => ({ ...v, ...x }));
  // Once the visitor adds a name, logo or colours, the later sections use them too.
  const i = inst[personOf(o.person).at]; const own = o.logo || ['name', 'address', 'p', 's'].some((k) => o[k] !== i[k]); const brand = own ? { name: o.name, address: o.address, more: o.more, logo: o.logo, p: o.p, s: o.s } : null; const dress = (x) => (brand ? { ...x, ...brand } : x);
  const open = (x) => { setFull(dress(x)); track('cert_demo', { action: 'fullscreen' }); }; const out = (x) => { setFull(null); print(x); track('cert_demo', { action: 'print' }); };
  const edit = (x) => { setFull(null); setO(dress(x)); jump('studio'); track('cert_demo', { action: 'edit' }); };
  // Below 1600 px the WhatsApp button and the analyzer link would sit on the demo controls, so they step aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1599px)');
    const apply = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); apply(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main div[data-nosnippet]:not([role])').forEach((x) => io.observe(x)); narrow.addEventListener('change', apply);
    return () => { io.disconnect(); narrow.removeEventListener('change', apply); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['school certificate generation software', 'transfer certificate generation software', 'school TC generation software', 'bonafide certificate software', 'school fee certificate generator', 'student certificate management software', 'college certificate generation software', 'school document management software', 'student ID card generation software', 'school employee certificate software', 'digital certificate management system', 'school ERP certificate module India']} />
      <Head><link rel="preload" href="/fonts/source-serif-4.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></Head>
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.root}>
          <Hero onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'cert_studio' })} />

          <section id="studio" className={`${s.tray} ${sec}`} aria-labelledby="st-title">
            <div className={wrap}><Title id="st-title" sub="Choose a document and a fictional person, then put your own name on the letterhead. The page changes as you type.">Live certificate studio</Title><div className="mt-10"><Studio o={o} set={set} reset={() => setO(sample('bonafide', 'aarav'))} onFull={open} onPrint={out} onDemo={() => demo('studio')} onUse={(action) => track('cert_demo', { action })} /></div>
              <div className="mt-10"><Truth>The studio shows design choices. In the ERP, the layout of your transfer and bonafide certificates is set up for you during onboarding, and your administrator edits the wording of official letters. The template switch, colour picker and landscape page are demonstrations.</Truth></div></div>
          </section>

          <section id="student-certificates" className={sec} aria-labelledby="sc-title">
            <div className={wrap}><Title id="sc-title" sub="Each certificate has its own page and its own rules. Open one to read it at full size.">Student certificates, from bonafide to transfer</Title><div className="mt-12"><Collection onOpen={open} onEdit={edit} /></div></div>
          </section>

          <section id="fee-certificate" className={`${s.tray} ${sec}`} aria-labelledby="fe-title">
            <div className={wrap}><Title id="fe-title" sub="Tick a fee head, rename it, or group three into one line. The total follows, in figures and in words.">A school fee certificate that adds itself up</Title><div className="mt-10"><FeeSection brand={brand} onFull={open} onPrint={out} /></div><Link href="/modules/fee-certificate" className="mt-6 inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4">More about the fee certificate module</Link></div>
          </section>

          <section id="staff-documents" className={sec} aria-labelledby="sd-title">
            <div className={wrap}><Title id="sd-title" sub="Pick an employee and a document. Shaded words come from the record, yellow words are typed by HR.">Letters and payslips for your staff</Title><div className="mt-10"><Staff onOpen={open} onEdit={edit} /></div></div>
          </section>

          <section id="id-cards" className={`${s.tray} ${sec}`} aria-labelledby="id-title">
            <div className={wrap}><Title id="id-title" sub="Turn the card, choose the fields and look at both sides. Portraits are drawings, not photographs of children.">Student ID card designer</Title><div className="mt-10"><Cards brand={brand && { name: brand.name, address: brand.address, logo: brand.logo, p: brand.p, s: brand.s }} /></div></div>
          </section>

          <section id="how-it-works" className={sec} aria-labelledby="fl-title">
            <div className={wrap}><Title id="fl-title" sub="Go through it yourself with fictional records.">From a request at the counter to a recorded issue</Title><div className="mt-10"><Flow onPrint={out} /></div></div>
          </section>

          <section id="bulk" className={`${s.tray} ${sec}`} aria-labelledby="bu-title">
            <div className={wrap}><Title id="bu-title">One certificate, or a whole class of ID cards</Title><div className="mt-10"><Bulk onPrint={out} /></div></div>
          </section>

          <section id="register" className={`${s.ink} ${sec}`} aria-labelledby="rg-title">
            <div className={wrap}><Title id="rg-title" dark sub="Filter the sample register and the counts change with it.">What was issued, to whom and when</Title><div className="mt-10"><Register /></div><div className="mt-8"><Truth dark>In the ERP, transfer, bonafide and fee certificates each have their own list, and official letters have a dashboard with counts and recent activity. This single register across all of them is a demonstration.</Truth></div></div>
          </section>

          <section id="delivery" className={`${s.tray} ${sec}`} aria-labelledby="de-title">
            <div className={wrap}><Title id="de-title" sub="Issue a letter on the left, open it on the phone, then try revoking it.">Delivered to the right person, and only them</Title><div className="mt-10"><Deliver /></div></div>
          </section>

          <section id="vault" className={`${s.ink} ${sec}`} aria-labelledby="va-title">
            <div className={wrap}><Title id="va-title" dark sub="Certificates you receive matter as much as those you issue. The vault keeps them on the student’s or employee’s profile, with a verification status and an expiry date where one applies.">A document vault for every profile</Title><div className="mt-10"><Vault /></div><Link href="/modules/document-vault" className="mt-6 inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">More about the document vault</Link></div>
          </section>

          <section id="school-college" className={`${s.tray} ${sec}`} aria-labelledby="ki-title">
            <div className={wrap}><Title id="ki-title">Certificates for schools, and for colleges</Title><div className="mt-8"><Kinds onOpen={open} /></div></div>
          </section>

          <section id="roles" className={sec} aria-labelledby="ro-title">
            <div className={wrap}><Title id="ro-title">Each person issues only what their role allows</Title><div className="mt-9"><Roles onOpen={open} /></div></div>
          </section>

          <section id="connected" className={`${s.ink} ${sec}`} aria-labelledby="co-title">
            <div className={wrap}><Title id="co-title" dark sub="The details were entered once, at admission, at the fee counter or in HR. A certificate only reads them.">The certificate module reads what the ERP already knows</Title><div className="mt-12"><Connected /></div></div>
          </section>

          <section id="before-after" className={sec} aria-labelledby="ba-title">
            <div className={wrap}><Title id="ba-title">The same certificate, two ways</Title><div className="mt-10"><Compare /></div></div>
          </section>

          <section id="related" className={`${s.tray} ${sec}`} aria-labelledby="re-title">
            <div className={wrap}><Title id="re-title">Where to go next</Title><ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(([h, a, t]) => <li key={h} className="border-t border-slate-400"><Link href={h} className="block py-4 hover:underline"><b className="block text-lg text-slate-950">{a}</b><span className="text-slate-700">{t}</span></Link></li>)}</ul></div>
          </section>

          <section id="faq" className={sec} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Title id="faq-title" center>Questions about certificates</Title><div className="mt-10 space-y-3">{faqs.map(([q, a], n) => <details key={q} className="home-faq group" open={n === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 leading-7 text-slate-700">{a}</p></details>)}</div></div>
          </section>

          <BrochurePairCTA location="certificates_page" className="pb-16 md:pb-24" />

          <section className={`${s.ink} py-16 md:py-24`} aria-labelledby="cta-title">
            <div className={wrap}><h2 id="cta-title" className={`${s.serif} max-w-4xl text-balance text-4xl font-semibold leading-[1.06] md:text-6xl`}>See your own letterhead on a real certificate.</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">Bring a transfer certificate you use today. We will show how its rows map to your student records.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[var(--red)] px-6 font-bold text-white hover:bg-[#a4142a]"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button><a href="#studio" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-white px-6 font-bold text-[#24134f] hover:bg-slate-100"><PenLine size={18} aria-hidden="true" /> Design a Sample Certificate</a><a href="/downloads/certificates/sample-tc.pdf" download className="inline-flex min-h-[52px] items-center gap-2 rounded-xl px-5 font-bold ring-1 ring-inset ring-white/60 hover:bg-white/10"><Download size={18} aria-hidden="true" /> Download Sample PDF</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline underline-offset-4"><MessageCircle size={18} aria-hidden="true" /> WhatsApp +91 9417873297</a></div></div>
          </section>
        </main>
      </MotionConfig>
      <Viewer o={full} onClose={() => setFull(null)} onPrint={out} onEdit={edit} />
      {printNode}
      <Footer />
    </div>
  );
}
