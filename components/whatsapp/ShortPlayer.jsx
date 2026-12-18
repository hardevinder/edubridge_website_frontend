import { useState } from 'react';
import { FileText, MessageCircle, Play } from 'lucide-react';
import { track } from '../../utils/track';

// Vertical (9:16) click-to-play facade for a YouTube Short. Nothing from YouTube loads
// until the visitor presses play; the poster is pure CSS, so it costs no image request.
export default function ShortPlayer({ id, title }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950 shadow-[0_40px_90px_-25px_rgba(16,185,129,.45)]">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => { setPlay(true); track('wa_video_play', { video_id: id }); }} className="group absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_15%,rgba(16,185,129,.45),transparent_45%),radial-gradient(circle_at_80%_85%,rgba(245,158,11,.35),transparent_45%),linear-gradient(180deg,#0b1330,#06261f)] p-6 text-white" aria-label={`Play video: ${title}`}>
          <span aria-hidden="true" className="absolute left-5 right-5 top-8 space-y-2 text-left opacity-80">
            <span className="block w-4/5 rounded-xl rounded-tl-sm bg-white/90 px-3 py-2 text-[11px] font-semibold text-slate-800">New enquiry · MBA</span>
            <span className="ml-auto block w-4/5 rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[11px] font-semibold text-slate-800">Hi Riya, welcome! Here is your MBA brochure.</span>
            <span className="ml-auto flex w-3/5 items-center gap-2 rounded-xl bg-[#d9fdd3] px-3 py-2 text-[11px] font-semibold text-slate-800"><FileText size={13} className="text-red-500" />MBA-Brochure.pdf</span>
          </span>
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 shadow-2xl shadow-emerald-500/40 ring-8 ring-emerald-400/20 transition group-hover:scale-110 group-focus-visible:scale-110">
            <Play size={34} className="ml-1.5" fill="currentColor" aria-hidden="true" />
          </span>
          <span className="relative mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-emerald-300"><MessageCircle size={14} aria-hidden="true" /> Product video</span>
          <span className="relative mt-2 text-center text-lg font-black leading-snug">WhatsApp admission automation in EduBridge Admissions CRM</span>
          <span className="relative mt-2 text-xs text-slate-300">Loads YouTube only when you press play</span>
        </button>
      )}
    </div>
  );
}
