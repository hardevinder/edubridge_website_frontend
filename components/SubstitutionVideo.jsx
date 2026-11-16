import Link from 'next/link';

const chapters = [
  [12, '0:12', 'Introducing Smart Substitution Management'],
  [21, '0:21', 'Subject matching, availability, teaching load and substitution history'],
  [44, '0:44', 'Smart Pick recommendations and exclusion reasons'],
  [57, '0:57', 'Teacher mobile notifications with class and period details'],
  [62, '1:02', 'Principal availability checks and daily substitution reports'],
];

export default function SubstitutionVideo() {
  return (
    <section id="substitution-video" className="bg-slate-50 py-16 md:py-24" aria-labelledby="substitution-video-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <span className="brand-kicker">Substitution product walkthrough</span>
        <h2 id="substitution-video-title" className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">Watch Smart Substitution Management in action</h2>
        <p className="mt-5 max-w-3xl leading-7 text-slate-600">See how EduBridge helps coordinators handle teacher absences, review Smart Pick recommendations, confirm classroom cover and notify the selected teacher.</p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="aspect-video overflow-hidden rounded-2xl bg-slate-950">
              <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/jG-uM6xrF3s" title="EduBridge Smart Substitution Management demonstration" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
            <a href="https://youtu.be/jG-uM6xrF3s" className="mt-4 inline-block font-bold text-orange-700 underline underline-offset-4">Watch the substitution video on YouTube</a>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-950">Jump to a topic on YouTube</h3>
            <ul className="mt-5 space-y-4">
              {chapters.map(([seconds, time, label]) => <li key={seconds}><a href={`https://www.youtube.com/watch?v=jG-uM6xrF3s&t=${seconds}s`} className="text-sm font-semibold leading-6 text-orange-700 underline underline-offset-4">{time} — {label}</a></li>)}
            </ul>
            <Link href="/school-substitution-management-software" className="mt-6 block border-t border-slate-200 pt-5 font-bold text-orange-700 underline underline-offset-4">Explore school substitution management software</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
