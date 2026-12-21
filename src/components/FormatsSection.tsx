import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Locale } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';

interface FormatsSectionProps {
  locale: Locale;
  copy: SiteDictionary['formats'];
  contactAnchor: string;
}

export const FormatsSection: React.FC<FormatsSectionProps> = ({ locale: _locale, copy, contactAnchor }) => {
  const scrollToContato = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = getLenis();
    const el = document.querySelector(contactAnchor);
    if (lenis && el) {
      lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={copy.sectionId} className="w-full py-20 md:py-24 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] leading-tight">
              {copy.headingLead}{' '}
              <span className="text-[#5E4B43] font-serif italic font-normal">
                {copy.headingAccent}
              </span>
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-[#5C5A58] max-w-sm leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* 3 Exclusive Formats (Pure typography + hairlines, zero pill/ring soup) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {copy.tracks.map((track) => {
            const dark = Boolean(track.featured);
            return (
              <div
                key={track.id}
                className={`editorial-card-hover flex flex-col justify-between rounded-[24px] p-7 sm:p-8 min-w-0 ${
                  dark
                    ? 'xpnd-window text-[#F9F8F6]'
                    : 'bg-[#F3EFEA] border border-[#1A1817]/[0.09] text-[#1A1817]'
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-2 pb-4 mb-6 border-b font-mono text-xs ${
                      dark ? 'border-white/[0.10] text-[#E5D4C0]' : 'border-[#1A1817]/[0.10] text-[#5E4B43]'
                    }`}
                  >
                    <span className="font-semibold tabular-nums">{track.num}</span>
                    <span className="uppercase tracking-wider">{track.tag}</span>
                  </div>

                  <h3
                    className={`font-sans text-xl sm:text-2xl font-extrabold tracking-tight mb-3 ${
                      dark ? 'text-white' : 'text-[#1A1817]'
                    }`}
                  >
                    {track.title}
                  </h3>

                  <p
                    className={`font-body text-sm leading-relaxed mb-6 ${
                      dark ? 'text-[#D6D1CA]' : 'text-[#1A1817]/80'
                    }`}
                  >
                    {track.desc}
                  </p>

                  <ul
                    className={`space-y-2.5 pt-5 mb-8 border-t font-body text-sm ${
                      dark
                        ? 'border-white/[0.10] text-[#F9F8F6]/90'
                        : 'border-[#1A1817]/[0.09] text-[#1A1817]/85'
                    }`}
                  >
                    {track.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          size={15}
                          className={`shrink-0 mt-1 ${dark ? 'text-[#E5D4C0]' : 'text-[#5E4B43]'}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href={contactAnchor}
                    onClick={scrollToContato}
                    className={`editorial-btn-pill flex h-[46px] w-full items-center justify-center gap-2 rounded-full font-sans font-semibold text-sm shadow-subtle ${
                      dark
                        ? 'bg-[#F9F8F6] text-[#1A1817] hover:bg-[#D4C0AC]'
                        : 'border border-[#1A1817]/[0.16] bg-white text-[#1A1817] hover:bg-[#1A1817] hover:text-[#F9F8F6]'
                    }`}
                  >
                    <span>{track.cta}</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FormatsSection;
