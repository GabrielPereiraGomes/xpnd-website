import React, { useState } from 'react';
import { ArrowRight, Globe2 } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';

interface AboutSectionProps {
  copy: SiteDictionary['about'];
  contactAnchor: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ copy, contactAnchor }) => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const activeScenario = copy.scenarios[activeScenarioIdx] || copy.scenarios[0];

  const scrollToContato = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = getLenis();
    const el = document.querySelector(contactAnchor);
    if (lenis && el) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 0.9 });
    else if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={copy.sectionId} className="w-full py-24 md:py-28 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Company-First Narrative + Direct CEO Portrait & Availability Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Company Mission + LinkedIn AI-Grounded Operational Metrics */}
          <div className="lg:col-span-7 min-w-0">
            <h2 className="font-sans text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight mb-5">
              {copy.headingLead}{' '}
              <span className="text-[#5E4B43] font-serif italic font-medium">
                {copy.headingAccent}
              </span>
            </h2>

            <p className="font-body text-sm sm:text-base text-[#1A1817]/80 leading-relaxed mb-7 max-w-[60ch]">
              {copy.subtitle}
            </p>

            <div className="rounded-[24px] bg-[#F3EFEA] border border-[#1A1817]/[0.08] p-6 mb-7">
              <h3 className="font-sans text-base font-bold text-[#1A1817] mb-1.5">
                {copy.companyFocusTitle}
              </h3>
              <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                {copy.companyFocusDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#1A1817]/[0.10]">
              {copy.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-sans text-2xl font-extrabold tracking-tight text-[#1A1817] tabular-nums mb-1">
                    {metric.value}
                  </div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5E4B43] mb-1.5">
                    {metric.label}
                  </h3>
                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Executive Portrait + Concise CEO / Implementation Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.09] shadow-subtle overflow-hidden">
              <div className="relative aspect-[5/4] w-full bg-[#4A3A33] border-b border-[#1A1817]/[0.08] overflow-hidden">
                <img
                  src="/assets/gabriel-ceo.jpg"
                  alt={`${copy.specialistName} — ${copy.specialistRole}`}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_24%] select-none"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-4">
                  <h3 className="font-sans text-xl font-bold text-[#1A1817] leading-tight">
                    {copy.specialistName}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-[#5E4B43] mt-1">
                    {copy.specialistRole}
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-body text-xs text-[#5C5A58] mt-1.5">
                    <Globe2 size={13} className="shrink-0" />
                    <span>{copy.specialistLocation}</span>
                  </p>
                </div>

                <p className="font-body text-sm text-[#1A1817]/80 leading-relaxed mb-5">
                  {copy.specialistSummary}
                </p>

                <div className="flex items-center gap-2 rounded-full bg-white border border-[#1A1817]/[0.08] px-3.5 py-2 text-xs font-medium text-[#1A1817] mb-5 w-fit">
                  <span className="h-2 w-2 rounded-full bg-[#3F6A58]" aria-hidden="true" />
                  <span>{copy.specialistAvailability}</span>
                </div>

                <a
                  href={contactAnchor}
                  onClick={scrollToContato}
                  className="editorial-btn-pill flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1A1817] font-sans text-sm font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
                >
                  <span>{copy.specialistCta}</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Sector Scenarios (Flattened Dark Band — Zero Nested Cards) */}
        <div className="xpnd-window rounded-[28px] p-6 sm:p-8 text-[#F9F8F6]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 mb-6 border-b border-white/[0.10]">
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#E5D4C0] block mb-1">
                {copy.scenariosEyebrow}
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-white">
                {copy.scenariosHeading}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label={copy.scenariosTabAria}
              className="inline-flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full bg-white/[0.07] p-1 border border-white/[0.10]"
            >
              {copy.scenarios.map((sc, idx) => {
                const active = idx === activeScenarioIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScenarioIdx(idx)}
                    className={`editorial-press rounded-full px-3.5 py-2 font-sans text-xs font-semibold transition-[background-color,color] duration-200 min-h-[34px] ${
                      active
                        ? 'bg-[#F9F8F6] text-[#1A1817] shadow-subtle'
                        : 'text-[#D6D1CA] hover:text-white'
                    }`}
                  >
                    {sc.sector}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 pb-4 lg:pb-0 lg:pr-6 border-b lg:border-b-0 lg:border-r border-white/[0.10]">
              <span className="inline-block rounded-full bg-[#3F6A58]/35 border border-[#7CC9A8]/35 px-3 py-1 font-sans text-xs font-semibold text-[#A7EBC9] mb-2.5">
                {activeScenario.tag}
              </span>
              <div className="font-sans text-lg font-bold text-white">
                {activeScenario.sector}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#C4BEB7] mb-2">
                  {copy.beforeLabel}
                </span>
                <p className="font-body text-sm text-[#D6D1CA] leading-relaxed">
                  {activeScenario.before}
                </p>
              </div>
              <div className="sm:border-l sm:border-white/[0.10] sm:pl-6">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#E5D4C0] mb-2">
                  <span>{copy.afterLabel}</span>
                  <ArrowRight size={12} />
                </span>
                <p className="font-body text-sm text-white leading-relaxed">
                  {activeScenario.after}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
