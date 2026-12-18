import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2, RefreshCw, Send } from 'lucide-react';
import { getEnquiryChallenge, submitDemoRequest } from '../../services/api';
import { track } from '../../utils/track';

// Sends to the same pipeline as every website demo form:
// /website-enquiry-api (pages/api/website-enquiry.js) → Admissions CRM website-enquiries.
// The CRM stores product, sourcePage and message with the lead; the lead-source tag and the
// extra fields below travel in the message because the CRM integration accepts a fixed field set.
export const LEAD_SOURCE = 'Website – WhatsApp Admission Marketing';
const PRODUCT = 'WhatsApp Admission Marketing';

const types = ['School', 'College', 'University', 'Nursing college', 'Engineering college', 'Management institution', 'Coaching institute', 'Professional education institution'];
const schoolTypes = new Set(['School', 'Coaching institute']);
const volumes = ['Under 100', '100 – 500', '500 – 2,000', '2,000 – 5,000', 'More than 5,000', 'Not sure yet'];
const empty = { institution: '', contact: '', email: '', phone: '', type: '', state: '', volume: '', requirements: '', consent: false, captchaAnswer: '', company_website: '' };

const field = 'mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-100 aria-[invalid=true]:border-red-400';

function validate(f) {
  const e = {};
  if (f.institution.trim().length < 2) e.institution = 'Enter your institution’s name.';
  if (f.contact.trim().length < 2) e.contact = 'Enter the contact person’s name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter a valid official email address.';
  const digits = f.phone.replace(/\D/g, '');
  if (!/^\+?[0-9 ()-]{7,30}$/.test(f.phone.trim()) || digits.length < 10 || digits.length > 15) e.phone = 'Enter a valid contact number with at least 10 digits.';
  if (!f.type) e.type = 'Choose your institution type.';
  if (f.state.trim().length < 2) e.state = 'Enter your state.';
  if (!f.volume) e.volume = 'Choose an estimate.';
  if (!f.consent) e.consent = 'Please agree so we can contact you about this request.';
  if (!/^\d{1,2}$/.test(f.captchaAnswer)) e.captchaAnswer = 'Answer the verification question.';
  return e;
}

