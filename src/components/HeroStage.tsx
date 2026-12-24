import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown, Compass, Cpu, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Locale } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';
import { TactileIcon } from './TactileIcon';

gsap.registerPlugin(ScrollTrigger);

interface HeroStageProps {
  locale: Locale;
  copy: SiteDictionary['hero'];
  systemAnchor: string;
  contactAnchor: string;
}

const LENS_ICONS = [Compass, Cpu, Check];
const LENS_TONES = ['oak', 'ceramic', 'moss'] as const;

export const HeroStage: React.FC<HeroStageProps> = ({
  copy,
  systemAnchor,
  contactAnchor,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageFrameRef = useRef<HTMLDivElement | null>(null);
  const heroArtRef = useRef<HTMLImageElement | null>(null);
  const lensesWrapRef = useRef<HTMLDivElement | null>(null);
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);

  const manifestoWords = copy.manifesto.split(' ');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. One-shot calm entrance for hero typography + frame
      gsap.fromTo(
        '.hero-enter-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          stagger: { amount: 0.24, ease: 'power2.out' },
        }
      );

      // 2. Physical Apple scroll-scrubbed expansion on the Architectural Stage
      if (stageFrameRef.current) {
        gsap.fromTo(
          stageFrameRef.current,
          { scale: 0.955, y: 20 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: stageFrameRef.current,
              start: 'top 88%',
              end: 'top 28%',
              scrub: 0.45,
            },
          }
        );
      }

      if (heroArtRef.current) {
        gsap.fromTo(
          heroArtRef.current,
          { scale: 1.05 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stageFrameRef.current,
              start: 'top 90%',
              end: 'bottom 25%',
              scrub: 0.5,
            },
          }
        );
      }

      if (lensesWrapRef.current) {
        gsap.fromTo(
          lensesWrapRef.current.children,
          { y: 22, opacity: 0.82 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: stageFrameRef.current,
              start: 'top 80%',
              end: 'top 30%',
              scrub: 0.4,
            },
          }
        );
      }

      // 3. Apple Scroll-Illuminated Manifesto Bridge (Word-by-word contrast reveal)
      if (manifestoRef.current) {
        const wordEls = manifestoRef.current.querySelectorAll('.manifesto-word');
        if (wordEls.length > 0) {
          gsap.fromTo(
            wordEls,
            { opacity: 0.24 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: manifestoRef.current,
                start: 'top 82%',
                end: 'bottom 48%',
                scrub: 0.35,
              },
            }
          );
        }
      }
    }, section);

    return () => ctx.revert();
  }, [copy.manifesto]);

  const scrollTo = (selector: string) => {
    const lenis = getLenis();
    const el = document.querySelector(selector);
    if (lenis && el) {
      lenis.scrollTo(el as HTMLElement, { offset: -84, duration: 1.0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full pt-24 sm:pt-28 pb-20 sm:pb-28 px-4 sm:px-6 bg-[#F9F8F6] overflow-hidden"
    >
      {/* Warm Architectural Daylight Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] -z-10"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 18%, rgba(212, 192, 172, 0.26) 0%, rgba(249, 248, 246, 0) 72%)',
        }}
      />

      <div className="mx-auto max-w-6xl">
        {/* Centered LoveFrom × Apple Editorial Headline Block */}
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
          <div className="hero-enter-item inline-flex items-center gap-2 rounded-full apple-btn-secondary px-4 py-1.5 mb-5">
            <span className="h-2 w-2 rounded-full bg-[#3F6A58]" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold tracking-tight text-[#4A3A33]">
              {copy.eyebrowTag}
            </span>
          </div>

          <h1 className="hero-enter-item font-sans text-[32px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.05] tracking-[-0.036em] text-[#1A1817] mb-4">
            <span>{copy.headingPrimary}</span>{' '}
            <span className="text-[#7A726B]">{copy.headingMuted}</span>
          </h1>

          <p className="hero-enter-item font-body text-base sm:text-[17px] text-[#5C5A58] leading-relaxed max-w-[50ch] mb-6">
            {copy.subtitle}
          </p>

          <div className="hero-enter-item flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-9 sm:mb-10">
            <a
              href={contactAnchor}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(contactAnchor);
              }}
              className="apple-btn-primary group inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full px-7 font-sans text-sm font-semibold whitespace-nowrap"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
              />
            </a>

            <a
              href={systemAnchor}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(systemAnchor);
              }}
              className="apple-btn-secondary inline-flex h-[50px] items-center justify-center gap-2 rounded-full px-6 font-sans text-sm font-semibold whitespace-nowrap"
            >
              <span>{copy.secondaryCta}</span>
              <ArrowDown size={14} className="text-[#5E4B43] shrink-0" />
            </a>
          </div>
        </div>

        {/* 1. Pure Unobstructed XPND 3D Hero Frame (Concentric 32px outer -> 22px inner) */}
        <div
          ref={stageFrameRef}
          className="hero-enter-item mx-auto max-w-5xl rounded-[32px] mineral-card p-2.5 sm:p-3.5"
        >
          <div className="relative rounded-[22px] overflow-hidden bg-[#D9CCB9] optical-img-frame">
            <div className="relative aspect-[16/8.8] sm:aspect-[16/8.2] w-full overflow-hidden">
              <img
                ref={heroArtRef}
                src="/assets/luce/xpnd-light-hero.jpg"
                alt="XPND"
                width={1600}
                height={900}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center select-none pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Three Standalone Tactile Informative Cards Directly Below (Zero overlap, zero truncation) */}
        <div
          ref={lensesWrapRef}
          className="hero-enter-item mx-auto max-w-5xl mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {copy.lenses.map((lens, idx) => {
            const Icon = LENS_ICONS[idx] || Compass;
            const tone = LENS_TONES[idx] || 'ceramic';
            return (
              <div
                key={lens.ratio}
                className="mineral-card mineral-card-interactive rounded-[24px] p-5 sm:p-6 flex items-start gap-4 text-left"
              >
                <TactileIcon icon={Icon} tone={tone} size="md" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-sans text-xl font-extrabold tracking-tight text-[#1A1817] tabular-nums">
                      {lens.ratio}
                    </span>
                    <span className="font-sans text-sm sm:text-[15px] font-bold text-[#1A1817] leading-snug">
                      {lens.title}
                    </span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-[#5C5A58] leading-relaxed mt-1">
                    {lens.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Act 2: Apple Scroll-Illuminated Editorial Manifesto */}
        <div className="mx-auto max-w-4xl pt-24 sm:pt-36 pb-4 text-center">
          <p
            ref={manifestoRef}
            className="font-sans text-[23px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.2] tracking-[-0.028em] text-[#1A1817]"
          >
            {manifestoWords.map((word, index) => (
              <React.Fragment key={`${word}-${index}`}>
                <span className="manifesto-word inline-block transition-opacity duration-75">
                  {word}
                </span>
                {index < manifestoWords.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {copy.manifestoPills.map((pill) => (
              <span
                key={pill}
                style={{
                  boxShadow:
                    '0 0 0 1px rgba(26, 24, 23, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 2px 6px rgba(26, 24, 23, 0.04)',
                }}
                className="inline-flex items-center rounded-full bg-white px-4 py-1.5 font-sans text-xs font-semibold text-[#4A3A33]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroStage;
