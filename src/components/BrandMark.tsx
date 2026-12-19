import React from 'react';

export const BrazilFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <clipPath id="xpnd-br-circle">
      <circle cx="12" cy="12" r="11" />
    </clipPath>
    <g clipPath="url(#xpnd-br-circle)">
      <rect width="24" height="24" fill="#009C3B" />
      <polygon points="12,3.5 21,12 12,20.5 3,12" fill="#FFDF00" />
      <circle cx="12" cy="12" r="4.3" fill="#002776" />
      <path
        d="M8.3 11.2c2.2-.8 5.2-.5 7.4.9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </g>
    <circle cx="12" cy="12" r="11" fill="none" stroke="rgba(26,24,23,0.18)" strokeWidth="0.8" />
  </svg>
);

export const GlobalEnIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="12" cy="12" rx="4.5" ry="10.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export type HeaderLogoVariant = 'flat-carbon' | 'fluffy-capsule' | 'fluffy-bare';

interface HeaderLogoProps {
  variant?: HeaderLogoVariant;
}

export const HeaderLogoMark: React.FC<HeaderLogoProps> = ({ variant = 'fluffy-bare' }) => {
  if (variant === 'fluffy-capsule') {
    return (
      <span className="inline-flex items-center rounded-full bg-[#1A1817] px-3 py-1.5 shadow-subtle">
        <picture className="inline-flex items-center select-none pointer-events-none">
          <source srcSet="/assets/xpnd_logo_fluffy_pale_oak_v2_static.webp" type="image/webp" />
          <img
            src="/assets/xpnd_logo_fluffy_pale_oak_v2_static.png"
            alt="XPND"
            width={374}
            height={134}
            className="h-5 sm:h-6 w-auto object-contain select-none"
            loading="eager"
            decoding="sync"
          />
        </picture>
      </span>
    );
  }

  if (variant === 'fluffy-bare') {
    return (
      <picture className="inline-flex items-center select-none pointer-events-none">
        <source srcSet="/assets/xpnd_logo_fluffy_pale_oak_v2_static.webp" type="image/webp" />
        <img
          src="/assets/xpnd_logo_fluffy_pale_oak_v2_static.png"
          alt="XPND"
          width={374}
          height={134}
          className="h-8 sm:h-9 w-auto object-contain select-none"
          loading="eager"
          decoding="sync"
        />
      </picture>
    );
  }

  // Default Brand Book v2.0 (< 120px): crisp pure vector flat Carbon Ink SVG
  return (
    <img
      src="/assets/xpnd_flat_carbon.svg"
      alt="XPND"
      width={3112}
      height={1360}
      className="h-7 sm:h-8 w-auto object-contain select-none pointer-events-none"
      loading="eager"
      decoding="sync"
    />
  );
};
