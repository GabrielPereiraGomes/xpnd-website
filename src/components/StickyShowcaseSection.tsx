import React, { useState, useEffect, useRef } from 'react';
import { Gauge, Layers, Boxes } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { TactileIcon, TactileIconTone } from './TactileIcon';

interface StickyShowcaseSectionProps {
  copy: SiteDictionary['showcase'];
}

const CHAPTER_ICONS = [Gauge, Layers, Boxes];
const CHAPTER_TONES: TactileIconTone[] = ['oak', 'ceramic', 'moss'];

export const StickyShowcaseSection: React.FC<StickyShowcaseSectionProps> = ({ copy }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chapters = copy.chapters;

  useEffect(() => {
    const els = chapterRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const idxAttr = visible[0].target.getAttribute('data-chapter-idx');
          if (idxAttr !== null) {
            setActiveIdx(Number(idxAttr));
          }
        }
      },
      {
        rootMargin: '-28% 0px -34% 0px',
        threshold: [0.15, 0.4, 0.65],
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters.length]);

  const activeChapter = chapters[activeIdx] || chapters[0];

  return (
    <section
      id={copy.sectionId}
      className="w-full bg-[#F3EFEA] py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading — Pure Apple Bicolor Display */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <h2 className="font-sans text-[28px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.07] tracking-[-0.032em] text-[#1A1817]">
            <span>{copy.headingPrimary}</span>{' '}
            <span className="text-[#7A726B]">{copy.headingMuted}</span>
          </h2>
        </div>

        {/* DESKTOP (>= 1024px): True Interleaved Scrollytelling — Scrolling Chapters Left + Sticky Morphing Luce Stage Right */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Scrolling Narrative Column */}
          <div className="lg:col-span-5 space-y-24 py-8">
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIdx;
              const Icon = CHAPTER_ICONS[idx] || Gauge;
              const tone = CHAPTER_TONES[idx] || 'ceramic';

              return (
                <div
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  onClick={() => {
                    chapterRefs.current[idx]?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'center',
                    });
                  }}
                  className={`min-h-[46vh] flex flex-col justify-center cursor-pointer rounded-[28px] p-8 transition-[opacity,transform,box-shadow,background-color] duration-300 ease-apple ${
                    isActive
                      ? 'mineral-card opacity-100'
                      : 'bg-transparent opacity-40 hover:opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <TactileIcon icon={Icon} tone={tone} size="md" />
                    <span className="font-mono text-xs font-semibold text-[#7A726B] tabular-nums">
                      {chapter.index} / 0{chapters.length}
                    </span>
                  </div>

                  <h3 className="font-sans text-2xl xl:text-[28px] font-extrabold tracking-[-0.025em] text-[#1A1817] leading-snug mb-3.5">
                    {chapter.title}
                  </h3>

                  <p className="font-body text-base text-[#5C5A58] leading-relaxed mb-7">
                    {chapter.body}
                  </p>

                  <div className="pt-5 border-t border-[#1A1817]/[0.07] flex items-baseline gap-3">
                    <span className="font-sans text-2xl font-extrabold tracking-tight text-[#1A1817] tabular-nums">
                      {chapter.statValue}
                    </span>
                    <span className="font-body text-xs font-medium text-[#5E4B43]">
                      {chapter.statLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Pinned Tactile Visual Stage */}
          <div className="lg:col-span-7 sticky top-28">
            <div className="rounded-[32px] mineral-card p-3.5">
              <div className="relative aspect-[16/10.5] w-full rounded-[22px] overflow-hidden bg-[#E9E3DA] optical-img-frame">
                {chapters.map((chapter, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <img
                      key={chapter.id}
                      src={chapter.imageSrc}
                      alt={chapter.imageAlt}
                      width={1400}
                      height={788}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      style={{
                        transition:
                          'opacity 520ms cubic-bezier(0.16, 1, 0.3, 1), transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
                        opacity: isCurrent ? 1 : 0,
                        transform: isCurrent ? 'scale(1)' : 'scale(1.045)',
                      }}
                      className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
                    />
                  );
                })}

                {/* Top-Left Floating Corning Glass Lens */}
                <div className="absolute top-4 left-4 mineral-glass-lens rounded-[16px] px-4 py-2.5 max-w-[260px]">
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7A726B]">
                    {activeChapter.lensTopLabel}
                  </span>
                  <span className="block font-sans text-xs sm:text-sm font-bold text-[#1A1817] mt-0.5">
                    {activeChapter.lensTopValue}
                  </span>
                </div>

                {/* Bottom-Right Floating Corning Glass Lens */}
                <div className="absolute bottom-4 right-4 mineral-glass-lens rounded-[16px] px-4 py-2.5 max-w-[280px]">
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3F6A58]">
                    {activeChapter.lensBottomLabel}
                  </span>
                  <span className="block font-sans text-xs sm:text-sm font-bold text-[#1A1817] mt-0.5">
                    {activeChapter.lensBottomValue}
                  </span>
                </div>
              </div>

              {/* Subtle Tactile Chapter Dots */}
              <div className="flex items-center justify-between px-3 pt-3.5 pb-1">
                <span className="font-sans text-xs font-semibold text-[#5C5A58]">
                  {activeChapter.title}
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {chapters.map((c, idx) => (
                    <span
                      key={c.id}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                        idx === activeIdx ? 'w-7 bg-[#1A1817]' : 'w-2 bg-[#1A1817]/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< 1024px): Dedicated Interleaved Visual-First Story Cards */}
        <div className="grid grid-cols-1 gap-7 lg:hidden">
          {chapters.map((chapter, idx) => {
            const Icon = CHAPTER_ICONS[idx] || Gauge;
            const tone = CHAPTER_TONES[idx] || 'ceramic';
            return (
              <article key={chapter.id} className="rounded-[28px] mineral-card p-3">
                <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-[#E9E3DA] optical-img-frame mb-5">
                  <img
                    src={chapter.imageSrc}
                    alt={chapter.imageAlt}
                    width={1400}
                    height={788}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center select-none"
                  />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 mineral-glass-lens rounded-[14px] px-3.5 py-2 flex items-center justify-between gap-2">
                    <span className="font-sans text-xs font-bold text-[#1A1817] truncate">
                      {chapter.lensBottomValue}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#3F6A58] shrink-0">
                      {chapter.index} / 0{chapters.length}
                    </span>
                  </div>
                </div>

                <div className="px-3 pb-3">
                  <div className="flex items-center gap-3 mb-3">
                    <TactileIcon icon={Icon} tone={tone} size="sm" />
                    <div className="flex items-baseline gap-2">
                      <span className="font-sans text-lg font-extrabold text-[#1A1817] tabular-nums">
                        {chapter.statValue}
                      </span>
                      <span className="font-body text-xs text-[#5E4B43] font-medium">
                        {chapter.statLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-sans text-xl font-extrabold tracking-tight text-[#1A1817] leading-snug mb-2">
                    {chapter.title}
                  </h3>
                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                    {chapter.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StickyShowcaseSection;
