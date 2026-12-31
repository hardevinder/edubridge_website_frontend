import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { track } from '../../utils/track';
import s from '../../styles/SchoolSystem.module.css';
import { youtubeChannel } from '../../data/social';

const time = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

// The YouTube player loads only after a click. Thumbnails are local copies in public/images/school-system.
// `pick` ({ id }) lets a link elsewhere on the page choose and start a video.
export default function Videos({ videos, pick }) {
  const [cur, setCur] = useState(videos[0]);
  const [play, setPlay] = useState(false);
  const start = (v) => { setCur(v); setPlay(true); track('video_play', { video_id: v.id, video_title: v.title }); };
  useEffect(() => { const v = pick && videos.find((x) => x.id === pick.id); if (v) start(v); }, [pick]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
      <div className="min-w-0 lg:sticky lg:top-40 lg:self-start">
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0b1736]">
          {play ? (
            <iframe key={cur.id} src={`https://www.youtube-nocookie.com/embed/${cur.id}?autoplay=1&rel=0`} title={cur.title} className="absolute inset-0 h-full w-full" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          ) : (
            <button type="button" onClick={() => start(cur)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${cur.title}`}>
              <Image src={`/images/school-system/video-${cur.id}.webp`} alt={`Thumbnail of the video “${cur.title}”`} fill sizes="(max-width: 1024px) 100vw, 760px" loading="lazy" className="object-cover" />
              <span className={s.playBig}><Play size={30} fill="currentColor" aria-hidden="true" /></span>
            </button>
          )}
        </div>
        <h3 className="mt-4 text-xl font-black text-white">{cur.title}</h3>
        <p className="mt-1 leading-7 text-slate-300">{cur.text}</p>
        <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-bold text-amber-300 underline underline-offset-4">More on the EduBridge YouTube channel</a>
      </div>
      <ul className={s.playlist} tabIndex={0} aria-label="Product videos">
        {videos.map((v) => (
          <li key={v.id}>
            <button type="button" onClick={() => start(v)} aria-current={v.id === cur.id ? 'true' : undefined}>
              <span className={s.thumb}><Image src={`/images/school-system/video-${v.id}.webp`} alt="" width={128} height={72} sizes="128px" loading="lazy" /><i>{time(v.sec)}</i></span>
              <span className="min-w-0"><small>{v.topic}</small><b>{v.title}</b><span className={s.videoText}>{v.text}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
