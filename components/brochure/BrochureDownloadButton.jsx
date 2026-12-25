import { useEffect, useRef, useState } from 'react';
import { Download, X, CalendarCheck } from 'lucide-react';
import { schoolErpBrochure } from '../../data/brochures';
import { trackBrochure, openBrochureDemo } from './brochureAnalytics';

// Small, dismissible post-download message offering a demo. Never blocks the download.
export function DownloadNotice({ brochure, location, onClose }) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const t = setTimeout(() => close.current(), 12000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div role="status" className="fixed bottom-[calc(var(--cta-h,0px)+1rem)] left-4 right-4 z-[90] mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xl shadow-slate-900/20 sm:left-auto sm:right-6 sm:mx-0">
      <button type="button" onClick={onClose} className="absolute right-2 top-2 rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Dismiss message">
        <X size={16} />
      </button>
      <p className="pr-6 text-sm font-bold text-slate-900">Your brochure download has started.</p>
      <p className="mt-1 text-sm leading-6 text-slate-600">Would you like a personalised demonstration for your institution?</p>
      <button
        type="button"
        onClick={() => {
          onClose();
          openBrochureDemo(brochure, `${location}_download_notice`);
        }}
        className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#cc4a10] px-4 py-2 text-sm font-bold text-white hover:bg-[#b8400c]"
      >
        <CalendarCheck size={16} aria-hidden="true" /> Book a {brochure.name} Demo
      </button>
    </div>
  );
}

// Direct PDF download (no form). The event is a click (download initiated), not a confirmed download.
// Set showNotice={false} and use onDownload when the parent shows the notice itself.
export default function BrochureDownloadButton({ location, className = 'btn-primary', children, brochure = schoolErpBrochure, showNotice = true, onDownload }) {
  const [notice, setNotice] = useState(false);
  return (
    <>
      <a
        href={brochure.pdf}
        download={brochure.pdfFileName}
        type="application/pdf"
        className={className}
        onClick={() => {
          trackBrochure('brochure_download_click', { cta_location: location }, brochure);
          if (showNotice) setNotice(true);
          onDownload?.();
        }}
      >
        {children || (
          <>
            <Download size={18} aria-hidden="true" /> Download PDF
          </>
        )}
      </a>
      {notice && <DownloadNotice brochure={brochure} location={location} onClose={() => setNotice(false)} />}
    </>
  );
}
