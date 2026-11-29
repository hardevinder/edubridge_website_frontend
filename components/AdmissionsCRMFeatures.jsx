import AdmissionsCRMDemo from './AdmissionsCRMDemo';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { crmBrochure, crmFeatures, crmFAQs } from '../data/admissionsCRM';

export default function AdmissionsCRMFeatures({ path = '/admission-crm' }) {
  const base = 'https://www.edubridgeerp.in';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      ...(path === '/admission-crm' ? [{ '@type': 'SoftwareApplication', name: 'EduBridge Admissions CRM', applicationCategory: 'EducationalApplication', operatingSystem: 'Web', url: `${base}${path}`, description: 'AI-powered admissions CRM for colleges and universities with student enquiry management, counsellor follow-ups, QR registration, field outreach and marketing analytics.', featureList: crmFeatures.map(([title]) => title) }] : []),
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Admissions CRM', item: `${base}${path}` },
      ] },
      { '@type': 'FAQPage', mainEntity: crmFAQs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'DigitalDocument', name: 'EduBridge Admissions CRM Brochure', url: `${base}${crmBrochure}`, encodingFormat: 'application/pdf', about: 'Admissions CRM for colleges and universities' },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <AdmissionsCRMDemo showPlayer={path !== '/admission-crm'} />
    <section id="crm-capabilities" className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600"><Link href="/" className="underline underline-offset-4">Home</Link><span aria-hidden="true"> / </span><span>Admissions CRM</span></nav>
        <div className="rounded-3xl bg-slate-950 p-7 text-white md:p-10">
          <span className="brand-kicker brand-kicker-dark">Product brochure · Colleges & universities</span>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">One workspace from first enquiry to admission.</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">Explore the updated Admissions CRM: capture enquiries, organize your team, measure marketing spend and keep leadership informed.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href={crmBrochure} download className="btn-primary"><Download size={18} />Download CRM brochure (PDF)</a><a href={crmBrochure} target="_blank" rel="noopener noreferrer" className="btn-secondary-dark">View 11-page brochure <span className="sr-only">(opens in a new tab)</span></a></div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {crmFeatures.map(([title, items], index) => <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6"><span className="text-sm font-black text-orange-600">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-3 text-xl font-black text-slate-950">{title}</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-600">{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-500">Brochure visuals and example figures are illustrative unless labelled as an actual demo interface. They are not institutional results and may differ from the deployed interface.</p>
        <div className="mt-8 flex flex-wrap gap-5"><Link href="/college-erp" className="font-bold text-orange-700 underline underline-offset-4">Explore College ERP</Link><Link href={path === '/admission-crm' ? '/modules/admission-crm' : '/admission-crm'} className="font-bold text-orange-700 underline underline-offset-4">{path === '/admission-crm' ? 'Admission CRM module workflow' : 'Admissions CRM overview'}</Link><Link href="/contact" className="inline-flex items-center gap-2 font-bold text-orange-700">Request a CRM demo <ArrowRight size={17}/></Link></div>
      </div>
    </section>
    <section className="py-16"><div className="mx-auto max-w-4xl px-5 md:px-8"><h2 className="text-3xl font-black text-slate-950">Admissions CRM questions</h2><div className="mt-8 space-y-4">{crmFAQs.map(([q, a]) => <details key={q} className="rounded-2xl border border-slate-200 p-5"><summary className="cursor-pointer font-bold text-slate-950">{q}</summary><p className="mt-4 leading-7 text-slate-600">{a}</p></details>)}</div></div></section>
  </>;
}
