import { useEffect, useRef, useState } from 'react';
import { Bot, CheckCircle2, Headset, Lock, RotateCcw, Send, ShieldCheck, UserRound, X } from 'lucide-react';

// Sandboxed product demo. Everything runs in the browser with scripted answers about a
// FICTIONAL college: no network calls, no API keys, nothing is stored or sent anywhere.
const COLLEGE = 'Northvale College';
const MAX_MESSAGES = 20; // per page view, so the sandbox cannot be used as a free chatbot

export const QUESTIONS = [
  'What is the admission procedure?',
  'Which courses are available?',
  'How can I apply for admission?',
  'Can I schedule a campus visit?',
  'How can I contact the admission department?',
];

const ANSWERS = {
  procedure: {
    text: `Admission at ${COLLEGE} takes four steps:`,
    bullets: ['Fill in the online application form', 'Upload Class 12 marksheet, ID proof and photo', 'Attend a short counselling session', 'Pay the first-term fee to confirm your seat'],
    after: 'Would you like me to note your details so the admission team can guide you?',
    offer: true,
  },
  courses: {
    text: `${COLLEGE} offers these undergraduate programmes:`,
    bullets: ['B.Sc. (Non-Medical, Medical, Computer Science)', 'BCA', 'B.Com (Honours)', 'BBA'],
    after: 'Tell me which one interests you and I can share eligibility details.',
  },
  apply: {
    text: 'You can apply in two ways:',
    bullets: ['Online: open “Apply now” on the college website and complete the form', 'In person: visit the admission office, Monday to Saturday, 9:00 am to 4:00 pm'],
    after: 'Shall I take your details so a counsellor can help you apply?',
    offer: true,
  },
  visit: {
    text: 'Yes! Campus visits are available Monday to Saturday. Pick a slot and the admission team will confirm it by email.',
    slots: ['Thu 10:30 am', 'Fri 2:00 pm', 'Sat 11:00 am'],
  },
  contact: {
    text: 'You can reach the admission department here:',
    bullets: ['Phone: +91 00000 00000 (sample number)', 'Email: admissions@northvale.example', 'Office: Admin Block, Ground Floor'],
    after: 'Or tap “Talk to Human Support” and a counsellor will join this chat.',
  },
  fees: {
    text: 'I don’t have the current fee structure in Northvale’s approved information, so I won’t guess. A counsellor can share the exact fees.',
    after: 'Would you like to talk to a person now?',
    human: true,
  },
  hindi: {
    text: 'नमस्ते! नॉर्थवेल कॉलेज में प्रवेश के लिए पहले ऑनलाइन आवेदन फ़ॉर्म भरें, फिर दस्तावेज़ों की जाँच और काउंसलिंग होती है। क्या मैं आपके लिए पूछताछ फ़ॉर्म खोलूँ?',
    offer: true,
  },
  punjabi: {
    text: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਨੌਰਥਵੇਲ ਕਾਲਜ ਵਿੱਚ ਦਾਖ਼ਲੇ ਲਈ ਪਹਿਲਾਂ ਆਨਲਾਈਨ ਫ਼ਾਰਮ ਭਰੋ, ਫਿਰ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਜਾਂਚ ਅਤੇ ਕਾਊਂਸਲਿੰਗ ਹੁੰਦੀ ਹੈ। ਕੀ ਮੈਂ ਤੁਹਾਡਾ ਪੁੱਛਗਿੱਛ ਫ਼ਾਰਮ ਖੋਲ੍ਹਾਂ?',
    offer: true,
  },
  unknown: {
    text: 'I couldn’t find that in Northvale College’s approved information. A member of the admission team can help with it.',
    human: true,
  },
};

function intentOf(raw) {
  const q = raw.toLowerCase();
  if (/[\u0900-\u097F]/.test(raw)) return 'hindi';
  if (/[\u0A00-\u0A7F]/.test(raw)) return 'punjabi';
  if (/\b(human|person|agent|someone|counsel+or|talk|speak|call me)/.test(q)) return 'human';
  if (/\b(fee|fees|cost|price|scholarship)/.test(q)) return 'fees';
  if (/\b(visit|tour|campus|see the college)/.test(q)) return 'visit';
  if (/\b(contact|phone|email|number|office|reach)/.test(q)) return 'contact';
  if (/\b(apply|application|form|register)/.test(q)) return 'apply';
  if (/\b(course|courses|programme|program|b\.?sc|bca|b\.?com|bba|stream|subject)/.test(q)) return 'courses';
  if (/\b(admission|procedure|process|eligib|document|step)/.test(q)) return 'procedure';
  return 'unknown';
}

