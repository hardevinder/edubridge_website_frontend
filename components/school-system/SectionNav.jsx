import { useEffect, useRef, useState } from 'react';
import { sections } from '../../data/schoolSystem';
import s from '../../styles/SchoolSystem.module.css';

// Sticky in-page navigation under the site header. Marks the section being read.
export default function SectionNav() {
  const [cur, setCur] = useState('');
  const bar = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setCur(e.target.id); }), { rootMargin: '-25% 0px -70% 0px' });
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const a = bar.current?.querySelector('[aria-current]');
    if (a) bar.current.scrollTo({ left: a.offsetLeft - bar.current.clientWidth / 2 + a.clientWidth / 2, behavior: 'auto' });
  }, [cur]);
  return (
    <nav aria-label="On this page" className={s.sectionNav}>
      <div ref={bar} className="hide-scrollbar relative mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 md:px-6">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={cur === id ? 'true' : undefined}>{label}</a>)}
      </div>
    </nav>
  );
}
