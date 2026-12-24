import React, { useState, useEffect, useRef } from 'react';
import { Workflow, TrendingUp, Building2, Briefcase, Mic } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { TactileIcon, TactileIconTone } from './TactileIcon';

interface MethodBentoSectionProps {
  copy: SiteDictionary['method'];
}

const AUDIENCE_ICONS = [Building2, Briefcase, Mic];
const AUDIENCE_TONES: TactileIconTone[] = ['ceramic', 'oak', 'moss'];

export const MethodBentoSection: React.FC<MethodBentoSectionProps> = ({ copy }) => {
  const [barsVisible, setBarsVisible] = useState(false);
  const metricsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section id={copy.sectionId} className="w-full py-24 sm:py-32 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading — Pure Apple Bicolor Display */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <h2 className="font-sans text-[28px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.07] tracking-[-0.032em] text-[#1A1817]">
            <span>{copy.headingPrimary}</span>{' '}
            <span className="text-[#7A726B]">{copy.headingMuted}</span>
          </h2>
        </div>

        {/* Asymmetric Apple Bento Grid — Top Row (7 + 5 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Card 1: 4 Direct Implementation Stages (All visible at once, zero tabs) */}
          <div className="lg:col-span-7 rounded-[28px] mineral-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-7">
              <div>
                <h3 className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1817]">
                  {copy.stepsCardTitle}
                </h3>
                <p className="font-body text-sm text-[#5C5A58] mt-1">
                  {copy.stepsCardSub}
                </p>
              </div>
              <TactileIcon icon={Workflow} tone="oak" size="md" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {copy.steps.map((step) => (
                <div
                  key={step.num}
                  style={{
                    boxShadow:
                      '0 0 0 1px rgba(26, 24, 23, 0.055), inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 2px 6px -2px rgba(26, 24, 23, 0.04)',
                  }}
                  className="rounded-[18px] bg-[#F5F1EB] p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#5E4B43] tabular-nums">
                      {step.num}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#4A3A33] shadow-subtle">
                      {step.duration}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-sans text-base font-bold text-[#1A1817] mb-1">
                      {step.title}
                    </h4>
                    <p className="font-body text-xs sm:text-sm text-[#5C5A58] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Tactile Elevation Progression Chart */}
          <div
            ref={metricsRef}
            className="lg:col-span-5 rounded-[28px] mineral-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="block font-sans text-xs font-semibold text-[#5E4B43] mb-1">
                  {copy.curveTitle}
                </span>
                <div className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1817] tabular-nums">
                  {copy.curveValue}
                </div>
                <p className="font-body text-xs sm:text-sm text-[#5C5A58] mt-1">
                  {copy.curveUnit}
                </p>
              </div>
              <TactileIcon icon={TrendingUp} tone="moss" size="md" />
            </div>

            <div className="pt-6 border-t border-[#1A1817]/[0.07]">
              <div className="grid grid-cols-4 gap-3 sm:gap-4 items-end h-44">
                {copy.bars.map((bar, idx) => (
                  <div
                    key={bar.label}
                    className="flex flex-col items-center justify-end h-full gap-2"
                  >
                    <span className="font-mono text-[11px] text-[#7A726B]">
                      {bar.caption}
                    </span>
                    <div
                      style={{
                        boxShadow:
                          'inset 0 1px 3px rgba(26, 24, 23, 0.08), 0 0 0 1px rgba(26, 24, 23, 0.04)',
                      }}
                      className="w-full max-w-[54px] h-28 rounded-[14px] bg-[#EFEAE2] p-1 flex items-end overflow-hidden"
                    >
                      <div
                        style={{
                          transform: `scaleY(${barsVisible ? bar.heightPct / 100 : 0.14})`,
                          transitionDelay: `${idx * 65}ms`,
                          boxShadow:
                            'inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 2px 6px rgba(26, 24, 23, 0.16)',
                        }}
                        className={`w-full h-full rounded-[10px] origin-bottom transition-transform duration-500 ease-apple ${
                          bar.highlight
                            ? 'bg-gradient-to-b from-[#6F584E] to-[#4A3A33]'
                            : 'bg-gradient-to-b from-[#2A2624] to-[#171514]'
                        }`}
                      />
                    </div>
                    <span className="font-sans text-xs font-bold text-[#1A1817]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Sculptural Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.audiences.map((aud, idx) => {
            const Icon = AUDIENCE_ICONS[idx] || Building2;
            const tone = AUDIENCE_TONES[idx] || 'ceramic';
            return (
              <div
                key={aud.id}
                className="rounded-[28px] mineral-card mineral-card-interactive p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <TactileIcon icon={Icon} tone={tone} size="md" />
                    <span className="font-mono text-[11px] font-semibold text-[#5E4B43]">
                      {aud.tag}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg sm:text-xl font-extrabold tracking-tight text-[#1A1817] mb-2">
                    {aud.title}
                  </h3>
                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                    {aud.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MethodBentoSection;
