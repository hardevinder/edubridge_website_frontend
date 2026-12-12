import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';
import { team } from './data';
import t from '../../styles/Teacher360.module.css';

const cols = [
  ['name', 'Teacher'],
  ['score', 'Professional score'],
  ['teaching', 'Teaching result'],
  ['growth', 'Growth'],
  ['pass', 'Pass %'],
  ['coverage', 'Coverage'],
  ['support', 'Support opportunity'],
];

export default function TeamOverview() {
  const [sort, setSort] = useState('name');
  const rows = [...team].sort((a, b) => (sort === 'name' || sort === 'support' ? a[sort].localeCompare(b[sort]) : b[sort] - a[sort]));

  return (
    <div className={t.team}>
      <div className={t.teamHead}>
        <div><b>Management overview · Science & Maths</b><small>For support and appraisal review — not a public teacher leaderboard.</small></div>
        <span className={t.sampleTag}>Sample data</span>
      </div>
      <div className={t.teamScroll}>
        <table>
          <thead>
            <tr>
              {cols.map(([k, l]) => (
                <th key={k} aria-sort={sort === k ? (k === 'name' || k === 'support' ? 'ascending' : 'descending') : 'none'}>
                  <button type="button" onClick={() => setSort(k)} className={sort === k ? t.sorted : ''}>{l} <ArrowUpDown size={11} /></button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <motion.tr key={r.name} layout transition={{ duration: 0.3 }}>
                <td><b>{r.name}</b><small>{r.role}</small></td>
                <td><span className={t.pill}>{r.score.toFixed(1)}</span></td>
                <td>{r.teaching.toFixed(1)}</td>
                <td className={r.growth >= 0 ? t.up : t.down}>{r.growth >= 0 ? '+' : ''}{r.growth.toFixed(1)}</td>
                <td>{r.pass.toFixed(1)}%</td>
                <td>{r.coverage}%</td>
                <td><em className={t.supportTag}>{r.support}</em></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
