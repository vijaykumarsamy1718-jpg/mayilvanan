import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Mail,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  CONTACT_CONFIG,
  SERVICES,
  TIMELINE_OPTIONS,
  type ServiceItem,
} from '../data/portfolioData';
import { submitInquiry } from '../api/portfolioApi';
import { UI_COPY, type Language } from '../data/bilingualCopy';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  lang: Language;
  services?: ServiceItem[];
  preselectedService: string;
  prefillNote: string;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  services = SERVICES,
  preselectedService,
  prefillNote,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    service: services[0]?.title ?? SERVICES[0].title,
    timeline: TIMELINE_OPTIONS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        service: preselectedService,
      }));
      setSubmitted(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefillNote) {
      setValues((prev) => ({
        ...prev,
        message: prefillNote,
      }));
      setSubmitted(null);
    }
  }, [prefillNote]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.service.trim()) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (data.message.trim().length < 15) {
      nextErrors.message =
        'Please share a short overview of your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);
    const cleaned: FormValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      message: values.message.trim(),
    };

    try {
      const response = await submitInquiry(cleaned);
      setSubmittedNote(
        response.persisted
          ? 'Your inquiry has been saved to the database. You can also send this brief directly via WhatsApp or email below.'
          : 'Your inquiry details have been validated and prepared. Choose your preferred channel below to send this brief directly.'
      );
      setSubmitted(cleaned);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to submit your inquiry right now. Please try again.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildBriefText = (data: FormValues) => {
    return [
      `Hi ${CONTACT_CONFIG.brandName},`,
      `Name: ${data.name}${data.company ? ` (${data.company})` : ''}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Timeline: ${data.timeline}`,
      `Project Brief: ${data.message}`,
    ].join('\n');
  };

  const directWhatsAppHref = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${CONTACT_CONFIG.brandName}, I'd like to discuss a website project.`
  )}`;

  const submittedWhatsAppHref = submitted
    ? `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        buildBriefText(submitted)
      )}`
    : directWhatsAppHref;

  const submittedMailtoHref = submitted
    ? `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${submitted.service} — ${submitted.name}`
      )}&body=${encodeURIComponent(buildBriefText(submitted))}`
    : `mailto:${CONTACT_CONFIG.email}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(submitted));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setErrors({});
    setValues((prev) => ({
      ...prev,
      name: '',
      email: '',
      company: '',
      message: '',
    }));
  };

  return (
    <section
      id="contact"
      data-scene="3"
      className="relative py-28 md:py-36 border-t border-white/[0.08]"
    >
      <div
        className="pointer-events-none absolute inset-0 scene-section-scrim"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Scene 04 Convergence Intro & Direct Channels */}
          <div className="lg:col-span-5 js-reveal heading-clarity">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[2px] bg-[#F97316]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#FB923C]">
                {UI_COPY.contact.kicker[lang]}
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-section-colorful leading-[1.12] mb-5">
              {UI_COPY.contact.heading[lang]}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed mb-8">
              {UI_COPY.contact.subtitle[lang]}
            </p>

            <div className="glass-panel-3d rounded-2xl p-6 space-y-6">
              <div>
                <p className="text-xs text-[#9BA3B8] mb-2">Direct Email</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="inline-flex items-center gap-2 text-base font-medium text-[#F4F6FB] hover:text-[#FB923C] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FB923C]" aria-hidden="true" />
                    <span>{CONTACT_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#CBD5E1] hover:text-white border border-white/14 rounded-md transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#22D3EE]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08]">
                <p className="text-xs text-[#9BA3B8] mb-2">
                  Instant Messaging (WhatsApp)
                </p>
                <p className="text-sm text-[#B4BDD3] leading-relaxed mb-4">
                  Prefer a quick chat before writing a full brief? Reach me directly on
                  WhatsApp to discuss scope, timeline, or estimates.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#042412] bg-[#25D366] hover:bg-[#1EBE5D] rounded-lg shadow-[0_8px_24px_-6px_rgba(37,211,102,0.5)] transition-all whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{UI_COPY.contact.whatsappBtn[lang]}</span>
                  </a>
                  <a
                    href={`tel:+${CONTACT_CONFIG.whatsappNumber}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#F4F6FB] bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] rounded-lg transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Call {CONTACT_CONFIG.whatsappDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] text-xs text-[#9BA3B8] space-y-1.5">
                <p>{CONTACT_CONFIG.availability}</p>
                <p>
                  <a
                    href="https://maps.google.com/?q=Erode,+Tamil+Nadu,+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4F6FB] underline decoration-white/20 underline-offset-4 transition-colors"
                  >
                    {CONTACT_CONFIG.location}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel-3d p-6 sm:p-9 rounded-2xl">
              {submitted ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#FB923C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#F4F6FB] mb-2">
                        Project brief prepared, {submitted.name}.
                      </h3>
                      <p className="text-sm text-[#B4BDD3] leading-relaxed">
                        {submittedNote ||
                          'Your inquiry details have been validated and recorded. Choose your preferred channel below to send this brief directly, or copy the formatted summary for your records.'}
                      </p>
                    </div>
                  </div>

                  <dl className="p-5 rounded-xl bg-[#070914] border border-white/[0.08] space-y-3 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
                      <dt className="text-[#9BA3B8]">Service</dt>
                      <dd className="text-[#F4F6FB] font-medium">
                        {submitted.service}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
                      <dt className="text-[#9BA3B8]">Target Timeline</dt>
                      <dd className="text-[#F4F6FB] font-medium">
                        {submitted.timeline}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9BA3B8] mb-1">Brief</dt>
                      <dd className="text-[#E2E8F0] leading-relaxed">
                        {submitted.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#042412] bg-[#25D366] hover:bg-[#1EBE5D] rounded-lg shadow-[0_8px_24px_-6px_rgba(37,211,102,0.5)] transition-all whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Send Brief via WhatsApp</span>
                    </a>

                    <a
                      href={submittedMailtoHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#E2E8F0] bg-[#141930] hover:bg-[#1C2342] border border-white/12 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#CBD5E1] hover:text-white border border-white/12 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4 text-[#22D3EE]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-sm font-medium text-[#FB923C] hover:text-[#FDBA74] transition-colors cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#E2E8F0] mb-2"
                      >
                        Full Name <span className="text-[#FB923C]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Alex Morgan"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className={`w-full px-4 py-3 text-sm text-[#F4F6FB] placeholder-[#6B7490] bg-[#070914] border rounded-lg transition-colors focus:outline-none ${
                          errors.name
                            ? 'border-red-400/80'
                            : 'border-white/14 focus:border-[#60A5FA]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#E2E8F0] mb-2"
                      >
                        Email Address <span className="text-[#FB923C]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className={`w-full px-4 py-3 text-sm text-[#F4F6FB] placeholder-[#6B7490] bg-[#070914] border rounded-lg transition-colors focus:outline-none ${
                          errors.email
                            ? 'border-red-400/80'
                            : 'border-white/14 focus:border-[#60A5FA]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-[#E2E8F0] mb-2"
                      >
                        Company or Brand{' '}
                        <span className="text-xs text-[#8D97B0]">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={handleChange}
                        placeholder="Company name or website URL"
                        className="w-full px-4 py-3 text-sm text-[#F4F6FB] placeholder-[#6B7490] bg-[#070914] border border-white/14 focus:border-[#60A5FA] focus:outline-none rounded-lg transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-[#E2E8F0] mb-2"
                      >
                        Service Needed <span className="text-[#FB923C]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        className="w-full px-4 py-3 text-sm text-[#F4F6FB] bg-[#070914] border border-white/14 focus:border-[#60A5FA] focus:outline-none rounded-lg transition-colors"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#0B0E1D]">
                            {s.title}
                          </option>
                        ))}
                        <option
                          value="Not sure yet — help me scope"
                          className="bg-[#0B0E1D]"
                        >
                          Not sure yet — help me scope
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-sm font-medium text-[#E2E8F0] mb-2"
                    >
                      Desired Timeline
                    </label>
                    <select
                      id="contact-timeline"
                      name="timeline"
                      value={values.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm text-[#F4F6FB] bg-[#070914] border border-white/14 focus:border-[#60A5FA] focus:outline-none rounded-lg transition-colors"
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#0B0E1D]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#E2E8F0] mb-2"
                    >
                      Project Details <span className="text-[#FB923C]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Describe your business, what you want the website to achieve, and any reference links or required features..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`w-full px-4 py-3 text-sm text-[#F4F6FB] placeholder-[#6B7490] bg-[#070914] border rounded-lg transition-colors resize-y focus:outline-none ${
                        errors.message
                          ? 'border-red-400/80'
                          : 'border-white/14 focus:border-[#60A5FA]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 rounded-lg border border-red-400/45 bg-red-950/40 px-4 py-3 text-xs sm:text-sm text-red-200"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <MagneticButton
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white btn-cosmic-primary disabled:opacity-60 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Sending Inquiry...'
                          : UI_COPY.contact.submitBtn[lang]}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </MagneticButton>

                    <span className="text-xs text-[#9BA3B8]">
                      No obligation · Direct response within 1 business day ·{' '}
                      <a
                        href="/privacy.html"
                        className="text-[#CBD5E1] hover:text-white underline decoration-white/25 underline-offset-4"
                      >
                        Privacy Policy
                      </a>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
