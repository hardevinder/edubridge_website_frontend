// components/RequestDemoForm.jsx
import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { submitDemoRequest, getEnquiryChallenge } from "../services/api";
import { track } from "../utils/track";

export default function RequestDemoForm({ onSuccess, defaultProduct = "", defaultInstitutionGroup = "", enquirySource = "", defaultMessage = "", idPrefix = "demo" }) {
  const [captcha, setCaptcha] = useState(null);
  const requestRef = useRef(null);
  const busy = useRef(false);
  const [captchaError, setCaptchaError] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school_name: "",
    institutionGroup: "",
    state: "",
    product: "",
    message: "",
    captchaAnswer: ""
  });
  const [loading, setLoading] = useState(false);

  const generateCaptcha = async () => {
    setCaptcha(null);
    setCaptchaError(false);
    setFormData(fd => ({ ...fd, captchaAnswer: "" }));
    try { setCaptcha(await getEnquiryChallenge()); }
    catch { setCaptchaError(true); }
  };

  useEffect(() => {
    const path = window.location.pathname;
    const product = defaultProduct || (/whatsapp-admission-marketing/.test(path) ? "WhatsApp Admission Marketing" : /ai-chatbot/.test(path) ? "AI Website Chatbot" : /fieldpro/.test(path) ? "EduBridge FieldPro" : path === "/school-website" ? "School Website" : "") ||
      (
      /admission-crm/.test(path) ? "Admissions CRM" :
      /cbse-analyzer|result-analysis|exam/.test(path) ? "Examination Management" :
      /college/.test(path) && !/school/.test(path) ? "College ERP" :
      /school/.test(path) && !/college/.test(path) ? "School ERP" : "");
    const institutionGroup = defaultInstitutionGroup || (product === "College ERP" ? "COLLEGE" : ["School ERP", "School Website"].includes(product) ? "SCHOOL" : "");
    setFormData(fd => ({ ...fd, product, institutionGroup: institutionGroup || fd.institutionGroup, message: defaultMessage || fd.message }));
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy.current || !captcha) return;
    const expected = captcha.a + captcha.b;
    if (parseInt(formData.captchaAnswer, 10) !== expected) {
      toast.error("Incorrect CAPTCHA, please try again.");
      generateCaptcha();
      return;
    }

    busy.current = true;
    setLoading(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const payload = {
        contactName: formData.name.trim(), institutionName: formData.school_name.trim(),
        institutionGroup: formData.institutionGroup, state: formData.state.trim(),
        email: formData.email.trim(), phone: formData.phone.trim(),
        product: formData.product, message: formData.message.trim(),
        // The CTA that opened the form (e.g. "college-erp:home_brochure_showcase") rides along as a query string.
        sourcePage: (window.location.pathname + (enquirySource ? `?enquiry_source=${encodeURIComponent(enquirySource)}` : "")).slice(0, 1024),
        utmSource: (params.get("utm_source") || "").slice(0, 255),
        utmCampaign: (params.get("utm_campaign") || "").slice(0, 255),
      };
      const key = JSON.stringify(payload);
      if (requestRef.current?.key !== key) requestRef.current = { key, id: crypto.randomUUID() };
      await submitDemoRequest({ ...payload, requestId: requestRef.current.id,
        captchaToken: captcha.token, captchaAnswer: formData.captchaAnswer });
      requestRef.current = null;
      track("generate_lead", { form: "demo_request", product: formData.product || "unspecified", institution_type: formData.institutionGroup || "unspecified", ...(enquirySource ? { enquiry_source: enquirySource } : {}) });
      if (enquirySource) {
        const [brochure, location] = enquirySource.split(":");
        if (brochure === "school-erp" || brochure === "college-erp") track("brochure_enquiry_success", { product: brochure, brochure_type: brochure.replace("-", "_"), cta_location: location, source_page: window.location.pathname });
      }
      toast.success("Thank you! Our team has received your demo request.");
      onSuccess?.();          // close modal or notify parent
      setFormData({
        name: "",
        email: "",
        phone: "",
        school_name: "",
    institutionGroup: "",
    state: "",
    product: "",
        message: "",
        captchaAnswer: ""
      });
      generateCaptcha();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send request.");
      generateCaptcha();
    } finally {
      busy.current = false;
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 p-6 md:p-8"
    >
      {/* Name */}
      <div className="flex flex-col">
        <label htmlFor={`${idPrefix}-name`} className="mb-1 font-medium">Name</label>
        <input
          type="text"
          id={`${idPrefix}-name`} name="name"
          maxLength={255}
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col">
        <label htmlFor={`${idPrefix}-email`} className="mb-1 font-medium">Email (Optional)</label>
        <input
          type="email"
          id={`${idPrefix}-email`} name="email"
          maxLength={255}
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300"
        />
      </div>

      {/* Phone */}
      <div className="flex flex-col">
        <label htmlFor={`${idPrefix}-phone`} className="mb-1 font-medium">Phone</label>
        <input
          type="tel"
          id={`${idPrefix}-phone`} name="phone"
          maxLength={30}
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300"
        />
      </div>

      {/* Institution Name */}
      <div className="flex flex-col">
        <label htmlFor={`${idPrefix}-institution`} className="mb-1 font-medium">School / College / Institution Name</label>
        <input
          type="text"
          id={`${idPrefix}-institution`} name="school_name"
          maxLength={255}
          value={formData.school_name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor={`${idPrefix}-type`} className="mb-1 font-medium">Institution Type (Optional)</label>
        <select id={`${idPrefix}-type`} name="institutionGroup" value={formData.institutionGroup} onChange={handleChange} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50">
          <option value="">Select institution type</option>
          <option value="SCHOOL">School</option><option value="COLLEGE">College / University</option>
        </select>
      </div>
      <div className="flex flex-col">
        <label htmlFor={`${idPrefix}-state`} className="mb-1 font-medium">State / Region (Optional)</label>
        <input id={`${idPrefix}-state`} name="state" value={formData.state} onChange={handleChange} maxLength={100} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50" placeholder="e.g. Punjab" />
      </div>
      <div className="flex flex-col md:col-span-2">
        <label htmlFor={`${idPrefix}-product`} className="mb-1 font-medium">Product Interest (Optional)</label>
        <select id={`${idPrefix}-product`} name="product" value={formData.product} onChange={handleChange} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50">
          <option value="">Select product</option>
          {["School ERP", "College ERP", "Admissions CRM", "WhatsApp Admission Marketing", "AI Website Chatbot", "EduBridge FieldPro", "EduBridge Smart Campus", "Transport Management", "Examination Management", "LMS", "School Website", "Other / Not sure"].map(product => <option key={product}>{product}</option>)}
        </select>
      </div>
      {/* Message (full width) */}
      <div className="flex flex-col md:col-span-2">
        <label htmlFor={`${idPrefix}-message`} className="mb-1 font-medium">Message (Optional)</label>
        <textarea
          id={`${idPrefix}-message`} name="message"
          maxLength={4000}
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300"
        />
      </div>

      {/* CAPTCHA */}
      <div className="flex flex-col md:col-span-2">
        <label htmlFor={`${idPrefix}-captcha`} className="mb-1 font-medium">
          {captcha ? `What is ${captcha.a} + ${captcha.b}?` : captchaError ? "Verification unavailable" : "Loading verification…"}
        </label>
        <input
          id={`${idPrefix}-captcha`}
          type="number"
          name="captchaAnswer"
          value={formData.captchaAnswer}
          onChange={handleChange}
          required
          className="w-full sm:w-1/3 px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300"
          disabled={!captcha}
          placeholder="Answer"
        />
      </div>

      {captchaError && <button type="button" onClick={generateCaptcha} className="text-orange-700">Retry verification</button>}
      <p className="md:col-span-2 text-sm text-slate-600">We will use your details to respond to this enquiry and arrange a demo. See our <a href="/privacy-policy" className="font-semibold underline">privacy policy</a>.</p>
      {/* Submit */}
      <div className="md:col-span-2 text-center">
        <button
          type="submit"
          disabled={loading || !captcha}
          className={`w-full md:w-auto px-7 py-3 rounded-full bg-slate-950 text-white font-bold transition hover:bg-orange-600 ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Sending..." : "Request Demo"}
        </button>
      </div>
    </form>
  );
}
