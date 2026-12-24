import React from 'react';
import { Check, ArrowRight, UserCheck, Users, Layers } from 'lucide-react';
import { Locale } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';
import { TactileIcon, TactileIconTone } from './TactileIcon';

interface FormatsSectionProps {
  locale: Locale;
  copy: SiteDictionary['formats'];
  contactAnchor: string;
}

const TRACK_ICONS = [UserCheck, Users, Layers];
const TRACK_TONES: TactileIconTone[] = ['ceramic', 'moss', 'oak'];

export const FormatsSection: React.FC<FormatsSectionProps> = ({
  locale: _locale,
  copy,
  contactAnchor,
}) => {
  const scrollToContato = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = getLenis();
    const el = document.querySelector(contactAnchor);
    if (lenis && el) {
      lenis.scrollTo(el as HTMLElement, { offset: -84, duration: 1.0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={copy.sectionId} className="w-full py-24 sm:py-32 px-4 sm:px-6 bg-[#F3EFEA]">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading — Pure Apple Bicolor Display */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <h2 className="font-sans text-[28px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.07] tracking-[-0.032em] text-[#1A1817]">
            <span>{copy.headingPrimary}</span>{' '}
            <span className="text-[#7A726B]">{copy.headingMuted}</span>
          </h2>
        </div>

        {/* 3 Luminous Tactile Ceramic Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {copy.tracks.map((track, idx) => {
            const featured = Boolean(track.featured);
            const Icon = TRACK_ICONS[idx] || Layers;
            const tone = TRACK_TONES[idx] || 'ceramic';

            return (
              <div
                key={track.id}
                className={`mineral-card-interactive flex flex-col justify-between rounded-[28px] p-7 sm:p-8 min-w-0 ${
                  featured ? 'mineral-card-featured' : 'mineral-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <TactileIcon icon={Icon} tone={tone} size="md" />
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                        featured
                          ? 'bg-[#1A1817] text-[#F9F8F6]'
                          : 'bg-[#F3EFEA] text-[#5E4B43]'
                      }`}
                    >
                      {track.tag}
                    </span>
                  </div>

                  <h3 className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1817] mb-2.5">
                    {track.title}
                  </h3>

                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed mb-6">
                    {track.desc}
                  </p>

                  <ul className="space-y-2.5 pt-5 mb-8 border-t border-[#1A1817]/[0.07] font-body text-sm text-[#1A1817]/90">
                    {track.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3F6A58]/12 text-[#2D5243]">
                          <Check size={12} strokeWidth={2.4} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href={contactAnchor}
                    onClick={scrollToContato}
                    className={`flex h-[48px] w-full items-center justify-center gap-2 rounded-full font-sans font-semibold text-sm ${
                      featured ? 'apple-btn-primary' : 'apple-btn-secondary'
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
