import React from 'react';
import { ArrowRight, Globe2 } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';

interface AboutSectionProps {
  copy: SiteDictionary['about'];
  contactAnchor: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ copy, contactAnchor }) => {
  const scrollToContato = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = getLenis();
    const el = document.querySelector(contactAnchor);
    if (lenis && el) lenis.scrollTo(el as HTMLElement, { offset: -84, duration: 0.9 });
    else if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={copy.sectionId} className="w-full py-24 sm:py-32 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Tactile Ceramic Portrait Frame (Concentric 32px -> 22px) */}
          <div className="lg:col-span-5">
            <div className="rounded-[32px] mineral-card p-3.5">
              <div className="relative aspect-[4/4.2] w-full rounded-[22px] overflow-hidden bg-[#4A3A33] optical-img-frame">
                <img
                  src="/assets/gabriel-ceo.jpg"
                  alt={`${copy.specialistName} — ${copy.specialistRole}`}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_22%] select-none"
                />
              </div>

              <div className="px-3 pt-5 pb-2 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-sans text-lg font-extrabold text-[#1A1817] leading-tight">
                    {copy.specialistName}
                  </h3>
                  <p className="font-sans text-xs font-semibold text-[#5E4B43] mt-0.5">
                    {copy.specialistRole}
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-body text-xs text-[#7A726B] mt-1.5">
                    <Globe2 size={13} className="shrink-0" />
                    <span>{copy.specialistLocation}</span>
                  </p>
                </div>

                <span
                  title={copy.specialistAvailability}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFEA] px-3 py-1 font-mono text-[11px] font-semibold text-[#2D5243] shrink-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3F6A58]" aria-hidden="true" />
                  <span>1-on-1</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Apple Bicolor Heading + Single LoveFrom Serif Quote + 3 Metrics */}
          <div className="lg:col-span-7">
            <h2 className="font-sans text-[28px] sm:text-[42px] lg:text-[46px] font-extrabold leading-[1.07] tracking-[-0.032em] text-[#1A1817] mb-6">
              <span>{copy.headingPrimary}</span>{' '}
              <span className="text-[#7A726B]">{copy.headingMuted}</span>
            </h2>

            {/* The Single Bespoke LoveFrom Serif Moment on the Page */}
            <blockquote className="font-serif italic text-xl sm:text-[25px] text-[#4A3A33] leading-[1.38] tracking-[-0.01em] mb-6 max-w-[44ch]">
              {copy.founderQuote}
            </blockquote>

            <p className="font-body text-base text-[#5C5A58] leading-relaxed mb-8 max-w-[56ch]">
              {copy.specialistBio}
            </p>

            {/* 3 Clean Ceramic Metric Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
              {copy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[20px] mineral-card p-5"
                >
                  <div className="font-sans text-2xl font-extrabold tracking-tight text-[#1A1817] tabular-nums mb-1">
                    {metric.value}
                  </div>
                  <div className="font-sans text-xs font-bold text-[#4A3A33] mb-1">
                    {metric.label}
                  </div>
                  <p className="font-body text-xs text-[#7A726B] leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={contactAnchor}
                onClick={scrollToContato}
                className="apple-btn-primary inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full px-7 font-sans text-sm font-semibold"
              >
                <span>{copy.specialistCta}</span>
                <ArrowRight size={15} />
              </a>
              <span className="font-body text-xs font-medium text-[#7A726B]">
                {copy.specialistAvailability}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
