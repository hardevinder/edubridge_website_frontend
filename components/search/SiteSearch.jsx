import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/router';
import { Search } from 'lucide-react';
import SearchDialog from './SearchDialog';

// Search button in the header, plus Ctrl+K / Cmd+K. The page index is only fetched when it is needed.
export default function SiteSearch({ onOpen }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({ status: 'loading', q: '', results: [] });
  const worker = useRef(null);
  const router = useRouter();

  const load = useCallback(() => {
    if (worker.current) return;
    setState({ status: 'loading', q: '', results: [] });
    const fail = () => { worker.current?.terminate(); worker.current = null; setState({ status: 'failed', q: '', results: [] }); };
    try {
      worker.current = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    } catch { fail(); return; }
    worker.current.onerror = fail;
    worker.current.onmessage = ({ data }) => {
      if (data.failed) fail();
      else if (data.ready) setState((s) => ({ ...s, status: 'ready' }));
      else setState({ status: 'ready', q: data.q, results: data.results });
    };
  }, []);
  useEffect(() => () => { worker.current?.terminate(); worker.current = null; }, []);

  const show = useCallback(() => {
    load();
    onOpen?.();
    // Rendered at once so the box is focused inside the tap; iPhones only show the keyboard then.
    flushSync(() => setOpen(true));
  }, [load, onOpen]);

  const latest = useRef(show);
  latest.current = show;
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      if (!document.querySelector('[aria-modal="true"], dialog[open]')) latest.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ask = useCallback((q) => worker.current?.postMessage(q), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button type="button" onClick={show} onPointerEnter={load} onFocus={load} aria-label="Search the website" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" title="Search (Ctrl K)" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 xl:h-10 xl:w-10 xl:rounded-full">
        <Search size={20} aria-hidden="true" />
      </button>
      {open && <SearchDialog state={state} ask={ask} retry={load} onClose={close} router={router} />}
    </>
  );
}
