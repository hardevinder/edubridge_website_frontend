import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RoleCard from './roles/RoleCard';
import { roleMap, roles } from '../data/roleCatalog';

const shown = ['principal', 'teacher', 'front-office', 'accounts', 'examination', 'hod', 'iqac-coordinator', 'parent'];

// A short selection of roles. The complete, searchable list is the /roles page.
export default function RoleCatalog({ slugs = shown }) {
  return (
    <div>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{slugs.map((slug) => <li key={slug}><RoleCard role={roleMap[slug]} /></li>)}</ul>
      <p className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-slate-600">The figures on the cards are sample data.</span>
        <Link href="/roles" className="inline-flex min-h-[44px] items-center gap-2 font-bold text-slate-950 underline decoration-orange-400 decoration-2 underline-offset-4">View all {roles.length} roles <ArrowRight size={18} aria-hidden="true" /></Link>
      </p>
    </div>
  );
}
