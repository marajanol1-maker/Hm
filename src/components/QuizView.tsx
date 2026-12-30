import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language, LikertValue, RealmData } from '../types/quiz';
import { LIKERT_OPTIONS, UI_COPY } from '../data/i18n';

interface QuizViewProps {
  realm: RealmData;
  lang: Language;
  questionIndex: number;
  selectedValue?: LikertValue;
  isCalculating: boolean;
  onSelectAnswer: (questionId: string, value: LikertValue) => void;
  onPrev: () => void;
  onExit: () => void;
}

const SCALE_STYLES: Record<
  LikertValue,
  { ringSize: string; activeBg: string; borderColor: string; dotColor: string }
> = {
  'strongly-agree': {
    ringSize: 'h-9 w-9 sm:h-11 sm:w-11',
    activeBg: 'rgba(63, 157, 115, 0.22)',
    borderColor: '#4cb584',
    dotColor: '#4cb584',
  },
  agree: {
    ringSize: 'h-7 w-7 sm:h-8 sm:w-8',
    activeBg: 'rgba(63, 157, 115, 0.16)',
    borderColor: '#4cb584cc',
    dotColor: '#4cb584cc',
  },
  maybe: {
    ringSize: 'h-6 w-6 sm:h-7 sm:w-7',
    activeBg: 'rgba(212, 175, 55, 0.16)',
    borderColor: '#c9b37e',
    dotColor: '#c9b37e',
  },
  unlikely: {
    ringSize: 'h-7 w-7 sm:h-8 sm:w-8',
    activeBg: 'rgba(184, 79, 65, 0.16)',
    borderColor: '#c96f62cc',
    dotColor: '#c96f62cc',
  },
  disagree: {
    ringSize: 'h-9 w-9 sm:h-11 sm:w-11',
    activeBg: 'rgba(184, 79, 65, 0.22)',
    borderColor: '#d16b5d',
    dotColor: '#d16b5d',
  },
};

