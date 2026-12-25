import Portrait from '../reportcard/Portrait';
import { CodeArt } from '../smartcampus/ui';
import { inkOn, tones } from '../brandapp/brand';
import { Logo } from './Paper';
import s from '../../styles/Certificates.module.css';

export const idFields = [['cls', 'Class'], ['adm', 'Admission no.'], ['session', 'Session'], ['father', 'Father’s name'], ['dob', 'Date of birth'], ['blood', 'Blood group'], ['house', 'House'], ['route', 'Route']];
// Code 39. The bars spell the word SAMPLE and nothing else.
const c39 = { L: 'nnwnnnnww', '*': 'nwnnwnwnn', S: 'nnwnnnwwn', A: 'wnnnnwnnw', M: 'wnwnnnnwn', P: 'nnwnnwnwn', E: 'wnnnwwnnn' };
export function Bars({ className }) {
  let x = 0; const out = []; for (const ch of '*SAMPLE*') { [...c39[ch]].forEach((v, i) => { const w = v === 'w' ? 3 : 1; if (i % 2 === 0) out.push(<rect key={x} x={x} y="0" width={w} height="26" />); x += w; }); x += 1; }
  return <svg viewBox={`0 0 ${x - 1} 26`} preserveAspectRatio="none" className={className} role="img" aria-label="Demonstration barcode, reads SAMPLE" fill="#17171c">{out}</svg>;
}
/* A real card is 54 x 86 mm. The card is drawn at 324 x 516 and scaled with zoom. */
export default function IdCard({ p, o, k = 1 }) {
  const t = tones({ p: o.p, s: o.s, name: o.name, dark: false }); const wide = o.turn === 'landscape'; const [w, h] = wide ? [516, 324] : [324, 516]; const v = { ...p, session: o.session };
  const list = idFields.filter(([f]) => o.fields.includes(f) && v[f]); const code = o.code === 'qr' ? <CodeArt className="h-[74px] w-[74px]" /> : o.code === 'bar' ? <Bars className="h-[38px] w-[150px]" /> : null;
  const head = <div className="flex items-center gap-3 px-4 py-3" style={{ background: 'var(--p)', color: 'var(--on)' }}><Logo o={o} size={44} /><div className="min-w-0"><p className="line-clamp-2 break-words text-[18px] font-extrabold leading-[1.12]">{o.name.trim() || 'Your Institution'}</p><p className="truncate text-[13px]">{o.address}</p></div></div>;
  const tag = <p className="mt-auto px-3 py-1.5 text-center text-[12px] font-extrabold tracking-wide" style={{ background: o.s, color: inkOn(o.s) }}>SAMPLE, NOT AN OFFICIAL CARD</p>;
  const facts = <dl className={`grid gap-x-4 gap-y-1 text-[14px] leading-tight grid-cols-2`}>{list.map(([f, n]) => <div key={f} className="min-w-0"><dt className="text-[12px] text-slate-600">{f === 'adm' && p.at === 'college' ? 'Roll no.' : n}</dt><dd className="break-words font-bold">{v[f]}</dd></div>)}</dl>;
  return (
    <div data-card={o.side} role="img" aria-label={`Sample student ID card, ${o.side}, ${p.name}, fictional`} style={{ width: w * k, height: h * k }}><div className={`${s.card} flex flex-col ring-1 ring-slate-300`} style={{ width: w, height: h, zoom: k, ...t, '--pt': t['--pw'] }}>{head}
      {o.side === 'back' ? <div className="flex min-h-0 flex-1 flex-col gap-3 p-4 text-[14px] leading-snug"><p><b>If found</b>, please return this card to the school office.</p><p>{o.address}</p><div className="flex items-center justify-between gap-3"><div><p className="text-[12px] text-slate-600">Emergency contact</p><p className="font-bold">{p.phone}</p></div>{code}</div>{!wide && <p>This card belongs to the institution. Report a lost card on the same day.</p>}<p className="mt-auto border-t border-slate-400 pt-1 text-[12px]">Principal, signature placeholder</p></div>
        : wide ? <div className="flex min-h-0 flex-1 gap-4 p-4"><Portrait look={p.look} name={p.name} className="h-[150px] w-[120px] shrink-0 rounded-lg" /><div className="min-w-0 flex-1"><p className="mb-1.5 text-[21px] font-extrabold leading-tight" style={{ color: 'var(--pw)' }}>{p.name}</p>{facts}</div></div>
          : <div className="flex min-h-0 flex-1 flex-col items-center px-4 pt-3"><Portrait look={p.look} name={p.name} className="h-[140px] w-[112px] shrink-0 rounded-lg" /><p className="mb-2 mt-2 text-center text-[21px] font-extrabold leading-tight" style={{ color: 'var(--pw)' }}>{p.name}</p><div className="w-full">{facts}</div></div>}
      {tag}</div></div>
  );
}
