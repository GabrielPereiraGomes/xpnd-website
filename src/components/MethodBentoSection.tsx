import React, { useState, useEffect, useRef } from 'react';
import { Compass, Cpu, GraduationCap, CheckCircle2, FileCode2, ShieldCheck, Layers3 } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';

interface MethodBentoSectionProps {
  copy: SiteDictionary['method'];
}

const STEP_ICONS = [Compass, Cpu, GraduationCap, CheckCircle2];
const PRINCIPLE_ICONS = [FileCode2, Layers3, ShieldCheck];

export const MethodBentoSection: React.FC<MethodBentoSectionProps> = ({ copy }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [barsVisible, setBarsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setBarsVisible(true);
      return;
    }

    const metricsEl = el.querySelector('.method-bento-metrics');
    if (!metricsEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(metricsEl);

    return () => observer.disconnect();
  }, []);

  const current = copy.steps[activeStep] || copy.steps[0];
  const CurrentIcon = STEP_ICONS[activeStep] || Compass;

  return (
    <section id={copy.sectionId} ref={sectionRef} className="w-full py-24 md:py-28 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header (No forbidden decorative eyebrow) */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-sans text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight mb-4">
            {copy.headingLead}{' '}
            <span className="text-[#5E4B43] font-serif italic font-medium">
              {copy.headingAccent}
            </span>
          </h2>
          <p className="font-body text-sm sm:text-base text-[#1A1817]/80 leading-relaxed max-w-[60ch]">
            {copy.subtitle}
          </p>
        </div>

        {/* Top Row: Interactive Step Window (Left) + Rising Bars & Metrics (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-7 xpnd-window rounded-[28px] p-6 sm:p-9 text-[#F9F8F6] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/[0.12] px-3 py-1 font-sans text-xs font-medium text-[#E5D4C0]">
                  <CurrentIcon size={14} />
                  <span>{current.phase}</span>
                </div>
                <span className="font-mono text-xs text-[#C4BEB7] tabular-nums">
                  {copy.stepPrefix} {current.num} / 04
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                {current.fullTitle}
              </h3>

              <p className="font-body text-sm sm:text-base text-[#D6D1CA] leading-relaxed mb-6 max-w-[56ch]">
                {current.desc}
              </p>

              <div className="border-t border-b border-white/[0.10] py-4 flex flex-wrap items-center justify-between gap-3 mb-8">
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#C4BEB7]">
                  {copy.deliverableLabel}
                </span>
                <span className="font-sans text-sm font-semibold text-[#E5D4C0]">
                  {current.output}
                </span>
              </div>
            </div>

            {/* Bottom Step Selector */}
            <div
              role="tablist"
              aria-label={copy.headingLead}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {copy.steps.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStep(idx)}
                    className={`editorial-press rounded-2xl px-3 py-2.5 text-left transition-[background-color,color,border-color] duration-200 border min-h-[54px] ${
                      isActive
                        ? 'bg-[#F9F8F6] text-[#1A1817] border-[#F9F8F6] shadow-subtle'
                        : 'bg-white/[0.04] text-[#D6D1CA] border-white/[0.10] hover:bg-white/[0.09] hover:text-white'
                    }`}
                  >
                    <span
                      className={`block font-mono text-xs mb-0.5 tabular-nums ${
                        isActive ? 'text-[#5E4B43]' : 'text-[#C4BEB7]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="block font-sans text-xs font-bold truncate">{step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Adoption Curve Card (GPU scaleY animation + flattened layout, ZERO nested cards) */}
          <div className="method-bento-metrics lg:col-span-5 rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.09] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43] block mb-2">
                {copy.curveEyebrow}
              </span>
              <div className="flex items-baseline gap-2.5 mb-1.5">
                <span className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1A1817] tabular-nums">
                  {copy.curveStat}
                </span>
                <span className="font-sans text-xs text-[#3F6A58] font-semibold">
                  {copy.curveCaption}
                </span>
              </div>
              <p className="font-body text-sm text-[#5C5A58] leading-relaxed mb-6">
                {copy.curveSummary}
              </p>
            </div>

            {/* Rising Bar Chart (GPU scaleY transform only — zero layout thrash) */}
            <div className="border-t border-b border-[#1A1817]/[0.10] py-5 mb-5">
              <div className="flex items-end justify-between gap-3 h-32 pt-2">
                {copy.bars.map((bar, idx) => (
                  <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="font-mono text-xs text-[#5C5A58]">
                      {bar.caption}
                    </span>
                    <div className="w-full max-w-[44px] h-20 rounded-xl bg-[#E5DFD7] flex items-end overflow-hidden p-0.5">
                      <div
                        className={`w-full h-full rounded-[9px] origin-bottom transition-transform duration-500 ease-apple ${
                          bar.highlight ? 'bg-[#5E4B43]' : 'bg-[#1A1817]'
                        }`}
                        style={{
                          transform: `scaleY(${barsVisible ? bar.heightPct / 100 : 0.14})`,
                          transitionDelay: `${idx * 70}ms`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#1A1817]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Clean Metric Row */}
            <div className="grid grid-cols-2 gap-4">
              {copy.metrics.map((metric) => (
                <div key={metric.value} className="border-l-0">
                  <div className="font-sans text-2xl font-extrabold text-[#1A1817] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="font-body text-xs text-[#5C5A58] mt-1">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Principles — Open Typographic Grid with Top Hairline (No repetitive card stack) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#1A1817]/[0.10]">
          {copy.principles.map((p, idx) => {
            const Icon = PRINCIPLE_ICONS[idx] || ShieldCheck;
            return (
              <div key={p.title} className="flex flex-col">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EFEA] text-[#5E4B43] mb-4 border border-[#1A1817]/[0.08]">
                  <Icon size={18} />
                </div>
                <h3 className="font-sans text-base font-bold text-[#1A1817] mb-2">
                  {p.title}
                </h3>
                <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MethodBentoSection;
