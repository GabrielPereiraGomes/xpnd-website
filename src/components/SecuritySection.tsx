import React from 'react';
import { ShieldCheck, KeyRound, HardDrive } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { TactileIcon } from './TactileIcon';

interface SecuritySectionProps {
  copy: SiteDictionary['security'];
}

const PILLAR_ICONS = [ShieldCheck, KeyRound, HardDrive];

export const SecuritySection: React.FC<SecuritySectionProps> = ({ copy }) => {
  return (
    <section id={copy.sectionId} className="w-full py-20 sm:py-28 px-4 sm:px-6 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl">
        {/* The Single Anodized Carbon Hardware Stage (Apple Secure Enclave × LoveFrom Luce) */}
        <div className="anodized-stage rounded-[32px] p-7 sm:p-12 lg:p-14 text-[#F9F8F6] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 lg:mb-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 font-mono text-xs font-medium text-[#E5D4C0] mb-6 border border-white/[0.10]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7CC9A8]" aria-hidden="true" />
                <span>{copy.eyebrow}</span>
              </span>

              <h2 className="font-sans text-[28px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.07] tracking-[-0.032em] text-[#F9F8F6] mb-5">
                <span>{copy.headingPrimary}</span>{' '}
                <span className="text-[#9B9289]">{copy.headingMuted}</span>
              </h2>

              <p className="font-body text-sm sm:text-base text-[#C8C0B7] leading-relaxed max-w-[48ch]">
                {copy.subtitle}
              </p>
            </div>

            {/* Right Macro Hardware Vault Visual */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-[22px] overflow-hidden bg-[#121110] optical-img-frame-dark">
                <img
                  src="/assets/luce/luce-private-vault.jpg"
                  alt={copy.vaultImageAlt}
                  width={1400}
                  height={788}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center select-none"
                />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto anodized-glass-lens rounded-[14px] px-4 py-2.5 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#7CC9A8] shrink-0" aria-hidden="true" />
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-sans text-xs font-bold text-white">
                      {copy.vaultLensLabel}
                    </span>
                    <span className="font-mono text-xs text-[#E5D4C0]">
                      {copy.vaultLensStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Anodized Hardware Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {copy.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || ShieldCheck;
              return (
                <div
                  key={pillar.title}
                  className="anodized-tile-card rounded-[22px] p-6 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <TactileIcon icon={Icon} tone="anodized" size="md" />
                    <span className="font-sans text-lg font-extrabold tracking-tight text-[#E5D4C0] tabular-nums">
                      {pillar.stat}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans text-base sm:text-lg font-bold text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#C4BEB7] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
