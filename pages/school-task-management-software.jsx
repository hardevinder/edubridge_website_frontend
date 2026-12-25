import { useEffect, useReducer } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, BellRing, CalendarCheck, Inbox, MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import Hero from '../components/tasks/Hero';
import Command from '../components/tasks/Command';
import Board, { Assign } from '../components/tasks/Board';
import { MyActions, Phones, Roles } from '../components/tasks/People';
import { Analytics, AnnualReport, Calendar, Compare, Duties, Institutions } from '../components/tasks/Records';
import { Truth } from '../components/tasks/ui';
import { initial, reducer } from '../components/tasks/store';
import { alerts, connections, faqs } from '../data/departmentTasks';
import { openDemo, track } from '../utils/track';
import s from '../styles/Tasks.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/school-task-management-software';
const pageUrl = `${base}${path}`;
const title = 'Task & Department Management Software for Schools & Colleges';
const description = 'Assign staff tasks, manage departments, track duties and approvals, monitor progress and organize annual department reports with EduBridge ERP.';
const ogImage = '/images/og-task-management.jpg';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge task and department management for our institution.')}`;

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Task and Department Management', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School task management software', operatingSystem: 'Web, Android, iOS', description, publisher: { '@id': `${base}/#organization` }, featureList: ['Tasks with owner, priority, deadline and status', 'Department workspaces with head and members', 'Department events with approval and staff duties', 'Achievements with verification', 'Annual department report for each session', 'My Actions inbox on web and mobile'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Modules', `${base}/modules`], ['Task and Department Management', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];

const demo = (where) => { track('cta_click', { cta: `tasks_${where}` }); openDemo(`tasks_${where}`, { enquirySource: `task-management:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const Links = ({ items }) => <ul className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">{items.map(([href, t, x]) => <li key={href} className="border-t border-slate-300"><Link href={href} className="group flex h-full items-start justify-between gap-4 py-4"><span><b className="block text-lg text-slate-950 group-hover:underline">{t}</b><span className="leading-7 text-slate-700">{x}</span></span><ArrowRight size={18} aria-hidden="true" className="mt-1.5 shrink-0 text-[var(--main)]" /></Link></li>)}</ul>;

export default function TaskManagementPage() {
  const [st, act] = useReducer(reducer, null, initial);
  // On smaller laptops the WhatsApp button would sit on the demo controls, so it steps aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1439px)');
    const set = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); set(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main [data-nosnippet]').forEach((x) => io.observe(x)); narrow.addEventListener('change', set);
    return () => { io.disconnect(); narrow.removeEventListener('change', set); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['school task management software', 'college task management software', 'school department management software', 'staff task management system for schools', 'HOD management software', 'school workflow management software', 'department annual report software']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.page}>
          <Hero onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'tasks_explore' })} />

          <section id="dashboard" className={`${s.dark} scroll-mt-16 border-t border-white/10 py-14 md:py-20`} aria-labelledby="dash-title">
            <div className={wrap}><Head id="dash-title" dark sub="Pick any department to see its tasks, people and plans. This is an interactive demo with a fictional school. Nothing you do is saved or sent.">The principal’s command center</Head><div className="mt-10"><Command st={st} act={act} /></div></div>
          </section>

          <section id="assign" className={sec} aria-labelledby="assign-title">
            <div className={wrap}><Head id="assign-title" sub="Choose who, what and by when. The task lands in the department at once, and every figure on this page follows it.">Assign a staff task and watch it arrive</Head><div className="mt-10"><Assign st={st} act={act} onAssign={() => track('task_demo_assign')} /></div></div>
          </section>

          <section id="board" className={`${s.tint} ${sec}`} aria-labelledby="board-title">
            <div className={wrap}><Head id="board-title" sub="Use the buttons on a card, or drag it to another column on a computer.">Follow every task to the finish</Head><div className="mt-8"><Board st={st} act={act} /></div></div>
          </section>

          <section id="compare" className={`bg-[#dfe5f7] ${sec} overflow-hidden`} aria-labelledby="cmp-title">
            <div className={wrap}><Head id="cmp-title">From “who was doing this?” to a clear answer</Head><div className="mt-8"><Compare /></div></div>
          </section>

          <section id="roles" className={`${s.tint} ${sec}`} aria-labelledby="roles-title">
            <div className={wrap}><Head id="roles-title" sub="Four desks, one set of records. Change something in one view and the others follow.">A workspace for each role</Head><div className="mt-8"><Roles st={st} act={act} onPick={(role) => track('task_demo_role', { role })} /></div></div>
          </section>

          <section id="my-actions" className={`${s.dark} ${sec}`} aria-labelledby="act-title">
            <div className={wrap}><Head id="act-title" dark sub="Nobody should have to open six modules to find out what is pending. Open an item, decide, and it leaves the list on both screens.">My Actions: everything waiting for you, in one place</Head><div className="mt-8"><MyActions st={st} act={act} /></div>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"><button type="button" onClick={() => demo('my_actions')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button><Link href="/modules/action-inbox" className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">More about My Actions</Link></div></div>
          </section>

          <section id="departments" className={sec} aria-labelledby="dept-title">
            <div className={wrap}><Head id="dept-title" sub="You create the departments and name their heads. Each one gets a team, tasks, events, stock, achievements and an annual report.">Department management for schools and colleges</Head><div className="mt-8"><Institutions /></div></div>
          </section>

          <section id="duties" className={`${s.tint} ${sec}`} aria-labelledby="duty-title">
            <div className={wrap}><Head id="duty-title" sub="A duty in writing says who, where and when. The person acknowledges it, and the official who gave it can see that they did.">Staff duties without verbal instructions</Head><div className="mt-10"><Duties /></div></div>
          </section>

          <section id="events" className={sec} aria-labelledby="ev-title">
            <div className={wrap}><Head id="ev-title" sub="The HOD submits the plan. Once it is approved, it enters the academic calendar and the staff duties begin.">Plan department events and keep the achievements</Head><div className="mt-8"><Calendar st={st} act={act} /></div></div>
          </section>

          <section id="annual-report" className={`bg-[#dfe5f7] ${sec}`} aria-labelledby="rep-title">
            <div className={wrap}><Head id="rep-title" sub="Events and achievements are recorded as they happen, so the annual report is a selection, not a month of searching.">The department annual report, built from the year’s work</Head><div className="mt-10"><AnnualReport st={st} onPrint={(dept) => track('task_demo_report_print', { dept })} /></div>
              <p className="mt-10 max-w-3xl text-lg leading-8 text-slate-800">For colleges, the same departments are used in <Link href="/iqac-management-software" className="font-bold underline underline-offset-4">IQAC management</Link> and <Link href="/naac-record-keeping-software" className="font-bold underline underline-offset-4">NAAC record keeping</Link>, where activities, actions and evidence are kept for accreditation. The department report itself is a separate document.</p></div>
          </section>

          <section id="analytics" className={`${s.tint} ${sec}`} aria-labelledby="an-title">
            <div className={wrap}><Head id="an-title" sub="Use the figures to plan workload and offer help early. A completion rate alone does not describe how well someone works.">Department analytics for better planning</Head><div className="mt-8"><Analytics st={st} /></div>
              <div className="mt-8"><Truth>These charts are a demo. August to December are sample figures, and January follows what you do on this page. The ERP today gives each department counts of pending and overdue tasks, coming events, achievements, stock, lesson plans and syllabus plans. It does not yet chart monthly trends or on-time completion.</Truth></div></div>
          </section>

          <section id="mobile" className={sec} aria-labelledby="mob-title">
            <div className={wrap}><Head id="mob-title" sub="Assign, start, complete and follow up from the phone app. These phones show the demo you have been using.">Department work, away from the desk</Head><div className="mt-12"><Phones st={st} act={act} /></div>
              <h3 className="mt-16 text-2xl font-black text-slate-950 md:text-3xl">How people find out</h3><dl className="mt-5 max-w-5xl">{alerts.map(([k, v, way]) => <div key={k} className="grid grid-cols-1 gap-x-10 gap-y-1 border-t border-slate-300 py-4 md:grid-cols-2"><dt className="flex gap-3 text-lg font-bold text-slate-950">{way === 'yes' ? <BellRing size={20} aria-hidden="true" className="mt-1 shrink-0 text-[#cc4a10]" /> : <Inbox size={20} aria-hidden="true" className="mt-1 shrink-0 text-[var(--main)]" />}{k}</dt><dd className="leading-7 text-slate-700">{v}.</dd></div>)}</dl>
              <p className="mt-5 max-w-3xl leading-7 text-slate-700">Separate alerts for coming deadlines, submitted work and event reminders are not sent for department tasks yet.</p></div>
          </section>

          <section id="ai" className={`${s.dark} ${sec}`} aria-labelledby="ai-title">
            <div className={`${wrap} grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16`}><div><Head id="ai-title" dark>AI reads the list. People make the decisions.</Head><p className="mt-5 text-lg leading-8 text-white/85">Ask the EduBridge assistant what is waiting, and it answers from the records your role can see. It does not assign tasks, suggest workflows or judge staff.</p></div>
              <div className="space-y-4"><div className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-none bg-[var(--main)] px-5 py-3 text-lg font-bold">What is pending with me?</div><div className="max-w-[92%] rounded-3xl rounded-bl-none bg-white p-5 text-slate-900"><p className="font-bold">Four approvals are waiting for you. The nearest is the Class 9 Science syllabus plan, due 12 January.</p><p className="mt-2 text-sm text-slate-600">Example answer, with links to the records.</p></div>
                <p className="leading-7 text-white/85">In colleges where AI drafting is switched on, the IQAC office can also draft minutes, action taken reports and a yearly quality summary from its own records. A person checks every draft. <Link href="/ai-school-management-software" className="font-bold text-white underline underline-offset-4">See EduBridge AI</Link></p></div></div>
          </section>

          <section id="erp" className={sec} aria-labelledby="erp-title">
            <div className={wrap}><Head id="erp-title">Connected to the rest of your ERP</Head><h3 className="mt-10 text-xl font-black text-slate-950">Shares records with your departments</h3><div className="mt-4"><Links items={connections.shared} /></div><h3 className="mt-12 text-xl font-black text-slate-950">Works beside them, in the same platform</h3><div className="mt-4"><Links items={connections.beside} /></div></div>
          </section>

          <section id="faq" className={`${s.tint} ${sec}`} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about task and department management</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], i) => <details key={q} className="home-faq group" open={i === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition group-open:rotate-45">+</span></summary><p>{a}</p></details>)}</div></div>
          </section>

          <BrochurePairCTA location="task_management_page" className="bg-[var(--tint)] pb-16 md:pb-24" />

          <section className="bg-[var(--main)] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Give every responsibility a name and a date</h2><p className="mt-6 max-w-2xl text-lg leading-8">Tell us how your departments work today. We will show you the same week inside EduBridge.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-slate-100"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 font-bold ring-1 ring-inset ring-white/70 hover:bg-white/10"><MessageCircle size={18} aria-hidden="true" /> Talk to Our Team</a><a href="tel:+919417873297" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline-offset-4 hover:underline"><Phone size={18} aria-hidden="true" /> +91 94178 73297</a></div></div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
