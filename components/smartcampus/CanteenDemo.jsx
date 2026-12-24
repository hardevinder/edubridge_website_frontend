import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { menu, student, wallet } from '../../data/smartCampus';
import { SampleTag } from '../invigilation/ui';

const start = { cart: {}, balance: wallet.balance, spent: 0, receipt: null };

export default function CanteenDemo() {
  const [st, setSt] = useState(start);
  const total = menu.reduce((n, [k, p]) => n + p * (st.cart[k] || 0), 0);
  const problem = total > st.balance ? `Declined: the balance is ₹${st.balance}. Nothing is deducted.`
    : st.spent + total > wallet.limit ? `Declined: this would pass the ₹${wallet.limit} daily limit. Nothing is deducted.` : '';
  const change = (k, by) => setSt((s) => ({ ...s, receipt: null, cart: { ...s.cart, [k]: Math.min(9, Math.max(0, (s.cart[k] || 0) + by)) } }));
  const buy = () => setSt((s) => ({ cart: {}, balance: s.balance - total, spent: s.spent + total, receipt: { items: menu.filter(([k]) => s.cart[k]).map(([k]) => `${k} × ${s.cart[k]}`).join(', '), total } }));
  const round = 'grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-950 hover:bg-slate-200 disabled:opacity-40';
  return (
    <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl shadow-slate-900/10 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-lg font-black text-slate-950">{student.name}, {student.cls}</p><SampleTag /></div>
      <dl className="mt-4 grid grid-cols-2 gap-4"><div><dt className="text-sm text-slate-600">Balance</dt><dd className="text-3xl font-black tabular-nums text-slate-950">₹{st.balance}</dd></div><div><dt className="text-sm text-slate-600">Left to spend today</dt><dd className="text-3xl font-black tabular-nums text-slate-950">₹{wallet.limit - st.spent}</dd></div></dl>
      <ul className="mt-5">{menu.map(([k, p]) => <li key={k} className="flex items-center gap-3 border-t border-slate-200 py-2.5"><span className="flex-1 font-bold">{k} <span className="font-normal text-slate-600">₹{p}</span></span><button type="button" className={round} disabled={!st.cart[k]} onClick={() => change(k, -1)} aria-label={`Remove one ${k}`}><Minus size={16} aria-hidden="true" /></button><span className="w-5 text-center font-black tabular-nums" aria-label={`${st.cart[k] || 0} in order`}>{st.cart[k] || 0}</span><button type="button" className={round} onClick={() => change(k, 1)} aria-label={`Add one ${k}`}><Plus size={16} aria-hidden="true" /></button></li>)}</ul>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t-2 border-slate-950 pt-4"><p className="text-xl font-black tabular-nums">Total ₹{total}</p><button type="button" disabled={!total || !!problem} onClick={buy} className="min-h-[48px] rounded-full bg-[#cc4a10] px-6 font-bold text-white hover:bg-[#b8400c] disabled:bg-slate-200 disabled:text-slate-600">Confirm purchase</button></div>
      <div className="mt-4 min-h-[3.5rem] leading-7" aria-live="polite">
        {problem ? <p className="font-bold text-red-800">{problem}</p> : st.receipt ? <p><b>Receipt for the parent:</b> {st.receipt.items}, ₹{st.receipt.total}. Balance ₹{st.balance}.</p> : <p className="text-slate-700">Add items, then confirm. Try going past the daily limit.</p>}
      </div>
      <button type="button" onClick={() => setSt(start)} className="min-h-[44px] text-sm font-bold text-orange-800 underline underline-offset-4">Start again</button>
    </div>
  );
}