let nextId = 1;
const msg = (from, fields) => ({ id: nextId++, from, ...fields });

export default function SandboxChat() {
  const [messages, setMessages] = useState(() => [msg('bot', { text: `Hi! 👋 I’m the ${COLLEGE} Admissions Assistant. Ask me about admissions, courses or campus visits.` })]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [count, setCount] = useState(0);
  const [mode, setMode] = useState('ai'); // ai | queued | agent
  const [form, setForm] = useState(null); // null | { name, course, consent, error }
  const [lead, setLead] = useState(null);
  const scroller = useRef(null);
  const timers = useRef([]);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce.current ? 'auto' : 'smooth' });
  }, [messages, typing, form]);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, reduce.current ? Math.min(ms, 150) : ms));
  const add = (...m) => setMessages((list) => [...list, ...m]);
  const limitReached = count >= MAX_MESSAGES;

  function botReply(intent) {
    if (intent === 'human') return requestHuman();
    const a = ANSWERS[intent];
    setTyping(true);
    later(() => {
      setTyping(false);
      add(msg('bot', { text: a.text, bullets: a.bullets, after: a.after, slots: a.slots, offer: a.offer, human: a.human }));
    }, 900 + (a.bullets?.length || 0) * 180);
  }

  function ask(text) {
    const clean = text.trim().slice(0, 200);
    if (!clean || typing || limitReached) return;
    setCount((c) => c + 1);
    add(msg('visitor', { text: clean }));
    setInput('');
    if (mode === 'agent') {
      later(() => add(msg('agent', { text: 'Thanks! I’ve noted that. Our admission office will email you the details today.' })), 1200);
      return;
    }
    if (mode === 'queued') return;
    botReply(intentOf(clean));
  }

  function requestHuman() {
    if (mode !== 'ai') return;
    setMode('queued');
    add(msg('system', { text: 'Human support requested. You can keep writing here while a team member joins.' }));
  }

  function acceptAsAgent() {
    if (mode !== 'queued') return;
    setMode('agent');
    add(msg('system', { text: 'A member of the admission team has accepted your conversation.' }));
    later(() => add(msg('agent', { name: 'Simran · Admissions', text: 'Hello! I’m Simran from the admission office. How can I help you today?' })), 700);
  }

  function backToAi() {
    setMode('ai');
    add(msg('system', { text: 'The conversation was handed back to the AI assistant.' }));
  }

  function pickSlot(slot) {
    if (typing) return;
    add(msg('visitor', { text: `${slot}, please` }));
    setTyping(true);
    later(() => {
      setTyping(false);
      add(msg('bot', { text: `Your visit request for ${slot} has been sent to the admission team. It is awaiting their confirmation, and you’ll get an email once it’s confirmed.`, card: { title: 'Campus visit · awaiting confirmation', rows: [['Slot', slot], ['Where', 'Admin Block, Northvale College']] } }));
    }, 1000);
  }

  function submitLead(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.course) return setForm({ ...form, error: 'Please add a sample name and pick a course.' });
    if (!form.consent) return setForm({ ...form, error: 'Please tick the consent box to continue.' });
    const created = { name: form.name.trim().slice(0, 40), course: form.course, at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setLead(created);
    setForm(null);
    add(msg('bot', { text: `Thank you, ${created.name}! A counsellor will contact you about ${created.course}.`, card: { title: 'Sample enquiry · status NEW', rows: [['Course', created.course], ['Source', 'AI suggestion'], ['Consent', `Recorded at ${created.at}`]] } }));
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setMessages([msg('bot', { text: `Hi again! Ask me anything about ${COLLEGE} admissions.` })]);
    setTyping(false); setMode('ai'); setForm(null); setLead(null); setCount(0); setInput('');
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
      <div className="flex h-[600px] min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 sm:h-[640px]">
        <div className="flex items-center gap-3 bg-gradient-to-r from-slate-950 to-indigo-950 px-4 py-3.5 text-white">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500"><Bot size={20} /></span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-black">{COLLEGE} Admissions Assistant</p>
            <p className="flex items-center gap-1.5 text-[11px] text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{mode === 'agent' ? 'Simran from admissions is here' : mode === 'queued' ? 'Waiting for a team member…' : 'AI assistant · online'}</p>
          </div>
          <button type="button" onClick={reset} className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Restart demo conversation"><RotateCcw size={16} /></button>
        </div>
        <p className="flex items-center gap-1.5 border-b border-amber-200 bg-amber-50 px-4 py-2 text-[11px] font-bold text-amber-900"><Lock size={12} className="shrink-0" /> Sandbox demo · fictional college · scripted answers · nothing leaves your browser</p>

        <div ref={scroller} className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4" role="log" aria-live="polite" aria-label="Demo conversation">
          {messages.map((m) => <Bubble key={m.id} m={m} onSlot={pickSlot} onOffer={() => setForm({ name: '', course: '', consent: false })} onHuman={requestHuman} disabled={typing || mode !== 'ai'} leadDone={!!lead} />)}
          {typing && (
            <div className="flex items-center gap-2" aria-label="Assistant is typing">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-white"><Bot size={14} /></span>
              <span className="eb-typing rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm"><i /><i /><i /></span>
            </div>
          )}
          {form && (
            <form onSubmit={submitLead} className="ml-9 rounded-2xl border border-orange-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between"><p className="text-sm font-black text-slate-900">Admission enquiry</p><button type="button" onClick={() => setForm(null)} aria-label="Close enquiry form" className="text-slate-400 hover:text-slate-700"><X size={16} /></button></div>
              <label className="mt-3 block text-xs font-bold text-slate-600">Name (sample)
                <input value={form.name} maxLength={40} onChange={(e) => setForm({ ...form, name: e.target.value, error: '' })} placeholder="e.g. Aman" className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900" />
              </label>
              <label className="mt-3 block text-xs font-bold text-slate-600">Course of interest
                <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value, error: '' })} className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option value="">Select</option>{['B.Sc.', 'BCA', 'B.Com (Honours)', 'BBA'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-600"><input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked, error: '' })} className="mt-0.5 h-4 w-4 accent-orange-600" /> I agree that {COLLEGE} may contact me about admission.</label>
              {form.error && <p role="alert" className="mt-2 text-xs font-bold text-red-700">{form.error}</p>}
              <button type="submit" className="mt-3 w-full rounded-lg bg-orange-600 py-2.5 text-sm font-bold text-white hover:bg-orange-700">Send enquiry</button>
              <p className="mt-2 text-[11px] text-slate-500">Demo only: no phone number is asked for and nothing is submitted.</p>
            </form>
          )}
        </div>

        <div className="border-t border-slate-200 bg-white p-3">
          <div className="-mx-1 mb-2 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Suggested questions">
            {QUESTIONS.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)} disabled={typing || limitReached} className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 transition hover:bg-indigo-100 disabled:opacity-50">{q}</button>
            ))}
          </div>
          {limitReached ? (
            <p className="rounded-xl bg-slate-100 p-3 text-xs font-semibold text-slate-600">Sandbox limit reached for this visit. Restart the demo, or request a live demo to see it with your institution’s information.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2">
              <label htmlFor="sandbox-input" className="sr-only">Type a question for the demo assistant</label>
              <input id="sandbox-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={200} autoComplete="off" placeholder="Type a question… (try Hindi or Punjabi)" className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100" />
              <button type="submit" disabled={!input.trim() || typing} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white disabled:opacity-40" aria-label="Send"><Send size={17} /></button>
            </form>
          )}
          <button type="button" onClick={requestHuman} disabled={mode !== 'ai'} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-50 disabled:opacity-50"><Headset size={14} /> Talk to Human Support</button>
        </div>
      </div>

      <AgentPanel mode={mode} lead={lead} onAccept={acceptAsAgent} onBack={backToAi} count={count} />
    </div>
  );
}

