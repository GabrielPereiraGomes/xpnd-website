import React, { useState } from 'react';
import { siteConfig, Locale, PageView, getLocalizedPath } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { Instagram, Youtube } from 'lucide-react';
import { PrivacyModal } from './PrivacyModal';
import { BrazilFlagIcon } from './BrandMark';

interface FooterProps {
  locale: Locale;
  view: PageView;
  copy: SiteDictionary['footer'];
  privacyCopy: SiteDictionary['privacyModal'];
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  locale,
  copy,
  privacyCopy,
  onNavigate,
}) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="w-full bg-[#F9F8F6] border-t border-[#1A1817]/[0.08] py-16 px-6 text-[#1A1817]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-12 border-b border-[#1A1817]/[0.08]">
          {/* Brand & Mission */}
          <div className="max-w-sm">
            <img
              src="/assets/xpnd_flat_carbon.svg"
              alt="XPND"
              width={3112}
              height={1360}
              className="h-9 w-auto -ml-[6px] mb-2 select-none"
            />
            <p className="font-body text-sm text-[#5C5A58] leading-relaxed">
              {copy.mission}
            </p>
          </div>

          {/* Contact, Socials, Language Switcher */}
          <div className="flex flex-wrap gap-10 sm:gap-12">
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43] block mb-3">
                {copy.contactTitle}
              </span>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${siteConfig.contacts.emailGeneral}`}
                    className="font-medium text-[#1A1817] hover:text-[#5E4B43] transition-colors"
                  >
                    {siteConfig.contacts.emailGeneral}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43] block mb-3">
                {copy.socialTitle}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-press flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EFEA] text-[#1A1817] border border-[#1A1817]/[0.08] transition-colors hover:bg-[#1A1817] hover:text-[#F9F8F6]"
                  aria-label="Instagram XPND"
                >
                  <Instagram size={17} />
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-press flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EFEA] text-[#1A1817] border border-[#1A1817]/[0.08] transition-colors hover:bg-[#1A1817] hover:text-[#F9F8F6]"
                  aria-label="YouTube XPND"
                >
                  <Youtube size={17} />
                </a>
              </div>
            </div>

            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43] block mb-3">
                {copy.languageTitle}
              </span>
              <div className="inline-flex items-center rounded-full bg-[#F3EFEA] p-1 border border-[#1A1817]/[0.08]">
                <a
                  href={getLocalizedPath('en')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(getLocalizedPath('en'));
                  }}
                  className={`rounded-full px-3 py-1 font-sans text-xs font-semibold transition-colors ${
                    locale === 'en'
                      ? 'bg-white text-[#1A1817] shadow-subtle'
                      : 'text-[#5C5A58] hover:text-[#1A1817]'
                  }`}
                >
                  English
                </a>
                <a
                  href={getLocalizedPath('pt')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(getLocalizedPath('pt'));
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-xs font-semibold transition-colors ${
                    locale === 'pt'
                      ? 'bg-white text-[#1A1817] shadow-subtle'
                      : 'text-[#5C5A58] hover:text-[#1A1817]'
                  }`}
                >
                  <BrazilFlagIcon className="w-3.5 h-3.5" />
                  <span>Português</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-[#5C5A58]">
          <div>{copy.copyright}</div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#1A1817] underline underline-offset-4 transition-colors py-1"
            >
              {copy.privacyTrigger}
            </button>
            <span aria-hidden="true">·</span>
            <span>{siteConfig.brand.signatureDomain}</span>
          </div>
        </div>

        <PrivacyModal
          isOpen={privacyOpen}
          onClose={() => setPrivacyOpen(false)}
          copy={privacyCopy}
        />
      </div>
    </footer>
  );
};

export default Footer;
