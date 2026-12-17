import { useEffect, useState } from 'react';
import Head from 'next/head';
import { ArrowDown, ArrowUp, ExternalLink, ImagePlus, LogOut, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';

// Content editor for /fieldpro. Saved content is validated on the server and the page refreshes immediately.
const ICON_NAMES = ['LayoutDashboard', 'ScanLine', 'FileScan', 'Mic', 'Users', 'UsersRound', 'MapPin', 'CalendarCheck', 'QrCode', 'Receipt', 'Target', 'Sparkles', 'Settings', 'ShieldCheck', 'Map', 'BarChart3', 'BellRing'];
const input = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100';

async function call(path, opts = {}) {
  const res = await fetch(path, { credentials: 'same-origin', ...opts, headers: { ...(opts.body && !(opts.body instanceof Blob) ? { 'Content-Type': 'application/json' } : {}), ...opts.headers } });
  const data = await res.json().catch(() => ({ success: false, message: 'Unexpected server response' }));
  return { status: res.status, ...data };
}

function Field({ label, value, onChange, area, hint, max }) {
  const len = String(value || '').length;
  return (
    <label className="block text-xs font-bold text-slate-600">
      <span className="flex justify-between gap-2"><span>{label}</span>{max && <span className={len > max ? 'text-red-600' : 'text-slate-400'}>{len}/{max}</span>}</span>
      {area ? <textarea rows={area} value={value} onChange={(e) => onChange(e.target.value)} className={input} /> : <input value={value} onChange={(e) => onChange(e.target.value)} className={input} />}
      {hint && <span className="mt-1 block font-normal text-slate-500">{hint}</span>}
    </label>
  );
}

function Card({ title, children, open = false }) {
  return (
    <details open={open} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <summary className="cursor-pointer text-lg font-black text-slate-950">{title}</summary>
      <div className="mt-4 space-y-4">{children}</div>
    </details>
  );
}

function moveItem(list, i, d) { const l = [...list]; const j = i + d; if (j < 0 || j >= l.length) return l; [l[i], l[j]] = [l[j], l[i]]; return l; }

function ListControls({ list, i, onChange }) {
  return (
    <div className="flex gap-1">
      <button type="button" aria-label="Move up" onClick={() => onChange(moveItem(list, i, -1))} className="rounded-lg border p-1.5 hover:bg-slate-50"><ArrowUp size={14} /></button>
      <button type="button" aria-label="Move down" onClick={() => onChange(moveItem(list, i, 1))} className="rounded-lg border p-1.5 hover:bg-slate-50"><ArrowDown size={14} /></button>
      <button type="button" aria-label="Delete" onClick={() => { if (confirm('Remove this item?')) onChange(list.filter((_, k) => k !== i)); }} className="rounded-lg border p-1.5 text-red-600 hover:bg-red-50"><Trash2 size={14} /></button>
    </div>
  );
}

async function uploadImage(file) {
  if (!file) return null;
  if (file.size > 6 * 1024 * 1024) { alert('Image must be 6 MB or smaller.'); return null; }
  const r = await call('/api/cms/upload', { method: 'POST', body: file, headers: { 'Content-Type': file.type } });
  if (!r.success) { alert(r.message); return null; }
  return r;
}

function Screens({ list, onChange }) {
  const [busy, setBusy] = useState(false);
  const add = async (file) => { setBusy(true); const r = await uploadImage(file); setBusy(false); if (r) onChange([...list, { src: r.src, w: r.w, h: r.h, alt: '' }]); };
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <div key={s.src + i} className="rounded-xl border border-slate-200 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" className="mx-auto h-48 w-auto rounded-lg border object-contain" />
            <Field label="Alt text (describe the screen)" value={s.alt} area={2} max={250} onChange={(v) => onChange(list.map((x, k) => (k === i ? { ...x, alt: v } : x)))} />
            <div className="mt-2 flex items-center justify-between"><span className="text-[11px] text-slate-500">#{i + 1}</span><ListControls list={list} i={i} onChange={onChange} /></div>
          </div>
        ))}
      </div>
      <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-indigo-300 px-4 py-2.5 text-sm font-bold text-indigo-700 hover:bg-indigo-50">
        <ImagePlus size={16} /> {busy ? 'Uploading…' : 'Upload screenshot (PNG, JPEG or WebP)'}
        <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" disabled={busy} onChange={(e) => { add(e.target.files?.[0]); e.target.value = ''; }} />
      </label>
      <p className="mt-2 text-xs text-slate-500">Use fictional or synthetic data only. Screenshots are converted to WebP and resized to at most 1200 px; metadata is removed.</p>
    </div>
  );
}

