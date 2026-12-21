import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';

// Searchable module directory used on the brochure landing pages.
// groups: [{ id, label, description, modules: [{ title, href, note? }] }]. Server-rendered, so every
// module name and link is in the HTML; search only filters what is already there.
export default function ModuleDirectory({ groups, placeholder = 'Search modules', openCount = 2 }) {
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const filtered = useMemo(
    () => groups.map((g) => ({ ...g, modules: term ? g.modules.filter((m) => m.title.toLowerCase().includes(term) || g.label.toLowerCase().includes(term)) : g.modules })).filter((g) => g.modules.length),
    [groups, term],
  );
  const count = filtered.reduce((n, g) => n + g.modules.length, 0);
  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="module-search" className="sr-only">Search modules</label>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input id="module-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-11 text-sm shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
        {q && <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Clear search"><X size={16} /></button>}
      </div>
      <p className="mt-3 text-sm text-slate-500" aria-live="polite">{term ? `${count} module${count === 1 ? '' : 's'} match “${q.trim()}”` : `${count} modules in ${groups.length} functional areas`}</p>
      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        {filtered.map((g, i) => (
          <details key={g.id} className="group rounded-2xl border border-slate-200 bg-white open:shadow-md" open={Boolean(term) || i < openCount}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span>
                <h3 className="text-base font-black text-slate-950">{g.label} <span className="ml-1 rounded-full bg-orange-50 px-2 py-0.5 text-xs font-black text-orange-700">{g.modules.length}</span></h3>
                <span className="mt-1 block text-sm text-slate-500">{g.description}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" aria-hidden="true" />
            </summary>
            <ul className="grid gap-x-4 gap-y-1 border-t border-slate-100 px-5 pb-5 pt-3 sm:grid-cols-2">
              {g.modules.map((m) => (
                <li key={m.title}>
                  <Link href={m.href} className="flex items-start gap-2 rounded-lg py-1.5 text-sm font-semibold text-slate-700 hover:text-orange-700">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-orange-500" aria-hidden="true" /> <span>{m.title}{m.note && <span className="ml-1 text-xs font-bold text-amber-600">{m.note}</span>}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
