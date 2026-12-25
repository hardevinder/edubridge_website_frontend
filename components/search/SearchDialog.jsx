import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Blocks, Clock, CornerDownRight, GraduationCap, LifeBuoy, School, Search, Smartphone, Sparkles, X } from 'lucide-react';
import { popularSearches } from '../../data/searchTerms';
import { LAST_SEARCH_KEY, openDemo, track } from '../../utils/track';
import { mark, safeTerm } from './text';

const categories = {
  school: ['School Solutions', School],
  college: ['College Solutions', GraduationCap],
  ai: ['AI Features', Sparkles],
  modules: ['ERP Modules', Blocks],
  apps: ['Mobile Applications', Smartphone],
  resources: ['Resources and Support', LifeBuoy],
};
const RECENT = 'edubridge:recent-searches';
const readRecent = () => { try { const list = JSON.parse(localStorage.getItem(RECENT)); return Array.isArray(list) ? list.filter((x) => typeof x === 'string').slice(0, 5) : []; } catch { return []; } };
const writeRecent = (list) => { try { localStorage.setItem(RECENT, JSON.stringify(list)); } catch { /* storage is off */ } };

const Marked = ({ text, q }) => mark(text, q).map(([word, hit], i) => (hit ? <mark key={i} className="rounded-sm bg-orange-100 text-inherit">{word}</mark> : word));

// Scrolls to a heading or question on the page that was just opened, and opens it if it is folded.
// A slow phone may still be drawing the page, so it looks again for up to five seconds.
function reveal({ h, id }, path, tries = 50) {
  if (window.location.pathname !== path) return;
  const flat = (s) => s.replace(/\s+/g, '').replace(/\+$/, '');
  const el = [...document.querySelectorAll('main h1, main h2, main h3, main summary')].find((x) => flat(x.textContent) === flat(h)) || (id && document.getElementById(id));
  if (!el) { if (tries) setTimeout(() => reveal({ h, id }, path, tries - 1), 100); return; }
  const fold = el.closest('details');
  if (fold) fold.open = true;
  const toggle = el.querySelector('button[aria-expanded="false"]') || el.closest('button[aria-expanded="false"]');
  toggle?.click();
  el.style.scrollMarginTop = '104px';
  el.scrollIntoView({ block: 'start', behavior: 'instant' });
  const target = toggle || el;
  if (target === el && el.tagName !== 'SUMMARY') { el.tabIndex = -1; el.style.outline = 'none'; }
  target.focus({ preventScroll: true });
}

