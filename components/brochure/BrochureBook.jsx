import Image from 'next/image';
import styles from '../../styles/Brochure.module.css';
import { schoolErpBrochure } from '../../data/brochures';

// Lightweight 3D presentation of the brochure: the real cover, page thickness, one inner page
// behind the cover and a floating inner-page preview. Only the cover loads eagerly when `priority`.
export default function BrochureBook({ brochure = schoolErpBrochure, priority = false, badge = '20 Pages', innerPage = 4, floatPage = 9, className = '' }) {
  const inner = brochure.pages[innerPage - 1];
  const floating = floatPage ? brochure.pages[floatPage - 1] : null;
  return (
    <div className={`${styles.bookStage} ${className}`}>
      <div className={styles.book}>
        <div className={styles.pages} aria-hidden="true" />
        <div className={styles.inner} aria-hidden="true">
          <Image src={inner.image} alt="" width={1000} height={1412} sizes="(max-width: 768px) 70vw, 360px" loading="lazy" />
        </div>
        <div className={styles.cover}>
          <Image
            src={brochure.cover}
            alt={`${brochure.title} cover: One School. One Platform. Endless Possibilities. 108 integrated modules`}
            width={720}
            height={1017}
            sizes="(max-width: 768px) 70vw, 360px"
            priority={priority}
          />
        </div>
      </div>
      {badge && <span className={styles.badge}>{badge}</span>}
      {floating && (
        <div className={styles.floatCard} aria-hidden="true">
          <Image src={floating.image} alt="" width={1000} height={1412} sizes="190px" loading="lazy" />
        </div>
      )}
      <div className={styles.shadow} aria-hidden="true" />
    </div>
  );
}
