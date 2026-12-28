import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

// Click-to-play YouTube embed. Shows the video thumbnail first and loads the
// YouTube player (and its cookies and ~1 MB of scripts) only when the visitor presses play.
// Optional: `poster` is a local 16:9 image used instead of YouTube's thumbnail, `duration` is shown on it,
// `start` (seconds) plays from that point and `onPlay` runs when the thumbnail is pressed.
export default function LiteYouTube({ id, title, className = '', poster, sizes = '100vw', duration, start = null, onPlay }) {
  const [pressed, setPressed] = useState(false);
  const frame = useRef(null);
  // The pressed button is replaced by the player, so keyboard focus moves with it.
  useEffect(() => { if (pressed) frame.current?.focus({ preventScroll: true }); }, [pressed]);
  if (pressed || start !== null) {
    return (
      <iframe
        ref={frame}
        className={className}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1${start ? `&start=${start}` : ''}`}
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => { setPressed(true); onPlay?.(); }} className={`group relative block overflow-hidden bg-slate-950 ${className}`} aria-label={`Play video: ${title}`}>
      {poster
        ? <Image src={poster} alt={`${title} (video thumbnail)`} fill sizes={sizes} loading="lazy" className="object-cover" />
        /* eslint-disable-next-line @next/next/no-img-element */
        : <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`${title} (video thumbnail)`} loading="lazy" decoding="async" width="480" height="360" className="absolute inset-0 h-full w-full object-cover opacity-90 transition group-hover:opacity-100" />}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#cc4a10] text-white shadow-2xl shadow-black/40 transition group-hover:scale-110">
          <Play size={28} className="ml-1" fill="currentColor" />
        </span>
      </span>
      {duration && <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-0.5 text-sm font-bold text-white">{duration}</span>}
    </button>
  );
}
