// Original drawings: no real school's building is shown as a fictional one.
const Tree = ({ x, y, r = 30, c }) => <g><rect x={x - 3} y={y} width="6" height={r * 1.3} fill="#4a3a2c" /><circle cx={x} cy={y - r * 0.2} r={r} fill={c} /><circle cx={x - r * 0.6} cy={y + r * 0.25} r={r * 0.7} fill={c} /><circle cx={x + r * 0.6} cy={y + r * 0.2} r={r * 0.75} fill={c} /><circle cx={x - r * 0.2} cy={y - r * 0.45} r={r * 0.5} fill="#fff" opacity=".1" /></g>;

export function Campus({ sky = ['#f6c98b', '#f9e6c8', '#fdf6e9'], wall = '#f4ead7', trim = '#b4552d', roof = '#8d3f22', leaf = '#1f5a46', glass = '#35536b', className = '' }) {
  const id = `c${wall.slice(1)}${trim.slice(1)}`;
  const wing = (x) => <g key={x}><rect x={x} y="330" width="400" height="190" fill={wall} /><rect x={x - 12} y="316" width="424" height="18" fill={roof} /><rect x={x} y="420" width="400" height="7" fill={trim} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${x + 22 + i * 63} 410v-42a20 20 0 0 1 40 0v42z`} fill={glass} /><path d={`M${x + 42 + i * 63} 348v62M${x + 22 + i * 63} 380h40`} stroke={wall} strokeWidth="3" /><rect x={x + 22 + i * 63} y="446" width="40" height="52" fill={glass} /><path d={`M${x + 42 + i * 63} 446v52M${x + 22 + i * 63} 470h40`} stroke={wall} strokeWidth="3" /><path d={`M${x + 26 + i * 63} 404l14 -34v34z`} fill="#fff" opacity=".18" /></g>)}</g>;
  return (
    <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset=".55" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} /></linearGradient></defs>
      <rect width="1440" height="720" fill={`url(#${id})`} />
      <circle cx="1130" cy="170" r="54" fill="#fff" opacity=".65" />
      <path d="M0 470 C180 400 300 430 470 400 C700 360 900 430 1100 392 C1260 370 1360 410 1440 396 V560 H0Z" fill={leaf} opacity=".22" />
      {wing(150)}{wing(890)}
      <rect x="540" y="262" width="360" height="258" fill={wall} /><path d="M516 266 L720 168 L924 266Z" fill={roof} /><path d="M566 258 L720 186 L874 258Z" fill={wall} /><circle cx="720" cy="228" r="21" fill="#fff" stroke={trim} strokeWidth="5" /><path d="M720 228v-12M720 228l9 5" stroke={trim} strokeWidth="3" strokeLinecap="round" />
      <rect x="520" y="262" width="400" height="14" fill={trim} />
      {[556, 622, 688, 754, 820, 866].filter((_, i) => i !== 5).map((x) => <rect key={x} x={x} y="276" width="18" height="244" fill="#fff" opacity=".85" />)}
      <path d="M676 520v-118a44 44 0 0 1 88 0v118z" fill={trim} /><path d="M720 360v160" stroke={wall} strokeWidth="3" />
      {[596, 788].map((x) => <rect key={x} x={x} y="320" width="20" height="130" fill={glass} opacity=".8" />)}
      <rect x="500" y="520" width="440" height="10" fill="#fff" opacity=".9" /><rect x="480" y="530" width="480" height="10" fill={wall} />
      <rect y="538" width="1440" height="182" fill={leaf} /><path d="M640 540h160l230 180H410z" fill="#e9dcc3" /><path d="M716 540h8l14 180h-36z" fill="#fff" opacity=".5" />
      <path d="M0 720 V590 C180 560 330 600 420 720Z M1440 720 V590 C1260 560 1110 600 1020 720Z" fill="#000" opacity=".12" />
      <path d="M985 545V250" stroke="#7d868c" strokeWidth="5" /><path d="M987 254h58v36h-58z" fill={trim} />
      {[[60, 480, 52], [130, 500, 36], [1390, 478, 54], [1316, 502, 36], [352, 520, 22], [1086, 520, 22]].map(([x, y, r]) => <Tree key={x} x={x} y={y} r={r} c={leaf} />)}
    </svg>
  );
}

