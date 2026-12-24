import React from 'react';
import { LucideIcon } from 'lucide-react';

export type TactileIconTone = 'ceramic' | 'oak' | 'anodized' | 'moss';
export type TactileIconSize = 'sm' | 'md' | 'lg';

interface TactileIconProps {
  icon: LucideIcon;
  tone?: TactileIconTone;
  size?: TactileIconSize;
  className?: string;
}

const SIZE_MAP: Record<TactileIconSize, { box: string; iconSize: number; stroke: number }> = {
  sm: { box: 'h-10 w-10 rounded-[13px]', iconSize: 18, stroke: 1.85 },
  md: { box: 'h-12 w-12 rounded-[16px]', iconSize: 21, stroke: 1.8 },
  lg: { box: 'h-14 w-14 rounded-[19px]', iconSize: 24, stroke: 1.75 },
};

const TONE_MAP: Record<TactileIconTone, { style: React.CSSProperties; iconColor: string }> = {
  ceramic: {
    style: {
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F2EDE6 100%)',
      boxShadow:
        '0 0 0 1px rgba(26, 24, 23, 0.065), inset 0 1px 0.5px rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(26, 24, 23, 0.045), 0 2px 4px rgba(26, 24, 23, 0.06), 0 10px 20px -6px rgba(26, 24, 23, 0.11)',
    },
    iconColor: 'text-[#1A1817]',
  },
  oak: {
    style: {
      background: 'linear-gradient(180deg, #F6EFE6 0%, #E4D3C0 100%)',
      boxShadow:
        '0 0 0 1px rgba(94, 75, 67, 0.14), inset 0 1px 0.5px rgba(255, 255, 255, 0.92), inset 0 -1px 1.5px rgba(94, 75, 67, 0.09), 0 2px 5px rgba(94, 75, 67, 0.08), 0 12px 22px -6px rgba(94, 75, 67, 0.16)',
    },
    iconColor: 'text-[#4A3A33]',
  },
  moss: {
    style: {
      background: 'linear-gradient(180deg, #F2F7F4 0%, #DCEAE3 100%)',
      boxShadow:
        '0 0 0 1px rgba(63, 106, 88, 0.16), inset 0 1px 0.5px rgba(255, 255, 255, 0.94), inset 0 -1px 1px rgba(63, 106, 88, 0.08), 0 2px 4px rgba(63, 106, 88, 0.07), 0 10px 20px -6px rgba(63, 106, 88, 0.14)',
    },
    iconColor: 'text-[#2D5243]',
  },
  anodized: {
    style: {
      background: 'linear-gradient(180deg, #2D2927 0%, #191716 100%)',
      boxShadow:
        '0 0 0 1px rgba(255, 255, 255, 0.11), inset 0 1px 0.5px rgba(255, 255, 255, 0.22), inset 0 -1px 1.5px rgba(0, 0, 0, 0.55), 0 3px 6px rgba(0, 0, 0, 0.35), 0 12px 24px -6px rgba(0, 0, 0, 0.55)',
    },
    iconColor: 'text-[#E5D4C0]',
  },
};

/**
 * Apple × LoveFrom Sculptural Squircle Icon Tile
 * Multi-layered contact shadow, top specular light chamfer, and subtle glyph optical drop-shadow.
 */
export const TactileIcon: React.FC<TactileIconProps> = ({
  icon: Icon,
  tone = 'ceramic',
  size = 'md',
  className = '',
}) => {
  const s = SIZE_MAP[size];
  const t = TONE_MAP[tone];

  return (
    <div
      aria-hidden="true"
      style={t.style}
      className={`inline-flex shrink-0 items-center justify-center select-none ${s.box} ${t.iconColor} ${className}`}
    >
      <Icon
        size={s.iconSize}
        strokeWidth={s.stroke}
        style={{
          filter:
            tone === 'anodized'
              ? 'drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.55))'
              : 'drop-shadow(0 1px 1px rgba(26, 24, 23, 0.08))',
        }}
      />
    </div>
  );
};

export default TactileIcon;
