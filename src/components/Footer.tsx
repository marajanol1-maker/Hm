import React from 'react';
import { Language } from '../types/quiz';
import { TWITTER_HANDLE, TWITTER_URL, UI_COPY } from '../data/i18n';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#06070a]/85">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-5 text-xs sm:text-sm text-[var(--realm-muted)]">
        <p>{UI_COPY.footerSubtitle[lang]}</p>

        {/* Twitter / X user credit */}
        <p className="flex items-center gap-1.5">
          <span>{UI_COPY.footerCreditPrefix[lang]}</span>
          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-semibold text-[var(--realm-accent)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded"
          >
            @{TWITTER_HANDLE}
          </a>
          <span aria-hidden="true" className="mx-1 text-white/25">
            ·
          </span>
          <span dir="ltr">What is your house?</span>
        </p>
      </div>
    </footer>
  );
};