// Ridges with a lit school below. `t` is the hour, 5 to 22.
const mix = (a, b, k) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k)).join(' ')})`;
const light = [[5, '#26395c', '#d98a6b', '#16282f'], [8, '#7fb2cf', '#fbe3c0', '#2f6150'], [13, '#5fa3cf', '#dcedf2', '#34705a'], [17, '#6d8fb0', '#f7c58d', '#2b5a4c'], [19, '#3a3c6b', '#ee8f63', '#1c3a3a'], [22, '#0c1730', '#27365c', '#0d1f27']];
export function Ridge({ t = 19, className = '' }) {
  const i = Math.max(0, Math.min(light.length - 2, light.findIndex((x, k) => t >= x[0] && t <= (light[k + 1]?.[0] ?? 99)))); const a = light[i]; const b = light[i + 1]; const k = (t - a[0]) / (b[0] - a[0]);
  const top = mix(a[1], b[1], k); const low = mix(a[2], b[2], k); const land = mix(a[3], b[3], k); const night = t < 6.5 || t > 18.5; const sun = Math.sin(((t - 5) / 14) * Math.PI);
  return (
    <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs><linearGradient id="ridge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset=".72" stopColor={low} /></linearGradient></defs>
      <rect width="1440" height="720" fill="url(#ridge)" />
      {t > 19.5 && [[120, 80], [260, 150], [410, 60], [560, 130], [690, 50], [830, 160], [980, 90], [1120, 40], [1260, 130], [1370, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" fill="#fff" opacity=".8" />)}
      {t < 19.5 && <circle cx={180 + ((t - 5) / 14) * 1080} cy={430 - sun * 330} r="38" fill="#fff6df" />}
      <path d="M0 400 L150 260 L230 320 L390 150 L500 270 L600 200 L760 330 L900 180 L1040 300 L1180 210 L1330 330 L1440 250 V720 H0Z" fill={low} /><path d="M0 400 L150 260 L230 320 L390 150 L500 270 L600 200 L760 330 L900 180 L1040 300 L1180 210 L1330 330 L1440 250 V720 H0Z" fill={land} opacity=".3" />
      <path d="M390 150 L440 205 L405 200 L380 225 L345 198Z M900 180 L948 222 L915 220 L890 245 L858 218Z M600 200 L634 228 L604 230 L580 214Z" fill="#fff" opacity=".65" />
      <path d="M0 480 C120 380 240 420 360 360 C520 290 640 430 800 390 C960 350 1080 420 1210 370 C1310 340 1380 390 1440 370 V720 H0Z" fill={low} /><path d="M0 480 C120 380 240 420 360 360 C520 290 640 430 800 390 C960 350 1080 420 1210 370 C1310 340 1380 390 1440 370 V720 H0Z" fill={land} opacity=".55" />
      <path d="M0 560 C200 480 380 540 560 500 C760 460 920 560 1120 510 C1260 480 1360 520 1440 500 V720 H0Z" fill={low} /><path d="M0 560 C200 480 380 540 560 500 C760 460 920 560 1120 510 C1260 480 1360 520 1440 500 V720 H0Z" fill={land} opacity=".85" />
      <g>{[[640, 470, 120, 74], [760, 452, 86, 92], [846, 478, 130, 66]].map(([x, y, w, h]) => <g key={x}><rect x={x} y={y} width={w} height={h} fill={mix('#e9dcc6', '#31414a', night ? 0.65 : 0.05)} /><path d={`M${x - 9} ${y} L${x + w / 2} ${y - 40} L${x + w + 9} ${y}Z`} fill="#6b2f22" />{Array.from({ length: Math.floor(w / 26) }, (_, n) => <rect key={n} x={x + 12 + n * 26} y={y + 22} width="11" height="18" fill={night ? '#ffd27a' : '#45606d'} />)}</g>)}</g>
      <path d="M0 640 C260 540 520 620 760 572 C1000 530 1220 610 1440 560 V720 H0Z" fill={land} />
      {[30, 84, 150, 230, 318, 400, 1010, 1090, 1180, 1260, 1330, 1402].map((x, n) => { const h = 110 + (n * 37) % 70; const y = 690 - (n % 3) * 18; return <path key={x} d={`M${x} ${y - h} l${h * 0.16} ${h * 0.34} h-${h * 0.07} l${h * 0.15} ${h * 0.3} h-${h * 0.08} l${h * 0.15} ${h * 0.36} h-${h * 0.62} l${h * 0.15} -${h * 0.36} h-${h * 0.08} l${h * 0.15} -${h * 0.3} h-${h * 0.07}Z`} fill={land} stroke="#000" strokeOpacity=".14" />; })}
    </svg>
  );
}

export const Crest = ({ a = '#0f4a3e', b = '#e7a526', letter = 'N', size = 46 }) => <svg width={size} height={size * 1.12} viewBox="0 0 50 56" aria-hidden="true"><path d="M25 1 L48 8 V29 C48 42 37 51 25 55 C13 51 2 42 2 29 V8Z" fill={a} /><path d="M25 5 L44 11 V29 C44 40 35 47 25 51 C15 47 6 40 6 29 V11Z" fill="none" stroke={b} strokeWidth="1.6" /><path d="M12 36 C17 33 22 34 25 37 C28 34 33 33 38 36 V41 C33 38 28 39 25 42 C22 39 17 38 12 41Z" fill={b} /><text x="25" y="29" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff" fontFamily="Georgia,serif">{letter}</text></svg>;
