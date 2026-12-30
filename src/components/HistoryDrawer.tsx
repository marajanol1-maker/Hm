import React, { useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { Language, QuizResultRecord, RealmId } from '../types/quiz';
import { getRealmById } from '../data/realms';
import { UI_COPY } from '../data/i18n';
import { HouseCrest } from './HouseCrest';

interface HistoryDrawerProps {
  isOpen: boolean;
  lang: Language;
  history: QuizResultRecord[];
  onClose: () => void;
  onClear: () => void;
  onVisitRealm: (realmId: RealmId) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  lang,
  history,
  onClose,
  onClear,
  onVisitRealm,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={UI_COPY.historyDrawerTitle[lang]}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-s border-white/12 bg-[#0c0e14] text-[#f4efe6] animate-fade-up">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
          <h2 className="font-display text-xl font-semibold">
            {UI_COPY.historyDrawerTitle[lang]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.closeDrawer[lang]}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-white/12 text-[var(--realm-muted)] hover:bg-white/10 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {history.length === 0 ? (
            <p className="py-12 text-center text-sm leading-relaxed text-[var(--realm-muted)]">
              {UI_COPY.historyEmpty[lang]}
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {history.map((record) => {
                const realm = getRealmById(record.realmId);
                const house = realm.houses.find((h) => h.id === record.houseId);
                if (!house) return null;
                const dateLabel = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA' : 'en-US', {
                  month: 'short',
                  day: 'numeric',
                }).format(new Date(record.timestamp));

                return (
                  <li
                    key={record.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <HouseCrest
                        kind={house.crestKind}
                        imageSrc={house.crestImage}
                        alt={house.name[lang]}
                        crestStyle={house.crestStyle}
                        crestScale={house.crestScale}
                        crestInvert={house.crestInvert}
                        accent={house.accentColor}
                        secondary={house.secondaryColor}
                        size={house.crestStyle === 'banner' ? 38 : 48}
                        variant="thumb"
                      />
                      <div className="min-w-0">
                        <p className="text-xs text-[var(--realm-muted)] truncate">
                          {realm.title[lang]} · {dateLabel}
                        </p>
                        <p className="font-display text-base font-semibold text-[#f7f2e8] truncate">
                          {house.name[lang]}
                        </p>
                        <p className="text-xs tabular-nums" style={{ color: house.accentColor }}>
                          {UI_COPY.matchLabel(record.percentage, lang)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onVisitRealm(realm.id);
                      }}
                      className="text-xs font-medium text-[var(--realm-muted)] hover:text-[#f7f2e8] border border-white/12 rounded-md px-3 py-1.5 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
                    >
                      {UI_COPY.revisitRealm[lang]}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {history.length > 0 && (
          <div className="border-t border-white/10 px-6 py-4">
            <button
              type="button"
              onClick={onClear}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 hover:bg-red-950/40 hover:border-red-500/40 hover:text-red-200 px-4 py-2.5 text-sm font-medium text-[var(--realm-muted)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.clearHistory[lang]}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
