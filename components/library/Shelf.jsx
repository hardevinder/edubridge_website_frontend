import { bookOf } from './store';
import { books } from '../../data/library';
import s from '../../styles/Library.module.css';

const words = { available: 'available', issued: 'issued', lost: 'lost', damaged: 'damaged', reserved: 'reserved', inactive: 'inactive' };

// A shelf of copies. With onPick the spines are buttons; without it the shelf is a picture.
export default function Shelf({ copies, only, onPick, dark = false, height = 150, label }) {
  const keys = Object.keys(copies).filter((k) => !only || only.includes(bookOf(k).acc)).sort((a, b) => books.findIndex((x) => x.acc === bookOf(a).acc) - books.findIndex((x) => x.acc === bookOf(b).acc) || a.localeCompare(b));
  return (
    <div className={`${s.shelf} ${dark ? s.onDark : ''}`} style={{ '--shelf-h': `${height}px` }} role={onPick ? 'group' : 'img'} aria-label={label}>
      {keys.map((k) => {
        const b = bookOf(k); const inPlace = copies[k] === 'available' || copies[k] === 'reserved';
        const inner = <><i className={s.gap} aria-hidden="true" /><i className={s.spine} style={{ height: `${b.h}%`, background: b.color, fontStyle: 'normal' }} aria-hidden="true"><span>{b.title}</span></i></>;
        const cls = `${s.slot} ${inPlace ? '' : s.out}`;
        return onPick
          ? <button key={k} type="button" className={cls} title={`${b.title}, ${k}: ${words[copies[k]]}`} aria-label={`${b.title}, copy ${Number(k.slice(-3))}, ${words[copies[k]]}`} onClick={() => onPick(k)}>{inner}</button>
          : <span key={k} className={cls}>{inner}</span>;
      })}
    </div>
  );
}
