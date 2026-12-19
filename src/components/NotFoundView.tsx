import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteDictionary } from '../i18n/types';
import { BrazilFlagIcon } from './BrandMark';

interface NotFoundViewProps {
  copy: SiteDictionary['notFound'];
  onNavigate: (path: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ copy, onNavigate }) => {
  return (
    <section className="w-full min-h-[75vh] pt-36 pb-24 px-4 sm:px-6 bg-[#F9F8F6] flex items-center">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full bg-[#F3EFEA] border border-[#1A1817]/[0.09] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5E4B43] mb-5">
          {copy.code}
        </span>
        <h1 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1A1817] mb-4">
          {copy.title}
        </h1>
        <p className="font-body text-base text-[#5C5A58] leading-relaxed mb-8">
          {copy.desc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="editorial-btn-pill inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
          >
            <span>{copy.homeBtn}</span>
            <ArrowRight size={16} />
          </a>

          <a
            href="/pt"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/pt');
            }}
            className="editorial-btn-pill inline-flex h-[48px] items-center justify-center gap-2 rounded-full border border-[#1A1817]/[0.16] bg-white px-5 font-sans text-sm font-semibold text-[#1A1817] hover:bg-[#F3EFEA]"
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
