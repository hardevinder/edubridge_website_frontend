import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { concepts } from '../../data/schoolWebsite';
import { track } from '../../utils/track';
import LazyPart from './LazyPart';
import s from '../../styles/SchoolWebsite.module.css';

const load = () => import('./ConceptSites');
// All six descriptions are in the page's HTML. Only the chosen design is running.
export default function Concepts({ onAsk }) {
  const [id, setId] = useState('boarding'); const x = concepts.find((v) => v.id === id);
  return <>
    <ul className={s.picks}>{concepts.map((v) => <li key={v.id} data-on={v.id === id}><button type="button" aria-pressed={v.id === id} aria-controls="concept-view" onClick={() => { setId(v.id); track('sw_concept', { concept: v.id }); const box = document.getElementById('concept-view'); if (box.getBoundingClientRect().top > window.innerHeight * 0.75) box.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }}><Image src={`/images/school-website/${v.id}-school-website-design.webp`} alt={`${v.name} website design concept`} width={960} height={600} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px" /><h3>{v.name}</h3></button><p>{v.idea}</p><p><b>Suits:</b> {v.fit}</p></li>)}</ul>
    <div id="concept-view" className="mt-12 scroll-mt-24" data-nosnippet="">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><p className="text-2xl font-black text-white" aria-live="polite">{x.name}: {x.school}<span className="block text-base font-medium text-slate-300">Original concept with a fictional school. It is not a client project.</span></p><button type="button" className="btn-primary" onClick={() => onAsk(x.name)}>Discuss this style <ArrowRight size={18} aria-hidden="true" /></button></div>
      <LazyPart load={load} id={id} name={x.name}><div className={s.hold}><Image src={`/images/school-website/${id}-school-website-design.webp`} alt="" width={960} height={600} sizes="(max-width: 1280px) 95vw, 1216px" /></div></LazyPart>
    </div>
  </>;
}
