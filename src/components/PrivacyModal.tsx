import React, { useEffect, useRef } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../site.config';
import { SiteDictionary } from '../i18n/types';
import { TactileIcon } from './TactileIcon';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  copy: SiteDictionary['privacyModal'];
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose, copy }) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1817]/55 backdrop-blur-md p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[32px] mineral-card p-6 sm:p-9 text-[#1A1817]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3.5">
            <TactileIcon icon={ShieldCheck} tone="moss" size="md" />
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5E4B43] block">
                {copy.eyebrow}
              </span>
              <h2
                id="privacy-modal-title"
                className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1817]"
              >
                {copy.title}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="apple-btn-secondary flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#1A1817]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 font-body text-sm leading-relaxed text-[#5C5A58]">
          <p className="text-[#1A1817]">
            <strong>{copy.introPrefix}</strong> {copy.introBody}
          </p>

          {copy.sections.map((sec, idx) => (
            <div key={sec.heading}>
              <h3 className="font-sans font-bold text-[#1A1817] mb-1">{sec.heading}</h3>
              <p>
                {sec.body}
                {idx === copy.sections.length - 1 && (
                  <>
                    {' '}
                    <a
                      href={`mailto:${siteConfig.contacts.emailGeneral}`}
                      className="font-semibold text-[#5E4B43] underline underline-offset-4 hover:text-[#1A1817]"
                    >
                      {siteConfig.contacts.emailGeneral}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="apple-btn-primary rounded-full px-6 py-2.5 font-sans text-sm font-semibold"
          >
            {copy.confirmBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
