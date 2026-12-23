import { useState } from 'react';
import { BedDouble } from 'lucide-react';
import { Sample } from '../school-system/ui';
import s from '../../styles/SchoolSystem.module.css';
import h from '../../styles/HigherEd.module.css';

// Fictional hostel. Bed states match the ERP: vacant, occupied, reserved, maintenance.
const V = 'vacant'; const R = 'reserved'; const M = 'maintenance';
const start = {
  Girls: [['Ground floor', [['G-01', 'Double', ['Asha P.', 'Ritu S.']], ['G-02', 'Double', ['Meena K.', V]], ['G-03', 'Triple', ['Divya R.', 'Kiran B.', V]], ['G-04', 'Single', [R]]]], ['First floor', [['F-11', 'Double', ['Nisha T.', 'Pooja M.']], ['F-12', 'Triple', ['Sana A.', V, V]], ['F-13', 'Double', [M, M]], ['F-14', 'Single', ['Leena D.']]]]],
  Boys: [['Ground floor', [['B-01', 'Triple', ['Arjun S.', 'Vikas N.', 'Imran H.']], ['B-02', 'Double', ['Rohan G.', V]], ['B-03', 'Double', ['Tarun J.', 'Dev C.']], ['B-04', 'Single', [V]]]], ['First floor', [['B-11', 'Double', ['Nikhil P.', R]], ['B-12', 'Triple', ['Aman K.', 'Sahil V.', V]], ['B-13', 'Single', ['Joseph M.']], ['B-14', 'Double', [V, V]]]]],
};
const isRes = (b) => ![V, R, M].includes(b);

export default function HostelBoard() {
  const [data, setData] = useState(start);
  const [hostel, setHostel] = useState('Girls');
  const [sel, setSel] = useState([0, 1, 1]);
  const beds = data[hostel].flatMap(([, rooms]) => rooms.flatMap((r) => r[2]));
  const count = (st) => beds.filter((b) => b === st).length;
  const full = beds.filter(isRes).length;
  const [fl, rm, bd] = sel;
  const room = data[hostel][fl][1][rm];
  const bed = room[2][bd];
  const set = (value) => setData((d) => ({ ...d, [hostel]: d[hostel].map(([n, rooms], i) => [n, rooms.map((r, j) => (i === fl && j === rm ? [r[0], r[1], r[2].map((b, k) => (k === bd ? value : b))] : r))]) }));

  return (
    <div className={s.desk} role="group" aria-label="Interactive hostel occupancy board, with sample data">
      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {Object.keys(data).map((k) => <button key={k} type="button" aria-pressed={k === hostel} onClick={() => { setHostel(k); setSel([0, 1, 1]); }} className={`${s.tab} ${k === hostel ? s.tabOn : ''}`}>{k}’ hostel</button>)}
          <span className="ml-auto"><Sample /></span>
        </div>
        {data[hostel].map(([floor, rooms], i) => (
          <div key={floor} className="mb-5">
            <p className="mb-2 text-sm font-bold text-slate-600">{floor}</p>
            <div className={h.rooms}>
              {rooms.map(([no, type, list], j) => (
                <div key={no} className={h.room}>
                  <p><b>{no}</b> {type}</p>
                  <div>{list.map((b, k) => <button key={k} type="button" data-state={isRes(b) ? 'occupied' : b} aria-pressed={i === fl && j === rm && k === bd} onClick={() => setSel([i, j, k])} aria-label={`Room ${no}, bed ${k + 1}, ${isRes(b) ? 'occupied' : b}`}><BedDouble size={18} aria-hidden="true" /></button>)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className={h.bedKey}>{[['occupied', full], ['vacant', count(V)], ['reserved', count(R)], ['maintenance', count(M)]].map(([k, n]) => <span key={k}><i data-state={k} />{n} {k}</span>)}</p>
      </div>
      <div className={s.deskSide} aria-live="polite">
        <p>Occupancy</p>
        <b className="block text-4xl font-black">{Math.round((full / beds.length) * 100)}%</b>
        <span className={s.meter}><u style={{ width: `${(full / beds.length) * 100}%` }} /></span>
        <p className="mt-6 text-lg font-black text-white">Room {room[0]}, bed {bd + 1}</p>
        {isRes(bed) ? (
          <>
            <dl className="mt-2"><div><dt>Resident</dt><dd>{bed}</dd></div><div><dt>Hostel fee</dt><dd>₹6,500 a month</dd></div><div><dt>Mess fee</dt><dd>₹3,200 a month</dd></div><div><dt>Deposit</dt><dd>₹5,000</dd></div></dl>
            <button type="button" onClick={() => set(V)} className="btn-secondary-dark mt-5 w-full">Check out</button>
          </>
        ) : bed === V ? (
          <><p className="mt-2 leading-7">Free. The warden can place a student here.</p><button type="button" onClick={() => set('Tanvi L.')} className="btn-primary mt-5 w-full">Allocate to a student</button></>
        ) : <p className="mt-2 leading-7">{bed === R ? 'Reserved. It will not be offered to another student.' : 'Under maintenance. It is left out of allocation until the work is done.'}</p>}
      </div>
    </div>
  );
}
