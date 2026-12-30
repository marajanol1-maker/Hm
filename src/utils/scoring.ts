import { Language, LikertValue, QuizOutcome, QuizResultRecord, RealmData, ScoreBreakdownItem } from '../types/quiz';
import { LIKERT_OPTIONS, TWITTER_HANDLE } from '../data/i18n';

export const HISTORY_STORAGE_KEY = 'what_is_your_house_history_v1';
export const MAX_HISTORY_RECORDS = 12;

const MULTIPLIER_BY_LIKERT: Record<LikertValue, number> = LIKERT_OPTIONS.reduce(
  (map, opt) => {
    map[opt.id] = opt.multiplier;
    return map;
  },
  {} as Record<LikertValue, number>
);

/**
 * Computes each house/kindred's independent psychological alignment score (0-100%)
 * from signed 5-point Likert responses (+2, +1, 0, -1, -2).
 *
 * Each house is normalized against its own theoretical min/max across the realm's
 * questions so houses with differing secondary weights remain fairly balanced.
 */
export function calculateQuizOutcome(
  realm: RealmData,
  answers: Record<string, LikertValue>
): QuizOutcome {
  const rawTotals: Record<string, number> = {};
  const minPossible: Record<string, number> = {};
  const maxPossible: Record<string, number> = {};

  for (const house of realm.houses) {
    rawTotals[house.id] = 0;
    minPossible[house.id] = 0;
    maxPossible[house.id] = 0;
  }

  let answeredCount = 0;

  for (const question of realm.questions) {
    const selected = answers[question.id];
    const multiplier = selected ? MULTIPLIER_BY_LIKERT[selected] : undefined;
    if (multiplier !== undefined) {
      answeredCount += 1;
    }

    for (const [houseId, weight] of Object.entries(question.weights)) {
      if (!Object.prototype.hasOwnProperty.call(rawTotals, houseId)) continue;
      // Track theoretical bounds regardless of whether answered for consistent scale
      const absImpact = Math.abs(weight) * 2;
      maxPossible[houseId] += absImpact;
      minPossible[houseId] -= absImpact;

      if (multiplier !== undefined) {
        rawTotals[houseId] += weight * multiplier;
      }
    }
  }

  const orderIndex: Record<string, number> = {};
  realm.houses.forEach((h, i) => {
    orderIndex[h.id] = i;
  });

  const breakdown: ScoreBreakdownItem[] = realm.houses
    .map((h) => {
      if (answeredCount === 0) {
        return {
          houseId: h.id,
          rawScore: 0,
          percentage: 0,
        };
      }
      const span = maxPossible[h.id] - minPossible[h.id];
      const normalized = span > 0 ? (rawTotals[h.id] - minPossible[h.id]) / span : 0;
      const pct = Math.max(0, Math.min(100, Math.round(normalized * 100)));
      return {
        houseId: h.id,
        rawScore: rawTotals[h.id],
        percentage: pct,
      };
    })
    .sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage;
      if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
      return orderIndex[a.houseId] - orderIndex[b.houseId];
    });

  return {
    realmId: realm.id,
    winnerId: breakdown[0].houseId,
    breakdown,
    answeredCount,
  };
}

export function buildShareText(
  realm: RealmData,
  houseId: string,
  percentage: number,
  lang: Language
): string {
  const house = realm.houses.find((h) => h.id === houseId) ?? realm.houses[0];
  if (lang === 'ar') {
    return `اكتشفت نتيجتي في «What is your house?» — في عالم ${realm.title.ar} أنتمي إلى ${house.name.ar} (توافق ${percentage}٪).\n\nعبر @${TWITTER_HANDLE}`;
  }
  return `My result on "What is your house?" — In ${realm.title.en}, I belong to ${house.name.en} (${percentage}% match).\n\nvia @${TWITTER_HANDLE}`;
}

export function buildTwitterShareUrl(
  realm: RealmData,
  houseId: string,
  percentage: number,
  lang: Language
): string {
  const text = buildShareText(realm, houseId, percentage, lang);
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;
}

export function normalizeHistoryList(records: QuizResultRecord[]): QuizResultRecord[] {
  const valid = records.filter(
    (r) =>
      r &&
      typeof r.id === 'string' &&
      typeof r.realmId === 'string' &&
      typeof r.houseId === 'string' &&
      typeof r.percentage === 'number' &&
      typeof r.timestamp === 'number'
  );
  return valid
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_HISTORY_RECORDS);
}

export function loadHistory(storage: Pick<Storage, 'getItem'> | undefined = getSafeStorage()): QuizResultRecord[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return normalizeHistoryList(parsed);
  } catch {
    return [];
  }
}

export function saveHistoryRecord(
  record: QuizResultRecord,
  storage: Pick<Storage, 'getItem' | 'setItem'> | undefined = getSafeStorage()
): QuizResultRecord[] {
  const existing = loadHistory(storage);
  const next = normalizeHistoryList([record, ...existing]);
  if (storage) {
    try {
      storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return next;
}

export function clearHistory(
  storage: Pick<Storage, 'removeItem'> | undefined = getSafeStorage()
): void {
  if (!storage) return;
  try {
    storage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors gracefully
  }
}

function getSafeStorage(): Storage | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}
