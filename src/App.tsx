/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Language, LikertValue, QuizOutcome, QuizResultRecord, RealmId } from './types/quiz';
import { getRealmById, REALMS } from './data/realms';
import {
  calculateQuizOutcome,
  clearHistory,
  loadHistory,
  saveHistoryRecord,
} from './utils/scoring';
import { TopBar } from './components/TopBar';
import { RealmPortal } from './components/RealmPortal';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { HistoryDrawer } from './components/HistoryDrawer';
import { Footer } from './components/Footer';
import { AmbientParticles } from './components/AmbientParticles';

const LANG_STORAGE_KEY = 'what_is_your_house_lang_v1';

type ViewMode = 'portal' | 'quiz' | 'result';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage read error
  }
  return 'ar';
}

function getInitialRealmFromQuery(): RealmId | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const realmParam = params.get('realm');
  if (
    realmParam === 'harry-potter' ||
    realmParam === 'game-of-thrones' ||
    realmParam === 'lord-of-the-rings'
  ) {
    return realmParam;
  }
  if (params.get('autostart') === '1') {
    return REALMS[0].id;
  }
  return null;
}

export default function App() {
  const initialRealm = getInitialRealmFromQuery();
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeRealmId, setActiveRealmId] = useState<RealmId | null>(initialRealm);
  const [viewMode, setViewMode] = useState<ViewMode>(initialRealm ? 'quiz' : 'portal');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, LikertValue>>({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [outcome, setOutcome] = useState<QuizOutcome | null>(null);
  const [history, setHistory] = useState<QuizResultRecord[]>(() => loadHistory());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const transitionTimerRef = useRef<number | null>(null);

  const activeRealm = useMemo(
    () => (activeRealmId ? getRealmById(activeRealmId) : null),
    [activeRealmId]
  );

  const activeTheme = activeRealmId ?? 'portal';

  // Keep <html lang="" dir=""> synced with selected language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write error
    }
  }, [lang]);

  // Clear pending timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const clearPendingTransition = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const handleToggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const handleGoHome = useCallback(() => {
    clearPendingTransition();
    setIsCalculating(false);
    setActiveRealmId(null);
    setViewMode('portal');
    setQuestionIndex(0);
    setAnswers({});
    setOutcome(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearPendingTransition]);

  const handleSelectRealm = useCallback(
    (realmId: RealmId) => {
      clearPendingTransition();
      setIsCalculating(false);
      setActiveRealmId(realmId);
      setViewMode('quiz');
      setQuestionIndex(0);
      setAnswers({});
      setOutcome(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [clearPendingTransition]
  );

  const handleSelectAnswer = useCallback(
    (questionId: string, value: LikertValue) => {
      if (!activeRealm || isCalculating) return;
      clearPendingTransition();

      const updatedAnswers = { ...answers, [questionId]: value };
      setAnswers(updatedAnswers);

      const isLast = questionIndex >= activeRealm.questions.length - 1;
      if (!isLast) {
        transitionTimerRef.current = window.setTimeout(() => {
          setQuestionIndex((prev) => Math.min(prev + 1, activeRealm.questions.length - 1));
        }, 180);
      } else {
        setIsCalculating(true);
        transitionTimerRef.current = window.setTimeout(() => {
          const result = calculateQuizOutcome(activeRealm, updatedAnswers);
          const winningItem =
            result.breakdown.find((item) => item.houseId === result.winnerId) ??
            result.breakdown[0];
          const record: QuizResultRecord = {
            id: `${activeRealm.id}-${Date.now()}`,
            realmId: activeRealm.id,
            houseId: result.winnerId,
            percentage: winningItem.percentage,
            timestamp: Date.now(),
          };
          const updatedHistory = saveHistoryRecord(record);
          setHistory(updatedHistory);
          setOutcome(result);
          setIsCalculating(false);
          setViewMode('result');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 680);
      }
    },
    [activeRealm, answers, clearPendingTransition, isCalculating, questionIndex]
  );

  const handlePrevQuestion = useCallback(() => {
    clearPendingTransition();
    setQuestionIndex((prev) => Math.max(0, prev - 1));
  }, [clearPendingTransition]);

  const handleRetake = useCallback(() => {
    if (!activeRealmId) return;
    handleSelectRealm(activeRealmId);
  }, [activeRealmId, handleSelectRealm]);

  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  return (
    <div
      data-realm={activeTheme}
      className="relative flex min-h-screen flex-col bg-[var(--realm-bg)] text-[var(--realm-text)] transition-colors duration-700"
    >
      <AmbientParticles realm={activeTheme} />

      <TopBar
        lang={lang}
        activeRealm={activeRealmId}
        historyCount={history.length}
        onGoHome={handleGoHome}
        onSelectRealm={handleSelectRealm}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onToggleLanguage={handleToggleLanguage}
      />

      {viewMode === 'portal' && (
        <RealmPortal
          lang={lang}
          history={history}
          onSelectRealm={handleSelectRealm}
          onOpenHistory={() => setIsHistoryOpen(true)}
        />
      )}

      {viewMode === 'quiz' && activeRealm && (
        <QuizView
          realm={activeRealm}
          lang={lang}
          questionIndex={questionIndex}
          selectedValue={answers[activeRealm.questions[questionIndex]?.id ?? '']}
          isCalculating={isCalculating}
          onSelectAnswer={handleSelectAnswer}
          onPrev={handlePrevQuestion}
          onExit={handleGoHome}
        />
      )}

      {viewMode === 'result' && activeRealm && outcome && (
        <ResultView
          realm={activeRealm}
          outcome={outcome}
          lang={lang}
          onRetake={handleRetake}
          onChooseAnother={handleGoHome}
        />
      )}

      <Footer lang={lang} />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        lang={lang}
        history={history}
        onClose={() => setIsHistoryOpen(false)}
        onClear={handleClearHistory}
        onVisitRealm={handleSelectRealm}
      />
    </div>
  );
}
