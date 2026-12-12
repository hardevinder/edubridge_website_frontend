import { useState } from 'react';
import { Play } from 'lucide-react';

// Click-to-play YouTube embed. Shows the video thumbnail first and loads the
// YouTube player (and its cookies and ~1 MB of scripts) only when the visitor presses play.
export default function LiteYouTube({ id, title, className = '' }) {
  const [play, setPlay] = useState(false);
  if (play) {
    return (
      <iframe
        className={className}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlay(true)} className={`group relative block overflow-hidden bg-slate-950 ${className}`} aria-label={`Play video: ${title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`${title} (video thumbnail)`} loading="lazy" decoding="async" width="480" height="360" className="absolute inset-0 h-full w-full object-cover opacity-90 transition group-hover:opacity-100" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#cc4a10] text-white shadow-2xl shadow-black/40 transition group-hover:scale-110">
          <Play size={28} className="ml-1" fill="currentColor" />
        </span>
      </span>
    </button>
  );
}
