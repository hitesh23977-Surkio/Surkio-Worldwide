import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Send,
  MessageCircle,
  Phone,
  Sparkles,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS_INFO, COURSES } from '../data/surkioData';
import { supabase } from '../lib/supabaseClient';

export default function ConsultationForm({
  initialData = {},
  compact = false,
  source = 'website_form',
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: initialData.region || 'United States (EST / PST)',
    mode: initialData.mode || 'One-on-One',
    course: initialData.courseTitle || COURSES[0].title,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      country: initialData.region || prev.country,
      mode: initialData.mode || prev.mode,
      course: initialData.courseTitle || prev.course,
    }));
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsappLink = () => {
    const text = `Hi Surkio Worldwide!%0AName: ${encodeURIComponent(
      form.name || 'Prospective Learner'
    )}%0ACourse: ${encodeURIComponent(form.course)}%0ATraining Mode: ${encodeURIComponent(
      form.mode
    )}%0ARegion/Timezone: ${encodeURIComponent(form.country)}%0APhone: ${encodeURIComponent(
      form.phone || 'Not provided'
    )}%0ANotes: ${encodeURIComponent(form.message || 'Please share batch & 1-on-1 details.')}`;
    return `${BUSINESS_INFO.whatsappBaseUrl}?text=${text}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!trimmedEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.length < 5) {
      setErrorMessage('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!supabase) {
      setErrorMessage(
        'Backend configuration is missing. Please contact us directly on WhatsApp.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('inquiries').insert({
        full_name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        country_timezone: form.country,
        training_mode: form.mode,
        target_course: form.course,
        message: trimmedMessage || null,
        source,
        status: 'new',
      });

      if (error) {
        throw error;
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Failed to save inquiry to Supabase:', err);
      setErrorMessage(
        'Could not submit your inquiry right now. Please try again or reach us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <div className="h-14 w-14 rounded-2xl bg-surkio-emerald text-white flex items-center justify-center mx-auto shadow-lg">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">
          Consultation Request Received!
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you, <strong>{form.name || 'there'}</strong>. Our academic advisor in Delhi will
          reach out with your <strong>{form.mode}</strong> schedule for{' '}
          <strong>{form.course}</strong> ({form.country}).
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={buildWhatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-surkio-emerald hover:bg-emerald-600 text-white font-bold text-sm px-5 py-3 rounded-xl transition"
          >
            <MessageCircle className="w-4 h-4" />
            Fast-Track on WhatsApp Now
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setErrorMessage('');
              setForm((prev) => ({
                ...prev,
                name: '',
                email: '',
                phone: '',
                message: '',
              }));
            }}
            className="text-xs font-bold text-slate-600 hover:text-slate-900 underline px-3 py-2"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Alex Morgan"
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Work or Personal Email *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="alex@company.com"
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 / +44 / +971 / +91 ..."
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Country &amp; Timezone
          </label>
          <select
            name="country"
            value={form.country}
            onChange={handleChange}
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          >
            <option>United States (EST / PST)</option>
            <option>United Kingdom (GMT / BST)</option>
            <option>Canada (EST / MST / PST)</option>
            <option>United Arab Emirates (GST)</option>
            <option>India &amp; APAC (IST / SGT)</option>
            <option>Other International Region</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Training Mode
          </label>
          <select
            name="mode"
            value={form.mode}
            onChange={handleChange}
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          >
            <option value="One-on-One">One-on-One Personalized</option>
            <option value="Live Batch">Live Interactive Batch</option>
            <option value="Certification Assistance">Certification Assistance</option>
            <option value="Corporate Team">Corporate / Group Training</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Target Certification
          </label>
          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          >
            {COURSES.map((c) => (
              <option key={c.id} value={c.title}>
                {c.title}
              </option>
            ))}
            <option value="Certification Assistance & Exam Roadmap">
              Certification Assistance &amp; Exam Roadmap
            </option>
            <option value="Other Custom IT / Management Certification">
              Other Custom IT / Management Certification
            </option>
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Preferred Timings or Goals (Optional)
          </label>
          <textarea
            name="message"
            rows={3}
            value={form.message}
            onChange={handleChange}
            placeholder="Share your target exam month, preferred time window, or certification assistance questions..."
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-surkio-blue rounded-xl px-3.5 py-2.5 text-sm text-slate-900 outline-none transition"
          />
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-xs sm:text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 surkio-gradient-btn disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm py-3.5 px-5 rounded-xl shadow-glowBlue inline-flex items-center justify-center gap-2 transition"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving Inquiry...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Request Free Demo &amp; Syllabus
            </>
          )}
        </button>

        <a
          href={buildWhatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="sm:w-auto bg-surkio-emerald hover:bg-emerald-600 text-white font-bold text-sm py-3.5 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition"
        >
          <MessageCircle className="w-4 h-4" />
          Send on WhatsApp
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-surkio-blue" />
          Includes free 15-min certification roadmap session
        </span>
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-surkio-blue"
        >
          <Phone className="w-3 h-3" />
          Direct Call: {BUSINESS_INFO.phoneDisplay}
        </a>
      </div>
    </form>
  );
}
