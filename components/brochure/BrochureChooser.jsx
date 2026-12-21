import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Download, X } from 'lucide-react';
import { brochureList } from '../../data/brochures';
import BrochureDownloadButton, { DownloadNotice } from './BrochureDownloadButton';
import { trackBrochure } from './brochureAnalytics';
import { track } from '../../utils/track';

// "Download Brochure" button that lets the visitor pick School ERP or College ERP first.
// Accessible modal: focus moves in, Tab is trapped, Escape/backdrop close, focus returns.
// Covers load only when the dialog opens. No form, no registration.
export default function BrochureChooser({ location, className, children }) {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    dialog?.querySelector('[data-autofocus]')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;
      const items = [...dialog.querySelectorAll('a[href], button:not([disabled])')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      trigger?.focus();
    };
  }, [open]);

  const select = (b, action) => trackBrochure('brochure_product_selected', { cta_location: location, action }, b);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setOpen(true);
          track('brochure_chooser_open', { product: 'all', cta_location: location });
        }}
        className={className}
      >
        {children}
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={() => setOpen(false)}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="brochure-chooser-title"
            onMouseDown={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            <button type="button" data-autofocus onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200" aria-label="Close brochure selection">
              <X size={20} />
            </button>
            <p className="brand-kicker">Free product brochures</p>
            <h2 id="brochure-chooser-title" className="mt-2 pr-10 text-2xl font-black text-slate-950">Which brochure would you like?</h2>
            <p className="mt-1 text-sm text-slate-600">Read online or download the PDF. No sign-up needed.</p>

            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {brochureList.map((b) => (
                <li key={b.id} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-orange-300">
                  <div className="flex gap-4">
                    <div className="w-20 shrink-0 self-start overflow-hidden rounded-md shadow-lg shadow-slate-900/25 sm:w-24">
                      <Image src={b.cover} alt={b.coverAlt} width={720} height={1017} sizes="96px" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-black text-slate-950">{b.shortTitle}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{b.description}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-slate-500">PDF · {b.pages.length} pages · {b.pdfSizeLabel}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Link
                      href={b.landingPath}
                      onClick={() => {
                        select(b, 'view_online');
                        trackBrochure('brochure_cta_click', { cta_location: location }, b);
                        setOpen(false);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-900 hover:border-slate-400"
                    >
                      <BookOpen size={16} aria-hidden="true" /> View Online
                    </Link>
                    <BrochureDownloadButton
                      location={location}
                      brochure={b}
                      showNotice={false}
                      onDownload={() => {
                        select(b, 'download_pdf');
                        setOpen(false);
                        setNotice(b);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#cc4a10] px-3 py-2.5 text-sm font-bold text-white hover:bg-[#b8400c]"
                    >
                      <Download size={16} aria-hidden="true" /> Download PDF
                    </BrochureDownloadButton>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-center text-sm">
              <Link href="/brochures" onClick={() => setOpen(false)} className="font-bold text-orange-700 underline-offset-4 hover:underline">
                Compare both brochures
              </Link>
            </p>
          </div>
        </div>
      )}
      {notice && <DownloadNotice brochure={notice} location={location} onClose={() => setNotice(null)} />}
    </>
  );
}
