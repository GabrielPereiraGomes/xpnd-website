import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';

interface FaqSectionProps {
  copy: SiteDictionary['faq'];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ copy }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id={copy.sectionId} className="w-full py-20 sm:py-28 px-4 sm:px-6 bg-[#F3EFEA]">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-14 text-center">
          <h2 className="font-sans text-[28px] sm:text-[40px] lg:text-[44px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1A1817]">
            <span>{copy.headingPrimary}</span>{' '}
            <span className="text-[#7A726B]">{copy.headingMuted}</span>
          </h2>
        </div>

        <div className="rounded-[28px] mineral-card px-6 sm:px-9 py-2 divide-y divide-[#1A1817]/[0.07]">
          {copy.items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const triggerId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.q} className="py-5 sm:py-6">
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
                    style={{
                      boxShadow: isOpen
                        ? '0 2px 6px rgba(26, 24, 23, 0.18)'
                        : '0 0 0 1px rgba(26, 24, 23, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                    }}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 ease-apple ${
                      isOpen
                        ? 'rotate-180 bg-[#1A1817] text-[#F9F8F6]'
                        : 'bg-[#F5F1EB] text-[#1A1817]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen ? 'true' : 'false'}
                  className="accordion-grid"
                >
                  <div className="accordion-inner">
                    <p className="pt-3 pr-10 font-body text-sm sm:text-base leading-relaxed text-[#5C5A58] max-w-[60ch]">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
