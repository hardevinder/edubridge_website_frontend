import { AdmissionsCRMPlayer } from './AdmissionsCRMDemo';
import { crmBrochure } from '../data/admissionsCRM';
import AdmissionsCRMFeatures from './AdmissionsCRMFeatures';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import FinalCTA from './FinalCTA';
import SEOHead from './SEOHead';
import { moduleMap } from '../data/moduleCatalog';

export default function SolutionPage({ data, path }){
  const items=data.modules.map(slug=>moduleMap[slug]).filter(Boolean);
  return <div className="bg-white"><SEOHead title={data.seoTitle || `${data.title} | EduBridge ERP`} description={data.seo} path={path}/><Navbar/><main>
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24"><div className="hero-glow hero-glow-one"/><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2"><div><span className="brand-kicker brand-kicker-dark">{data.kicker}</span><h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">{data.title}</h1><p className="mt-6 text-lg leading-8 text-slate-300">{data.description}</p><div className="mt-7 space-y-3">{data.bullets.map(x=><p key={x} className="flex gap-3 text-sm font-semibold text-slate-200"><CheckCircle2 size={19} className="shrink-0 text-orange-400"/>{x}</p>)}</div><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Request a Demo <ArrowRight size={18}/></Link><Link href={path === "/admission-crm" ? "#crm-demo" : "/modules"} className="btn-secondary-dark">{path === "/admission-crm" ? "Watch CRM demo" : "Explore All Modules"}</Link>{path === '/admission-crm' && <a href={crmBrochure} download className="btn-secondary-dark">Download CRM brochure (PDF)</a>}</div></div>{path === '/admission-crm' ? <AdmissionsCRMPlayer /> : (<div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-2 shadow-2xl"><img src={data.image} alt={data.imageAlt} className="aspect-square w-full rounded-[1.6rem] object-cover"/></div>)}</div></section>
    {path === '/admission-crm' && <AdmissionsCRMFeatures />}
    <section className="py-16 md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="max-w-3xl"><span className="brand-kicker">Connected capabilities</span><h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Go deeper than a feature checklist.</h2><p className="mt-4 leading-7 text-slate-600">Each capability is connected to the wider EduBridge platform, reducing repeated data entry and fragmented workflows.</p></div><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(item=><Link href={`/modules/${item.slug}`} key={item.slug} className="group rounded-3xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"><span className="text-xs font-black uppercase tracking-wider text-orange-600">{item.eyebrow}</span><h3 className="mt-3 text-xl font-bold text-slate-950 group-hover:text-orange-600">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600">View module <ArrowRight size={15}/></span></Link>)}</div></div></section>
    {path === '/exam-management' && (
      <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="exam-demo-heading">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="brand-kicker">Examination workflow demonstration</span>
          <h2 id="exam-demo-heading" className="mt-4 max-w-4xl text-3xl font-black text-slate-950 md:text-5xl">Watch the connected examination management workflow.</h2>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
            <div className="aspect-video overflow-hidden rounded-2xl bg-slate-950">
              <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/ObbbYkWbT5U" title="EduBridge examination planning, seating, invigilation and reporting demonstration" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
            <div>
              <p className="leading-7 text-slate-600">See how EduBridge brings examination schedules, assessments, marks entry and performance analytics into one platform. This overview demonstrates AI-assisted seating plans with mobile seat assignments, invigilator tools for attendance and student verification, evaluation progress tracking, and customized, branded report cards.</p>
              <h3 className="mt-6 text-lg font-bold text-slate-950">Jump to a workflow on YouTube</h3>
              <ul className="mt-4 space-y-3">
                {[[0, '0:00', 'Examination planning and assessment schedules'], [13, '0:13', 'Student and class performance insights'], [22, '0:22', 'Smart seating plans and mobile seat assignments'], [34, '0:34', 'Invigilator tools and evaluation progress'], [48, '0:48', 'Customized, branded report cards']].map(([seconds, time, label]) => (
                  <li key={seconds}><a href={`https://www.youtube.com/watch?v=ObbbYkWbT5U&t=${seconds}s`} className="font-semibold text-orange-700 underline underline-offset-4">{time} — {label}</a></li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/exam-seating-plan-software" className="font-bold text-orange-700 underline underline-offset-4">Explore examination seating plans</Link>
                <Link href="/school-report-card-software" className="font-bold text-orange-700 underline underline-offset-4">Explore report-card workflows</Link>
              </div>
              <Link href="/contact" className="btn-primary mt-6">Request an examination demo <ArrowRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    )}
    {path === '/admission-crm' && <section className="bg-orange-50/60 py-16 md:py-20"><div className="mx-auto max-w-7xl px-5 md:px-8"><span className="brand-kicker">Admissions, assessments and conversion</span><h2 className="mt-4 max-w-4xl text-3xl font-black text-slate-950 md:text-5xl">From first enquiry to a confirmed admission — including AI entrance tests.</h2><p className="mt-5 max-w-3xl leading-8 text-slate-600">EduBridge brings the complete admission follow-up record, AI-assisted entrance test creation, online applicant attempts and automatic scoring of eligible questions together with student admission conversion.</p><div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[['Enquiries & prospect records','Capture prospective student details and track each admission enquiry.'],['Complete follow-up history','Keep follow-up notes and enquiry progress in one place.'],['AI entrance test generation','Create entrance-test questions with AI assistance and staff review.'],['Online entrance tests','Let applicants attempt configured assessments online.'],['Automatic entrance results','Automatically score auto-gradable questions and review outcomes.'],['Convert to admission','Move successful applicants into connected student ERP records.']].map(([title,description])=><article key={title} className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm"><h3 className="text-lg font-black text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{description}</p></article>)}</div><div className="mt-9 flex flex-wrap gap-3"><Link href="/school-admission-management-software" className="btn-primary">Explore the complete admission workflow <ArrowRight size={18}/></Link><a href="https://www.youtube.com/watch?v=3VY6eYMfHro" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-800">Watch entrance assessment video</a></div></div></section>}
    <section className="bg-slate-50 py-16"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="grid gap-6 md:grid-cols-3">{[['Connected by design','Modules share institution, student, staff and role context instead of living as isolated tools.'],['Mobile where it matters', path === '/admission-crm' ? 'Access admissions CRM through supported desktop and mobile browsers.' : 'Extend day-to-day workflows through role-based iOS and Android experiences.'],['Built to evolve','Use the modules you need now and expand the platform as your institution grows.']].map(([t,d])=><div key={t} className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="font-bold text-slate-950">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{d}</p></div>)}</div></div></section><FinalCTA/>
  </main><Footer/></div>
}
