import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteDictionary } from '../i18n/types';

gsap.registerPlugin(ScrollTrigger);

interface FaqSectionProps {
  copy: SiteDictionary['faq'];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ copy }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = sectionRef.current?.querySelectorAll('.line-inner');
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { yPercent: 100, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power4.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id={copy.sectionId} ref={sectionRef} className="w-full py-20 md:py-28 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-14">
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight">
            <span className="line-mask block">
              <span className="line-inner block">{copy.headingLead}{' '}</span>
            </span>
            <span className="line-mask block mt-1">
              <span className="line-inner block text-[#5E4B43] font-serif italic font-medium">
                {copy.headingAccent}
              </span>
            </span>
          </h2>
        </div>

        <div className="divide-y divide-[#1A1817]/[0.10]">
          {copy.items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const triggerId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.q} className="py-6 sm:py-7">
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => toggle(idx)}
                  className="editorial-press flex w-full items-center justify-between gap-6 text-left group min-h-[44px]"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="font-sans text-base sm:text-lg font-bold text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-150">
                    {faq.q}
                  </span>
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 ease-apple ${
                      isOpen
                        ? 'rotate-180 bg-[#1A1817] text-[#F9F8F6]'
                        : 'bg-[#F3EFEA] text-[#1A1817]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="mt-3.5 pr-12 font-body text-sm sm:text-base leading-relaxed text-[#1A1817]/80"
                  >
                    <p className="max-w-[58ch]">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
