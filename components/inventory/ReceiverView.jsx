import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock3, PackageCheck, RotateCcw, Smartphone, UserCog } from 'lucide-react';
import s from '../../styles/Inventory.module.css';

// Return statuses used by EduBridge: ISSUED → RETURN_REQUESTED → RETURNED (OVERDUE after the due date).
const START = [
  { id: 1, item: 'Projector (Epson)', code: 'AV-003', qty: 1, from: 'Physics Lab', due: '20 Dec', status: 'ISSUED' },
  { id: 2, item: 'Digital multimeter', code: 'LAB-118', qty: 2, from: 'Physics Lab', due: '05 Dec', status: 'OVERDUE' },
  { id: 3, item: 'Laptop (Dell)', code: 'IT-052', qty: 1, from: 'Computer Lab', due: '31 Mar', status: 'ISSUED' },
  { id: 4, item: 'Chart paper', code: 'STN-031', qty: 20, from: 'Central Store', due: '—', status: 'CONSUMABLE' },
];

const label = { ISSUED: 'Issued', OVERDUE: 'Overdue', RETURN_REQUESTED: 'Return requested', RETURNED: 'Returned', CONSUMABLE: 'Consumable' };

export default function ReceiverView() {
  const [items, setItems] = useState(START);
  const set = (id, status) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, status } : x)));

  const open = items.filter((x) => ['ISSUED', 'OVERDUE', 'RETURN_REQUESTED'].includes(x.status));
  const requests = items.filter((x) => x.status === 'RETURN_REQUESTED');

  return (
    <div className={s.recv}>
      <div className={s.phone}>
        <div className={s.notch} />
        <p className={s.phoneHead}><Smartphone size={11} /> My issued items · Ms. Kaur</p>
        <div className={s.liab}>
          <div><b>{open.length}</b><small>Returnable items with me</small></div>
          <div className={s.liabWarn}><b>{items.filter((x) => x.status === 'OVERDUE').length}</b><small>Overdue</small></div>
        </div>
        <ul className={s.myItems}>
          {items.map((x) => (
            <motion.li key={x.id} layout>
              <div>
                <b>{x.item} {x.qty > 1 && <span>× {x.qty}</span>}</b>
                <small>{x.code} · from {x.from}{x.due !== '—' && ` · due ${x.due}`}</small>
              </div>
              <div className={s.myRight}>
                <em className={s[`st_${x.status}`]}>{label[x.status]}</em>
                {(x.status === 'ISSUED' || x.status === 'OVERDUE') && (
                  <button type="button" onClick={() => set(x.id, 'RETURN_REQUESTED')}><RotateCcw size={11} /> Request return</button>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className={s.incharge2}>
        <p className={s.inHead}><UserCog size={14} /> Lab in-charge · return requests</p>
        <AnimatePresence initial={false}>
          {requests.length === 0 ? (
            <motion.p key="none" className={s.none} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Clock3 size={15} /> No pending return requests. Tap “Request return” on the phone.
            </motion.p>
          ) : (
            requests.map((x) => (
              <motion.div key={x.id} className={s.req} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
                <div><b>{x.item}{x.qty > 1 && ` × ${x.qty}`}</b><small>Requested by Ms. Kaur · {x.code}</small></div>
                <button type="button" onClick={() => set(x.id, 'RETURNED')}><PackageCheck size={14} /> Confirm return</button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
        <ul className={s.inNotes}>
          <li><CheckCircle2 size={14} /> On confirmation the stock goes back to the location automatically</li>
          <li><CheckCircle2 size={14} /> The item leaves the receiver’s liabilities</li>
          <li><CheckCircle2 size={14} /> Issue and return history stays on record</li>
        </ul>
        <button type="button" className={s.resetBtn} onClick={() => setItems(START)}><RotateCcw size={13} /> Reset demo</button>
      </div>
    </div>
  );
}