function Features({ list, onChange }) {
  const set = (i, patch) => onChange(list.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  return (
    <div className="space-y-4">
      {list.map((f, i) => (
        <div key={i} className="rounded-xl border border-slate-200 p-4">
          <div className="flex items-start justify-between gap-3"><b className="text-sm">{i + 1}. {f.title || 'New feature'}</b><ListControls list={list} i={i} onChange={onChange} /></div>
          <div className="mt-3 grid gap-3 md:grid-cols-[1fr_200px]">
            <Field label="Title" value={f.title} max={120} onChange={(v) => set(i, { title: v })} />
            <label className="block text-xs font-bold text-slate-600">Icon<select value={f.icon} onChange={(e) => set(i, { icon: e.target.value })} className={input}>{ICON_NAMES.map((n) => <option key={n}>{n}</option>)}</select></label>
          </div>
          <div className="mt-3"><Field label="Short description" value={f.text} area={2} max={400} onChange={(v) => set(i, { text: v })} /></div>
          <div className="mt-3"><Field label="Points (one per line)" value={f.points.join('\n')} area={5} onChange={(v) => set(i, { points: v.split('\n') })} hint="Only list features that are live in the app." /></div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, { key: `custom-${Date.now().toString(36)}`, icon: 'Sparkles', title: '', text: '', points: [] }])} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-bold"><Plus size={15} /> Add feature</button>
    </div>
  );
}

export default function FieldProAdmin() {
  const [state, setState] = useState('loading'); // loading | disabled | login | ready
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [content, setContent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  const load = async () => {
    const r = await call('/api/cms/fieldpro');
    if (r.success) { setContent(r.content); setState('ready'); setDirty(false); } else setState('login');
  };
  useEffect(() => {
    call('/api/cms/session').then((r) => {
      if (r.status === 503) { setMessage(r.message); setState('disabled'); } else if (r.signedIn) load(); else setState('login');
    });
  }, []);
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const update = (pathKeys, value) => {
    setDirty(true);
    setContent((c) => { const next = structuredClone(c); let o = next; for (const k of pathKeys.slice(0, -1)) o = o[k]; o[pathKeys.at(-1)] = value; return next; });
  };
  const login = async (e) => {
    e.preventDefault(); setMessage('');
    const r = await call('/api/cms/session', { method: 'POST', body: JSON.stringify({ password }) });
    if (r.success) { setPassword(''); load(); } else setMessage(r.message);
  };
  const save = async (reset = false) => {
    if (reset && !confirm('Reset all FieldPro content to the built-in defaults?')) return;
    setSaving(true); setMessage('');
    const clean = { ...content, executiveFeatures: content.executiveFeatures.map((f) => ({ ...f, points: f.points.map((p) => p.trim()).filter(Boolean) })), managerFeatures: content.managerFeatures.map((f) => ({ ...f, points: f.points.map((p) => p.trim()).filter(Boolean) })) };
    const r = await call('/api/cms/fieldpro', { method: 'PUT', body: JSON.stringify(reset ? { reset: true } : { content: clean }) });
    setSaving(false);
    if (r.success) { setContent(r.content); setDirty(false); setMessage(`Saved. Refreshed: ${r.refreshed.join(', ') || 'pages refresh within an hour'}. Invalid values (if any) were replaced by the previous defaults.`); } else setMessage(r.message || 'Save failed');
  };
  const logout = async () => { await call('/api/cms/session', { method: 'DELETE' }); setContent(null); setState('login'); };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Head><title>FieldPro content · EduBridge CMS</title><meta name="robots" content="noindex,nofollow" /></Head>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
          <div><p className="font-black">EduBridge CMS · FieldPro page</p><a href="/fieldpro" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700">Open /fieldpro <ExternalLink size={12} /></a></div>
          {state === 'ready' && (
            <div className="flex gap-2">
              <button type="button" onClick={() => save(false)} disabled={saving} className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"><Save size={15} /> {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}</button>
              <button type="button" onClick={logout} aria-label="Sign out" className="rounded-lg border px-3 py-2"><LogOut size={15} /></button>
            </div>
          )}
        </div>
        {message && <p role="status" className="mx-auto max-w-5xl px-5 pb-3 text-sm font-semibold text-indigo-900">{message}</p>}
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-5 py-8">
        {state === 'loading' && <p>Loading…</p>}
        {state === 'disabled' && <p className="rounded-2xl bg-white p-6">{message}</p>}
        {state === 'login' && (
          <form onSubmit={login} className="mx-auto max-w-sm rounded-2xl bg-white p-6 shadow">
            <h1 className="text-xl font-black">Sign in</h1>
            <label className="mt-4 block text-xs font-bold text-slate-600">Admin password<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} required /></label>
            <button type="submit" className="mt-4 w-full rounded-lg bg-indigo-700 py-2.5 font-bold text-white">Sign in</button>
          </form>
        )}
        {state === 'ready' && content && (
          <>
            <h1 className="sr-only">Edit FieldPro page</h1>
            <Card title="SEO & social sharing" open>
              <Field label="SEO title" value={content.seo.title} max={65} onChange={(v) => update(['seo', 'title'], v)} hint="Shown in Google. Keep it under about 65 characters." />
              <Field label="Meta description" value={content.seo.description} area={3} max={160} onChange={(v) => update(['seo', 'description'], v)} />
              <div className="flex flex-wrap items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={content.seo.ogImage} alt="" className="h-24 rounded-lg border" />
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-indigo-300 px-4 py-2 text-sm font-bold text-indigo-700"><ImagePlus size={16} /> Replace social image (1200×630)
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={async (e) => { const r = await uploadImage(e.target.files?.[0]); e.target.value = ''; if (r) update(['seo', 'ogImage'], r.src); }} />
                </label>
              </div>
            </Card>
            <Card title="Hero">
              <Field label="Brand" value={content.hero.brand} onChange={(v) => update(['hero', 'brand'], v)} />
              <Field label="Heading (H1)" value={content.hero.heading} max={140} onChange={(v) => update(['hero', 'heading'], v)} />
              <Field label="Supporting headline" value={content.hero.subheading} max={200} onChange={(v) => update(['hero', 'subheading'], v)} />
              <Field label="Description" value={content.hero.description} area={4} max={400} onChange={(v) => update(['hero', 'description'], v)} />
            </Card>
            <Card title="Calls to action & downloads">
              <div className="grid gap-3 md:grid-cols-2">
                {[['demoLabel', 'Demo button'], ['callbackLabel', 'Callback button'], ['teamLabel', 'Talk to team label'], ['videoLabel', 'Video button'], ['crmLabel', 'CRM button'], ['crmHref', 'CRM link (site path, e.g. /admission-crm)']].map(([k, l]) => <Field key={k} label={l} value={content.ctas[k]} onChange={(v) => update(['ctas', k], v)} />)}
              </div>
              <Field label="Google Play link" value={content.downloads.android} onChange={(v) => update(['downloads', 'android'], v)} hint="Leave empty until the app is published. Format: https://play.google.com/store/apps/details?id=…" />
            </Card>
            <Card title="Promotional videos">
              {['executive', 'manager'].map((k) => (
                <div key={k} className="rounded-xl border border-slate-200 p-4">
                  <b className="capitalize">{k === 'executive' ? 'Field Executive' : 'Field Manager'} video</b>
                  <div className="mt-3 space-y-3">
                    <Field label="YouTube URL (watch, youtu.be or shorts link)" value={content.videos[k].url} onChange={(v) => update(['videos', k, 'url'], v)} hint="Empty shows a “coming soon” card instead of a player." />
                    <Field label="Title" value={content.videos[k].title} onChange={(v) => update(['videos', k, 'title'], v)} />
                    <Field label="Summary" value={content.videos[k].summary} area={2} onChange={(v) => update(['videos', k, 'summary'], v)} />
                    <div className="grid gap-3 md:grid-cols-2">
                      <Field label="Upload date (from YouTube)" value={content.videos[k].uploadDate} onChange={(v) => update(['videos', k, 'uploadDate'], v)} hint="e.g. 2026-12-16 — needed for Google video results" />
                      <Field label="Duration (ISO 8601)" value={content.videos[k].duration} onChange={(v) => update(['videos', k, 'duration'], v)} hint="e.g. PT57S or PT2M30S" />
                    </div>
                  </div>
                </div>
              ))}
              <p className="text-xs text-slate-500">Video structured data is published only when the URL, upload date and duration are all filled in. Copy them exactly from YouTube.</p>
            </Card>
            <Card title={`Field Executive screenshots (${content.screenshots.executive.length})`}><Screens list={content.screenshots.executive} onChange={(v) => update(['screenshots', 'executive'], v)} /></Card>
            <Card title={`Field Manager screenshots (${content.screenshots.manager.length})`}><Screens list={content.screenshots.manager} onChange={(v) => update(['screenshots', 'manager'], v)} /></Card>
            <Card title={`Field Executive features (${content.executiveFeatures.length})`}><Features list={content.executiveFeatures} onChange={(v) => update(['executiveFeatures'], v)} /></Card>
            <Card title={`Field Manager features (${content.managerFeatures.length})`}><Features list={content.managerFeatures} onChange={(v) => update(['managerFeatures'], v)} /></Card>
            <Card title={`FAQs (${content.faqs.length})`}>
              {content.faqs.map((f, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex justify-end"><ListControls list={content.faqs} i={i} onChange={(v) => update(['faqs'], v)} /></div>
                  <Field label="Question" value={f.q} onChange={(v) => update(['faqs'], content.faqs.map((x, k) => (k === i ? { ...x, q: v } : x)))} />
                  <div className="mt-3"><Field label="Answer" value={f.a} area={4} max={1500} onChange={(v) => update(['faqs'], content.faqs.map((x, k) => (k === i ? { ...x, a: v } : x)))} /></div>
                </div>
              ))}
              <button type="button" onClick={() => update(['faqs'], [...content.faqs, { q: '', a: '' }])} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-bold"><Plus size={15} /> Add FAQ</button>
            </Card>
            <div className="flex justify-between pt-4">
              <button type="button" onClick={() => save(true)} className="inline-flex items-center gap-1.5 text-sm font-bold text-red-700"><RotateCcw size={15} /> Reset to defaults</button>
              <button type="button" onClick={() => save(false)} disabled={saving} className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-5 py-2.5 font-bold text-white disabled:opacity-50"><Save size={16} /> Save changes</button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
