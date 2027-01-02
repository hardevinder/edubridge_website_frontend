import { useEffect, useRef, useState } from 'react';

// Downloads a heavy interactive part only when the visitor comes near it. The caller's `children` (a still picture or
// text) hold its place, so nothing jumps. Plain import() is used because next/dynamic can drop sections from the server HTML.
export default function LazyPart({ load, children, className = '', now = false, ...props }) {
  const ref = useRef(null); const [Part, setPart] = useState(null); const [failed, setFailed] = useState(false); const loadRef = useRef(load);
  useEffect(() => {
    if (Part) return undefined;
    let on = true;
    const go = () => loadRef.current().then((m) => on && setPart(() => m.default), () => on && setFailed(true));
    if (now) { go(); return () => { on = false; }; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '700px 0px' });
    io.observe(ref.current);
    return () => { on = false; io.disconnect(); };
  }, [now, Part]);
  return <div ref={ref} className={className} data-ready={Part ? '' : undefined}>{Part ? <Part {...props} /> : <>{children}{failed && <p role="status" className="p-5 font-bold">This demo could not load. Please refresh the page.</p>}</>}</div>;
}