export default function SearchDialog({ state, ask, retry, onClose, router }) {
  const [text, setText] = useState('');
  const [active, setActive] = useState(0);
  const [only, setOnly] = useState('');
  const [recent, setRecent] = useState(readRecent);
  const dialog = useRef(null);
  const input = useRef(null);
  const list = useRef(null);
  const enter = useRef(false);
  const counted = useRef('');

  const q = text.trim();
  const fresh = state.q === q;
  const typed = q.length > 1;
  const all = typed ? state.results : [];
  const groups = Object.keys(categories).filter((c) => all.some((r) => r.c === c));
  const filter = groups.includes(only) ? only : '';
  const rows = all.filter((r) => !filter || r.c === filter).slice(0, 12).flatMap((r) => [{ r, key: r.u }, ...r.parts.map((part) => ({ r, part, key: `${r.u}#${part.h}` }))]);
  const none = typed && fresh && state.status === 'ready' && !all.length;

  useLayoutEffect(() => {
    const el = dialog.current;
    el.showModal();
    input.current.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Keeps the list above the phone keyboard.
    const view = window.visualViewport;
    const fit = () => el.style.setProperty('--view', `${Math.round(view.height)}px`);
    if (view) { fit(); view.addEventListener('resize', fit); }
    return () => { view?.removeEventListener('resize', fit); document.body.style.overflow = overflow; el.close(); }; // close() also returns focus to where it was
  }, []);

  useEffect(() => {
    if (!typed || state.status === 'failed') return undefined;
    const t = setTimeout(() => ask(q), 90);
    return () => clearTimeout(t);
  }, [q, typed, ask, state.status]);

  const count = () => {
    const term = safeTerm(q);
    if (!typed || !fresh || state.status !== 'ready' || counted.current === term) return;
    counted.current = term;
    track('search', { search_term: term, results_count: all.length });
    if (!all.length) track('search_no_results', { search_term: term });
  };
  // One event per finished search, not one per letter.
  const latestCount = useRef(count);
  latestCount.current = count;
  useEffect(() => {
    const t = setTimeout(() => latestCount.current(), 1200);
    return () => clearTimeout(t);
  }, [q, fresh]);

  const go = async (row, position) => {
    const { r, part } = row;
    latestCount.current();
    const term = safeTerm(q);
    track('search_result_click', { search_term: term, result_url: r.u, result_title: r.t, result_category: categories[r.c][0], result_section: part?.h || '', result_position: position + 1 });
    try { sessionStorage.setItem(LAST_SEARCH_KEY, JSON.stringify({ search_term: term, search_result_url: r.u })); } catch { /* storage is off */ }
    if (term !== '[removed]') writeRecent([q, ...readRecent().filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 5));
    onClose();
    const done = await router.push(part?.id ? `${r.u}#${part.id}` : r.u);
    if (part && done) setTimeout(() => reveal(part, r.u), 50);
  };

  useEffect(() => { setActive(0); list.current?.scrollTo(0, 0); }, [state.results, filter]);
  useEffect(() => {
    if (enter.current && fresh) { enter.current = false; if (rows[0]) go(rows[0], 0); }
  });

  const move = (i) => {
    setActive(i);
    document.getElementById(`search-row-${i}`)?.scrollIntoView({ block: 'nearest' });
  };
  const onKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' && rows.length) { e.preventDefault(); move((active + 1) % rows.length); }
    else if (e.key === 'ArrowUp' && rows.length) { e.preventDefault(); move((active - 1 + rows.length) % rows.length); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (!typed) return;
      if (fresh && rows[active]) go(rows[active], active);
      else if (!fresh) enter.current = true;
    }
  };
  const fill = (term) => { setText(term); input.current.focus(); };
  const chip = 'min-h-[44px] rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800';
  const label = 'text-xs font-bold uppercase tracking-[.16em] text-slate-500';

  const Suggestions = (
    <div className="space-y-6 p-4 sm:p-5">
      {!typed && recent.length > 0 && (
        <section aria-labelledby="search-recent">
          <div className="flex items-center justify-between">
            <h3 id="search-recent" className={label}>Recent searches</h3>
            <button type="button" onClick={() => { writeRecent([]); setRecent([]); input.current.focus(); }} className="min-h-[44px] px-2 text-sm font-semibold text-slate-600 underline underline-offset-4 hover:text-orange-700">Clear</button>
          </div>
          <ul>
            {recent.map((x) => <li key={x}><button type="button" onClick={() => fill(x)} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-2 text-left font-semibold text-slate-800 hover:bg-slate-100"><Clock size={17} aria-hidden="true" className="shrink-0 text-slate-400" /><span className="truncate">{x}</span></button></li>)}
          </ul>
        </section>
      )}
      <section aria-labelledby="search-popular">
        <h3 id="search-popular" className={label}>Popular searches</h3>
        <div className="mt-3 flex flex-wrap gap-2">{popularSearches.map((x) => <button key={x} type="button" onClick={() => fill(x)} className={chip}>{x}</button>)}</div>
      </section>
    </div>
  );

  return createPortal(
    <dialog ref={dialog} aria-label="Search the website" onCancel={(e) => { e.preventDefault(); onClose(); }} onMouseDown={(e) => { if (e.target === dialog.current) onClose(); }}
      className="m-0 h-[var(--view,100dvh)] max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-slate-900 backdrop:bg-slate-950/60 md:mx-auto md:mt-[10vh] md:h-fit md:max-w-2xl md:rounded-3xl md:shadow-2xl md:backdrop:backdrop-blur-sm">
      <div className="flex h-full flex-col md:max-h-[76vh]">
        <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 py-2 pl-4 pr-2 sm:pl-5">
          <Search size={21} aria-hidden="true" className="shrink-0 text-orange-600" />
          <input ref={input} value={text} onChange={(e) => { enter.current = false; setText(e.target.value); }} onKeyDown={onKeyDown} type="text" inputMode="search" enterKeyHint="search" maxLength={80} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
            role="combobox" aria-label="Search modules, features and pages" aria-autocomplete="list" aria-expanded={rows.length > 0} aria-controls="search-results" aria-activedescendant={rows[active] ? `search-row-${active}` : undefined}
            placeholder="Search modules and features" className="h-12 min-w-0 flex-1 border-0 bg-transparent px-1 text-base font-medium text-slate-900 outline-none placeholder:text-slate-500 focus:ring-0 md:text-lg" />
          {text && <button type="button" onClick={() => fill('')} className="min-h-[44px] shrink-0 px-2 text-sm font-semibold text-slate-600 hover:text-orange-700">Clear<span className="sr-only"> search text</span></button>}
          <button type="button" onClick={onClose} aria-label="Close search" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"><X size={20} aria-hidden="true" /></button>
        </div>

        {groups.length > 1 && (
          <div role="group" aria-label="Filter by category" className="flex shrink-0 gap-2 overflow-x-auto border-b border-slate-100 px-4 py-2 sm:px-5">
            {['', ...groups].map((c) => <button key={c || 'all'} type="button" aria-pressed={filter === c} onClick={() => setOnly(c)} className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold ${filter === c ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{c ? categories[c][0] : 'All'}</button>)}
          </div>
        )}

        <p role="status" className="sr-only">{!typed ? '' : state.status === 'failed' ? 'Search could not load.' : !fresh ? '' : none ? `No results for ${q}` : `${rows.length} results. Use the up and down arrows to choose.`}</p>

          <div ref={list} id="search-results" role="listbox" aria-label="Search results" hidden={!rows.length} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 sm:p-3">
            {rows.map((row, i) => {
              const { r, part } = row;
              const [name, Icon] = categories[r.c];
              return (
                <a key={row.key} id={`search-row-${i}`} role="option" aria-selected={i === active} tabIndex={-1} href={part?.id ? `${r.u}#${part.id}` : r.u} onMouseMove={() => { if (i !== active) setActive(i); }}
                  onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(row, i); }}
                  className={`flex gap-3 rounded-2xl px-3 ${part ? 'min-h-[44px] items-center py-2 pl-[3.75rem]' : 'py-3'} ${i === active ? 'bg-orange-50 ring-1 ring-inset ring-orange-300' : ''}`}>
                  {part ? (
                    <><CornerDownRight size={16} aria-hidden="true" className="shrink-0 text-slate-400" /><span className="min-w-0 text-sm font-semibold text-slate-700"><Marked text={part.h} q={state.q} /></span></>
                  ) : (
                    <>
                      <span aria-hidden="true" className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-orange-300"><Icon size={18} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold leading-snug text-slate-950"><Marked text={r.t} q={state.q} /></span>
                        <span className="mt-0.5 line-clamp-2 text-sm leading-5 text-slate-600"><Marked text={r.d} q={state.q} /></span>
                        <span className="mt-1 block text-xs font-bold text-orange-700">{name}</span>
                      </span>
                    </>
                  )}
                </a>
              );
            })}
          </div>

        <div hidden={rows.length > 0} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {typed && state.status === 'loading' && <p className="p-6 text-center font-semibold text-slate-600">Loading search…</p>}
          {typed && state.status === 'failed' && (
            <div className="p-6 text-center">
              <p className="font-bold text-slate-900">Search could not load</p>
              <p className="mt-1 text-slate-600">Check your connection and try again.</p>
              <button type="button" onClick={retry} className="mt-4 min-h-[44px] rounded-full bg-slate-950 px-5 font-bold text-white hover:bg-orange-700">Try again</button>
            </div>
          )}
          {none && (
            <div className="px-5 pt-6">
              <p className="break-words text-lg font-bold text-slate-950">Nothing found for “{q}”</p>
              <p className="mt-1 text-slate-600">Try a shorter word, or ask our team if EduBridge covers it.</p>
              <button type="button" onClick={() => { onClose(); openDemo('site_search_no_results'); }} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#cc4a10] px-5 font-bold text-white hover:bg-orange-800">Ask in a free demo <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
          )}
          {(!typed || none) && Suggestions}
        </div>

        <p aria-hidden="true" className="hidden shrink-0 gap-5 border-t border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-600 md:flex"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></p>
      </div>
    </dialog>, document.body);
}
