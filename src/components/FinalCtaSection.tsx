import React, { useState, useEffect } from 'react';
import { siteConfig, buildWhatsAppUrl, Locale } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  Clock,
  ChevronDown,
} from 'lucide-react';

interface FinalCtaSectionProps {
  locale: Locale;
  copy: SiteDictionary['contact'];
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ locale, copy }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    segment: '',
    employees: copy.fields.employeeOptions[0],
    bottleneck: '',
    _gotcha: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      employees: copy.fields.employeeOptions[0],
    }));
  }, [locale, copy.fields.employeeOptions]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const buildSummaryText = () => {
    const baseMsg = buildWhatsAppUrl(undefined, locale);
    void baseMsg;
    const prefix =
      locale === 'en'
        ? 'Hi XPND team, I would like to book a 45-min AI implementation & team training diagnostic.'
        : 'Fala time da XPND, quero agendar uma sessão de diagnóstico de 45 min para implementação de IA e treinamento.';

    return [
      prefix,
      '',
      `${copy.fields.nameLabel.replace(' *', '')}: ${formData.name}`,
      `${copy.fields.phoneLabel.replace(' *', '')}: ${formData.phone}`,
      `${copy.fields.companyLabel.replace(' *', '')}: ${formData.company}`,
      `${copy.fields.emailLabel}: ${formData.email || copy.notInformed}`,
      `${copy.fields.segmentLabel}: ${formData.segment || copy.notInformed}`,
      `${copy.fields.employeesLabel}: ${formData.employees}`,
      `${copy.fields.bottleneckLabel}: ${formData.bottleneck || copy.notInformed}`,
    ].join('\n');
  };

  const getMailtoUrl = () => {
    const subjectPrefix = locale === 'en' ? 'XPND Diagnostic' : 'Diagnóstico XPND';
    const subject = encodeURIComponent(`${subjectPrefix} — ${formData.company || formData.name}`);
    const body = encodeURIComponent(buildSummaryText());
    return `mailto:${siteConfig.contacts.emailGeneral}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const [webhookDelivered, setWebhookDelivered] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    setWebhookDelivered(false);
    setIsSubmitting(true);

    try {
      if (siteConfig.rdStation.webhookUrl) {
        const res = await fetch(siteConfig.rdStation.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            conversion_identifier: siteConfig.rdStation.conversionIdentifier,
            locale,
            ...formData,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          fallback?: boolean;
        };

        if (res.ok && data.ok) {
          setWebhookDelivered(true);
          setSubmitted(true);
          return;
        }

        // Graceful fallback before RESEND_API_KEY secret is attached in Cloudflare
        if (res.status === 503 || data.fallback) {
          window.location.href = getMailtoUrl();
          setSubmitted(true);
          return;
        }

        throw new Error('Webhook request failed');
      } else {
        window.location.href = getMailtoUrl();
      }
      setSubmitted(true);
    } catch {
      setSubmitError(copy.submitErrorFallback);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id={copy.sectionId} className="w-full py-24 md:py-28 px-4 sm:px-6 bg-[#F3EFEA]">
      <div className="mx-auto max-w-6xl">
        {/* Clean Side-by-Side Architectural Split (Flattened — no giant nested card boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: 45:00 Live Session Panel */}
          <div className="lg:col-span-5 xpnd-window rounded-[32px] p-7 sm:p-9 text-[#F9F8F6] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.10]">
                <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#E5D4C0]">
                  <span className="h-2 w-2 rounded-full bg-[#7CC9A8]" aria-hidden="true" />
                  {copy.sessionBadge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 font-sans text-xs font-medium text-[#F9F8F6]">
                  <Clock size={12} className="text-[#E5D4C0]" />
                  <span>{copy.sessionFormat}</span>
                </span>
              </div>

              <div className="mb-6">
                <div className="font-sans text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white tabular-nums leading-none mb-3">
                  {copy.sessionDuration}
                </div>
                <p className="font-body text-sm text-[#D6D1CA] leading-relaxed">
                  {copy.sessionSummary}
                </p>
              </div>

              <div className="divide-y divide-white/[0.10] border-t border-b border-white/[0.10] mb-7">
                {copy.agenda.map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <span className="font-body text-[#F9F8F6]/90">{step.label}</span>
                    <span className="font-mono text-xs text-[#E5D4C0] shrink-0 whitespace-nowrap tabular-nums">
                      {step.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(undefined, locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn-pill flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#F9F8F6] px-6 font-sans text-sm font-semibold text-[#1A1817] hover:bg-[#D4C0AC]"
              >
                <MessageSquare size={17} />
                <span>{copy.whatsappBtn}</span>
              </a>

              <a
                href={`mailto:${siteConfig.contacts.emailGeneral}`}
                className="editorial-btn-pill flex h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 font-sans text-xs font-semibold text-white hover:bg-white/[0.14]"
              >
                <Mail size={15} />
                <span>{siteConfig.contacts.emailGeneral}</span>
              </a>

              <p className="font-body text-xs text-[#C4BEB7] text-center mt-1">
                {copy.sessionFooterNote}
              </p>
            </div>
          </div>

          {/* Right Column: Low-Friction Diagnostic Form on Light Editorial Surface */}
          <div className="lg:col-span-7 rounded-[32px] bg-[#F9F8F6] p-7 sm:p-10 md:p-12 border border-[#1A1817]/[0.09] shadow-elevated flex flex-col justify-center">
            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3F6A58] text-white">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="font-sans text-xl font-bold text-[#1A1817] mb-2">
                  {webhookDelivered
                    ? copy.submittedWebhookTitle
                    : copy.submittedDraftTitle}
                </h3>
                <p className="font-body text-sm text-[#5C5A58] leading-relaxed mb-6 max-w-md mx-auto">
                  {submitError
                    ? submitError
                    : webhookDelivered
                      ? copy.submittedWebhookBody
                      : copy.submittedDraftBody}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
                  <a
                    href={buildWhatsAppUrl(buildSummaryText(), locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-btn-pill inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
                  >
                    <MessageSquare size={16} />
                    <span>{copy.whatsappSendBtn}</span>
                  </a>

                  <a
                    href={getMailtoUrl()}
                    className="editorial-btn-pill inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#1A1817]/[0.18] bg-white px-5 font-sans text-sm font-semibold text-[#1A1817] hover:bg-[#F3EFEA]"
                  >
                    <Mail size={16} />
                    <span>{copy.mailtoOpenBtn}</span>
                  </a>
                </div>

                <div className="flex items-center justify-center gap-4 font-mono text-xs text-[#5C5A58]">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 hover:text-[#1A1817] transition-colors py-2"
                  >
                    {copied ? <Check size={14} className="text-[#3F6A58]" /> : <Copy size={14} />}
                    <span>{copied ? copy.copiedSummaryBtn : copy.copySummaryBtn}</span>
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError(null);
                    }}
                    className="underline underline-offset-4 hover:text-[#1A1817] transition-colors py-2"
                  >
                    {copy.editAnswersBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight mb-2">
                    {copy.formHeadingLead}{' '}
                    <span className="text-[#5E4B43] font-serif italic font-medium">
                      {copy.formHeadingAccent}
                    </span>
                  </h2>
                  <p className="font-body text-sm sm:text-base text-[#5C5A58]">
                    {copy.formSubtitle}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Anti-spam honeypot (hidden from real users & screen readers) */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="diag-gotcha">Website</label>
                    <input
                      id="diag-gotcha"
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData._gotcha}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="diag-name"
                        className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                      >
                        {copy.fields.nameLabel}
                      </label>
                      <input
                        id="diag-name"
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={copy.fields.namePlaceholder}
                        className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="diag-phone"
                        className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                      >
                        {copy.fields.phoneLabel}
                      </label>
                      <input
                        id="diag-phone"
                        type="tel"
                        name="phone"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={copy.fields.phonePlaceholder}
                        className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="diag-company"
                      className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                    >
                      {copy.fields.companyLabel}
                    </label>
                    <input
                      id="diag-company"
                      type="text"
                      name="company"
                      required
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={copy.fields.companyPlaceholder}
                      className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817]"
                    />
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowDetails((prev) => !prev)}
                      aria-expanded={showDetails}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#5E4B43] hover:text-[#1A1817] transition-colors py-2 min-h-[36px]"
                    >
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${showDetails ? 'rotate-180' : ''}`}
                      />
                      <span>
                        {showDetails
                          ? copy.fields.toggleHideDetails
                          : copy.fields.toggleShowDetails}
                      </span>
                    </button>
                  </div>

                  {showDetails && (
                    <div className="space-y-4 pt-3 border-t border-[#1A1817]/[0.08]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="diag-email"
                            className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                          >
                            {copy.fields.emailLabel}
                          </label>
                          <input
                            id="diag-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder={copy.fields.emailPlaceholder}
                            className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="diag-employees"
                            className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                          >
                            {copy.fields.employeesLabel}
                          </label>
                          <select
                            id="diag-employees"
                            name="employees"
                            value={formData.employees}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817]"
                          >
                            {copy.fields.employeeOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="diag-segment"
                          className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                        >
                          {copy.fields.segmentLabel}
                        </label>
                        <input
                          id="diag-segment"
                          type="text"
                          name="segment"
                          value={formData.segment}
                          onChange={handleChange}
                          placeholder={copy.fields.segmentPlaceholder}
                          className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="diag-bottleneck"
                          className="block font-mono text-xs font-medium text-[#5E4B43] uppercase tracking-wider mb-1.5"
                        >
                          {copy.fields.bottleneckLabel}
                        </label>
                        <textarea
                          id="diag-bottleneck"
                          name="bottleneck"
                          rows={2}
                          value={formData.bottleneck}
                          onChange={handleChange}
                          placeholder={copy.fields.bottleneckPlaceholder}
                          className="w-full rounded-2xl border border-[#1A1817]/[0.16] bg-white px-4 py-3 text-base sm:text-sm text-[#1A1817] transition-colors focus:border-[#1A1817] resize-none"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="editorial-btn-pill flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#1A1817] font-sans font-semibold text-sm sm:text-base text-[#F9F8F6] shadow-subtle hover:bg-[#5E4B43] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? copy.submitLoading : copy.submitIdle}</span>
                    <Send size={16} />
                  </button>

                  <p className="font-mono text-xs text-[#5C5A58] text-center">
                    {copy.privacyNote}
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
