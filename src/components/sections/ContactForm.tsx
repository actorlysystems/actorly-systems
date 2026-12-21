'use client';

import React, { useState } from 'react';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import { SERVICE_NAV_LINKS, SITE_INFO } from '@/data/navigation';
import { MagneticButton } from '@/components/animation';

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  referenceUrl: string;
  description: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  timeline: '',
  referenceUrl: '',
  description: '',
};

const BUDGET_OPTIONS = [
  'Under $1,500 / ₹1.2L',
  '$1,500 – $4,000 / ₹1.2L – ₹3.3L',
  '$4,000 – $8,000 / ₹3.3L – ₹6.6L',
  '$8,000 – $15,000 / ₹6.6L – ₹12L',
  '$15,000+ / ₹12L+',
  'To be discussed after scoping',
];

const TIMELINE_OPTIONS = [
  'Immediate (2–4 weeks)',
  '1–2 months',
  '2–3 months',
  'Ongoing / Retainer partnership',
  'Flexible / Exploring scope',
];

export function ContactForm({ dark = false }: { dark?: boolean }) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.companyName.trim()) next.companyName = 'Please enter your business or company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) next.phone = 'Please share a phone or WhatsApp number.';
    if (!form.service) next.service = 'Please select a service.';
    if (!form.budget) next.budget = 'Please select an estimated budget range.';
    if (!form.timeline) next.timeline = 'Please select an expected timeline.';
    if (form.description.trim().length < 15) {
      next.description = 'Please share a brief description (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/actorlysystems@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Project Enquiry from ${form.fullName} (${form.companyName})`,
            'Full Name': form.fullName,
            'Business / Company Name': form.companyName,
            'Email Address': form.email,
            'Phone / WhatsApp': form.phone,
            'Service Required': form.service,
            'Estimated Budget Range': form.budget,
            'Expected Timeline': form.timeline,
            'Reference Website': form.referenceUrl || 'Not provided',
            'Project Description': form.description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission request returned an error status.');
      }
      setSubmitted(true);
      setForm(INITIAL_STATE);
    } catch {
      setSubmitError(
        `Unable to submit directly right now. Please email us at ${SITE_INFO.email} or message us on WhatsApp.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase = dark
    ? 'w-full rounded-xl px-4 pt-6 pb-2.5 text-sm bg-white/[0.05] text-white border border-white/15 focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/25 outline-none transition-all duration-200 peer placeholder-transparent'
    : 'w-full rounded-xl px-4 pt-6 pb-2.5 text-sm bg-pure-white text-graphite border border-graphite/15 focus:border-teal-dark focus:ring-2 focus:ring-teal/20 outline-none transition-all duration-200 peer placeholder-transparent';

  const selectBase = dark
    ? 'w-full rounded-xl px-4 py-3.5 text-sm bg-[#1C2323] text-white border border-white/15 focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/25 outline-none transition-all duration-200'
    : 'w-full rounded-xl px-4 py-3.5 text-sm bg-pure-white text-graphite border border-graphite/15 focus:border-teal-dark focus:ring-2 focus:ring-teal/20 outline-none transition-all duration-200';

  const labelFloat = dark
    ? 'absolute left-4 top-2 text-[11px] font-medium text-teal-light transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-warm-white/50 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-cyber-blue pointer-events-none'
    : 'absolute left-4 top-2 text-[11px] font-medium text-teal-dark transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-graphite/50 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-teal-dark pointer-events-none';

  if (submitted) {
    return (
      <div
        className={`rounded-3xl p-8 sm:p-10 text-center space-y-5 ${
          dark ? 'glass-dark text-warm-white' : 'bg-pure-white border border-graphite/10 shadow-xl'
        }`}
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-teal to-cyber-blue flex items-center justify-center shadow-[0_0_32px_rgba(56,189,248,0.4)] animate-bounce">
          <Check className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>
        <h3 className={`text-2xl font-heading font-bold ${dark ? 'text-white' : 'text-graphite'}`}>
          Enquiry Received
        </h3>
        <p className={`text-sm max-w-md mx-auto leading-relaxed ${dark ? 'text-warm-white/75' : 'text-graphite/70'}`}>
          Thank you for reaching out to Actorly Systems. We have received your project details and will reply promptly via email or WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-medium text-cyber-blue hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      action={SITE_INFO.formSubmitAction}
      method="POST"
      className={`rounded-3xl p-6 sm:p-8 space-y-5 ${
        dark
          ? 'glass-dark text-warm-white shadow-[0_24px_60px_rgba(0,0,0,0.4)]'
          : 'bg-pure-white border border-graphite/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative">
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            className={inputBase}
            required
          />
          <label htmlFor="fullName" className={labelFloat}>
            Full Name *
          </label>
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
          )}
        </div>

        <div className="relative">
          <input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="Business / Company Name"
            value={form.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            className={inputBase}
            required
          />
          <label htmlFor="companyName" className={labelFloat}>
            Business / Company Name *
          </label>
          {errors.companyName && (
            <p className="mt-1 text-xs text-rose-400">{errors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={inputBase}
            required
          />
          <label htmlFor="email" className={labelFloat}>
            Email Address *
          </label>
          {errors.email && (
            <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
          )}
        </div>

        <div className="relative">
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Phone / WhatsApp"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={inputBase}
            required
          />
          <label htmlFor="phone" className={labelFloat}>
            Phone / WhatsApp *
          </label>
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="service"
            className={`block text-[11px] font-medium mb-1.5 ${
              dark ? 'text-teal-light' : 'text-teal-dark'
            }`}
          >
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className={selectBase}
            required
          >
            <option value="">Select service...</option>
            {SERVICE_NAV_LINKS.map((srv) => (
              <option key={srv.href} value={srv.label}>
                {srv.label}
              </option>
            ))}
            <option value="General / Multi-Service Consultation">
              General / Multi-Service Consultation
            </option>
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-rose-400">{errors.service}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget"
            className={`block text-[11px] font-medium mb-1.5 ${
              dark ? 'text-teal-light' : 'text-teal-dark'
            }`}
          >
            Estimated Budget Range *
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            className={selectBase}
            required
          >
            <option value="">Select budget...</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="mt-1 text-xs text-rose-400">{errors.budget}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="timeline"
            className={`block text-[11px] font-medium mb-1.5 ${
              dark ? 'text-teal-light' : 'text-teal-dark'
            }`}
          >
            Expected Timeline *
          </label>
          <select
            id="timeline"
            name="timeline"
            value={form.timeline}
            onChange={(e) => handleChange('timeline', e.target.value)}
            className={selectBase}
            required
          >
            <option value="">Select timeline...</option>
            {TIMELINE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p className="mt-1 text-xs text-rose-400">{errors.timeline}</p>
          )}
        </div>
      </div>

      <div className="relative">
        <input
          id="referenceUrl"
          name="referenceUrl"
          type="url"
          placeholder="Reference Website (Optional)"
          value={form.referenceUrl}
          onChange={(e) => handleChange('referenceUrl', e.target.value)}
          className={inputBase}
        />
        <label htmlFor="referenceUrl" className={labelFloat}>
          Reference Website (Optional)
        </label>
      </div>

      <div className="relative">
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Project Description"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className={`${inputBase} resize-none`}
          required
        />
        <label htmlFor="description" className={labelFloat}>
          Project Description *
        </label>
        {errors.description && (
          <p className="mt-1 text-xs text-rose-400">{errors.description}</p>
        )}
      </div>

      {submitError && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <MagneticButton
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          showArrow={!submitting}
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            'Start a Project'
          )}
        </MagneticButton>

        <p className={`text-xs ${dark ? 'text-warm-white/50' : 'text-graphite/55'}`}>
          Direct enquiries go straight to {SITE_INFO.email}.
        </p>
      </div>
    </form>
  );
}
