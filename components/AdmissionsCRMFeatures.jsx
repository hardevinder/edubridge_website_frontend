import AdmissionsCRMDemo from './AdmissionsCRMDemo';
import AdmissionsCRMCommunications from './AdmissionsCRMCommunications';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { crmBrochure, crmFeatures, crmFAQs } from '../data/admissionsCRM';

const audiences = [
  ['For schools', 'School admission CRM', [
    'Capture parent enquiries from your website, ads, QR forms and walk-ins in one list.',
    'Assign each enquiry to the admission desk or a counsellor, with full follow-up history and next follow-up dates.',
    'Record campus visits with visitor management and run AI-assisted online entrance tests with automatic results for objective questions.',
    'Convert confirmed applicants into ERP student records, so class, fees and the parent app are ready from day one.',
  ], ['/school-admission-management-software', 'School admission management software']],
  ['For colleges & universities', 'College admission CRM', [
    'Track enquiries by programme, with admission targets, annual fees and projected revenue.',
    'Give counsellors a daily follow-up queue, and allocate QR leads automatically by workload.',
    'Plan field visits to schools and coaching centres, and record every interaction.',
    'Compare marketing sources by spend, cost per enquiry and cost per admission, with AI-assisted insights for management.',
  ], ['/college-erp', 'College management software']],
];

export default function AdmissionsCRMFeatures({ path = '/admission-crm' }) {
  const base = 'https://www.edubridgeerp.in';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      ...(path === '/admission-crm' ? [{ '@type': 'SoftwareApplication', name: 'EduBridge Admission CRM', applicationCategory: 'EducationalApplication', operatingSystem: 'Web', url: `${base}${path}`, description: 'AI-powered admission CRM for schools, colleges and universities with student enquiry management, counsellor follow-ups, QR registration, field outreach and marketing analytics.', featureList: crmFeatures.map(([title]) => title) }] : []),
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Admission CRM', item: `${base}${path}` },
      ] },
      { '@type': 'FAQPage', mainEntity: crmFAQs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'DigitalDocument', name: 'EduBridge Admissions CRM Brochure', url: `${base}${crmBrochure}`, encodingFormat: 'application/pdf', numberOfPages: 20, about: 'Admissions CRM for colleges and universities' },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <AdmissionsCRMDemo showPlayer={path !== '/admission-crm'} />
    {path === '/admission-crm' && <section className="py-16 md:py-20"><div className="mx-auto max-w-7xl px-5 md:px-8">
      <span className="brand-kicker">Schools and colleges</span>
      <h2 className="mt-4 max-w-3xl text-3xl font-black text-slate-950 md:text-4xl">One admission CRM, set up for how your institution admits students.</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {audiences.map(([kicker, heading, points, [href, label]]) => <article key={heading} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
          <span className="text-xs font-black uppercase tracking-wider text-orange-600">{kicker}</span>
          <h3 className="mt-3 text-2xl font-black text-slate-950">{heading}</h3>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-slate-600">{points.map(point => <li key={point}>{point}</li>)}</ul>
          <Link href={href} className="mt-6 inline-flex items-center gap-2 font-bold text-orange-700">{label} <ArrowRight size={17}/></Link>
        </article>)}
      </div>
    </div></section>}
    <AdmissionsCRMCommunications />
    <section id="crm-capabilities" className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600"><Link href="/" className="underline underline-offset-4">Home</Link><span aria-hidden="true"> / </span><span>Admission CRM</span></nav>
        <div className="rounded-3xl bg-slate-950 p-7 text-white md:p-10">
          <span className="brand-kicker brand-kicker-dark">Product brochure · Colleges & universities</span>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">One workspace from first enquiry to admission.</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">Explore the updated Admissions CRM: capture enquiries, organize your team, measure marketing spend and keep leadership informed.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href={crmBrochure} download className="btn-primary"><Download size={18} />Download CRM brochure (PDF)</a><a href={crmBrochure} target="_blank" rel="noopener noreferrer" className="btn-secondary-dark">View 20-page brochure <span className="sr-only">(opens in a new tab)</span></a></div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {crmFeatures.map(([title, items], index) => <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6"><span className="text-sm font-black text-orange-600">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-3 text-xl font-black text-slate-950">{title}</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-600">{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-500">Brochure visuals and example figures are illustrative unless labelled as an actual demo interface. They are not institutional results and may differ from the deployed interface.</p>
        <div className="mt-8 flex flex-wrap gap-5"><Link href="/college-erp" className="font-bold text-orange-700 underline underline-offset-4">College management software</Link><Link href="/school-management-software" className="font-bold text-orange-700 underline underline-offset-4">School management software</Link><Link href={path === '/admission-crm' ? '/modules/admission-crm' : '/admission-crm'} className="font-bold text-orange-700 underline underline-offset-4">{path === '/admission-crm' ? 'Admission CRM module workflow' : 'Admissions CRM overview'}</Link><Link href="/contact" className="inline-flex items-center gap-2 font-bold text-orange-700">Request a CRM demo <ArrowRight size={17}/></Link></div>
      </div>
    </section>
    <section className="py-16"><div className="mx-auto max-w-4xl px-5 md:px-8"><h2 className="text-3xl font-black text-slate-950">Admission CRM questions</h2><div className="mt-8 space-y-4">{crmFAQs.map(([q, a]) => <details key={q} className="rounded-2xl border border-slate-200 p-5"><summary className="cursor-pointer font-bold text-slate-950">{q}</summary><p className="mt-4 leading-7 text-slate-600">{a}</p></details>)}</div></div></section>
  </>;
}
