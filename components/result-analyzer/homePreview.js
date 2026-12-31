import demo from '../../data/resultAnalyzerDemo.json';

// The few Pre-Board II figures the home page shows, so the full demo data stays off that page.
export const homePreview = () => ['all', 'IX', 'X', 'XI', 'XII'].map((k) => {
  const { o, s } = demo.scopes[k];
  return {
    label: k === 'all' ? 'All' : k,
    kpis: [['Students', o[1][0]], ['Pass rate', `${o[1][2]}%`], ['Average', `${o[1][3]}%`], ['Need support', o[1][6]]],
    subjects: Object.entries(s).map(([i, r]) => [demo.subjects[i], r[1][2]]).sort((a, b) => b[1] - a[1]).slice(0, 7),
  };
});
