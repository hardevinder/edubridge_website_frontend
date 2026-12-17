import { useState } from 'react';
import { Bot, Check, Copy, Globe } from 'lucide-react';
import { integrationSites } from '../../data/aiChatbot';

// Placeholder key: each institution gets its own key from the EduBridge Chat dashboard.
const SNIPPETS = {
  html: `<script async\n  src="https://widget.edubridgeerp.in/widget.js"\n  data-widget-key="YOUR_WIDGET_KEY">\n</script>`,
  next: `import Script from 'next/script';\n\n// In pages/_app.js or app/layout.js\n<Script\n  src="https://widget.edubridgeerp.in/widget.js"\n  data-widget-key="YOUR_WIDGET_KEY"\n  strategy="afterInteractive"\n/>`,
};

export default function IntegrationShowcase() {
  const [site, setSite] = useState(integrationSites[0]);
  const [tab, setTab] = useState('html');
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try { await navigator.clipboard.writeText(SNIPPETS[tab]); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
      <div className="min-w-0">
        <div role="tablist" aria-label="Website type" className="flex flex-wrap gap-2">
          {integrationSites.map((s) => (
            <button key={s.key} role="tab" type="button" aria-selected={site.key === s.key} onClick={() => setSite(s)} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${site.key === s.key ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-orange-300'}`}>{s.label}</button>
          ))}
        </div>
        <div role="tabpanel" aria-label={`${site.label} preview`} className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-red-400" /><i className="h-2.5 w-2.5 rounded-full bg-amber-400" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></span>
            <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md bg-white px-3 py-1 text-xs text-slate-500"><Globe size={12} className="shrink-0" />{site.host}</span>
          </div>
          <div className="relative h-[300px] p-6 sm:h-[320px] sm:p-8">
            <div className="h-3 w-24 rounded-full" style={{ background: site.accent }} />
            <p className="mt-6 max-w-[16rem] text-2xl font-black leading-tight text-slate-950 sm:max-w-sm sm:text-3xl">{site.heading}</p>
            <p className="mt-3 text-sm text-slate-500">{site.sub}</p>
            <div className="mt-6 grid max-w-[14rem] grid-cols-2 gap-2 sm:max-w-xs" aria-hidden="true"><span className="h-14 rounded-xl bg-slate-100" /><span className="h-14 rounded-xl bg-slate-100" /><span className="h-14 rounded-xl bg-slate-100" /><span className="h-14 rounded-xl bg-slate-100" /></div>
            <div key={site.key} className="eb-msg-in absolute bottom-5 right-5 w-48 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl sm:w-56" aria-hidden="true">
              <p className="flex items-center gap-2 text-xs font-black text-slate-900"><span className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ background: site.accent }}><Bot size={12} /></span>Admissions Assistant</p>
              <p className="mt-2 rounded-xl bg-slate-50 p-2 text-[11px] leading-4 text-slate-600">Hi! Ask me about admissions, courses or a campus visit.</p>
              <p className="mt-2 rounded-lg border px-2 py-1 text-[11px] font-bold" style={{ borderColor: site.accent, color: site.accent }}>How do I apply?</p>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">Illustration with fictional websites. The same widget, in your colours, appears on any of these.</p>
      </div>

      <div className="min-w-0 rounded-3xl bg-slate-950 p-5 text-white shadow-xl sm:p-6">
        <p className="text-xs font-black uppercase tracking-[.18em] text-orange-300">Installation</p>
        <h3 className="mt-2 text-xl font-black">One snippet. Every page.</h3>
        <div role="tablist" aria-label="Snippet type" className="mt-4 flex gap-2">
          {[['html', 'HTML / WordPress / PHP'], ['next', 'React & Next.js']].map(([k, l]) => (
            <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-lg px-3 py-1.5 text-xs font-bold ${tab === k ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-300 hover:bg-white/15'}`}>{l}</button>
          ))}
        </div>
        <div className="relative mt-4">
          <pre className="overflow-x-auto rounded-2xl bg-black/50 p-4 pr-12 text-[12px] leading-6 text-emerald-200"><code>{SNIPPETS[tab]}</code></pre>
          <button type="button" onClick={copy} className="absolute right-2 top-2 rounded-lg bg-white/10 p-2 text-slate-200 hover:bg-white/20" aria-label="Copy snippet">{copied ? <Check size={15} /> : <Copy size={15} />}</button>
        </div>
        <p role="status" className="sr-only">{copied ? 'Snippet copied' : ''}</p>
        <ul className="mt-5 space-y-2 text-sm text-slate-300">
          {['Your own widget key comes from the Installation page of your dashboard', 'Loads asynchronously, so your page does not wait for it', 'Runs in an isolated container: no clash with your site’s styles', 'No API keys in your website code; AI settings stay on the server'].map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-emerald-400" />{x}</li>)}
        </ul>
      </div>
    </div>
  );
}
