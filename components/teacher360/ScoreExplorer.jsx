import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, RotateCcw, Sparkles } from 'lucide-react';
import { components as initial, finalScore } from './data';
import t from '../../styles/Teacher360.module.css';

const tone = (v) => (v == null ? '#94a3b8' : v >= 90 ? '#16a34a' : v >= 75 ? '#2563eb' : '#ea580c');

export default function ScoreExplorer() {
  const [rows, setRows] = useState(initial);
  const [open, setOpen] = useState('STUDENT_PROGRESS');

  const score = finalScore(rows);
  const totalWeight = rows.reduce((n, c) => n + c.weight, 0);
  const counted = rows.filter((c) => c.score != null && c.weight > 0).reduce((n, c) => n + c.weight, 0);
  const setWeight = (code, w) => setRows((r) => r.map((c) => (c.code === code ? { ...c, weight: w } : c)));
  const changed = rows.some((c, i) => c.weight !== initial[i].weight);
  const sel = rows.find((c) => c.code === open);

  return (
    <div className={t.explorer}>
      <div className={t.list}>
        <div className={t.listHead}>
          <span>Component</span><span>Score</span><span>Weight %</span>
        </div>
        {rows.map((c) => (
          <div key={c.code} className={`${t.comp} ${open === c.code ? t.compOn : ''} ${c.score == null ? t.compNa : ''}`}>
            <button type="button" className={t.compName} onClick={() => setOpen(c.code)} aria-expanded={open === c.code}>
              <i style={{ background: tone(c.score) }} />
              {c.label}
            </button>
            <b style={{ color: tone(c.score) }}>{c.score == null ? 'N/A' : c.score}</b>
            <label className={t.weight}>
              <span className="sr-only">Weight for {c.label}</span>
              <input type="range" min="0" max="30" step="5" value={c.weight} onChange={(e) => setWeight(c.code, Number(e.target.value))} />
              <em>{c.weight}</em>
            </label>
          </div>
        ))}
        <div className={t.listFoot}>
          <span>Total weight {totalWeight}% · counted {counted}%</span>
          {changed && <button type="button" onClick={() => setRows(initial)}><RotateCcw size={13} /> Reset to defaults</button>}
        </div>
      </div>

      <div className={t.side}>
        <div className={t.final}>
          <small>Final professional score</small>
          <motion.b key={score.toFixed(1)} initial={{ scale: 1.12, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }}>{score.toFixed(1)}</motion.b>
          <span className={t.bar}><motion.i animate={{ scaleX: score / 100 }} transition={{ duration: 0.5 }} /></span>
          <em>= Σ(score × weight) ÷ Σ(weight) for parts with evidence</em>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={open} className={t.why} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <p className={t.whyHead}><Info size={14} /> Why the system gave this score</p>
            <b>{sel.label} · {sel.score == null ? 'not counted' : sel.score}</b>
            <ul>{sel.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
          </motion.div>
        </AnimatePresence>

        <div className={t.ai}>
          <p><Sparkles size={14} /> AI growth insight</p>
          <span>Strong on assessments, substitutions and attendance. Next step: close the 4 pending syllabus items in 12 - A and plan a revision week for 11 - B to lift learning growth.</span>
          <small>AI explains the evidence. It cannot change the score, which is rule-based.</small>
        </div>
      </div>
    </div>
  );
}
