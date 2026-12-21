import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowDown,
  Pause,
  Play,
} from 'lucide-react';
import gsap from 'gsap';
import { Locale, siteConfig } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';

interface HeroStageProps {
  locale: Locale;
  copy: SiteDictionary['hero'];
  systemAnchor: string;
  contactAnchor: string;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  locale,
  copy,
  systemAnchor,
  contactAnchor,
}) => {
  const words = siteConfig.heroAnimation.wordsByLocale[locale];
  const { initialDelay, durationPerWord, pauseBetweenWords } = siteConfig.heroAnimation;

  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // One-shot kinetic word rotation ending permanently on XPND.Company
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      words.forEach((_, idx) => {
        const el = wordRefs.current[idx];
        if (el) {
          gsap.set(el, {
            yPercent: idx === words.length - 1 ? 0 : 100,
            autoAlpha: idx === words.length - 1 ? 1 : 0,
          });
        }
      });
      return;
    }

    words.forEach((_, idx) => {
      const el = wordRefs.current[idx];
      if (el) {
        gsap.set(el, {
          yPercent: idx === 0 ? 0 : -100,
          autoAlpha: idx === 0 ? 1 : 0,
        });
      }
    });

    const tl = gsap.timeline({ delay: initialDelay });

    for (let i = 0; i < words.length - 1; i++) {
      const currentEl = wordRefs.current[i];
      const nextEl = wordRefs.current[i + 1];
      const stepLabel = `hero-word-${i}`;

      tl.to({}, { duration: pauseBetweenWords });
      tl.to(currentEl, { yPercent: 100, autoAlpha: 0, duration: durationPerWord, ease: 'power3.out' }, stepLabel);
      tl.to(nextEl, { yPercent: 0, autoAlpha: 1, duration: durationPerWord, ease: 'power3.out' }, stepLabel);
    }

    return () => {
      tl.kill();
    };
  }, [words, initialDelay, durationPerWord, pauseBetweenWords]);

  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || userPaused || !isHeroInView) return;

    const timer = window.setInterval(() => {
      setActiveTabIdx((prev) => (prev + 1) % copy.tabs.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [userPaused, isHeroInView, copy.tabs.length]);

  const scrollTo = (selector: string) => {
    const lenis = getLenis();
    const el = document.querySelector(selector);
    if (lenis && el) {
      lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeDemo = copy.tabs[activeTabIdx] || copy.tabs[0];

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      className="relative w-full pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16 lg:min-h-[88svh] lg:flex lg:items-center px-4 sm:px-6 overflow-hidden bg-[#F9F8F6]"
    >
      {/* Subtle Mineral Radial Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 72% 38%, rgba(212, 192, 172, 0.24) 0%, rgba(249, 248, 246, 0) 70%), radial-gradient(ellipse 55% 50% at 15% 85%, rgba(229, 212, 192, 0.18) 0%, rgba(249, 248, 246, 0) 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-w-0">
          {/* Left Column: Kinetic Lockup + Headline + Single Action Row */}
          <div className="lg:col-span-6 min-w-0 flex flex-col items-start text-left">
            {/* Clean Kinetic Mark + Plain Context Metadata (Zero nested wrapper pill) */}
            <div className="inline-flex flex-wrap items-center gap-3 mb-4 sm:mb-5 max-w-full">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1A1817] px-3 py-1.5 shrink-0">
                <picture className="inline-flex items-center select-none pointer-events-none">
                  <source srcSet="/assets/xpnd_logo_fluffy_pale_oak_v2_static.webp" type="image/webp" />
                  <img
                    src="/assets/xpnd_logo_fluffy_pale_oak_v2_static.png"
                    alt="XPND"
                    width={108}
                    height={39}
                    className="h-4 w-auto object-contain"
                    loading="eager"
                    decoding="sync"
                  />
                </picture>
                <span className="h-1 w-1 rounded-full bg-[#D4C0AC]" aria-hidden="true" />
                <span className="sr-only">Company</span>
                <span aria-hidden="true" className="relative h-4 w-[78px] sm:w-[86px] overflow-hidden font-sans text-xs font-bold text-[#F9F8F6]">
                  {words.map((word, index) => (
                    <span
                      key={word}
                      ref={(el) => {
                        wordRefs.current[index] = el;
                      }}
                      className="absolute inset-0 flex items-center whitespace-nowrap"
                      style={{ opacity: index === 0 ? 1 : 0, visibility: index === 0 ? 'visible' : 'hidden' }}
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>

              <span className="font-mono text-xs font-medium text-[#5E4B43] tracking-tight">
                {copy.audienceTag}
              </span>
            </div>

            <h1 className="font-sans text-[31px] leading-[1.07] sm:text-[46px] lg:text-[52px] font-extrabold tracking-[-0.035em] text-[#1A1817] mb-4">
              {copy.headlineLead}{' '}
              <span className="text-[#5E4B43] font-serif italic font-normal tracking-[-0.015em]">
                {copy.headlineAccent}
              </span>
            </h1>

            <p className="font-body text-[15px] sm:text-[17px] text-[#1A1817]/80 leading-relaxed mb-6 max-w-[44ch]">
              {copy.subtitle}
            </p>

            {/* Restrained Action Hierarchy: 1 Pill Primary + 1 Editorial Link */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-6 mb-4">
              <a
                href={contactAnchor}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(contactAnchor);
                }}
                className="editorial-btn-pill group inline-flex h-[46px] sm:h-[50px] items-center justify-center gap-2 rounded-full bg-[#1A1817] px-5 sm:px-6 font-sans text-sm font-semibold text-[#F9F8F6] shadow-subtle hover:bg-[#5E4B43] whitespace-nowrap"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </a>
              <a
                href={systemAnchor}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(systemAnchor);
                }}
                className="editorial-link inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#1A1817] py-2 whitespace-nowrap"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowDown size={14} className="shrink-0 text-[#5E4B43]" />
              </a>
            </div>

            <p className="font-mono text-xs text-[#5C5A58]">
              {copy.proofLine}
            </p>
          </div>

          {/* Right Column: Clean Visual Focal Artifact (20/70/10 Interactive Canvas) */}
          <div className="lg:col-span-6 min-w-0">
            <div className="xpnd-window relative rounded-[24px] p-5 sm:p-7 text-[#F9F8F6] overflow-hidden">
              {/* Top Chrome + Segmented Switch */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-white/[0.10]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#7CC9A8]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#D6D1CA]">
                    {copy.workspaceTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-label={userPaused ? copy.resumeActionLabel : copy.pauseActionLabel}
                    title={userPaused ? copy.pausedModeLabel : copy.liveModeLabel}
                    className="editorial-press inline-flex h-6 w-6 items-center justify-center rounded-full text-[#C4BEB7] hover:text-white hover:bg-white/[0.08] transition-colors"
                  >
                    {userPaused ? <Play size={11} /> : <Pause size={11} />}
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label={copy.tabsAriaLabel}
                  className="inline-flex items-center rounded-full bg-white/[0.06] p-0.5 border border-white/[0.10]"
                >
                  {copy.tabs.map((tab, idx) => {
                    const isActive = idx === activeTabIdx;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setUserPaused(true);
                          setActiveTabIdx(idx);
                        }}
                        className={`editorial-press rounded-full px-2.5 sm:px-3 py-1 font-sans text-xs font-semibold transition-[background-color,color] duration-200 min-h-[28px] ${
                          isActive
                            ? 'bg-[#F9F8F6] text-[#1A1817]'
                            : 'text-[#C4BEB7] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Module Header & Single Right Metric */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 pb-5">
                <div>
                  <span className="block font-mono text-xs uppercase tracking-wider text-[#E5D4C0] mb-1">
                    {activeDemo.status}
                  </span>
                  <h2 className="font-sans text-lg sm:text-2xl font-bold text-white tracking-tight leading-snug">
                    {activeDemo.title}
                  </h2>
                  <p className="font-body text-xs sm:text-sm text-[#C4BEB7] mt-1.5 sm:max-w-[38ch] leading-relaxed">
                    {activeDemo.summary}
                  </p>
                </div>

                <div className="shrink-0 flex sm:block items-baseline justify-between gap-2 sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-white/[0.08]">
                  <div className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#E5D4C0] tabular-nums whitespace-nowrap">
                    {activeDemo.metricValue}
                  </div>
                  <div className="font-mono text-xs text-[#C4BEB7] whitespace-nowrap mt-0.5">
                    {activeDemo.metricLabel}
                  </div>
                </div>
              </div>

              {/* Visual Ratio Bar (Immediate Focal Cue for 20 / 70 / 10 vs Progress for Tab 2 & 3) */}
              {activeDemo.key === 'ratio' ? (
                <div className="mb-5" aria-hidden="true">
                  <div className="grid grid-cols-[2fr_7fr_1fr] gap-1 h-2.5 rounded-full overflow-hidden mb-1.5">
                    <div className="bg-[#D4C0AC] rounded-l-full" />
                    <div className="bg-[#3F6A58]" />
                    <div className="bg-[#E5D4C0] rounded-r-full" />
                  </div>
                  <div className="grid grid-cols-[2fr_7fr_1fr] gap-1 font-mono text-xs text-[#C4BEB7]">
                    <span>20%</span>
                    <span>70%</span>
                    <span className="text-right">10%</span>
                  </div>
                </div>
              ) : (
                <div className="mb-5 h-2 rounded-full bg-white/[0.08] overflow-hidden" aria-hidden="true">
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ${
                      activeDemo.key === 'orchestrator' ? 'w-4/5 bg-[#D4C0AC]' : 'w-full bg-[#3F6A58]'
                    }`}
                  />
                </div>
              )}

              {/* Clean Hairline Rows (ZERO pill boxes around row tags or status) */}
              <div className="divide-y divide-white/[0.08] border-t border-white/[0.10]">
                {activeDemo.items.map((item) => (
                  <div
                    key={item.tag}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-3 min-w-0">
                      <span className="shrink-0 font-mono text-xs font-semibold text-[#E5D4C0] w-[76px] sm:w-20">
                        {item.tag}
                      </span>
                      <span className="font-body text-xs sm:text-sm text-[#F9F8F6]/90 leading-snug">
                        {item.text}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-[#A7EBC9] whitespace-nowrap">
                      {item.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroStage;
