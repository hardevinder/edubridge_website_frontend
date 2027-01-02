import { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import SEOHead from '../SEOHead';
import LiteYouTube from '../LiteYouTube';
import RoleDemo from './RoleDemo';
import { blocks } from './blocks';
import { roleIcons } from './roleIcons';
import { roleHref, roleNav, roleGroups } from '../../data/roleNav';
import { openDemo } from '../../utils/track';
import s from '../../styles/Roles.module.css';

const SITE = 'https://www.edubridgeerp.in';
const names = Object.fromEntries(roleNav.map(([slug, name]) => [slug, name]));
const levels = { Full: 'good', Approve: 'mid', Edit: 'mid', View: 'info', Own: 'info', None: 'none' };
const edition = { both: 'Schools and colleges', school: 'School edition', college: 'College edition' };

function Head({ id, kick, children, text, dark }) {
  return (
    <div className="max-w-3xl">
      {kick && <p className={`${s.kick} ${dark ? '!text-orange-300' : ''}`}>{kick}</p>}
      <h2 id={id} className={`mt-2 text-3xl font-black leading-tight tracking-tight md:text-[2.6rem] ${dark ? 'text-white' : 'text-slate-950'}`}>{children}</h2>
      {text && <p className={`mt-4 text-lg leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
    </div>
  );
}

function DayRoute({ day }) {
  const [at, setAt] = useState(0);
  const [time, title, , next] = day[at];
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
      <ol className={s.route}>
        {day.map(([t, name, text], i) => (
          <li key={name}>
            <time>{t}</time>
            <button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              <b className="text-lg text-white">{name}</b>
              <span className="mt-1 block leading-7 text-slate-300">{text}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="self-start rounded-2xl border border-slate-700 bg-slate-900 p-6 lg:sticky lg:top-28">
        <p className="text-sm font-bold text-orange-300">Step {at + 1} of {day.length}</p>
        <div aria-live="polite">
          <p className="mt-3 text-xl font-black text-white">{time}: {title}</p>
          <p className="mt-5 text-sm font-bold text-slate-400">What happens next</p>
          <p className="mt-1 text-lg leading-7 text-white">{next}.</p>
        </div>
        <button type="button" onClick={() => setAt((at + 1) % day.length)} className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 font-bold text-slate-950 transition hover:bg-orange-100">
          {at + 1 < day.length ? 'Next step' : 'Back to the start'} <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// One layout for every role. The words, the demonstration and the figures come from data/roles/*.js.
export default function RolePage({ role, c }) {
  const { slug, title: name, category, where, people } = role;
  const Icon = roleIcons[slug];
  const Chart = blocks.chart;
  const chart = c.demo.tabs.flatMap((t) => t.blocks).filter((b) => b.t === 'chart').at(-1);
  const group = roleGroups.find((g) => g.id === category);
  const siblings = roleNav.filter((r) => r[2] === category && r[0] !== slug);
  const related = [...new Set([...c.near, ...siblings.map((r) => r[0])])];
  const url = `${SITE}/roles/${slug}`;
  const book = (source) => openDemo(source, {
    product: slug.startsWith('admission') ? 'Admissions CRM' : where === 'college' ? 'College ERP' : 'School ERP',
    institutionGroup: where === 'college' ? 'COLLEGE' : 'SCHOOL',
    message: `I would like to see the ${name} workspace.`,
  });
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.description, inLanguage: 'en-IN', breadcrumb: { '@id': `${url}#breadcrumb` } },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [['Home', `${SITE}/`], ['Roles', `${SITE}/roles`], [c.crumb || name, url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: c.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  const wrap = 'mx-auto max-w-7xl px-5 md:px-8';

  return (
    <div className={`bg-white text-slate-800 ${s[category]}`}>
      <SEOHead title={c.title} exactTitle description={c.description} path={`/roles/${slug}`} keywords={c.keywords} image={`/images/roles/${slug}.jpg`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main>
        <section className={`${s.hero} pb-12 pt-6 md:pb-16 md:pt-8`}>
          <div className={wrap}>
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-600">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true">/</li>
                <li><Link href="/roles" className="hover:underline">Roles</Link></li><li aria-hidden="true">/</li>
                <li aria-current="page" className="text-slate-900">{c.crumb || name}</li>
              </ol>
            </nav>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-14">
              <div>
                <p className="flex items-center gap-3 font-bold text-slate-700"><span className={s.icon}><Icon size={21} aria-hidden="true" /></span><span>{name}<small className="block font-semibold text-slate-600">{edition[where]}</small></span></p>
                <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-slate-950 md:text-[3.4rem]">{c.h1}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{c.lead}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => book('role_hero')} className="btn-primary">Book a live demo <ArrowRight size={18} aria-hidden="true" /></button>
                  <a href="#demo" className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-300 bg-white px-6 font-bold text-slate-900 transition hover:border-slate-900">Try it on this page <ArrowDown size={17} aria-hidden="true" /></a>
                </div>
              </div>
              <div className={s.briefing}>
                <p className="flex items-baseline justify-between gap-3 text-sm font-semibold text-slate-300"><span>{c.brief.at}</span><span>Sample data</span></p>
                <p className="mb-4 mt-1 text-lg font-black">{c.brief.title}</p>
                <ul>{c.brief.rows.map(([v, label, note]) => <li key={label}><b>{v}</b><span className="font-semibold">{label}<small>{note}</small></span></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="scroll-mt-20 py-14 md:py-20" aria-labelledby="demo-title">
          <div className={wrap}>
            <Head id="demo-title" kick="Working demonstration" text="Names, numbers and records here are invented. Nothing you do is saved or sent.">Try the screens {people} use</Head>
            <div className="mt-8"><RoleDemo key={slug} demo={c.demo} /></div>
          </div>
        </section>

        {c.video && (
          <section id="video" className="scroll-mt-20 bg-slate-50 py-14 md:py-20" aria-labelledby="video-title">
            <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]`}>
              <Head id="video-title" kick={`Product walkthrough, ${c.video.length}`} text={c.video.text}>{c.video.heading}</Head>
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-950 shadow-xl"><LiteYouTube videoId={c.video.id} title={c.video.title} /></div>
            </div>
          </section>
        )}

        <section className="bg-slate-50 py-14 md:py-20" aria-labelledby="pains-title">
          <div className={wrap}>
            <Head id="pains-title" kick="Daily challenges">What gets in the way, and what EduBridge does about it</Head>
            <ul className={`${s.ledger} mt-9`}>{c.pains.map(([pain, fix]) => <li key={pain}><h3>{pain}</h3><p>{fix}</p></li>)}</ul>
          </div>
        </section>

        <section className="bg-slate-950 py-14 md:py-20" aria-labelledby="day-title">
          <div className={wrap}>
            <Head id="day-title" kick="Daily workflow" dark>{c.dayTitle || 'One working day, step by step'}</Head>
            <DayRoute day={c.day} />
          </div>
        </section>

        <section className="py-14 md:py-20" aria-labelledby="duties-title">
          <div className={wrap}>
            <Head id="duties-title" kick="Features and responsibilities">What {people} can do in EduBridge</Head>
            <div className={`${s.duties} mt-10`}>{c.duties.map(([h, items]) => <div key={h}><h3>{h}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
          </div>
        </section>

        <section className="bg-slate-50 py-14 md:py-20" aria-labelledby="reports-title">
          <div className={`${wrap} grid gap-12 ${chart ? 'lg:grid-cols-[1.35fr_.65fr]' : ''}`}>
            <div>
              <Head id="reports-title" kick="Reports and analytics">Questions you can answer from the records</Head>
              <table className={`${s.sheet} mt-8`}>
                <thead><tr><th scope="col">Report</th><th scope="col">The question it answers</th><th scope="col">Available as</th></tr></thead>
                <tbody>{c.reports.map(([n, q, f]) => <tr key={n}><th scope="row">{n}</th><td>{q}</td><td className="text-slate-600">{f}</td></tr>)}</tbody>
              </table>
            </div>
            {chart && <div className={`${s.figure} self-end`}><Chart b={chart} /><p className="mt-4 text-sm font-semibold text-slate-600">Sample data</p></div>}
          </div>
        </section>

        <section className="py-14 md:py-20" aria-labelledby="access-title">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[.8fr_1.2fr]`}>
            <div>
              <Head id="access-title" kick="Permissions" text={c.accessNote}>What this login can open</Head>
              <p className="mt-4 leading-7 text-slate-600">These are the usual starting rights. Your administrator can change them in <Link href="/modules/multi-role-access-control" className="font-bold text-slate-900 underline underline-offset-4">Roles &amp; Permissions</Link>.</p>
            </div>
            <table className={s.sheet}>
              <thead><tr><th scope="col">Area</th><th scope="col">Access</th><th scope="col">Note</th></tr></thead>
              <tbody>{c.access.map(([area, level, note]) => <tr key={area}><th scope="row">{area}</th><td><span className={`${s.level} ${s[levels[level]]}`}>{level === 'None' ? 'No access' : level === 'Own' ? 'Own only' : level}</span></td><td className="text-slate-600">{note}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="border-t border-slate-200 py-14 md:py-20" aria-labelledby="works-title">
          <div className={wrap}>
            <Head id="works-title" kick="Working together">Who shares these records with you</Head>
            <ul className={`${s.works} mt-9`}>{c.works.map(([to, gives, gets]) => <li key={to}><Link href={roleHref(to)}>{names[to]}</Link><span><b>You give:</b> {gives}</span><span><b>You get:</b> {gets}</span></li>)}</ul>
          </div>
        </section>

        <section className={`${s.tint} py-14 md:py-20`} aria-labelledby="gains-title">
          <div className={wrap}>
            <Head id="gains-title" kick="Benefits">What your institution gains</Head>
            <div className="mt-9 grid gap-8 md:grid-cols-3">{c.gains.map(([h, text]) => <div key={h} className={s.gain}><h3 className="text-xl font-black text-slate-950">{h}</h3><p className="mt-2 leading-7 text-slate-700">{text}</p></div>)}</div>
            <div className="mt-12 max-w-4xl">
              <h3 className="font-black text-slate-950">Good to know before you decide</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">{c.limits.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20" aria-labelledby="faq-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[.7fr_1.3fr]`}>
            <Head id="faq-title" kick="Questions">Questions {people} ask us</Head>
            <div className="border-t border-slate-200">
              {c.faqs.map(([q, a]) => (
                <details key={q} className={s.faq}>
                  <summary><h3>{q}</h3><ChevronDown size={20} aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-14 md:py-20" aria-labelledby="links-title">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1.3fr_.7fr]`}>
            <div>
              <h2 id="links-title" className="text-2xl font-black text-slate-950 md:text-3xl">Modules behind this workspace</h2>
              <ul className={`${s.links} mt-6`}>{c.links.map(([href, t, text]) => <li key={href}><Link href={href}><span><b>{t}</b><small>{text}</small></span><ArrowRight size={18} aria-hidden="true" /></Link></li>)}</ul>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-950 md:text-3xl">Related roles</h2>
              <ul className="mt-6 flex flex-wrap gap-2">{related.map((r) => <li key={r}><Link href={roleHref(r)} className={s.chip}>{names[r]}</Link></li>)}</ul>
              <Link href="/roles" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-bold text-slate-900 underline underline-offset-4">View all {roleNav.length} roles</Link>
              <p className="mt-2 text-sm text-slate-600">Group: {group.label}</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-14 text-white md:py-20" aria-labelledby="cta-title">
          <div className={`${wrap} flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center`}>
            <div className="max-w-3xl">
              <h2 id="cta-title" className="text-3xl font-black leading-tight tracking-tight md:text-[2.6rem]">{c.cta[0]}</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">{c.cta[1]}</p>
            </div>
            <button type="button" onClick={() => book('role_final')} className="btn-primary shrink-0">Book a live demo <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