function Bubble({ m, onSlot, onOffer, onHuman, disabled, leadDone }) {
  if (m.from === 'system') return <p className="mx-auto max-w-[90%] rounded-full bg-slate-200/70 px-3 py-1.5 text-center text-[11px] font-semibold text-slate-600">{m.text}</p>;
  if (m.from === 'visitor') return <div className="flex justify-end"><p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-indigo-700 px-4 py-2.5 text-sm leading-6 text-white">{m.text}</p></div>;
  const agent = m.from === 'agent';
  return (
    <div className="flex items-start gap-2">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${agent ? 'bg-emerald-600' : 'bg-orange-500'}`}>{agent ? <UserRound size={14} /> : <Bot size={14} />}</span>
      <div className="max-w-[85%] min-w-0 rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm">
        {agent && m.name && <p className="text-[11px] font-black text-emerald-700">{m.name}</p>}
        <p>{m.text}</p>
        {m.bullets && <ul className="mt-2 space-y-1">{m.bullets.map((b) => <li key={b} className="flex gap-2"><CheckCircle2 size={15} className="mt-1 shrink-0 text-emerald-600" />{b}</li>)}</ul>}
        {m.after && <p className="mt-2">{m.after}</p>}
        {m.card && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs">
            <p className="font-black text-emerald-900">{m.card.title}</p>
            {m.card.rows.map(([k, v]) => <p key={k} className="mt-1 text-emerald-900"><span className="font-bold">{k}:</span> {v}</p>)}
          </div>
        )}
        {m.slots && <div className="mt-3 flex flex-wrap gap-2">{m.slots.map((s) => <button key={s} type="button" disabled={disabled} onClick={() => onSlot(s)} className="rounded-lg border border-orange-300 px-3 py-1.5 text-xs font-bold text-orange-800 hover:bg-orange-50 disabled:opacity-50">{s}</button>)}</div>}
        {m.offer && !leadDone && <button type="button" disabled={disabled} onClick={onOffer} className="mt-3 rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-700 disabled:opacity-50">Share my details</button>}
        {m.human && <button type="button" disabled={disabled} onClick={onHuman} className="mt-3 rounded-lg border border-indigo-300 px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-50 disabled:opacity-50">Talk to a person</button>}
      </div>
    </div>
  );
}

function AgentPanel({ mode, lead, onAccept, onBack, count }) {
  return (
    <aside className="min-w-0 rounded-[1.75rem] border border-slate-800 bg-slate-950 p-5 text-white shadow-2xl" aria-label="Agent workspace preview">
      <p className="text-[11px] font-black uppercase tracking-[.18em] text-orange-300">Your team’s view</p>
      <h3 className="mt-2 text-lg font-black">EduBridge Chat workspace</h3>
      <p className="mt-1 text-xs leading-5 text-slate-400">What your admission team sees while the visitor chats. Play the agent here.</p>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="flex items-center gap-2 text-sm font-bold"><Headset size={16} className="text-amber-300" /> Human Support Queue <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-black ${mode === 'queued' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-300'}`}>{mode === 'queued' ? '1 waiting' : '0 waiting'}</span></p>
        {mode === 'queued' ? (
          <div className="mt-3 rounded-xl bg-amber-400/10 p-3">
            <p className="text-sm font-bold">Visitor #128</p>
            <p className="text-[11px] text-amber-200">Human support requested · just now</p>
            <button type="button" onClick={onAccept} className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-sm font-bold hover:bg-blue-500">Accept conversation</button>
          </div>
        ) : mode === 'agent' ? (
          <div className="mt-3 rounded-xl bg-emerald-400/10 p-3">
            <p className="text-sm font-bold">Visitor #128 · with you</p>
            <p className="text-[11px] text-emerald-200">Type in the chat to reply as Simran</p>
            <button type="button" onClick={onBack} className="mt-3 w-full rounded-lg border border-white/20 py-2 text-sm font-bold hover:bg-white/10">Return to AI assistant</button>
          </div>
        ) : (
          <p className="mt-3 text-xs leading-5 text-slate-400">No one is waiting. Tap “Talk to Human Support” in the chat to see a handover.</p>
        )}
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-bold">Leads</p>
        {lead ? (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white/5 p-3 text-xs">
            <span className="min-w-0"><b className="block truncate text-sm">{lead.name}</b><span className="text-slate-400">{lead.course} · consent {lead.at}</span></span>
            <span className="shrink-0 rounded-full bg-blue-500/20 px-2 py-0.5 font-black text-blue-200">NEW</span>
          </div>
        ) : <p className="mt-2 text-xs leading-5 text-slate-400">Enquiries appear here once a visitor shares details with consent.</p>}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-2xl bg-white/5 p-3"><dt className="text-[11px] text-slate-400">Questions asked</dt><dd className="text-2xl font-black">{count}</dd></div>
        <div className="rounded-2xl bg-white/5 p-3"><dt className="text-[11px] text-slate-400">Handled by</dt><dd className="text-sm font-black leading-8">{mode === 'agent' ? 'Agent' : 'AI'}</dd></div>
      </dl>
      <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-slate-400"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-emerald-400" /> Sample data. The real workspace runs on the web and in the EduBridge Agent Android app.</p>
    </aside>
  );
}
