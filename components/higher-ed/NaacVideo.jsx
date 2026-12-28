import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Play, X } from 'lucide-react';
import LiteYouTube from '../LiteYouTube';
import { Heading } from '../school-system/ui';
import { clock, naacVideo as video, naacVideoParts } from '../../data/naacVideo';
import { track } from '../../utils/track';

const played = (place, start = 0) => track('video_play', { video_id: video.id, video_title: video.title, place, start });
const note = 'The video shows demonstration data. EduBridge supports accreditation preparation. It is not endorsed by NAAC and does not guarantee an accreditation outcome.';

// Full section for the NAAC and IQAC pages. Each listed part plays the video from its chapter.
export function NaacVideoSection({ place, onDemo }) {
  const [start, setStart] = useState(null);
  const box = useRef(null);
  const jump = (sec) => {
    setStart(sec);
    played(place, sec);
    box.current?.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <section id="video" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="video-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Heading id="video-title" title="See EduBridge NAAC & IQAC Management in Action" sub="Discover how EduBridge College ERP helps higher education institutions organise accreditation records, manage IQAC activities, maintain digital evidence, monitor institutional quality indicators and prepare SSR and AQAR documentation — all through one integrated platform." className="mb-10" />
        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <div ref={box} className="aspect-video scroll-mt-28 overflow-hidden rounded-2xl bg-[#0b1736] shadow-[0_30px_60px_-25px_rgba(11,23,54,.6)]">
              <LiteYouTube id={video.id} title={video.title} poster={video.poster} sizes="(max-width: 1024px) 100vw, 760px" duration={clock(video.sec)} start={start} onPlay={() => played(place)} className="h-full w-full" />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{note}</p>
          </div>
          <div>
            <h3 className="text-xl font-black text-[#0b1736]">Go straight to a topic</h3>
            <ul className="mt-3">
              {naacVideoParts.map(([sec, title, text]) => (
                <li key={sec} className="border-t border-slate-300">
                  <button type="button" onClick={() => jump(sec)} aria-current={start === sec ? 'true' : undefined} className="group flex w-full gap-4 py-3 text-left">
                    <span className="mt-0.5 inline-flex h-7 w-16 shrink-0 items-center justify-center gap-1 rounded-full bg-[#0b1736] text-sm font-bold text-white transition group-hover:bg-[#cc4a10] group-aria-[current]:bg-[#cc4a10]"><Play size={11} fill="currentColor" aria-hidden="true" />{clock(sec)}</span>
                    <span><b className="block leading-snug text-[#0b1736]">{title}</b><span className="text-[.95rem] leading-6 text-slate-600">{text}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={onDemo} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Schedule a Personalised Demo</button>
          <Link href="/college-erp" className="hx-btn-light gap-2">Explore College ERP <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

// Preview card for the home and College ERP pages. The video opens in a native modal dialog, which keeps focus inside,
// closes with Escape and returns focus to the card. The player exists only while the dialog is open.
export function NaacVideoCard({ place, onDemo, text, className = '' }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const show = () => { dialog.current.showModal(); setOpen(true); played(place); };
  const close = () => dialog.current.close();
  return (
    <div className={`grid overflow-hidden rounded-3xl bg-[#0b1736] text-white md:grid-cols-[1fr_1.1fr] ${className}`}>
      <button type="button" onClick={show} aria-haspopup="dialog" aria-label={`Play video: ${video.title}`} className="group relative block aspect-video w-full self-center overflow-hidden focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-amber-300">
        <Image src={video.poster} alt="" fill sizes="(max-width: 768px) 100vw, 580px" loading="lazy" className="object-cover transition duration-500 motion-safe:group-hover:scale-[1.03]" />
        <span className="absolute inset-0 flex items-center justify-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#cc4a10] shadow-2xl shadow-black/40 transition group-hover:scale-110"><Play size={28} className="ml-1" fill="currentColor" aria-hidden="true" /></span></span>
        <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-0.5 text-sm font-bold">{clock(video.sec)}</span>
      </button>
      <div className="self-center p-6 md:p-10">
        <h3 className="text-balance text-2xl font-black leading-tight tracking-tight md:text-3xl">{video.title}</h3>
        <p className="mt-3 leading-7 text-slate-300">{text}</p>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-bold text-amber-300 underline underline-offset-4">
          <Link href="/naac-record-keeping-software">NAAC record keeping software</Link>
          <Link href="/iqac-management-software">IQAC management software</Link>
        </p>
      </div>
      <dialog ref={dialog} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) close(); }} aria-labelledby={`${place}-video-title`} className="video-dialog m-auto w-[min(94vw,1040px,calc((100dvh-11rem)*16/9))] max-w-none overflow-hidden rounded-2xl bg-[#0b1736] text-white backdrop:bg-slate-950/80">
        <div className="flex items-center justify-between gap-4 py-3 pl-5 pr-3">
          <p id={`${place}-video-title`} className="font-bold leading-snug">{video.title}</p>
          <button type="button" onClick={close} aria-label="Close video" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><X size={20} aria-hidden="true" /></button>
        </div>
        <div className="aspect-video bg-black">{open && <LiteYouTube id={video.id} title={video.title} start={0} className="h-full w-full" />}</div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
          <button type="button" onClick={() => { close(); onDemo(); }} className="btn-primary !py-2.5">Schedule a Personalised Demo</button>
          <p className="hidden flex-1 text-xs leading-5 text-slate-300 sm:block">{note}</p>
        </div>
      </dialog>
    </div>
  );
}
