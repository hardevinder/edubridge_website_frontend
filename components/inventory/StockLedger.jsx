import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, ArrowRightLeft, Ban, PackageMinus, Receipt, RotateCcw, Trash2, Undo2 } from 'lucide-react';
import { inr, typeTone } from './data';
import s from '../../styles/Inventory.module.css';

// One item at the Central Store. Every action posts a transaction; balance never goes below zero.
const ITEM = { name: 'Whiteboard markers (box of 10)', code: 'STN-014', unit: 'box', min: 15 };

const actions = [
  { id: 'receive', label: 'Purchase / receive', icon: ArrowDownToLine, type: 'Receive', qty: 40, sign: 1, detail: 'Bill #INV-2240 · Sharma Stationers · 40 × ₹180 = ₹7,200', value: 7200 },
  { id: 'issue', label: 'Issue to staff', icon: PackageMinus, type: 'Issue', qty: 6, sign: -1, detail: 'To Ms. Rao · Class 8 - B · consumable' },
  { id: 'transfer', label: 'Transfer', icon: ArrowRightLeft, type: 'Transfer', qty: 10, sign: -1, detail: 'Central Store → Science department' },
  { id: 'sale', label: 'Sale', icon: Receipt, type: 'Sale', qty: 4, sign: -1, detail: 'Sale · 4 × ₹220 = ₹880 · receipt #S-118', value: 880 },
  { id: 'scrap', label: 'Damage / scrap', icon: Trash2, type: 'Adjust', qty: 2, sign: -1, detail: 'Damage / loss · dried out · written off' },
];

const START = [{ id: 0, type: 'Opening', qty: 18, sign: 1, detail: 'Opening stock for the session', status: 'posted' }];

export default function StockLedger() {
  const [ledger, setLedger] = useState(START);
  const [msg, setMsg] = useState('');

  const posted = ledger.filter((t) => t.status === 'posted');
  const balance = posted.reduce((n, t) => n + t.sign * t.qty, 0);
  const purchases = posted.filter((t) => t.type === 'Receive').reduce((n, t) => n + (t.value || 0), 0);
  const low = balance < ITEM.min;

  const run = (a) => {
    if (a.sign < 0 && balance < a.qty) {
      setMsg(`Not enough stock: ${balance} ${ITEM.unit}es available, ${a.qty} needed.`);
      return;
    }
    setMsg('');
    setLedger((l) => [{ id: l.length + 1 + Math.random(), type: a.type, qty: a.qty, sign: a.sign, detail: a.detail, value: a.value, status: 'posted' }, ...l]);
  };
  const cancelLast = () => {
    const last = ledger.find((t) => t.status === 'posted' && t.type !== 'Opening');
    if (!last) return;
    if (last.sign > 0 && balance - last.qty < 0) { setMsg('Cannot cancel: the stock from this receipt has already been used.'); return; }
    setMsg('');
    setLedger((l) => l.map((t) => (t.id === last.id ? { ...t, status: 'cancelled' } : t)));
  };

  // running balance, oldest first
  let run_ = 0;
  const withBal = [...ledger].reverse().map((t) => { if (t.status === 'posted') run_ += t.sign * t.qty; return { ...t, bal: run_ }; }).reverse();

  return (
    <div className={s.ledger}>
      <div className={s.ledgerTop}>
        <div>
          <small>{ITEM.code} · Central Store</small>
          <b>{ITEM.name}</b>
        </div>
        <div className={`${s.bal} ${low ? s.balLow : ''}`}>
          <motion.b key={balance} initial={{ scale: 1.25 }} animate={{ scale: 1 }}>{balance}</motion.b>
          <small>{low ? `Below minimum (${ITEM.min})` : 'In stock'}</small>
        </div>
      </div>

      <div className={s.actions}>
        {actions.map((a) => (
          <button key={a.id} type="button" onClick={() => run(a)} style={{ '--tone': typeTone[a.type] }}>
            <a.icon size={15} /> {a.label} <em>{a.sign > 0 ? '+' : '−'}{a.qty}</em>
          </button>
        ))}
        <button type="button" className={s.cancelBtn} onClick={cancelLast}><Undo2 size={15} /> Cancel last</button>
        <button type="button" className={s.resetBtn} onClick={() => { setLedger(START); setMsg(''); }}><RotateCcw size={14} /> Reset</button>
      </div>
      {msg && <p className={s.msg} role="status"><Ban size={14} /> {msg}</p>}

      <div className={s.ledgerBody}>
        <div className={s.ledgerHead}><span>Type</span><span>Details</span><span>Qty</span><span>Balance</span></div>
        <ul>
          <AnimatePresence initial={false}>
            {withBal.map((t) => (
              <motion.li key={t.id} layout initial={{ opacity: 0, y: -8, backgroundColor: '#fefce8' }} animate={{ opacity: 1, y: 0, backgroundColor: '#ffffff' }} transition={{ duration: 0.5 }} className={t.status === 'cancelled' ? s.cancelled : ''}>
                <em style={{ background: `${typeTone[t.type]}18`, color: typeTone[t.type] }}>{t.type}</em>
                <span>{t.detail}{t.status === 'cancelled' && <i> · cancelled</i>}</span>
                <b className={t.sign > 0 ? s.plus : s.minus}>{t.sign > 0 ? '+' : '−'}{t.qty}</b>
                <b>{t.bal}</b>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
      <p className={s.ledgerFoot}>Purchases this session: <b>{inr(purchases)}</b> · every entry is posted with date, user and reference</p>
    </div>
  );
}
