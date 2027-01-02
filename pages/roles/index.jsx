import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SEOHead from '../../components/SEOHead';
import RoleCard from '../../components/roles/RoleCard';
import RoleDemo from '../../components/roles/RoleDemo';
import { roleCategories, roleMap, roles } from '../../data/roleCatalog';
import { openDemo } from '../../utils/track';
import s from '../../styles/Roles.module.css';

const SITE = 'https://www.edubridgeerp.in';
const title = 'ERP for Every School & College Role | EduBridge';
const description = `${roles.length} role workspaces in one school and college ERP: principal, teacher, accountant, front office, IQAC, placement, parents and more. Try each one online.`;
const about = {
  leadership: 'For the people who decide, approve and answer for the institution.',
  academic: 'For teaching, examinations and student support.',
  operations: 'For the desks, stores, buses and offices that keep the day running.',
  college: 'For accreditation, placement, alumni and residential life. College edition.',
  community: 'For learners and families, and for the school that gives them access.',
};
const scopes = [['all', 'All roles'], ['school', 'Schools'], ['college', 'Colleges']];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', '@id': `${SITE}/roles#webpage`, url: `${SITE}/roles`, name: title, description, breadcrumb: { '@id': `${SITE}/roles#breadcrumb` }, mainEntity: { '@id': `${SITE}/roles#list` } },
    { '@type': 'BreadcrumbList', '@id': `${SITE}/roles#breadcrumb`, itemListElement: [['Home', `${SITE}/`], ['Roles', `${SITE}/roles`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    { '@type': 'ItemList', '@id': `${SITE}/roles#list`, numberOfItems: roles.length, itemListElement: roles.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, url: `${SITE}/roles/${r.slug}` })) },
  ],
};

