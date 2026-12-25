import s from '../../styles/ParentApp.module.css';

// An invented town. The bus moves along this line: t = 0 is the depot, 1 is the school.
const pts = [[20, 205], [95, 205], [95, 130], [190, 130], [190, 60], [285, 60], [285, 165], [352, 165]];
const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
const len = seg.reduce((a, b) => a + b, 0);
export const STOP = 0.66;
export const ROUTE_METRES = 6000;
export function at(t) {
  let d = Math.min(Math.max(t, 0), 1) * len;
  for (let i = 0; i < seg.length; i += 1) {
    if (d <= seg[i]) { const k = d / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}
const line = `M${pts.map((p) => p.join(' ')).join('L')}`;

export function RouteMap({ t, className = '', label = 'Illustrated map: the school bus on its route, with your stop and the school' }) {
  const [x, y] = at(t);
  const [sx, sy] = at(STOP);
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
      <rect width="400" height="240" fill="#e9eef0" />
      <path d="M210 175q30-25 62 0t60 40v25H200z" fill="#bfe0ea" /><path d="M10 20h70v70H10zM215 85h50v55h-50zM310 15h75v60h-75z" fill="#cfe6cf" />
      {[[110, 20, 60, 90], [20, 110, 60, 80], [110, 150, 65, 70], [210, 12, 62, 32], [305, 95, 80, 52]].map((r) => <rect key={r.join()} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="4" fill="#dce2e6" />)}
      <path d="M0 205H400M95 0V240M0 130H400M190 0V240M0 60H400M285 0V240M0 165H400" stroke="#fff" strokeWidth="11" fill="none" />
      <path d={line} fill="none" stroke="#fff" strokeWidth="9" strokeLinejoin="round" /><path d={line} fill="none" stroke="var(--b2)" strokeWidth="5" strokeLinejoin="round" />
      <circle cx={sx} cy={sy} r="58" fill="var(--b2)" opacity=".13" /><circle cx={sx} cy={sy} r="8" fill="#fff" stroke="var(--b1)" strokeWidth="4" />
      <text x={sx} y={sy - 15} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" stroke="#fff" strokeWidth="3" paintOrder="stroke">Your stop</text>
      <g transform="translate(352 165)"><path d="M-13 8V-4L0-13 13-4V8z" fill="var(--b1)" /><text y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" stroke="#fff" strokeWidth="3" paintOrder="stroke">School</text></g>
      <g transform={`translate(${x} ${y})`}><circle r="13" fill="#f59e0b" className={s.ping} /><rect x="-13" y="-9" width="26" height="18" rx="5" fill="#f5a30b" stroke="#fff" strokeWidth="2" /><path d="M-8-4h5v5h-5zM-1-4h5v5h-5zM6-4h4v5H6z" fill="#1f2937" /></g>
    </svg>
  );
}
