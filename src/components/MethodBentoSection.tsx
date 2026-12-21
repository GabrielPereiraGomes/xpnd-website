import React, { useState, useEffect, useRef } from 'react';
import { SiteDictionary } from '../i18n/types';

interface MethodBentoSectionProps {
  copy: SiteDictionary['method'];
}

export const MethodBentoSection: React.FC<MethodBentoSectionProps> = ({ copy }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [rightTab, setRightTab] = useState<'curve' | 'traits'>('curve');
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

  return (
    <section id={copy.sectionId} ref={sectionRef} className="w-full py-20 md:py-24 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight mb-3">
            {copy.headingLead}{' '}
            <span className="text-[#5E4B43] font-serif italic font-normal">
              {copy.headingAccent}
            </span>
          </h2>
          <p className="font-body text-sm sm:text-base text-[#1A1817]/80 leading-relaxed max-w-[54ch]">
            {copy.subtitle}
          </p>
        </div>

        {/* Top Row: Interactive Step Window (Left) + Tabbed Proof Panel (Right — Progressive Disclosure) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-7 xpnd-window rounded-[24px] p-6 sm:p-8 text-[#F9F8F6] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E5D4C0]">
                  {current.phase}
                </span>
                <span className="font-mono text-xs text-[#C4BEB7] tabular-nums">
                  {copy.stepPrefix} {current.num} / 04
                </span>
              </div>

              <h3 className="font-sans text-xl sm:text-3xl font-bold text-white tracking-tight mb-2.5">
                {current.fullTitle}
              </h3>

              <p className="font-body text-sm sm:text-base text-[#D6D1CA] leading-relaxed mb-6 max-w-[52ch]">
                {current.desc}
              </p>

              <div className="border-t border-white/[0.10] py-4 flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#C4BEB7]">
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
                    className={`editorial-press rounded-xl px-3 py-2.5 text-left transition-[background-color,color,border-color] duration-200 border min-h-[52px] ${
                      isActive
                        ? 'bg-[#F9F8F6] text-[#1A1817] border-[#F9F8F6]'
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

          {/* Right Panel: Clean Switch Between Rising Adoption Curve & 6 Human Traits */}
          <div className="method-bento-metrics lg:col-span-5 rounded-[24px] bg-[#F3EFEA] border border-[#1A1817]/[0.09] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#1A1817]/[0.10]">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5E4B43]">
                  {rightTab === 'curve' ? copy.curveEyebrow : copy.traitsEyebrow}
                </span>
                <div
                  role="tablist"
                  className="inline-flex rounded-full bg-white p-0.5 border border-[#1A1817]/[0.10]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={rightTab === 'curve'}
                    onClick={() => setRightTab('curve')}
                    className={`editorial-press rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
                      rightTab === 'curve' ? 'bg-[#1A1817] text-[#F9F8F6]' : 'text-[#5C5A58] hover:text-[#1A1817]'
                    }`}
                  >
                    {copy.curveTabLabel}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={rightTab === 'traits'}
                    onClick={() => setRightTab('traits')}
                    className={`editorial-press rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
                      rightTab === 'traits' ? 'bg-[#1A1817] text-[#F9F8F6]' : 'text-[#5C5A58] hover:text-[#1A1817]'
                    }`}
                  >
                    {copy.traitsTabLabel}
                  </button>
                </div>
              </div>

              {rightTab === 'curve' ? (
                <>
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="font-sans text-4xl font-extrabold tracking-tight text-[#1A1817] tabular-nums">
                      {copy.curveStat}
                    </span>
                    <span className="font-sans text-xs text-[#3F6A58] font-semibold">
                      {copy.curveCaption}
                    </span>
                  </div>
                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed mb-6">
                    {copy.curveSummary}
                  </p>

                  {/* Rising Bar Chart (Clean Space + GPU scaleY) */}
                  <div className="flex items-end justify-between gap-3 h-36 pt-2 border-t border-[#1A1817]/[0.08]">
                    {copy.bars.map((bar, idx) => (
                      <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="font-mono text-xs text-[#5C5A58]">
                          {bar.caption}
                        </span>
                        <div className="w-full max-w-[46px] h-20 rounded-xl bg-[#E5DFD7] flex items-end overflow-hidden p-0.5">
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
                </>
              ) : (
                <>
                  <div className="divide-y divide-[#1A1817]/[0.08]">
                    {copy.traits.map((trait) => (
                      <div key={trait.num} className="flex items-baseline justify-between gap-3 py-2.5">
                        <div className="font-sans text-sm font-bold text-[#1A1817]">
                          <span className="font-mono text-xs text-[#5E4B43] mr-2 tabular-nums">{trait.num}</span>
                          <span>{trait.name}</span>
                        </div>
                        <span className="font-body text-xs text-[#5C5A58] text-right shrink-0">
                          {trait.focus}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <p className="font-mono text-xs text-[#5E4B43] mt-5 pt-4 border-t border-[#1A1817]/[0.08] leading-relaxed">
              {copy.equationNote}
            </p>
          </div>
        </div>

        {/* Bottom 3 Principles — Open Editorial Row (Zero bordered icon badges) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#1A1817]/[0.10]">
          {copy.principles.map((p, idx) => (
            <div key={p.title} className="flex flex-col">
              <span className="font-mono text-xs font-semibold text-[#5E4B43] mb-2 tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="font-sans text-base font-bold text-[#1A1817] mb-1.5">
                {p.title}
              </h3>
              <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodBentoSection;
