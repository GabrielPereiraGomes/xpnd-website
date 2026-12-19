import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';
import { SpotkitDiagram } from './SpotkitDiagram';

gsap.registerPlugin(ScrollTrigger);

interface StickyShowcaseSectionProps {
  copy: SiteDictionary['showcase'];
  contactAnchor: string;
}

export const StickyShowcaseSection: React.FC<StickyShowcaseSectionProps> = ({
  copy,
  contactAnchor,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const modules = copy.modules;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: track,
        start: 'top top+=90',
        end: 'bottom bottom-=90',
        scrub: true,
        onUpdate: (self) => {
          const next = Math.min(
            modules.length - 1,
            Math.max(0, Math.floor(self.progress * modules.length))
          );
          setActiveIdx(next);
        },
      });
    });

    return () => mm.revert();
  }, [modules.length]);

  const handleSelectModule = (idx: number) => {
    setActiveIdx(idx);
    const track = trackRef.current;
    if (!track || window.innerWidth < 1024) return;

    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetScroll = trackTop + (idx / modules.length) * scrollable + 20;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetScroll, { duration: 0.7 });
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  const active = modules[activeIdx] || modules[0];

  return (
    <section id={copy.sectionId} className="w-full bg-[#F3EFEA] px-4 sm:px-6 py-20 lg:py-0">
      <div ref={trackRef} className="mx-auto max-w-6xl lg:min-h-[250vh] lg:py-24">
        <div className="lg:sticky lg:top-24">
          {/* Header + Module Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight">
                {copy.headingLead}{' '}
                <span className="text-[#5E4B43] font-serif italic font-medium">
                  {copy.headingAccent}
                </span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={copy.tablistAria}
              className="inline-flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full bg-[#F9F8F6] p-1.5 border border-[#1A1817]/[0.09] shadow-subtle"
            >
              {modules.map((mod, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectModule(idx)}
                    className={`editorial-press rounded-full px-3.5 py-2 font-sans text-xs font-semibold transition-[background-color,color] duration-200 min-h-[36px] ${
                      isSelected
                        ? 'bg-[#1A1817] text-[#F9F8F6] shadow-subtle'
                        : 'text-[#5C5A58] hover:text-[#1A1817]'
                    }`}
                  >
                    {mod.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Architectural Split (Directly on editorial surface + Right Live System Window — ZERO nested cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 border-t border-[#1A1817]/[0.10]">
            {/* Narrative Pane + Spotkit Deterministic Illustration */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="shrink-0">
                  <SpotkitDiagram type={active.diagramType} className="w-32 h-32 sm:w-36 sm:h-36" />
                </div>
                <div>
                  <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[#5E4B43] mb-2">
                    {active.num} / 04
                  </span>
                  <h3 className="font-sans text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1A1817] leading-snug">
                    {active.title}
                  </h3>
                </div>
              </div>

              <p className="font-body text-sm sm:text-base text-[#1A1817]/80 leading-relaxed max-w-[54ch]">
                {active.problemSolved}
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-[#1A1817]/[0.08]">
                {active.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-sm text-[#1A1817]/85">
                    <CheckCircle2 size={17} className="text-[#3F6A58] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Dark Surface (Flattened rows separated by hairlines, zero card-in-card nesting) */}
            <div className="lg:col-span-6 xpnd-window rounded-[24px] p-6 sm:p-8 text-[#F9F8F6]">
              <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-white/[0.10]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4C0AC]" aria-hidden="true" />
                  <span className="font-sans text-xs font-medium text-[#D6D1CA]">{active.surfaceTitle}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4C0AC]/15 border border-[#D4C0AC]/30 px-3 py-1 font-sans text-xs font-semibold text-[#E5D4C0] whitespace-nowrap">
                  {activeIdx === 0 && <AlertTriangle size={12} />}
                  {active.surfaceBadge}
                </span>
              </div>

              <div className="mb-5">
                <div className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5">
                  {active.surfaceHeadline}
                </div>
                <p className="font-body text-sm text-[#C4BEB7]">
                  {active.surfaceSub}
                </p>
              </div>

              <div className="divide-y divide-white/[0.10] border-t border-white/[0.10]">
                {active.rows.map((row) => (
                  <div
                    key={row.left}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="font-body text-sm text-[#F9F8F6]/90">{row.left}</span>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 font-sans text-xs font-semibold ${
                        row.tone === 'ok'
                          ? 'bg-[#3F6A58]/35 text-[#A7EBC9] border border-[#7CC9A8]/35'
                          : row.tone === 'accent'
                            ? 'bg-[#D4C0AC]/20 text-[#E5D4C0] border border-[#D4C0AC]/40'
                            : 'bg-white/10 text-[#E5E2DD] border border-white/20'
                      }`}
                    >
                      {row.right}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-white/[0.10] flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-[#C4BEB7]">
                <span className="font-mono tabular-nums">
                  {copy.stepOfPrefix} {active.num} {copy.stepOfMiddle}
                </span>
                <a
                  href={contactAnchor}
                  onClick={(e) => {
                    e.preventDefault();
                    const lenis = getLenis();
                    const el = document.querySelector(contactAnchor);
                    if (lenis && el) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 0.9 });
                    else if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 text-[#E5D4C0] hover:text-white transition-colors duration-150"
                >
                  <span>{copy.footerCta}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Desktop scroll progress indicator */}
          <div className="hidden lg:flex items-center justify-between gap-4 mt-5 px-2">
            <span className="font-body text-xs text-[#5C5A58]">
              {copy.scrollHint}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {modules.map((m, idx) => (
                <span
                  key={m.id}
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                    idx === activeIdx ? 'w-8 bg-[#1A1817]' : 'w-2.5 bg-[#1A1817]/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StickyShowcaseSection;
