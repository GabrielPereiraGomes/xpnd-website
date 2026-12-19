import React from 'react';
import { PlayCircle, ClipboardCheck, Globe2, ArrowRight } from 'lucide-react';
import { Locale, getLocalizedPath } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';

interface AcademyTeaserSectionProps {
  locale: Locale;
  copy: SiteDictionary['academyTeaser'];
  contactAnchor: string;
  onNavigate: (path: string, hash?: string) => void;
}

const ICONS = [PlayCircle, ClipboardCheck, Globe2];

export const AcademyTeaserSection: React.FC<AcademyTeaserSectionProps> = ({
  locale,
  copy,
  contactAnchor,
  onNavigate,
}) => {
  const academyPath = getLocalizedPath(locale, 'academy');

  return (
    <section className="w-full py-20 md:py-24 px-4 sm:px-6 bg-[#F3EFEA] border-t border-b border-[#1A1817]/[0.07]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#1A1817]/[0.10] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5E4B43] mb-4">
              {copy.badge}
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight mb-3">
              {copy.headingLead}{' '}
              <span className="text-[#5E4B43] font-serif italic font-medium">
                {copy.headingAccent}
              </span>
            </h2>
            <p className="font-body text-sm sm:text-base text-[#5C5A58] leading-relaxed max-w-[58ch]">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <a
              href={academyPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(academyPath);
              }}
              className="editorial-btn-pill inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] shadow-subtle hover:bg-[#5E4B43] whitespace-nowrap"
            >
              <span>{copy.ctaPrimary}</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={contactAnchor}
              onClick={(e) => {
                e.preventDefault();
                const lenis = getLenis();
                const el = document.querySelector(contactAnchor);
                if (lenis && el) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 0.9 });
                else if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="editorial-link font-mono text-xs font-semibold text-[#5E4B43] hover:text-[#1A1817] py-1"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </div>

        {/* 3 Clean Open Columns with Hairline Separators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#1A1817]/[0.10]">
          {copy.highlights.map((item, idx) => {
            const Icon = ICONS[idx] || PlayCircle;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#5E4B43] border border-[#1A1817]/[0.08]">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-sans text-base font-bold text-[#1A1817] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
                    {item.desc}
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

export default AcademyTeaserSection;
