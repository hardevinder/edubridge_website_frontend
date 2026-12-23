import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import s from '../../styles/CollegeExam.module.css';

// Written for this demo. unit → { marks: [questions] }
const bank = {
  'Arrays and linked lists': { 2: ['Define an abstract data type with one example.', 'State one advantage of a linked list over an array.', 'What is a sparse matrix?'], 5: ['Write an algorithm to insert a node at a given position in a singly linked list.', 'Explain row-major and column-major storage with an address calculation.'], 10: ['Compare arrays, singly linked lists and doubly linked lists for insertion, deletion and access. Give the time taken by each.'] },
  'Stacks and queues': { 2: ['Name two uses of a stack.', 'What is overflow in a circular queue?', 'Write the postfix form of (A + B) * C.'], 5: ['Convert the infix expression A + B * (C - D) to postfix. Show the stack at each step.', 'Explain a circular queue and write its insertion algorithm.'], 10: ['Implement a queue using two stacks. Trace it for five operations and state the cost of each.'] },
  Trees: { 2: ['Define the height of a binary tree.', 'What is a complete binary tree?', 'State the binary search tree property.'], 5: ['Build a binary search tree from 45, 20, 60, 10, 30, 70 and give its inorder traversal.', 'Explain the four rotations of an AVL tree with small diagrams.'], 10: ['Insert 50, 25, 75, 15, 35, 60 and 10 into an empty AVL tree. Show the balance factor and rotation at each step.'] },
};
const units = Object.keys(bank);
const patterns = { 'Internal test, 30 marks': [[2, 5], [5, 2], [10, 1]], 'Short test, 20 marks': [[2, 5], [5, 2]] };

export default function PaperMaker() {
  const [on, setOn] = useState(units);
  const [pat, setPat] = useState(Object.keys(patterns)[0]);
  const [swap, setSwap] = useState({});
  const picked = units.filter((u) => on.includes(u));
  const usedKeys = new Set();
  const sections = patterns[pat].map(([m, count], si) => ({ m, items: Array.from({ length: count }, (_, i) => {
    const pool = picked.flatMap((_, k) => { const u = picked[(k + i + picked.length * 2 - si) % picked.length]; return bank[u][m].map((q, qi) => [u, q, qi]); }).sort((a, b) => a[2] - b[2]);
    const free = pool.filter(([, q]) => !usedKeys.has(q));
    const [u, q] = free[(swap[`${si}-${i}`] || 0) % free.length];
    usedKeys.add(q);
    return { u, q, id: `${si}-${i}`, more: free.length > 1 };
  }) }));
  const total = sections.reduce((a, x) => a + x.m * x.items.length, 0);
  const share = picked.map((u) => [u, sections.reduce((a, x) => a + x.items.filter((i) => i.u === u).length * x.m, 0)]);
  const toggle = (u) => { const n = on.includes(u) ? on.filter((x) => x !== u) : [...on, u]; if (n.length > 1) { setOn(n); setSwap({}); } };
  let no = 0;
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
      <div className="space-y-6 text-white lg:sticky lg:top-28">
        <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-black">Data Structures</h3><SampleTag dark /></div>
        <div role="group" aria-label="Paper pattern" className="flex flex-wrap gap-2">{Object.keys(patterns).map((k) => <button key={k} type="button" aria-pressed={pat === k} onClick={() => { setPat(k); setSwap({}); }} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${pat === k ? 'bg-[#cc4a10]' : 'bg-white/10 hover:bg-white/20'}`}>{k}</button>)}</div>
        <fieldset><legend className="font-bold">Units, at least two</legend>{units.map((u) => <label key={u} className="flex min-h-[48px] cursor-pointer items-center gap-3 border-t border-white/20 font-semibold first-of-type:mt-2"><input type="checkbox" checked={on.includes(u)} onChange={() => toggle(u)} className="h-5 w-5 accent-orange-500" />{u}</label>)}</fieldset>
        <div><p className="font-bold">Marks from each unit</p><dl className="mt-2 space-y-2">{share.map(([u, m]) => <div key={u}><div className="flex justify-between text-sm"><dt>{u}</dt><dd className="font-bold tabular-nums">{m} of {total}</dd></div><div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/15"><div className={`${s.bar} h-full rounded-full bg-orange-400`} style={{ width: `${(m / total) * 100}%` }} /></div></div>)}</dl></div>
      </div>
      <div className={`${s.doc} min-w-0 rounded-sm px-5 py-8 sm:px-10`}>
        <div className={`${s.serif} border-b-2 border-slate-900 pb-3 text-center`}><p className="text-xl font-bold">Sample College of Arts and Science</p><p>BCA Semester 3, internal assessment</p><div className="mt-2 flex flex-wrap justify-between gap-x-6 font-bold"><span>BCA301 Data Structures</span><span>Maximum marks: {total}</span></div></div>
        {sections.map((x, si) => <section key={x.m} className="mt-6"><h3 className="flex flex-wrap justify-between gap-x-4 font-bold"><span>Section {'ABC'[si]}</span><span>{x.items.length} × {x.m} = {x.items.length * x.m}</span></h3><ol>{x.items.map((q) => { no += 1; return <li key={q.id} className="flex items-center gap-3 border-b border-dotted border-slate-300 py-1.5"><b className="w-6 self-start pt-2 text-right">{no}.</b><span className={`${s.serif} flex-1 leading-6`}>{q.q}</span>{q.more ? <button type="button" aria-label={`Replace question ${no}`} onClick={() => setSwap((y) => ({ ...y, [q.id]: (y[q.id] || 0) + 1 }))} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-orange-800 hover:bg-orange-100"><RefreshCw size={17} aria-hidden="true" /></button> : <span className="h-11 w-11 shrink-0" />}</li>; })}</ol></section>)}
      </div>
    </div>
  );
}
