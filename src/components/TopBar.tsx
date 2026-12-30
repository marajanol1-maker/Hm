import React from 'react';
import { Globe } from 'lucide-react';
import { Language, RealmId } from '../types/quiz';
import { UI_COPY } from '../data/i18n';
import { REALMS } from '../data/realms';

interface TopBarProps {
  lang: Language;
  activeRealm: RealmId | null;
  historyCount: number;
  onGoHome: () => void;
  onSelectRealm: (id: RealmId) => void;
  onOpenHistory: () => void;
  onToggleLanguage: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  activeRealm,
  historyCount,
  onGoHome,
  onSelectRealm,
  onOpenHistory,
  onToggleLanguage,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07080c]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-base sm:text-lg font-semibold tracking-wide text-[var(--realm-text)] hover:text-[var(--realm-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded"
          dir="ltr"
        >
          {UI_COPY.brandTitle}
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-6 text-sm text-[var(--realm-muted)]"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--realm-text)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded py-1 ${
              activeRealm === null ? 'text-[var(--realm-text)] border-b border-[var(--realm-accent)]' : ''
            }`}
          >
            {UI_COPY.navRealms[lang]}
          </button>
          {REALMS.map((realm) => (
            <button
              key={realm.id}
              type="button"
              onClick={() => onSelectRealm(realm.id)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--realm-text)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded py-1 ${
                activeRealm === realm.id ? 'text-[var(--realm-text)] border-b border-[var(--realm-accent)]' : ''
              }`}
            >
              {realm.shortLabel[lang]}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenHistory}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--realm-text)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded py-1 tabular-nums"
          >
            {UI_COPY.navHistory[lang]}
            {historyCount > 0 ? ` (${historyCount})` : ''}
          </button>
        </nav>

        {/* Zone 3: Language switch (plus mobile chronicles link) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenHistory}
            className="md:hidden text-xs font-medium text-[var(--realm-muted)] hover:text-[var(--realm-text)] whitespace-nowrap shrink-0 px-2 py-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded tabular-nums"
          >
            {UI_COPY.navHistory[lang]}
            {historyCount > 0 ? ` (${historyCount})` : ''}
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={UI_COPY.switchLangAria[lang]}
            className="flex items-center gap-1.5 border border-[var(--realm-border)] bg-[var(--realm-accent-soft)] hover:bg-white/15 px-3 py-2 text-xs font-semibold text-[var(--realm-text)] transition-colors whitespace-nowrap shrink-0 rounded-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] min-h-[38px]"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--realm-accent)]" aria-hidden="true" />
            <span>{UI_COPY.switchLangLabel[lang]}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
