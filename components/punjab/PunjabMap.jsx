import Link from 'next/link';
import { cities, land } from '../../data/punjab';
import s from '../../styles/Punjab.module.css';

// A map of Punjab whose city names are links to the city pages. Lines run from the Mohali office.
export default function PunjabMap() {
  const [home, ...rest] = cities;
  return (
    <figure className={s.map}>
      <div className={s.mapBox}>
        <svg viewBox="0 0 520 580" aria-hidden="true">
          <defs><pattern id="pb-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#3c5490" /></pattern></defs>
          <path d={land} className={s.shadow} />
          <path d={land} className={s.land} />
          <path d={land} fill="url(#pb-dots)" />
          {rest.map((c, i) => <path key={c.slug} id={`pb-${c.slug}`} pathLength="1" className={s.route} style={{ '--i': i }} d={`M${home.x} ${home.y}Q${c.bend.join(' ')} ${c.x} ${c.y}`} />)}
          <circle cx={home.x} cy={home.y} r="12" className={s.pulse} />
        </svg>
        <ul>
          {cities.map((c) => (
            <li key={c.slug} style={{ left: `${c.x / 5.2}%`, top: `${c.y / 5.8}%` }}>
              <Link href={`/locations/${c.slug}`} data-side={c.side} className={s.pin}><i aria-hidden="true" /><span>{c.name}</span></Link>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>Choose a city to open its page. Lines start at our Mohali office.</figcaption>
    </figure>
  );
}
