import Link from 'next/link';
import { moduleHref } from '../../data/moduleLinks.mjs';

// Two rows of module links scrolling in opposite directions. The duplicated half of each
// row is hidden from assistive tech and keyboard focus so each link is only announced once.
export default function ModuleMarquee({ rows }) {
  return (
    <div className="mq">
      {rows.map((items, r) => (
        <div key={r} className={`mq-row ${r % 2 ? 'mq-reverse' : ''}`}>
          <div className="mq-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="mq-group" aria-hidden={copy === 1 ? 'true' : undefined}>
                {items.map((m) => (
                  <Link key={m.slug} href={moduleHref(m.slug)} className="mq-pill" tabIndex={copy === 1 ? -1 : undefined}>
                    <i /> {m.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
