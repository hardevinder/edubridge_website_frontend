import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Check, MessageCircle, Phone, Play } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { Head } from '../components/invigilation/ui';
import LazyPart from '../components/schoolsite/LazyPart';
import Concepts from '../components/schoolsite/Concepts';
import Journey from '../components/schoolsite/Journey';
import ScopeBuilder from '../components/schoolsite/ScopeBuilder';
import { comparison, costFactors, demoParts, disclosure, faqs, featureGroups, heroPoints, projectSteps, related, sitePath, status } from '../data/schoolWebsite';
import { openDemo, track } from '../utils/track';
import s from '../styles/SchoolWebsite.module.css';

const base = 'https://www.edubridgeerp.in';
const url = `${base}${sitePath}`;
const title = 'School Website Development Company in India | EduBridge';
const description = 'School website design and development with online admissions, an easy CMS, CBSE disclosure pages and ERP integration. Try a live demo school website.';
const ogImage = '/images/og-school-website-development.jpg';
const org = { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png` };
const schema = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#service` }, breadcrumb: { '@id': `${url}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@type': 'Service', '@id': `${url}#service`, name: 'School website development', serviceType: 'School website design and development', url, description, provider: org, areaServed: { '@type': 'Country', name: 'India' }, audience: { '@type': 'EducationalAudience', educationalRole: 'administrator' }, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'What a school website can include', itemListElement: featureGroups.flatMap((g) => g.items).map(([name, , text]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description: text } })) } },
  { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['School Website Development', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
] };
const ask = (where, message = '') => { track('cta_click', { cta: `school_website_${where}` }); openDemo(`school_website_${where}`, { product: 'School Website', institutionGroup: 'SCHOOL', enquirySource: `school-website:${where}`, message }); };
const wa = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to discuss a website for our school.')}`;
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const a = 'font-bold text-[#a93c0a] underline underline-offset-4 hover:text-slate-950';
const loadDemo = () => import('../components/schoolsite/DemoSite');
const loadBench = () => import('../components/schoolsite/Workbench');

export default function SchoolWebsite() {
  // Below 1600 px the WhatsApp button and the analyzer link would sit on the demo controls, so they step aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1599px)');
    const apply = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); apply(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main [data-nosnippet]').forEach((x) => io.observe(x)); narrow.addEventListener('change', apply);
    return () => { io.disconnect(); narrow.removeEventListener('change', apply); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-700">
      <SEOHead title={title} exactTitle description={description} path={sitePath} image={ogImage} keywords={['school website development', 'school website development company in India', 'school website design', 'school website development services', 'CBSE school website development', 'school website CMS', 'school website with ERP integration']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className={s.root}>
        <section className={s.hero} aria-labelledby="page-title">
          <div className={wrap}>
            <nav aria-label="Breadcrumb" className="pt-7 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">School Website Development</span></nav>
            <div className={s.heroText}>
              <h1 id="page-title">Professional School Website Development in India</h1>
              <div>
                <p className="text-xl font-bold leading-8 text-white">Transform Your School’s Digital Presence with a Modern, Admission-Focused Website</p>
                <p className="mt-3 text-lg leading-8 text-slate-300">Most parents meet your school on a phone before they meet you. Open the sample school below and use it the way they would.</p>
                <div className="mt-6 flex flex-wrap gap-3"><a href="#live-demo" onClick={() => track('cta_click', { cta: 'school_website_hero_explore' })} className="btn-primary"><Play size={18} aria-hidden="true" /> Explore Live Demo</a><button type="button" onClick={() => ask('hero_demo')} className="btn-secondary-dark gap-2"><CalendarCheck size={18} aria-hidden="true" /> Request a Free Demo</button></div>
                <p className="mt-3"><button type="button" onClick={() => ask('hero_discuss')} className="inline-flex min-h-[44px] items-center gap-2 font-bold text-white underline underline-offset-4">Discuss Your School Website <ArrowRight size={17} aria-hidden="true" /></button></p>
              </div>
            </div>
            <a href="#live-demo" className={s.devicesHero} aria-label="Open the working sample school website">
              <span className={s.desk1}><Image src="/images/school-website/school-website-design-desktop.webp" alt="Sample school website on a desktop computer, with admissions banner and notices" width={1440} height={900} priority sizes="(max-width: 768px) 92vw, 980px" /></span>
              <span className={s.tab1}><Image src="/images/school-website/school-website-design-tablet.webp" alt="The same school website on a tablet, showing academic programmes" width={800} height={1066} sizes="(max-width: 768px) 30vw, 290px" /></span>
              <span className={s.pho1}><Image src="/images/school-website/school-website-design-mobile.webp" alt="The same school website on a mobile phone" width={390} height={844} sizes="(max-width: 768px) 28vw, 210px" /></span>
            </a>
          </div>
        </section>

        <section className={s.points} aria-label="What you get"><ul className={wrap}>{heroPoints.map((x) => <li key={x}><Check size={18} aria-hidden="true" /> {x}</li>)}</ul></section>

        <section id="live-demo" className={`${s.paper} ${sec}`} aria-labelledby="demo-title">
          <div className={wrap}>
            <Head id="demo-title" sub="This is a working school website, not a picture. Use the menu, filter the gallery, send the sample enquiry, then switch to a phone.">Walk through a sample school website</Head>
            <div className="mt-9" data-nosnippet=""><LazyPart load={loadDemo}><div className={`${s.hold} ${s.holdTall}`}><Image src="/images/school-website/school-website-design-desktop.webp" alt="" width={1440} height={900} sizes="(max-width: 1280px) 95vw, 1216px" /></div></LazyPart></div>
            <h3 className="mt-12 text-2xl font-black text-slate-950">What to try in the demo</h3>
            <dl className={s.parts}>{demoParts.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
            <div className={s.ask}><p>Want to see it with your school’s name, colours and photos?</p><button type="button" onClick={() => ask('after_demo')} className="btn-primary">Get Your School Website <ArrowRight size={18} aria-hidden="true" /></button></div>
          </div>
        </section>

        <section id="designs" className={`${s.night} ${sec}`} aria-labelledby="designs-title">
          <div className={wrap}><Head id="designs-title" dark sub="A playschool and a boarding school should not share a template. Here are six original concepts. Choose one and use it.">School website design for six kinds of school</Head><div className="mt-10"><Concepts onAsk={(name) => ask('concept', `We like the “${name}” website concept.`)} /></div></div>
        </section>

        <section id="features" className={sec} aria-labelledby="features-title">
          <div className={wrap}>
            <Head id="features-title" sub="A school website goes stale when only the developer can change it. Try the jobs your office will do each week.">A school website CMS your own staff can run</Head>
            <div className="mt-10" data-nosnippet=""><LazyPart load={loadBench}><div className={s.benchHold}>The interactive tools open here.</div></LazyPart></div>
            <h3 className="mt-16 text-3xl font-black tracking-tight text-slate-950">Everything the website can include</h3>
            <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2">{Object.entries(status).map(([k, [t, x]]) => <li key={k}><span className={s.stat} data-k={k}>{t}</span> {x}</li>)}</ul>
            <div className={s.feats}>{featureGroups.map((g) => <div key={g.title}><h4>{g.title}</h4><dl>{g.items.map(([t, k, x]) => <div key={t}><dt>{t}{k !== 'in' && <span className={s.stat} data-k={k}>{status[k][0]}</span>}</dt><dd>{x}</dd></div>)}</dl></div>)}</div>
          </div>
        </section>

        <section id="admissions" className={`${s.warm} ${sec}`} aria-labelledby="adm-title">
          <div className={wrap}><Head id="adm-title" sub="A school website with an online admission system should do more than collect names. Follow one family from search to first day.">From website visit to confirmed admission</Head><div className="mt-10"><Journey /></div>
            <p className="mt-10 max-w-3xl text-lg leading-8">The website brings the enquiry. <Link href="/admission-crm" className={a}>EduBridge Admissions CRM</Link> keeps the follow-up, and <Link href="/school-admission-management-software" className={a}>online admission management</Link> covers registration and entrance tests. To stay in touch with families who agree to it, see <Link href="/whatsapp-admission-marketing" className={a}>WhatsApp admission marketing</Link>.</p></div>
        </section>

        <section id="cbse" className={sec} aria-labelledby="cbse-title">
          <div className={`${wrap} ${s.split}`}>
            <div><Head id="cbse-title">CBSE school website development, with disclosure done properly</Head><p className="mt-5 text-lg leading-8">CBSE asks affiliated schools to keep a website and to show mandatory public disclosure in a prominent place on it. We build the page in five groups, link it from every page and make it easy to read on a phone.</p><p className="mt-4 text-lg leading-8">Your school supplies and signs the documents and stays responsible for them. The format has been revised before, so confirm it with the latest CBSE circular. EduBridge is not affiliated with CBSE.</p><p className="mt-5"><Link href="/cbse-school-erp-lms" className={a}>See the ERP and LMS for CBSE schools</Link></p></div>
            <ol className={s.five}>{disclosure.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
          </div>
        </section>

        <section id="compare" className={`${s.paper} ${sec}`} aria-labelledby="cmp-title">
          <div className={wrap}><Head id="cmp-title" sub="A simple static site can be enough for a very small school. This is what changes when the website becomes part of how the school works.">A basic static website, or one that works for the school</Head>
            <div role="table" aria-labelledby="cmp-title" className={s.cmp}><div role="row" className={s.cmpHead}><span role="columnheader">What to compare</span><span role="columnheader">Basic static school website</span><span role="columnheader">Modern EduBridge school website</span></div>{comparison.map(([t, x, y]) => <div role="row" key={t}><b role="rowheader">{t}</b><span role="cell"><i aria-hidden="true">Static</i>{x}</span><span role="cell"><i aria-hidden="true">EduBridge</i>{y}</span></div>)}</div></div>
        </section>

        <section id="process" className={sec} aria-labelledby="pro-title">
          <div className={`${wrap} ${s.split}`}>
            <div><Head id="pro-title">New website, or a better version of the old one</Head><p className="mt-5 text-lg leading-8">Our school website development services cover new sites and redesigns. A redesign should not cost you the visitors you already have. We list your present pages, keep what works and redirect the rest. Your domain name stays yours throughout.</p><p className="mt-4 text-lg leading-8">EduBridge works from SAS Nagar (Mohali). School website development in Punjab is close to home for us, and we work with schools across India online. Read more about <Link href="/best-school-erp-punjab" className={a}>EduBridge in Punjab</Link>.</p><button type="button" onClick={() => ask('redesign', 'We would like to redesign our existing school website.')} className="btn-primary mt-7">Redesign Your Existing Website <ArrowRight size={18} aria-hidden="true" /></button></div>
            <ol className={s.steps}>{projectSteps.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
          </div>
        </section>

        <section id="cost" className={`${s.warm} ${sec}`} aria-labelledby="cost-title">
          <div className={wrap}><Head id="cost-title" sub="We do not print one price for every school, because it would be wrong for most of them. These six things decide it.">What school website development costs in India depends on</Head>
            <dl className={s.cost}>{costFactors.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
            <h3 className="mb-6 mt-14 text-3xl font-black tracking-tight text-slate-950">Tell us what you need</h3><ScopeBuilder onSend={(m) => ask('scope_builder', m)} /></div>
        </section>

        <section id="faq" className={sec} aria-labelledby="faq-title">
          <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title">Questions schools ask before they begin</Head><div className="mt-9 space-y-3">{faqs.map(([q, x], i) => <details key={q} className="home-faq group" open={i === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition group-open:rotate-45">+</span></summary><p>{x}</p></details>)}</div></div>
        </section>

        <section id="related" className={`${s.paper} ${sec}`} aria-labelledby="rel-title">
          <div className={wrap}><Head id="rel-title">What your website can connect to</Head><ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(([h, t, x]) => <li key={h} className="border-t border-slate-400"><Link href={h} className="block py-4 hover:underline"><b className="block text-lg text-slate-950">{t}</b><span>{x}</span></Link></li>)}</ul></div>
        </section>

        <section className={`${s.night} py-16 md:py-24`} aria-labelledby="end-title">
          <div className={wrap}><h2 id="end-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight text-white md:text-6xl">Show us your present website. We will tell you what we would change.</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">The first conversation is free. Bring your website address, or only your school’s name.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3"><button type="button" onClick={() => ask('final')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Free Consultation</button><a href="#live-demo" className="btn-secondary-dark gap-2"><Play size={18} aria-hidden="true" /> Explore Interactive Demo</a><a href={wa} target="_blank" rel="noopener noreferrer" className="btn-secondary-dark gap-2"><MessageCircle size={18} aria-hidden="true" /> WhatsApp us</a><a href="tel:+919417873297" className="btn-secondary-dark gap-2"><Phone size={18} aria-hidden="true" /> +91 94178 73297</a></div></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