export default function RolesPage({ previews }) {
  const [scope, setScope] = useState('all');
  const [query, setQuery] = useState('');
  const [live, setLive] = useState(previews[0].slug);
  const preview = previews.find((p) => p.slug === live);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = roles.filter((r) => (scope === 'all' || r.where === 'both' || r.where === scope)
    && words.every((w) => `${r.title} ${r.eyebrow} ${r.summary} ${r.words}`.toLowerCase().includes(w)));
  const book = (source) => openDemo(source, { institutionGroup: scope === 'college' ? 'COLLEGE' : 'SCHOOL', product: scope === 'college' ? 'College ERP' : 'School ERP' });
  const wrap = 'mx-auto max-w-7xl px-5 md:px-8';

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path="/roles" image="/images/roles/roles.jpg" keywords={['school ERP roles', 'college ERP roles', 'role based school ERP', 'school ERP for principals and teachers']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main>
        <section className="bg-slate-950 pb-14 pt-6 text-white md:pb-20 md:pt-8">
          <div className={wrap}>
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-300"><ol className="flex gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-white">Roles</li></ol></nav>
            <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.3fr_.7fr]">
              <h1 className="text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">One ERP. Every Role. One Connected Institution.</h1>
              <div>
                <p className="text-lg leading-8 text-slate-300">A principal, a cashier and a parent should not see the same screen. Choose a role and try its workspace, with sample data.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={() => book('roles_hero')} className="btn-primary">Book a live demo <ArrowRight size={18} aria-hidden="true" /></button>
                  <a href="#directory" className="inline-flex min-h-[48px] items-center rounded-full border border-slate-500 px-6 font-bold text-white transition hover:border-white">Find my role</a>
                </div>
              </div>
            </div>
            <h2 className="mt-12 text-xl font-black">Look inside four workspaces</h2>
            <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Choose a workspace to preview">
              {previews.map((p) => <button key={p.slug} type="button" aria-pressed={p.slug === live} onClick={() => setLive(p.slug)} className="min-h-[44px] rounded-lg border border-slate-600 px-4 font-bold text-slate-200 transition hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-slate-950">{roleMap[p.slug].title}</button>)}
            </div>
            <div className={`mt-4 ${s[roleMap[live].category]}`}><RoleDemo key={live} demo={preview.demo} compact /></div>
            <p className="mt-4 text-slate-300">This is a part of the workspace. <Link href={`/roles/${live}`} className="font-bold text-white underline underline-offset-4">Open the full {roleMap[live].title} page</Link></p>
          </div>
        </section>

        <section id="directory" className="scroll-mt-20 bg-slate-50 py-14 md:py-20" aria-labelledby="directory-title">
          <div className={wrap}>
            <h2 id="directory-title" className="text-3xl font-black tracking-tight text-slate-950 md:text-[2.6rem]">Find your role</h2>
            <div className={`${s.tools} mt-7`}>
              <label className="relative"><span className="sr-only">Search roles</span><Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Receptionist, warden, cashier…" /></label>
              <div className={s.seg3} role="group" aria-label="Type of institution">{scopes.map(([id, label]) => <button key={id} type="button" aria-pressed={scope === id} onClick={() => setScope(id)}>{label}</button>)}</div>
            </div>
            <p className="mt-4 text-slate-600"><span role="status">{found.length} of {roles.length} roles.</span> Figures on the cards are sample data.</p>
            <nav aria-label="Role groups" className={`${s.jump} mt-2`}>{roleCategories.filter((g) => found.some((r) => r.category === g.id)).map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}</nav>

            {roleCategories.map((g) => {
              const list = found.filter((r) => r.category === g.id);
              return list.length > 0 && (
                <section key={g.id} id={g.id} className="scroll-mt-24 pt-10" aria-labelledby={`group-${g.id}`}>
                  <h3 id={`group-${g.id}`} className="text-2xl font-black text-slate-950">{g.label}</h3>
                  <p className="mt-1 text-slate-600">{about[g.id]}</p>
                  <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map((r) => <li key={r.slug}><RoleCard role={r} heading="h4" /></li>)}</ul>
                </section>
              );
            })}
            {!found.length && (
              <div className="mt-8 rounded-2xl border border-slate-300 bg-white p-8">
                <p className="text-lg font-bold text-slate-950">No role matches “{query}”.</p>
                <p className="mt-2 leading-7 text-slate-600">Try a simpler word, or tell us about the job. Access can be set for posts that are not listed here.</p>
                <button type="button" onClick={() => { setQuery(''); setScope('all'); }} className="mt-4 min-h-[44px] font-bold text-slate-950 underline underline-offset-4">Show all roles</button>
              </div>
            )}
          </div>
        </section>

        <section className="py-14 md:py-20" aria-labelledby="shared-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr]`}>
            <div>
              <h2 id="shared-title" className="text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-[2.6rem]">One entry, seen by the right people</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">Roles are different views of the same records. Follow one absence through the school.</p>
              <p className="mt-4 leading-7 text-slate-600">What each login can open is set under <Link href="/modules/multi-role-access-control" className="font-bold text-slate-900 underline underline-offset-4">Roles &amp; Permissions</Link>.</p>
            </div>
            <ol className={`${s.works} ${s.academic}`}>
              {[['class-teacher', 'Marks Zoya on leave in the morning register.', '8:05 AM'], ['parent', 'Sees the register in the family app and sends a leave request.', '8:12 AM'], ['coordinator', 'Notices three days of absence in the class report.', '11:00 AM'], ['health-staff', 'Reads the health update from home and verifies it.', '12:30 PM'], ['principal', 'Finds the day’s attendance already complete.', '1:00 PM']].map(([slug, text, time]) => (
                <li key={slug}><Link href={`/roles/${slug}`}>{roleMap[slug].title}</Link><span className="lg:col-span-1">{text}</span><span>{time}</span></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-slate-950 py-14 text-white md:py-20" aria-labelledby="roles-cta">
          <div className={`${wrap} flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center`}>
            <div className="max-w-3xl">
              <h2 id="roles-cta" className="text-3xl font-black leading-tight tracking-tight md:text-[2.6rem]">Bring three people from your team</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">A teacher, an accountant and someone from the front desk are a good start. Each will see their own screen in one demo.</p>
            </div>
            <button type="button" onClick={() => book('roles_final')} className="btn-primary shrink-0">Book a live demo <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export async function getStaticProps() {
  const { leadership } = await import('../../data/roles/leadership');
  const { operations } = await import('../../data/roles/operations');
  const { college } = await import('../../data/roles/college');
  const short = (demo) => ({ ...demo, tabs: demo.tabs.slice(0, 3) });
  return { props: { previews: [['principal', leadership], ['front-office', operations], ['accounts', operations], ['placement-officer', college]].map(([slug, group]) => ({ slug, demo: short(group[slug].demo) })) } };
}
