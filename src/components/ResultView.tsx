import React, { useState } from 'react';
import { RotateCcw, Compass, Share2, Check, Copy } from 'lucide-react';
import { Language, QuizOutcome, RealmData } from '../types/quiz';
import { UI_COPY } from '../data/i18n';
import { buildShareText, buildTwitterShareUrl } from '../utils/scoring';
import { HouseCrest } from './HouseCrest';

interface ResultViewProps {
  realm: RealmData;
  outcome: QuizOutcome;
  lang: Language;
  onRetake: () => void;
  onChooseAnother: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  realm,
  outcome,
  lang,
  onRetake,
  onChooseAnother,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const winner = realm.houses.find((h) => h.id === outcome.winnerId) ?? realm.houses[0];
  const winnerBreakdown =
    outcome.breakdown.find((item) => item.houseId === winner.id) ?? outcome.breakdown[0];
  const shareUrl = buildTwitterShareUrl(realm, winner.id, winnerBreakdown.percentage, lang);

  const handleCopy = async () => {
    const text = buildShareText(realm, winner.id, winnerBreakdown.percentage, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative flex-1 overflow-x-clip">
      {!imgFailed && (
        <img
          src={realm.imagePath}
          alt=""
          referrerPolicy="no-referrer"
          aria-hidden="true"
          onError={() => setImgFailed(true)}
          className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-15 blur-[2px]"
        />
      )}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(circle at 50% 18%, ${winner.accentColor}2e 0%, rgba(7,8,12,0.88) 55%, rgba(5,6,9,0.97) 100%)`,
        }}
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 pt-8 sm:pt-10 pb-16">
        {/* Reveal Hero Card */}
        <section className="flex flex-col items-center text-center animate-fade-up">
          <div className="animate-reveal-emblem mb-5">
            <HouseCrest
              kind={winner.crestKind}
              imageSrc={winner.crestImage}
              alt={winner.name[lang]}
              crestStyle={winner.crestStyle}
              crestScale={winner.crestScale}
              crestInvert={winner.crestInvert}
              accent={winner.accentColor}
              secondary={winner.secondaryColor}
              size={winner.crestStyle === 'banner' ? 196 : 216}
              variant="hero"
            />
          </div>

          <p className="text-xs sm:text-sm text-[var(--realm-muted)] mb-1.5">
            {realm.title[lang]} · {realm.resultHeading[lang]}
          </p>

          <h1
            className="font-display text-[clamp(2rem,4.2vw,3rem)] font-bold leading-tight text-[#faf5eb]"
          >
            {winner.name[lang]}
          </h1>

          <p
            className="mt-1.5 text-sm sm:text-base font-medium"
            style={{ color: winner.accentColor }}
          >
            {winner.subtitle[lang]} · <span className="tabular-nums">{UI_COPY.matchLabel(winnerBreakdown.percentage, lang)}</span>
          </p>

          {/* Editorial motto with subtle top/bottom hairlines (no thick left border) */}
          <blockquote className="mt-5 w-full max-w-xl border-y border-white/12 py-3.5 font-display text-lg sm:text-xl italic text-[#f0e9db]">
            {winner.motto[lang]}
          </blockquote>

          {/* Rich lore description */}
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-[1.75] text-[#d6cfc2]">
            {winner.description[lang]}
          </p>

          {/* Clean unboxed metadata row */}
          <dl className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm">
            <div className="text-center">
              <dt className="text-xs text-[var(--realm-muted)] mb-1">
                {UI_COPY.resultSeatLabel[lang]}
              </dt>
              <dd className="text-[#f4efe6] font-medium">
                {winner.elementOrSeat[lang]}
              </dd>
            </div>
            <div className="h-6 w-px bg-white/12 hidden sm:block" aria-hidden="true" />
            <div className="text-center">
              <dt className="text-xs text-[var(--realm-muted)] mb-1">
                {UI_COPY.resultTraitsLabel[lang]}
              </dt>
              <dd className="text-[#f4efe6] font-medium">
                {winner.traits.map((t) => t[lang]).join(' · ')}
              </dd>
            </div>
          </dl>

          {/* Primary & secondary action row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-[#0a0b0e] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{ backgroundColor: winner.accentColor }}
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.shareOnX[lang]}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg border border-white/18 bg-white/5 hover:bg-white/12 px-4 py-2.5 text-sm font-medium text-[#f4efe6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? UI_COPY.copiedResult[lang] : UI_COPY.copyResult[lang]}</span>
            </button>

            <button
              type="button"
              onClick={onRetake}
              className="flex items-center gap-2 rounded-lg border border-white/18 bg-white/5 hover:bg-white/12 px-4 py-2.5 text-sm font-medium text-[#f4efe6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.retakeQuiz[lang]}</span>
            </button>

            <button
              type="button"
              onClick={onChooseAnother}
              className="flex items-center gap-2 rounded-lg border border-white/18 bg-white/5 hover:bg-white/12 px-4 py-2.5 text-sm font-medium text-[#f4efe6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.chooseAnotherRealm[lang]}</span>
            </button>
          </div>
        </section>

        {/* Affinity breakdown across every house/kindred in the realm */}
        <section className="mt-10 rounded-xl border border-white/10 bg-[var(--realm-surface)]/80 p-6 sm:p-7 animate-fade-up">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#f4efe6] mb-6">
            {UI_COPY.resultAffinityTitle[lang]}
          </h2>
          <div
            className={
              realm.houses.length > 6
                ? 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4'
                : 'flex flex-col gap-4'
            }
          >
            {outcome.breakdown.map((entry) => {
              const house = realm.houses.find((h) => h.id === entry.houseId);
              if (!house) return null;
              const isWinner = house.id === winner.id;
              return (
                <div key={house.id} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className={isWinner ? 'font-semibold text-[#faf5eb]' : 'text-[#cfc7b8]'}>
                      {house.name[lang]}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm text-[var(--realm-muted)]">
                      {entry.percentage}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${Math.max(entry.percentage, entry.percentage > 0 ? 3 : 0)}%`,
                        backgroundColor: isWinner ? house.accentColor : `${house.accentColor}88`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
