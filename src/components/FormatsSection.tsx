import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Locale } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';

interface FormatsSectionProps {
  locale: Locale;
  copy: SiteDictionary['formats'];
  contactAnchor: string;
}

interface DepthRingProps {
  percent: number;
  label: string;
  dark?: boolean;
}

const DepthRing: React.FC<DepthRingProps> = ({ percent, label, dark = false }) => {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative h-12 w-12 shrink-0 flex items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.16)' : 'rgba(26,24,23,0.12)'}
          strokeWidth="3.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={dark ? '#E5D4C0' : '#5E4B43'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span
        className={`absolute font-mono text-xs font-bold tabular-nums ${
          dark ? 'text-white' : 'text-[#1A1817]'
        }`}
      >
        {label}
      </span>
    </div>
  );
};

export const FormatsSection: React.FC<FormatsSectionProps> = ({ locale, copy, contactAnchor }) => {
  const scrollToContato = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = getLenis();
    const el = document.querySelector(contactAnchor);
    if (lenis && el) {
      lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sprintLabel = locale === 'en' ? '4w' : '4s';
  const fullLabel = locale === 'en' ? '12w' : '12s';

  return (
    <section id={copy.sectionId} className="w-full py-24 md:py-28 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <h2 className="font-sans text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight">
              {copy.headingLead}{' '}
              <span className="text-[#5E4B43] font-serif italic font-medium">
                {copy.headingAccent}
              </span>
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-[#5C5A58] max-w-sm leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* 2 Modular Format Cards (Zero nested cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Card 1: AI Sprint */}
          <div className="editorial-card-hover flex flex-col justify-between rounded-[28px] bg-[#F3EFEA] p-7 sm:p-10 border border-[#1A1817]/[0.09]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <div className="flex items-center gap-3.5">
                  <DepthRing percent={55} label={sprintLabel} />
                  <div>
                    <span className="inline-flex items-center rounded-full bg-white px-3 py-1 font-sans text-xs font-semibold text-[#1A1817] border border-[#1A1817]/[0.08]">
                      {copy.sprint.tag}
                    </span>
                    <span className="block font-mono text-xs text-[#5C5A58] mt-1">
                      {copy.sprint.cycle}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F6A58]/15 border border-[#3F6A58]/25 px-3 py-1 font-sans text-xs font-semibold text-[#2E5444]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E5444]" aria-hidden="true" />
                  {copy.sprint.status}
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A1817] mb-2.5">
                {copy.sprint.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-[#1A1817]/80 leading-relaxed mb-7">
                {copy.sprint.desc}
              </p>

              <div className="border-t border-[#1A1817]/[0.10] pt-6 mb-7">
                <span className="block font-sans text-xs uppercase tracking-wider text-[#5E4B43] font-bold mb-4">
                  {copy.sprint.scopeLabel}
                </span>
                <ul className="space-y-3 font-body text-sm text-[#1A1817]/85">
                  {copy.sprint.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={17} className="text-[#5E4B43] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-[#1A1817]/[0.10]">
              <a
                href={contactAnchor}
                onClick={scrollToContato}
                className="editorial-btn-pill flex h-[50px] w-full items-center justify-center gap-2 rounded-full border border-[#1A1817]/[0.16] bg-white font-sans font-semibold text-sm text-[#1A1817] shadow-subtle hover:bg-[#1A1817] hover:text-[#F9F8F6]"
              >
                <span>{copy.sprint.cta}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Card 2: Full AI Transformation */}
          <div className="xpnd-window editorial-card-hover flex flex-col justify-between rounded-[28px] p-7 sm:p-10 text-[#F9F8F6]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <div className="flex items-center gap-3.5">
                  <DepthRing percent={100} label={fullLabel} dark />
                  <div>
                    <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-[#E5D4C0] border border-white/15">
                      {copy.transformation.tag}
                    </span>
                    <span className="block font-mono text-xs text-[#C4BEB7] mt-1">
                      {copy.transformation.cycle}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4C0AC] px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                  {copy.transformation.status}
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2.5">
                {copy.transformation.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-[#D6D1CA] leading-relaxed mb-7">
                {copy.transformation.desc}
              </p>

              <div className="border-t border-white/[0.12] pt-6 mb-7">
                <span className="block font-sans text-xs uppercase tracking-wider text-[#E5D4C0] font-bold mb-4">
                  {copy.transformation.scopeLabel}
                </span>
                <ul className="space-y-3 font-body text-sm text-[#F9F8F6]/90">
                  {copy.transformation.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={17} className="text-[#E5D4C0] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-white/[0.12]">
              <a
                href={contactAnchor}
                onClick={scrollToContato}
                className="editorial-btn-pill flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#F9F8F6] font-sans font-semibold text-sm text-[#1A1817] shadow-subtle hover:bg-[#D4C0AC]"
              >
                <span>{copy.transformation.cta}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormatsSection;
