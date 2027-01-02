import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { scopeOptions } from '../../data/schoolWebsite';
import s from '../../styles/SchoolWebsite.module.css';

// Turns ticks into a short requirement list and carries it into the site's own enquiry form.
export default function ScopeBuilder({ onSend }) {
  const [need, setNeed] = useState(scopeOptions.need[0]); const [size, setSize] = useState(scopeOptions.size[0]); const [extras, setExtras] = useState([]);
  const flip = (x) => setExtras((v) => (v.includes(x) ? v.filter((y) => y !== x) : [...v, x]));
  const radio = (name, legend, list, v, set) => <fieldset><legend>{legend}</legend><div className={s.ticks}>{list.map((x) => <label key={x}><input type="radio" name={name} checked={v === x} onChange={() => set(x)} /><span>{x}</span></label>)}</div></fieldset>;
  return <div className={s.scope}>
    <div>{radio('sw-need', 'What do you need?', scopeOptions.need, need, setNeed)}{radio('sw-size', 'How many campuses?', scopeOptions.size, size, setSize)}<fieldset><legend>What should it include?</legend><div className={s.ticks}>{scopeOptions.extras.map((x) => <label key={x}><input type="checkbox" checked={extras.includes(x)} onChange={() => flip(x)} /><span>{x}</span></label>)}</div></fieldset></div>
    <div className={s.slip}><h3>Your requirement list</h3><ul aria-live="polite">{[need, size, ...extras].map((x) => <li key={x}><Check size={17} aria-hidden="true" /> {x}</li>)}</ul><button type="button" className="btn-primary mt-6 w-full" onClick={() => onSend(`School website requirements: ${[need, size, ...extras].join('; ')}.`)}>Discuss Your Requirements <ArrowRight size={18} aria-hidden="true" /></button><p className="mt-3 text-sm">Opens our enquiry form with this list filled in. Nothing is sent until you submit it.</p></div>
  </div>;
}
