import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { BrazilFlagIcon } from './BrandMark';
import { TactileIcon } from './TactileIcon';

interface NotFoundViewProps {
  copy: SiteDictionary['notFound'];
  onNavigate: (path: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ copy, onNavigate }) => {
  return (
    <section className="w-full min-h-[75vh] pt-36 pb-24 px-4 sm:px-6 bg-[#F9F8F6] flex items-center">
      <div className="mx-auto max-w-xl w-full rounded-[32px] mineral-card p-8 sm:p-12 text-center">
        <div className="mb-5 flex justify-center">
          <TactileIcon icon={Compass} tone="oak" size="lg" />
        </div>
        <span className="inline-block rounded-full bg-[#F3EFEA] px-3.5 py-1 font-mono text-xs font-semibold text-[#5E4B43] mb-4">
          {copy.code}
        </span>
        <h1 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] mb-3">
          {copy.title}
        </h1>
        <p className="font-body text-sm sm:text-base text-[#5C5A58] leading-relaxed mb-8">
          {copy.desc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="apple-btn-primary inline-flex h-[48px] items-center justify-center gap-2 rounded-full px-6 font-sans text-sm font-semibold"
          >
            <span>{copy.homeBtn}</span>
            <ArrowRight size={15} />
          </a>

          <a
            href="/pt"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/pt');
            }}
            className="apple-btn-secondary inline-flex h-[48px] items-center justify-center gap-2 rounded-full px-5 font-sans text-sm font-semibold"
          >
            <BrazilFlagIcon className="w-4 h-4" />
            <span>{copy.ptBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default NotFoundView;
