import test from 'node:test';
import assert from 'node:assert/strict';
import { REALMS } from '../data/realms';
import {
  calculateQuizOutcome,
  buildTwitterShareUrl,
  normalizeHistoryList,
  saveHistoryRecord,
  loadHistory,
  MAX_HISTORY_RECORDS,
} from './scoring';
import type { LikertValue, QuizResultRecord, RealmData } from '../types/quiz';

function pickProfileAnswersForHouse(realm: RealmData, targetHouseId: string): Record<string, LikertValue> {
  const answers: Record<string, LikertValue> = {};
  for (const question of realm.questions) {
    const weight = question.weights[targetHouseId] ?? 0;
    if (weight > 0) {
      answers[question.id] = 'strongly-agree';
    } else if (weight < 0) {
      answers[question.id] = 'disagree';
    } else {
      answers[question.id] = 'disagree';
    }
  }
  return answers;
}

test('each realm contains exact house counts, original crest paths, and deeper Likert questionnaires', () => {
  const hp = REALMS.find((r) => r.id === 'harry-potter')!;
  const got = REALMS.find((r) => r.id === 'game-of-thrones')!;
  const lotr = REALMS.find((r) => r.id === 'lord-of-the-rings')!;

  assert.equal(hp.houses.length, 4);
  assert.equal(got.houses.length, 12);
  assert.equal(lotr.houses.length, 6);

  assert.deepEqual(
    lotr.houses.map((h) => h.id),
    ['men', 'elves', 'dwarves', 'orcs', 'istari', 'hobbits']
  );

  for (const id of ['velaryon', 'greyjoy', 'tully', 'arryn', 'bolton', 'hightower']) {
    assert.ok(
      got.houses.some((h) => h.id === id),
      `Expected Game of Thrones to include house "${id}"`
    );
  }

  assert.ok(hp.questions.length >= 16);
  assert.ok(got.questions.length >= 24);
  assert.ok(lotr.questions.length >= 18);

  const uniqueImages = new Set<string>();
  for (const realm of REALMS) {
    for (const house of realm.houses) {
      assert.ok(
        house.crestImage.startsWith('/assets/aistudio/'),
        `Expected real crest asset path for ${realm.id}/${house.id}, got ${house.crestImage}`
      );
      uniqueImages.add(house.crestImage);
    }
  }
  assert.equal(uniqueImages.size, 22, 'Expected 22 unique original crest images across all houses');
});

test('every house and kindred across all 3 realms achieves top match with its archetype answers', () => {
  for (const realm of REALMS) {
    for (const house of realm.houses) {
      const answers = pickProfileAnswersForHouse(realm, house.id);
      const outcome = calculateQuizOutcome(realm, answers);
      assert.equal(
        outcome.winnerId,
        house.id,
        `Expected ${realm.id} house "${house.id}" to win for its profile, got "${outcome.winnerId}"`
      );
      const winnerItem = outcome.breakdown.find((item) => item.houseId === house.id)!;
      assert.equal(
        winnerItem.percentage,
        100,
        `Expected full alignment (100%) for pure profile ${realm.id}/${house.id}, got ${winnerItem.percentage}%`
      );
    }
  }
});

test('neutral (maybe) responses yield balanced 50% alignment across all houses', () => {
  for (const realm of REALMS) {
    const answers: Record<string, LikertValue> = {};
    for (const q of realm.questions) {
      answers[q.id] = 'maybe';
    }
    const outcome = calculateQuizOutcome(realm, answers);
    for (const entry of outcome.breakdown) {
      assert.equal(entry.percentage, 50, `Expected 50% neutral score for ${realm.id}/${entry.houseId}`);
    }
  }
});

test('breakdown stays sorted descending and clamped inside 0..100', () => {
  for (const realm of REALMS) {
    const options: LikertValue[] = ['strongly-agree', 'agree', 'maybe', 'unlikely', 'disagree'];
    const answers: Record<string, LikertValue> = {};
    realm.questions.forEach((q, idx) => {
      answers[q.id] = options[idx % options.length];
    });
    const outcome = calculateQuizOutcome(realm, answers);
    for (let i = 0; i < outcome.breakdown.length; i++) {
      const pct = outcome.breakdown[i].percentage;
      assert.ok(pct >= 0 && pct <= 100, `Out-of-range percentage: ${pct}`);
      if (i > 0) {
        assert.ok(outcome.breakdown[i - 1].percentage >= pct, 'Expected descending order');
      }
    }
  }
});

test('empty answers return zero answeredCount and zero percentages', () => {
  const hp = REALMS[0];
  const outcome = calculateQuizOutcome(hp, {});
  assert.equal(outcome.answeredCount, 0);
  assert.equal(outcome.winnerId, hp.houses[0].id);
  for (const item of outcome.breakdown) {
    assert.equal(item.percentage, 0);
  }
});

test('Twitter share URL tags @qxul7_ in both Arabic and English', () => {
  const got = REALMS.find((r) => r.id === 'game-of-thrones')!;
  const arUrl = buildTwitterShareUrl(got, 'stark', 84, 'ar');
  const enUrl = buildTwitterShareUrl(got, 'stark', 84, 'en');
  assert.ok(decodeURIComponent(arUrl).includes('@qxul7_'));
  assert.ok(decodeURIComponent(enUrl).includes('@qxul7_'));
});

test('history normalization and storage helpers work cleanly', () => {
  const records: QuizResultRecord[] = Array.from({ length: 16 }, (_, i) => ({
    id: `rec-${i}`,
    realmId: 'harry-potter',
    houseId: 'gryffindor',
    percentage: 60 + i,
    timestamp: 1000 + i * 10,
  }));
  const normalized = normalizeHistoryList(records);
  assert.equal(normalized.length, MAX_HISTORY_RECORDS);
  assert.equal(normalized[0].id, 'rec-15');

  const map = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
  saveHistoryRecord(
    { id: '1', realmId: 'lord-of-the-rings', houseId: 'elves', percentage: 88, timestamp: 100 },
    mockStorage
  );
  const loaded = loadHistory(mockStorage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].percentage, 88);
});
