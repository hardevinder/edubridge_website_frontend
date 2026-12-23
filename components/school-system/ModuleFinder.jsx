import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { Panel, Tabs } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const Row = ({ m }) => <li>{m.href ? <Link href={m.href} className={s.module}><b>{m.title}</b>{m.summary && <span>{m.summary}</span>}</Link> : <div className={s.module}><b>{m.title}</b>{m.summary && <span>{m.summary}</span>}</div>}</li>;

// `groups` comes from getStaticProps: [{ id, name, blurb, pages, modules: [{ title, summary, href }] }].
export default function ModuleFinder({ groups, example = 'gate pass or concession' }) {
  const [id, setId] = useState(groups[0].id);
  const [q, setQ] = useState('');
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? groups.flatMap((g) => g.modules.map((m) => [m, `${m.title} ${m.summary} ${g.name}`.toLowerCase()])).filter(([, t]) => words.every((w) => t.includes(w))).map(([m]) => m) : null;

  return (
    <div>
      <label className={s.search}><Search size={19} aria-hidden="true" /><span className="sr-only">Search all modules</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search modules, for example ${example}`} /></label>
      <p className="sr-only" role="status">{hits ? `${hits.length} modules found` : ''}</p>
      {hits && (
        <div className="mt-6">
          {hits.length ? <><p className="mb-3 font-bold text-[#0b1736]">{hits.length} {hits.length === 1 ? 'module' : 'modules'} for “{q.trim()}”</p><ul className={s.modules}>{hits.map((m) => <Row key={m.title} m={m} />)}</ul></>
            : <p className="rounded-2xl bg-white p-6 leading-7 text-slate-700">No module matches “{q.trim()}”. Try a shorter word, or <Link href="/contact" className={s.link}>ask us about it</Link>.</p>}
        </div>
      )}
      <div hidden={!!hits} className="mt-6">
        <div className="grid gap-6 lg:grid-cols-[285px_1fr] lg:gap-10">
          <Tabs items={groups.map((g) => ({ id: g.id, node: <><span>{g.name}</span><small>{g.modules.length}</small></> }))} value={id} onChange={setId} label="Module categories" idBase="mod" vertical className={s.cats} itemClass={s.cat} onClass={s.catOn} />
          <div className="min-w-0">
            {groups.map((g) => (
              <Panel key={g.id} id={g.id} idBase="mod" value={id} className={s.swap}>
                <h3 className="text-2xl font-black text-[#0b1736]">{g.name}</h3>
                <p className="mt-2 max-w-2xl leading-7 text-slate-700">{g.blurb}</p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{g.pages.map(([h, l]) => <Link key={h} href={h} className={s.link}>{l} <ArrowRight size={15} aria-hidden="true" /></Link>)}</p>
                <ul className={`${s.modules} mt-5`}>{g.modules.map((m) => <Row key={m.title} m={m} />)}</ul>
              </Panel>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