export const QuizView: React.FC<QuizViewProps> = ({
  realm,
  lang,
  questionIndex,
  selectedValue,
  isCalculating,
  onSelectAnswer,
  onPrev,
  onExit,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const question = realm.questions[questionIndex];
  const total = realm.questions.length;
  const progressPct = ((questionIndex + 1) / total) * 100;

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;

  // Keyboard shortcuts: 1-5 select Likert option, Backspace goes back
  useEffect(() => {
    if (isCalculating) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const keyNum = parseInt(e.key, 10);
      if (keyNum >= 1 && keyNum <= LIKERT_OPTIONS.length) {
        const opt = LIKERT_OPTIONS[keyNum - 1];
        onSelectAnswer(question.id, opt.id);
      } else if (e.key === 'Backspace' && questionIndex > 0) {
        e.preventDefault();
        onPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCalculating, onPrev, onSelectAnswer, question, questionIndex]);

  return (
    <div className="relative flex-1 overflow-x-clip">
      {/* Subtle realm poster backdrop under heavy dark scrim */}
      {!imgFailed && (
        <img
          src={realm.imagePath}
          alt=""
          referrerPolicy="no-referrer"
          aria-hidden="true"
          onError={() => setImgFailed(true)}
          className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-18 blur-[2px] transition-opacity duration-700"
        />
      )}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(circle at 50% 25%, ${realm.glowRgba} 0%, rgba(7,8,12,0.88) 58%, rgba(5,6,9,0.97) 100%)`,
        }}
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col px-4 sm:px-6 pt-8 pb-16">
        {/* Top realm control row */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
          <button
            type="button"
            onClick={onExit}
            className="flex items-center gap-2 text-sm text-[var(--realm-muted)] hover:text-[var(--realm-text)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded py-1 whitespace-nowrap shrink-0"
          >
            <BackIcon className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.backToRealms[lang]}</span>
          </button>

          <p className="text-xs sm:text-sm text-[var(--realm-accent)] font-medium whitespace-nowrap shrink-0">
            {realm.title[lang]}
          </p>
        </div>

        {/* Calculating pause for reveal */}
        {isCalculating ? (
          <div className="flex flex-1 flex-col items-center justify-center py-24 text-center animate-fade-up">
            <div
              className="h-10 w-10 rounded-full border-2 border-white/15 border-t-[var(--realm-accent)] animate-spin mb-6"
              aria-hidden="true"
            />
            <p className="font-display text-2xl sm:text-3xl text-[#f7f2e8]">
              {UI_COPY.calculatingResult[lang]}
            </p>
          </div>
        ) : (
          <div key={question.id} className="mt-10 sm:mt-14 flex flex-col flex-1 animate-fade-up">
            {/* Progress hairline & counter */}
            <div className="mb-10">
              <div className="flex items-center justify-between text-xs sm:text-sm text-[var(--realm-muted)] mb-3 tabular-nums">
                <span>{UI_COPY.questionProgress(questionIndex + 1, total, lang)}</span>
                <span>{Math.round(progressPct)}%</span>
              </div>
              <div
                className="h-1 w-full overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuenow={questionIndex + 1}
                aria-valuemin={1}
                aria-valuemax={total}
                aria-label={UI_COPY.questionProgress(questionIndex + 1, total, lang)}
              >
                <div
                  className="h-full rounded-full transition-all duration-300 ease-out"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: realm.accentHex,
                  }}
                />
              </div>
            </div>

            {/* Psychological statement prompt */}
            <h1 className="w-full text-center font-display text-2xl sm:text-[2.1rem] font-semibold leading-[1.55] text-[#f7f2e8] px-1">
              {question.prompt[lang]}
            </h1>

            {/* 5-point Likert psychological scale */}
            <div
              className="mt-10 sm:mt-12 rounded-2xl border border-white/10 bg-[var(--realm-surface)]/85 p-5 sm:p-7"
              role="radiogroup"
              aria-label={question.prompt[lang]}
            >
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2">
                {LIKERT_OPTIONS.map((option, idx) => {
                  const isSelected = selectedValue === option.id;
                  const styleSpec = SCALE_STYLES[option.id];
                  const keyBadge =
                    lang === 'ar' ? ['١', '٢', '٣', '٤', '٥'][idx] : String(idx + 1);

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectAnswer(question.id, option.id)}
                      className={`group flex sm:flex-col items-center justify-start sm:justify-center gap-4 sm:gap-3 rounded-xl border px-4 py-3.5 sm:px-2 sm:py-5 transition-all duration-150 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] min-h-[54px] ${
                        isSelected
                          ? 'border-white/40 text-[#fffaf0]'
                          : 'border-white/8 bg-white/[0.02] text-[#d6cfc2] hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                      style={
                        isSelected
                          ? {
                              backgroundColor: styleSpec.activeBg,
                              borderColor: styleSpec.borderColor,
                            }
                          : undefined
                      }
                    >
                      {/* Graded circular agreement scale marker */}
                      <span
                        className={`flex shrink-0 items-center justify-center rounded-full border-2 transition-transform duration-150 group-hover:scale-105 ${styleSpec.ringSize}`}
                        style={{
                          borderColor: isSelected ? styleSpec.dotColor : `${styleSpec.borderColor}99`,
                          backgroundColor: isSelected ? styleSpec.dotColor : 'transparent',
                        }}
                        aria-hidden="true"
                      >
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isSelected ? 'text-[#0a0b0f]' : 'text-[#cfc7b8]/75'
                          }`}
                        >
                          {keyBadge}
                        </span>
                      </span>

                      <span className="text-sm font-medium text-center leading-snug">
                        {option.label[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer controls */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onPrev}
                disabled={questionIndex === 0}
                className="flex items-center gap-1.5 text-sm text-[var(--realm-muted)] hover:text-[var(--realm-text)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer py-2 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded"
              >
                <PrevIcon className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.previousQuestion[lang]}</span>
              </button>

              <p className="text-xs text-[var(--realm-muted)]/80 hidden sm:block">
                {UI_COPY.keyboardHint[lang]}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
