import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Check, Download, MessageCircle } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import SEOHead from '../SEOHead';
import BrochureDownloadButton from '../brochure/BrochureDownloadButton';
import { Heading, Sample } from '../school-system/ui';
import { WidgetGrid } from '../school-system/Widget';
import { collegeErpBrochure as brochure } from '../../data/brochures';
import { openDemo, track } from '../../utils/track';
import s from '../../styles/SchoolSystem.module.css';
import h from '../../styles/HigherEd.module.css';
import { socialProfiles } from '../../data/social';

const base = 'https://www.edubridgeerp.in';
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const pad = 'py-16 md:py-24';
const org = { '@id': `${base}/#organization` };

export const collegeDemo = (source) => {
  track('cta_click', { cta: `${source}_demo` });
  openDemo(source, { product: brochure.product, institutionGroup: brochure.institutionGroup, enquirySource: source });
};

function schema(page, video) {
  const url = `${base}${page.path}`;
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, sameAs: socialProfiles },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, ...(video && { video: { '@id': video['@id'] } }), publisher: org, inLanguage: 'en-IN' },
    ...(video ? [video] : []),
    { '@type': 'SoftwareApplication', '@id': `${url}#software`, name: `EduBridge ${page.crumb}`, url, applicationCategory: 'EducationalApplication', applicationSubCategory: page.crumb, operatingSystem: 'Web, Android, iOS', description: page.description, provider: org, featureList: page.features },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [['Home', '/'], ['College ERP', '/college-erp'], [page.crumb, page.path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${base}${p}` })) },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ] };
}

// Shared layout of the college landing pages. Content: data/higherEdPages.js. `demo` is the page's own interactive part;
// `children` is a second one, used where the page has no `widgets`. `video` is an optional section under the hero, and
// `videoData` its VideoObject (only on the page that is the video's home).
export default function FeaturePage({ page, demo, video, videoData, children }) {
  const ask = (where) => collegeDemo(`${page.demo}_software_${where}`);
  return (
    <div className={`bg-white text-slate-700 ${s.page}`}>
      <SEOHead title={page.title} exactTitle description={page.description} path={page.path} image={`/images/higher-ed/og-${page.demo}.jpg`} keywords={page.keywords} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(page, videoData)) }} />
      <Navbar />
      <main>
        <section className="bg-[#0b1736] text-white" aria-labelledby="page-title">
          <div className={`${wrap} pb-14 pt-8 md:pb-20 md:pt-12`}>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <Link href="/college-erp" className="hover:text-white">College ERP</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">{page.crumb}</span></nav>
            <h1 id="page-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.08] tracking-tight md:text-5xl lg:text-[3.4rem]">{page.h1}</h1>
            <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
              <div>
                <p className="text-xl font-bold text-amber-300">{page.tag}</p>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200">{page.lead}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" onClick={() => ask('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a College ERP Demo</button>
                  <a href="#try" className="btn-secondary-dark">{page.demoTitle}</a>
                </div>
              </div>
              <dl className={h.factList}>{page.facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        {video}

        <section id="try" className={`bg-[#f4f6fb] ${pad} scroll-mt-20`} aria-labelledby="try-title">
          <div className={wrap}>
            <Heading id="try-title" title={page.demoTitle} sub={page.demoSub} className="mb-10" />
            {demo}
          </div>
        </section>

        <section className={pad} aria-labelledby="what-title">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20`}>
            <div>
              <Heading id="what-title" title={page.what.q} />
              {page.what.a.map((p) => <p key={p} className="mt-5 text-lg leading-8">{p}</p>)}
            </div>
            <div className="self-start rounded-2xl bg-[#fff8e8] p-6 md:p-8">
              <h2 className="text-xl font-black text-[#0b1736]">What it does not do</h2>
              <ul className="mt-4 grid gap-3">{page.limits.map((x) => <li key={x} className="leading-7 text-slate-800">{x}</li>)}</ul>
            </div>
          </div>
          {page.note && (
            <div className={`${wrap} mt-14`}>
              <div className="border-t border-slate-300 pt-8">
                <h2 className="text-2xl font-black text-[#0b1736]">{page.note[0]}</h2>
                <p className="mt-3 max-w-3xl leading-8">{page.note[1]}</p>
                <a href={page.note[2]} target="_blank" rel="noopener noreferrer" className={`${s.link} mt-3`}>{page.note[3]} <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
          )}
        </section>

        <section className={`bg-[#0b1736] ${pad}`} aria-labelledby="list-title">
          <div className={wrap}>
            <Heading dark id="list-title" title={page.listTitle} className="mb-10" />
            <dl className={`${h.list} ${h.listDark}`}>{page.list.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
          </div>
        </section>

        <section className={pad} aria-labelledby="flow-title">
          <div className={wrap}>
            <Heading id="flow-title" title={page.flowTitle} className="mb-10" />
            <ol className={s.flow} style={{ '--n': page.flow.length }}>{page.flow.map(([t, x], i) => <li key={t} data-on="true"><span>{i + 1}</span><b>{t}</b><p>{x}</p></li>)}</ol>
          </div>
        </section>

        <section className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="extra-title">
          <div className={wrap}>
            <Heading id="extra-title" title={page.extraTitle} sub={page.extraSub} className="mb-10" />
            {page.widgets ? <div className={s.console}><div className={s.consoleBar}><b>{page.crumb}</b><Sample /></div><div className="p-3 sm:p-5"><WidgetGrid widgets={page.widgets} /></div></div> : children}
          </div>
        </section>

        <section className={pad} aria-labelledby="roles-title">
          <div className={`${wrap} grid gap-14 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <Heading id="roles-title" title={page.rolesTitle} />
              <dl className="mt-6">{page.roles.map(([t, x]) => <div key={t} className="grid gap-x-6 border-t border-slate-300 py-4 sm:grid-cols-[11rem_1fr]"><dt className="font-bold text-[#0b1736]">{t}</dt><dd className="leading-7">{x}</dd></div>)}</dl>
            </div>
            <div>
              <Heading title={page.benefitsTitle} />
              <ul className="mt-6 grid gap-6">{page.benefits.map(([t, x]) => <li key={t} className="flex gap-3"><Check size={22} className="mt-1 shrink-0 text-[#cc4a10]" aria-hidden="true" /><span><b className="block text-lg text-[#0b1736]">{t}</b><span className="leading-7">{x}</span></span></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-[#fff8e8] py-14" aria-labelledby="brochure-title">
          <div className={`${wrap} flex flex-col items-start gap-8 sm:flex-row sm:items-center`}>
            <Image src={brochure.cover} alt={brochure.coverAlt || ''} width={720} height={1017} sizes="130px" loading="lazy" className="w-[130px] -rotate-2 rounded shadow-xl" />
            <div className="flex-1"><Heading id="brochure-title" title="See the whole college platform in one PDF" sub={`${brochure.pages.length} pages, ${brochure.pdfSizeLabel}. No sign-up needed.`} /></div>
            <BrochureDownloadButton brochure={brochure} location={`${page.demo}_software`}><Download size={18} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton>
          </div>
        </section>

        <section className={pad} aria-labelledby="faq-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <div>
              <Heading id="faq-title" title="Questions colleges ask" />
              <h3 className="mt-8 font-black text-[#0b1736]">Related pages</h3>
              <ul className="mt-3 grid gap-2">{page.related.map(([u, l]) => <li key={u}><Link href={u} className={s.link}>{l}</Link></li>)}</ul>
            </div>
            <div className="grid content-start gap-3">
              {page.faqs.map((f, i) => (
                <details key={f.q} className="home-faq group" open={i === 0}>
                  <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-[#cc4a10] transition group-open:rotate-90" aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0b1736] py-16 text-white md:py-20" aria-labelledby="demo-title">
          <div className={`${wrap} grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]`}>
            <Heading dark id="demo-title" title="See it with your college’s own process" sub={page.cta} />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <button type="button" onClick={() => ask('final')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a College ERP Demo</button>
              <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" className="btn-secondary-dark gap-2"><MessageCircle size={18} aria-hidden="true" /> Talk to Our Higher Education Specialist</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