export default function WhatsAppEnquiryForm() {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState({});
  const [captcha, setCaptcha] = useState(null);
  const [captchaError, setCaptchaError] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [serverError, setServerError] = useState('');
  const request = useRef(null);
  const started = useRef(false);

  const loadCaptcha = async () => {
    setCaptcha(null); setCaptchaError(false); setF((x) => ({ ...x, captchaAnswer: '' }));
    try { setCaptcha(await getEnquiryChallenge()); } catch { setCaptchaError(true); }
  };
  useEffect(() => { loadCaptcha(); }, []);

  const set = (e) => {
    const { name, type, checked, value } = e.target;
    if (!started.current) { started.current = true; track('wa_form_start'); }
    setF((x) => ({ ...x, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setServerError('');
    const found = validate(f);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`wa-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (f.company_website) { setStatus('done'); return; } // honeypot: bots fill hidden fields
    if (!captcha) return;
    setStatus('sending');
    const params = new URLSearchParams(window.location.search);
    const payload = {
      contactName: f.contact.trim(), institutionName: f.institution.trim(),
      institutionGroup: schoolTypes.has(f.type) ? 'SCHOOL' : 'COLLEGE',
      state: f.state.trim(), email: f.email.trim(), phone: f.phone.trim(), product: PRODUCT,
      message: [
        `Lead source: ${LEAD_SOURCE}`,
        `Institution type: ${f.type}`,
        `Estimated monthly enquiries: ${f.volume}`,
        `Consent to be contacted: Yes (${new Date().toISOString()})`,
        f.requirements.trim() ? `Requirements:\n${f.requirements.trim()}` : 'Requirements: not specified',
      ].join('\n').slice(0, 4000),
      sourcePage: window.location.pathname.slice(0, 1024),
      utmSource: (params.get('utm_source') || '').slice(0, 255),
      utmCampaign: (params.get('utm_campaign') || '').slice(0, 255),
    };
    // Same requestId for an unchanged retry, so the CRM never records the enquiry twice.
    const key = JSON.stringify({ ...payload, message: payload.message.replace(/\(\d{4}-.*?\)/, '') });
    if (request.current?.key !== key) request.current = { key, id: crypto.randomUUID() };
    try {
      await submitDemoRequest({ ...payload, requestId: request.current.id, captchaToken: captcha.token, captchaAnswer: f.captchaAnswer });
      request.current = null;
      track('generate_lead', { form: 'whatsapp_admission_marketing', product: PRODUCT, institution_type: f.type, monthly_enquiries: f.volume });
      setStatus('done');
      setF(empty);
    } catch (err) {
      setServerError(err.response?.data?.message || 'We could not send your request. Please check your connection and try again.');
      setStatus('idle');
      loadCaptcha();
    }
  };

  if (status === 'done') {
    return (
      <div role="status" className="flex flex-col items-center p-8 text-center md:p-12">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 size={34} aria-hidden="true" /></span>
        <h3 className="mt-5 text-2xl font-black text-slate-950">Thank you, your demo request is in.</h3>
        <p className="mt-3 max-w-md leading-7 text-slate-600">Our team will contact you to schedule a personalised WhatsApp admission marketing demo. If you shared an email address, look out for our confirmation there.</p>
        <button type="button" onClick={() => { setStatus('idle'); loadCaptcha(); }} className="mt-6 text-sm font-bold text-emerald-700 underline underline-offset-4">Send another request</button>
      </div>
    );
  }

  const err = (name) => errors[name] ? <p id={`wa-${name}-err`} className="mt-1 text-sm font-semibold text-red-600">{errors[name]}</p> : null;
  const aria = (name) => ({ id: `wa-${name}`, name, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `wa-${name}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-5 p-6 md:grid-cols-2 md:p-8" aria-label="Book your personalised WhatsApp admission marketing demo">
      <div className="md:col-span-2"><label htmlFor="wa-institution" className="text-sm font-bold text-slate-800">Institution name *</label><input {...aria('institution')} value={f.institution} onChange={set} maxLength={255} autoComplete="organization" className={field} />{err('institution')}</div>
      <div><label htmlFor="wa-contact" className="text-sm font-bold text-slate-800">Contact person *</label><input {...aria('contact')} value={f.contact} onChange={set} maxLength={255} autoComplete="name" className={field} />{err('contact')}</div>
      <div><label htmlFor="wa-email" className="text-sm font-bold text-slate-800">Official email *</label><input {...aria('email')} type="email" value={f.email} onChange={set} maxLength={255} autoComplete="email" className={field} />{err('email')}</div>
      <div><label htmlFor="wa-phone" className="text-sm font-bold text-slate-800">Contact number *</label><input {...aria('phone')} type="tel" value={f.phone} onChange={set} maxLength={30} autoComplete="tel" placeholder="+91" className={field} />{err('phone')}</div>
      <div><label htmlFor="wa-type" className="text-sm font-bold text-slate-800">Institution type *</label><select {...aria('type')} value={f.type} onChange={set} className={field}><option value="">Select type</option>{types.map((t) => <option key={t}>{t}</option>)}</select>{err('type')}</div>
      <div><label htmlFor="wa-state" className="text-sm font-bold text-slate-800">State *</label><input {...aria('state')} value={f.state} onChange={set} maxLength={100} autoComplete="address-level1" placeholder="e.g. Punjab" className={field} />{err('state')}</div>
      <div><label htmlFor="wa-volume" className="text-sm font-bold text-slate-800">Estimated monthly enquiries *</label><select {...aria('volume')} value={f.volume} onChange={set} className={field}><option value="">Select range</option>{volumes.map((v) => <option key={v}>{v}</option>)}</select>{err('volume')}</div>
      <div className="md:col-span-2"><label htmlFor="wa-requirements" className="text-sm font-bold text-slate-800">Requirements</label><textarea id="wa-requirements" name="requirements" value={f.requirements} onChange={set} rows={4} maxLength={3000} placeholder="Programmes, current enquiry sources, whether you already have a WhatsApp Business API account…" className={field} /></div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label htmlFor="wa-company_website">Leave this field empty</label><input id="wa-company_website" name="company_website" tabIndex={-1} autoComplete="off" value={f.company_website} onChange={set} /></div>
      <div>
        <label htmlFor="wa-captchaAnswer" className="text-sm font-bold text-slate-800">{captcha ? `Verification: what is ${captcha.a} + ${captcha.b}? *` : captchaError ? 'Verification unavailable' : 'Loading verification…'}</label>
        <div className="flex gap-2"><input {...aria('captchaAnswer')} inputMode="numeric" value={f.captchaAnswer} onChange={set} disabled={!captcha} maxLength={2} className={`${field} max-w-[9rem]`} />
          {captchaError && <button type="button" onClick={loadCaptcha} className="mt-1.5 inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-700"><RefreshCw size={15} aria-hidden="true" /> Retry</button>}</div>
        {err('captchaAnswer')}
      </div>
      <div className="md:col-span-2">
        <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
          <input {...aria('consent')} type="checkbox" checked={f.consent} onChange={set} className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
          <span>I agree that EduBridge ERP may contact me by phone, email or WhatsApp about this demo request, and I have read the <Link href="/privacy-policy" className="font-bold underline">privacy policy</Link>. *</span>
        </label>
        {err('consent')}
      </div>
      {serverError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700 md:col-span-2">{serverError}</p>}
      <div className="md:col-span-2">
        <button type="submit" disabled={status === 'sending' || !captcha} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#cc4a10] px-7 py-3.5 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-[#b8400c] disabled:cursor-not-allowed disabled:opacity-70 md:w-auto">
          {status === 'sending' ? <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…</> : <><Send size={18} aria-hidden="true" /> Book Your Personalized Demo</>}
        </button>
        <p className="mt-3 text-xs text-slate-500">* Required fields.</p>
      </div>
    </form>
  );
}
