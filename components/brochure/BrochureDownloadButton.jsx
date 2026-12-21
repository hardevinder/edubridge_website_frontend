import { useEffect, useState } from 'react';
import { Download, X, CalendarCheck } from 'lucide-react';
import { schoolErpBrochure } from '../../data/brochures';
import { openDemo } from '../../utils/track';
import { trackBrochure } from './brochureAnalytics';

// Direct PDF download (no form). After the click a small, dismissible notice offers a demo;
// it never blocks the download. The event is a click, not a confirmed completed download.
export default function BrochureDownloadButton({ location, className = 'btn-primary', children, brochure = schoolErpBrochure, showNotice = true }) {
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(false), 12000);
    return () => clearTimeout(t);
  }, [notice]);

  return (
    <>
      <a
        href={brochure.pdf}
        download={brochure.pdfFileName}
        type="application/pdf"
        className={className}
        onClick={() => {
          trackBrochure('brochure_download_click', { cta_location: location }, brochure.type);
          if (showNotice) setNotice(true);
        }}
      >
        {children || (
          <>
            <Download size={18} aria-hidden="true" /> Download Brochure
          </>
        )}
      </a>
      {notice && (
        <div role="status" className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xl shadow-slate-900/20 sm:left-auto sm:right-6 sm:mx-0">
          <button type="button" onClick={() => setNotice(false)} className="absolute right-2 top-2 rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Dismiss message">
            <X size={16} />
          </button>
          <p className="pr-6 text-sm font-bold text-slate-900">Your brochure download has started.</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">Would you like a personalised demonstration for your school?</p>
          <button
            type="button"
            onClick={() => {
              trackBrochure('brochure_demo_cta_click', { cta_location: `${location}_download_notice` }, brochure.type);
              setNotice(false);
              openDemo('brochure_download_notice');
            }}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#cc4a10] px-4 py-2 text-sm font-bold text-white hover:bg-[#b8400c]"
          >
            <CalendarCheck size={16} aria-hidden="true" /> Book a Demo
          </button>
        </div>
      )}
    </>
  );
}
