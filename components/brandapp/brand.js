import { useState } from 'react';

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => { const [r, g, b] = rgb(h).map((x) => { const v = x / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, k) => `#${rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
export const inkOn = (h) => (contrast(h, '#ffffff') >= 4.6 ? '#ffffff' : '#10141a');
// The same hue, moved until it can be read as text on a background.
const readable = (h, bg) => { const to = lum(bg) > 0.4 ? '#000000' : '#ffffff'; let k = 0; while (contrast(mix(h, to, k), bg) < 4.9 && k < 1) k += 0.06; return mix(h, to, Math.min(1, k)); };
export function tones(b) {
  const bg = b.dark ? '#14181e' : '#f3f5f8'; const card = b.dark ? '#1f252d' : '#ffffff'; const on = inkOn(b.p);
  // Mid-tones where neither white nor ink reaches 4.6:1 are deepened a little, so labels stay readable.
  const p = contrast(b.p, on) >= 4.6 ? b.p : readable(b.p, on);
  return { '--p': p, '--on': on, '--s': b.s, '--ons': inkOn(b.s), '--pw': readable(p, '#ffffff'), '--link': readable(p, b.dark ? '#1f252d' : '#eef1f5'), '--bg': bg, '--card': card, '--text': b.dark ? '#f2f5f9' : '#12161c', '--sub': b.dark ? '#b7c0cc' : '#4d5765', '--line': b.dark ? '#323b46' : '#e2e7ee', '--line2': b.dark ? '#66717f' : '#8d97a5' };
}
export const start = { name: 'Greenfield Public School', p: '#0f5b4f', s: '#ffc53d', logo: '', icon: 'letters', dark: false, os: 'ios' };
export const samples = [['Evergreen', '#0f5b4f', '#ffc53d'], ['Navy and gold', '#1c2f6b', '#f2b632'], ['Maroon', '#7c1d34', '#f4a261'], ['Royal', '#4327a8', '#36c9b4'], ['Sky', '#0a6fb8', '#ffd84d'], ['Saffron', '#f28a1e', '#16324f']];
export const nameOf = (b) => b.name.trim() || 'Your School';
const words = (n) => n.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w) && !/^(the|of|and|for|&)$/i.test(w));
export const letters = (b) => { const w = words(nameOf(b)); return (w.length > 1 ? w.slice(0, 3).map((x) => [...x][0]).join('') : [...(w[0] || 'S')].slice(0, 2).join('')).toUpperCase(); };
export const shortName = (b) => { const w = words(nameOf(b))[0] || 'School'; return w.length > 11 ? letters(b) : w; };
export const useBrand = () => { const [b, set] = useState(start); return [b, (x) => set((o) => ({ ...o, ...x })), () => set(start)]; };
