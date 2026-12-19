import React, { useState } from 'react';
import { Shield, KeyRound, HardDrive, FileCheck, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';

interface SecuritySectionProps {
  copy: SiteDictionary['security'];
}

const PILLAR_ICONS = [KeyRound, HardDrive, FileCheck];

export const SecuritySection: React.FC<SecuritySectionProps> = ({ copy }) => {
  const [mode, setMode] = useState<'xpnd' | 'public'>('xpnd');
  const active = mode === 'xpnd' ? copy.xpndMode : copy.publicMode;

  return (
    <section id={copy.sectionId} className="w-full py-24 md:py-28 px-4 sm:px-6 bg-[#F3EFEA]">
      <div className="mx-auto max-w-6xl">
        <div className="xpnd-window rounded-[32px] text-[#F9F8F6] p-6 sm:p-12 md:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.07] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#E5D4C0] uppercase tracking-wider mb-5">
                <Shield size={14} className="text-[#E5D4C0]" />
                <span>{copy.badge}</span>
              </div>

              <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-tight text-white mb-4">
                {copy.headingLead}{' '}
                <span className="text-[#E5D4C0] font-serif italic font-medium">
                  {copy.headingAccent}
                </span>
              </h2>

              <p className="font-body text-sm sm:text-base text-[#D6D1CA] leading-relaxed mb-7 max-w-[54ch]">
                {copy.subtitle}
              </p>

              {/* Architecture Switch */}
              <div
                role="tablist"
                aria-label={copy.tablistAria}
                className="inline-flex flex-wrap rounded-2xl sm:rounded-full bg-white/[0.07] p-1 border border-white/[0.12]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'xpnd'}
                  onClick={() => setMode('xpnd')}
                  className={`editorial-press rounded-full px-4 py-2 font-sans text-xs font-semibold transition-[background-color,color] duration-200 min-h-[36px] ${
                    mode === 'xpnd'
                      ? 'bg-[#F9F8F6] text-[#1A1817] shadow-subtle'
                      : 'text-[#D6D1CA] hover:text-white'
                  }`}
                >
                  {copy.xpndTabLabel}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'public'}
                  onClick={() => setMode('public')}
                  className={`editorial-press rounded-full px-4 py-2 font-sans text-xs font-semibold transition-[background-color,color] duration-200 min-h-[36px] ${
                    mode === 'public'
                      ? 'bg-[#D4C0AC] text-[#1A1817] shadow-subtle'
                      : 'text-[#D6D1CA] hover:text-white'
                  }`}
                >
                  {copy.publicTabLabel}
                </button>
              </div>
            </div>

            {/* Right Flattened Audit Surface (No nested bordered sub-cards) */}
            <div className="lg:col-span-6 lg:border-l lg:border-white/[0.10] lg:pl-10">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.10]">
                <h3 className="font-sans text-lg font-bold text-white">
                  {active.label}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                    mode === 'xpnd'
                      ? 'bg-[#3F6A58]/35 text-[#A7EBC9] border border-[#7CC9A8]/35'
                      : 'bg-[#D4C0AC]/20 text-[#E5D4C0] border border-[#D4C0AC]/35'
                  }`}
                >
                  {mode === 'xpnd' ? <CheckCircle2 size={13} /> : <ShieldAlert size={13} />}
                  <span>{active.badge}</span>
                </span>
              </div>

              <p className="font-body text-sm text-[#D6D1CA] leading-relaxed mb-5">
                {active.summary}
              </p>

              <div className="divide-y divide-white/[0.10] border-t border-white/[0.10]">
                {active.rows.map((row) => (
                  <div key={row.area} className="py-3.5">
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span className="font-sans text-sm font-semibold text-white">
                        {row.area}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold whitespace-nowrap ${
                          mode === 'xpnd' ? 'text-[#A7EBC9]' : 'text-[#E5D4C0]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                    <p className="font-body text-sm text-[#C4BEB7] leading-snug">{row.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Compact Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/[0.12]">
            {copy.pillars.map((p, idx) => {
              const Icon = PILLAR_ICONS[idx] || FileCheck;
              return (
                <div key={p.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E5D4C0]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm sm:text-base font-bold text-white mb-1">
                      {p.title}
                    </h3>
                    <p className="font-body text-sm text-[#C4BEB7] leading-relaxed">
                      {p.desc}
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
