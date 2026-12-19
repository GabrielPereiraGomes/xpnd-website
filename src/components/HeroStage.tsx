import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Users,
  CheckCircle2,
  Lock,
  FileText,
  MessageSquare,
  Layers,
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
      className="relative w-full pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 px-4 sm:px-6 overflow-hidden bg-[#F9F8F6]"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-w-0">
          {/* Left Column: Kinetic Mark + Headline + CTAs */}
          <div className="lg:col-span-6 min-w-0 flex flex-col items-start text-left">
            {/* Compact XPND.Company Kinetic Lockup (Wraps cleanly on narrow 360-390px viewports) */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl sm:rounded-full border border-[#1A1817]/[0.12] bg-[#F3EFEA] p-1 sm:pr-3.5 sm:pl-1.5 sm:py-1 mb-6 max-w-full">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1A1817] px-2.5 py-1 shrink-0">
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
                <span aria-hidden="true" className="relative h-4 w-[82px] sm:w-[88px] overflow-hidden font-sans text-xs font-bold text-[#F9F8F6]">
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

              <span className="font-sans text-xs font-semibold text-[#5E4B43] px-2 sm:px-0">
                {copy.audienceTag}
              </span>
            </div>

            <h1 className="font-sans text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#1A1817] mb-5">
              {copy.headlineLead}{' '}
              <span className="text-[#5E4B43] font-serif italic font-medium tracking-[-0.02em]">
                {copy.headlineAccent}
              </span>
            </h1>

            <p className="font-body text-base sm:text-[17px] text-[#1A1817]/80 leading-relaxed mb-8 max-w-[56ch]">
              {copy.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 mb-5">
              <a
                href={contactAnchor}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(contactAnchor);
                }}
                className="editorial-btn-pill group inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] shadow-subtle hover:bg-[#5E4B43] whitespace-nowrap"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </a>
              <a
                href={systemAnchor}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(systemAnchor);
                }}
                className="editorial-btn-pill inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-[#1A1817]/[0.16] bg-white px-5 font-sans text-sm font-semibold text-[#1A1817] hover:bg-[#F3EFEA] whitespace-nowrap"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowDown size={15} className="shrink-0" />
              </a>
            </div>

            {/* Proof Line */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#5C5A58]">
              <div className="flex items-center gap-2">
                <Users size={15} className="text-[#5E4B43]" />
                <span>{copy.proofs[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#3F6A58]" />
                <span>{copy.proofs[1]}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Flattened Live Workspace Window (Zero Nested Card-in-Card) */}
          <div className="lg:col-span-6 min-w-0">
            <div className="xpnd-window relative rounded-[28px] p-6 sm:p-7 text-[#F9F8F6] overflow-hidden">
              {/* Top Chrome + Segmented Switch */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.10]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7CC9A8]" aria-hidden="true" />
                  <span className="font-sans text-xs font-semibold tracking-wider uppercase text-[#E5D4C0]">
                    {copy.workspaceTitle}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label={copy.tabsAriaLabel}
                  className="inline-flex items-center rounded-full bg-white/[0.07] p-1 border border-white/[0.10]"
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
                        className={`editorial-press rounded-full px-3 py-1.5 font-sans text-xs font-semibold transition-[background-color,color] duration-200 min-h-[30px] ${
                          isActive
                            ? 'bg-[#F9F8F6] text-[#1A1817] shadow-subtle'
                            : 'text-[#C4BEB7] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Module Header & Metric (Flat split with hairline, not nested box) */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-white/[0.10]">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#E5D4C0] mb-2">
                    {activeDemo.key === 'triage' && <MessageSquare size={14} />}
                    {activeDemo.key === 'proposals' && <FileText size={14} />}
                    {activeDemo.key === 'vault' && <Lock size={14} />}
                    <span>{activeDemo.status}</span>
                  </div>
                  <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {activeDemo.title}
                  </h2>
                  <p className="font-body text-sm text-[#D6D1CA] mt-2 max-w-sm leading-relaxed">
                    {activeDemo.summary}
                  </p>
                </div>

                <div className="shrink-0 sm:text-right border-t sm:border-t-0 sm:border-l border-white/[0.12] pt-3 sm:pt-0 sm:pl-5">
                  <div className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-[#E5D4C0] tabular-nums">
                    {activeDemo.metricValue}
                  </div>
                  <div className="font-mono text-xs text-[#C4BEB7] whitespace-nowrap mt-0.5">
                    {activeDemo.metricLabel}
                  </div>
                </div>
              </div>

              {/* Clean Hairline Activity Rows (Zero Nested Cards) */}
              <div className="divide-y divide-white/[0.08]">
                {activeDemo.items.map((item) => (
                  <div
                    key={item.tag}
                    className="flex items-center justify-between gap-3 py-4"
                  >
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <span className="shrink-0 rounded-md bg-white/[0.09] px-2.5 py-1 font-mono text-xs font-semibold text-[#E5D4C0]">
                        {item.tag}
                      </span>
                      <span className="font-body text-sm text-[#F9F8F6]/90 leading-snug">
                        {item.text}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-[#3F6A58]/35 border border-[#7CC9A8]/35 px-3 py-1 font-sans text-xs font-semibold text-[#A7EBC9]">
                      <CheckCircle2 size={12} />
                      {item.state}
                    </span>
                  </div>
                ))}
              </div>

              {/* Window Footer Bar with Play/Pause Accessibility Control */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.10] font-body text-xs text-[#C4BEB7]">
                <span className="inline-flex items-center gap-2">
                  <Layers size={14} className="text-[#E5D4C0]" />
                  <span>{copy.noCodeNote}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? copy.resumeActionLabel : copy.pauseActionLabel}
                  className="editorial-press inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-2.5 py-1 text-xs font-semibold text-[#F9F8F6] hover:bg-white/[0.12] min-h-[28px]"
                >
                  {userPaused ? <Play size={11} /> : <Pause size={11} />}
                  <span>{userPaused ? copy.pausedModeLabel : copy.liveModeLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroStage;
