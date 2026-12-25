import { CheckCircle2, Settings2 } from 'lucide-react';

export function Tag({ status, className = '' }) {
  const live = status === 'live';
  const Icon = live ? CheckCircle2 : Settings2;
  return <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-bold ${live ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-900'} ${className}`}><Icon size={12} aria-hidden="true" /> {live ? 'Available now' : 'Scoped implementation'}</span>;
}

// Plain rows: [title, text]
export function Points({ items, dark = false, className = '' }) {
  return <dl className={className}>{items.map(([t, x]) => <div key={t} className={`border-t py-4 ${dark ? 'border-white/20' : 'border-slate-200'}`}><dt className={`font-black ${dark ? 'text-white' : 'text-slate-950'}`}>{t}</dt><dd className={`mt-1 leading-7 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{x}</dd></div>)}</dl>;
}

// Decorative pattern in the style of a QR code. It encodes nothing and cannot be scanned.
const N = 21;
const finder = (x, y) => [[0, 0], [N - 7, 0], [0, N - 7]].some(([a, b]) => x >= a - 1 && x < a + 8 && y >= b - 1 && y < b + 8);
const cells = Array.from({ length: N * N }, (_, i) => [i % N, Math.floor(i / N)]).filter(([x, y]) => !finder(x, y) && (x * 7 + y * 13 + x * y * 3) % 5 < 2);
export function CodeArt({ className = '' }) {
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className={className} aria-hidden="true" shapeRendering="crispEdges">
      {[[0, 0], [N - 7, 0], [0, N - 7]].map(([x, y]) => <g key={`${x}-${y}`}><path fill="currentColor" fillRule="evenodd" d={`M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z`} /><rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" /></g>)}
      <path fill="currentColor" d={cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')} />
    </svg>
  );
}
