import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles, X } from 'lucide-react';
import { openDemo, track } from '../../utils/track';

const KEY = 'eb-cbse-return-shown';
const WA = 'https://wa.me/919417873297?text=' + encodeURIComponent('Hi, I used the free CBSE Result Analyzer. I want to see EduBridge result analysis for our internal exams.');

// The analyzers open in a new tab. When the visitor comes back to this tab after
// using one (at least 15 s away), offer the next step once per session. Not a blocking modal.
export function useAnalyzerLaunch() {
  return (which) => {
    track('cta_click', { cta: `cbse_analyzer_${which}` });
    try { sessionStorage.setItem('eb-cbse-launched', String(Date.now())); } catch { /* storage blocked */ }
  };
}

export default function ReturnPrompt() {
  const [show, setShow] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const at = Number(sessionStorage.getItem('eb-cbse-launched') || 0);
        if (!at || sessionStorage.getItem(KEY) || Date.now() - at < 15000) return;
        sessionStorage.setItem(KEY, '1');
      } catch { return; }
      setShow(true);
      track('cbse_return_prompt', {});
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  useEffect(() => {
    if (!show) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="cbse-return-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="fixed inset-x-3 bottom-[calc(var(--cta-h,0px)+12px)] z-[80] mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_30px_80px_rgba(15,23,42,.35)] lg:bottom-6 lg:left-auto lg:right-6 lg:z-[60] lg:mx-0"
        >
          <button ref={closeRef} type="button" onClick={() => setShow(false)} className="absolute right-3 top-3 rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Close"><X size={18} /></button>
          <p className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[.14em] text-orange-700"><Sparkles size={14} /> Got your board result analysis?</p>
          <h2 id="cbse-return-title" className="mt-2 pr-6 text-xl font-black leading-tight text-slate-950">Now see the same analysis for every internal exam</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">With EduBridge, PT-1, Half-Yearly and pre-board results are analysed class, subject, student and teacher-wise the moment marks are entered, so you can act before the board exam.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => { setShow(false); openDemo('cbse-analyzer-return'); }} className="btn-primary">Book a free demo <ArrowRight size={16} /></button>
            <a href={WA} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source: 'cbse-analyzer-return' })} className="inline-flex items-center gap-2 rounded-full bg-[#128C4B] px-5 py-3 text-sm font-bold text-white hover:bg-[#0f7a41]"><MessageCircle size={16} /> WhatsApp us</a>
          </div>
          <Link href="/exam-result-analysis-software" onClick={() => setShow(false)} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-orange-700 hover:underline">Try the internal exam analyzer <ArrowRight size={14} /></Link>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
