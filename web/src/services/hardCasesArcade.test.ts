import assert from 'node:assert/strict';
import {
  BOSS_BATTLE_CONFIG,
  BossOptionId,
  advanceBossBattleDay,
  applyBossBattleChoice,
  applyBossRandomEvent,
  calculateBossBattleRank,
  createInitialBossBattleState,
  getPendingBossRandomEvent,
  pickBossRandomEvents,
  startBossBattle,
  validateBossBattleState,
} from '../data/bossBattle200k';
import {
  STICKY_RICE_DAYS,
  advanceStickyRiceDay,
  calculateBreakEvenPortions,
  calculateStickyRiceRank,
  confirmStickyRiceDay,
  createInitialStickyRiceState,
  getStickyRiceWeather,
  startStickyRiceGame,
} from '../data/stickyRiceGame';
import {
  JobLossOptionId,
  advanceJobLossStage,
  applyJobLossChoice,
  applyJobLossRandomEvent,
  calculateJobLossRank,
  createInitialJobLossState,
  getPendingJobLossRandomEvent,
  startJobLossGame,
  validateJobLossState,
} from '../data/jobLossGame';
import {
  advanceCreditCardCycle,
  calculateCreditCardRank,
  confirmCreditCardCycle,
  createInitialCreditCardState,
  startCreditCardGame,
} from '../data/creditCardGame';
import {
  compareGameRank,
  formatGameRankBadge,
  loadHardCasesRecords,
  recordHardCaseCompletion,
} from './hardCasesRecordsService';
import {
  isGameSoundMuted,
  playGameSound,
  setGameSoundMuted,
  toggleGameSoundMuted,
} from '../utils/gameSound';

// Minimal deterministic localStorage polyfill for Node test execution
function createMockStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
    get length() {
      return store.size;
    },
    key: (i: number) => Array.from(store.keys())[i] ?? null,
  };
}

function makeSeededRng(values: number[]): () => number {
  let idx = 0;
  return () => {
    const val = values[idx % values.length];
    idx += 1;
    return val;
  };
}

function runHardCasesArcadeTests() {
  (globalThis as unknown as { localStorage: ReturnType<typeof createMockStorage> }).localStorage =
    createMockStorage();

  console.log('===============================================================');
  console.log('🕹️ RUNNING HARD CASES ARCADE UPGRADE UNIT TESTS');
  console.log('===============================================================');

  // -------------------------------------------------------------------------
  // 1. BOSS BATTLE: Deterministic Random Events, Idempotency & Rank S/F
  // -------------------------------------------------------------------------
  {
    const rng = makeSeededRng([0.1, 0.0, 0.5, 0.0, 0.5]);
    const scheduled = pickBossRandomEvents(rng);
    const days = Object.keys(scheduled).map(Number);
    assert.equal(days.length, 2, 'Should schedule 2 balanced random events');
    days.forEach((d) => assert.ok(d >= 3 && d <= 6, `Random event day ${d} must be in 3..6`));

    let state = startBossBattle(
      createInitialBossBattleState('2026-12-01T08:00:00Z', makeSeededRng([0.2, 0.0, 0.5, 0.0, 0.0]))
    );
    const optimalChoices: BossOptionId[] = ['B', 'B', 'B', 'A', 'B', 'A', 'A'];
    let resolvedEventsCount = 0;

    for (let day = 1; day <= 7; day += 1) {
      const pending = getPendingBossRandomEvent(state, day);
      if (pending) {
        const evRes = applyBossRandomEvent(state, day);
        assert.equal(evRes.applied, true);
        state = evRes.state;
        resolvedEventsCount += 1;

        // Idempotency check: second call on same day MUST NOT double apply!
        const dupRes = applyBossRandomEvent(state, day);
        assert.equal(dupRes.applied, false);
        assert.equal(dupRes.reason, 'already-resolved');
        assert.equal(dupRes.state.budget, state.budget);
      }

      const choice = applyBossBattleChoice(state, day, optimalChoices[day - 1]);
      assert.equal(choice.applied, true);
      state = choice.state;

      const adv = advanceBossBattleDay(state);
      assert.equal(adv.advanced, true);
      state = adv.state;
    }

    assert.equal(resolvedEventsCount, 2, 'Both scheduled random events should resolve');
    assert.equal(state.status, 'completed');
    const rankS = calculateBossBattleRank(state);
    assert.equal(rankS.rank, 'S', `Expected Rank S on optimal run with balanced events, got ${rankS.rank} (budget=${state.budget})`);
    assert.ok(rankS.lessons.length >= 1, 'Must generate personalized lessons');

    // Anti-starvation Rank F test
    let starve = startBossBattle(createInitialBossBattleState('2026-12-01T08:00:00Z'));
    const starveChoices: BossOptionId[] = ['C', 'B', 'C', 'C', 'B', 'B', 'C'];
    for (let day = 1; day <= 7; day += 1) {
      starve = applyBossBattleChoice(starve, day, starveChoices[day - 1]).state;
      starve = advanceBossBattleDay(starve).state;
    }
    assert.equal(calculateBossBattleRank(starve).rank, 'F', 'Starvation run MUST be Rank F');

    // Backward-compatibility check: legacy save without scheduledRandomEvents validates cleanly
    const legacySave = { ...starve };
    delete legacySave.scheduledRandomEvents;
    delete legacySave.resolvedRandomEvents;
    assert.ok(validateBossBattleState(legacySave) !== null, 'Legacy Boss Battle save must validate');
    console.log('✓ Test 1 passed: Boss Battle random events, idempotency, Rank S/F & legacy compat.');
  }

  // -------------------------------------------------------------------------
  // 2. STICKY RICE: Weather, Break-even Math & Rank S/F
  // -------------------------------------------------------------------------
  {
    assert.equal(getStickyRiceWeather(3).kind, 'rainy');
    assert.equal(getStickyRiceWeather(5).kind, 'event');

    // Day 1: fixed 50k, unitVar 10k, price 20k => margin 10k => break-even = 5 portions
    const day1 = STICKY_RICE_DAYS[0];
    assert.equal(calculateBreakEvenPortions(day1, 20_000, day1.tactics[1]), 5);
    // Day 1 Tactic A (+20k) => fixed 70k / 10k = 7 portions
    assert.equal(calculateBreakEvenPortions(day1, 20_000, day1.tactics[0]), 7);
    // Day 4: unitVar 12k, price 15k => margin 3k, fixed 50k => ceil(50/3) = 17 portions
    const day4 = STICKY_RICE_DAYS[3];
    assert.equal(calculateBreakEvenPortions(day4, 15_000, day4.tactics[0]), 17);

    // Full Rank S run
    let s = startStickyRiceGame(createInitialStickyRiceState('2026-12-01T07:00:00Z', 'xoi-s'));
    const plan = [
      { basePortions: 50, unitPrice: 20_000 as const, tacticId: 'A' as const },
      { basePortions: 35, unitPrice: 20_000 as const, tacticId: 'A' as const },
      { basePortions: 35, unitPrice: 20_000 as const, tacticId: 'A' as const },
      { basePortions: 40, unitPrice: 20_000 as const, tacticId: 'A' as const },
      { basePortions: 50, unitPrice: 20_000 as const, tacticId: 'B' as const },
      { basePortions: 50, unitPrice: 20_000 as const, tacticId: 'A' as const },
      { basePortions: 50, unitPrice: 20_000 as const, tacticId: 'A' as const },
    ];
    for (let i = 0; i < 7; i += 1) {
      s = confirmStickyRiceDay(s, { ...plan[i], dayNumber: i + 1 }).state;
      s = advanceStickyRiceDay(s).state;
    }
    const rankS = calculateStickyRiceRank(s);
    assert.equal(rankS.rank, 'S', `Expected Rank S for optimal Sticky Rice run, got ${rankS.rank} (profit=${s.totalProfit}, waste=${rankS.wasteRate})`);

    // Loss run -> Rank F
    const lossState = { ...s, totalProfit: -120_000, cash: 880_000 };
    assert.equal(calculateStickyRiceRank(lossState).rank, 'F');
    console.log('✓ Test 2 passed: Sticky Rice weather, break-even math & Rank S/F verified.');
  }

  // -------------------------------------------------------------------------
  // 3. JOB LOSS: Random Events, Idempotency & Rank S/F
  // -------------------------------------------------------------------------
  {
    let j = startJobLossGame(
      createInitialJobLossState('2026-12-01T08:00:00Z', 'job-s', makeSeededRng([0.0, 0.5, 0.9]))
    );
    const strongChoices: JobLossOptionId[] = ['A', 'A', 'A', 'A', 'A', 'B'];
    let eventsResolved = 0;

    for (let stage = 1; stage <= 6; stage += 1) {
      const ev = getPendingJobLossRandomEvent(j, stage);
      if (ev) {
        const res = applyJobLossRandomEvent(j, stage);
        assert.equal(res.applied, true);
        j = res.state;
        eventsResolved += 1;

        const dup = applyJobLossRandomEvent(j, stage);
        assert.equal(dup.applied, false);
        assert.equal(dup.reason, 'already-resolved');
      }
      j = applyJobLossChoice(j, stage, strongChoices[stage - 1]).state;
      j = advanceJobLossStage(j).state;
    }

    assert.equal(eventsResolved, 2);
    const rankInfo = calculateJobLossRank(j);
    assert.equal(rankInfo.rank, 'S', `Expected Rank S for strong Job Loss run, got ${rankInfo.rank} (cash=${j.cash}, job=${j.jobSearchProgress})`);

    // Risky debt run -> Rank F
    const riskyState = { ...j, usedRiskyDebt: true, debt: 2_400_000 };
    assert.equal(calculateJobLossRank(riskyState).rank, 'F');

    // Backward compatibility: legacy state without random events validates cleanly
    const legacyJob = { ...j };
    delete legacyJob.scheduledRandomEvents;
    delete legacyJob.resolvedRandomEvents;
    assert.ok(validateJobLossState(legacyJob) !== null);
    console.log('✓ Test 3 passed: Job Loss random events, idempotency, Rank S/F & legacy compat.');
  }

  // -------------------------------------------------------------------------
  // 4. CREDIT CARD: Total Actual Cost vs Original Spent & Rank S/A/F
  // -------------------------------------------------------------------------
  {
    // Rank S: Spend 2,000,000đ essential & pay 100% every cycle -> 0đ interest, 0đ fee
    let cc = startCreditCardGame(createInitialCreditCardState('2026-12-01T08:00:00Z', 'cc-s'));
    cc = confirmCreditCardCycle(cc, {
      cycleNumber: 1,
      newPurchases: 2_000_000,
      purchaseSummary: 'Khóa học chuyên môn',
      paymentPlanId: 'full',
    }).state;
    cc = advanceCreditCardCycle(cc).state;
    cc = confirmCreditCardCycle(cc, {
      cycleNumber: 2,
      newPurchases: 0,
      purchaseSummary: 'Khóa chi tiêu',
      paymentPlanId: 'full',
    }).state;
    cc = advanceCreditCardCycle(cc).state;
    cc = confirmCreditCardCycle(cc, {
      cycleNumber: 3,
      newPurchases: 0,
      purchaseSummary: 'Không quẹt thêm',
      paymentPlanId: 'full',
    }).state;
    cc = advanceCreditCardCycle(cc).state;

    const ccRankS = calculateCreditCardRank(cc);
    assert.equal(ccRankS.rank, 'S');
    assert.equal(ccRankS.extraCostFromInterestAndFees, 0);
    assert.equal(ccRankS.totalActualCost, 2_000_000);

    // Rank F: Heavy overspend + minimum/missed payment -> snowball interest + late fee
    let ccFail = startCreditCardGame(createInitialCreditCardState('2026-12-01T08:00:00Z', 'cc-f'));
    ccFail = confirmCreditCardCycle(ccFail, {
      cycleNumber: 1,
      newPurchases: 7_500_000,
      purchaseSummary: 'Điện thoại + khóa học',
      paymentPlanId: 'minimum',
    }).state;
    ccFail = advanceCreditCardCycle(ccFail).state;
    ccFail = confirmCreditCardCycle(ccFail, {
      cycleNumber: 2,
      newPurchases: 1_500_000,
      purchaseSummary: 'Sale cuối năm',
      paymentPlanId: 'missed',
    }).state;
    ccFail = advanceCreditCardCycle(ccFail).state;
    ccFail = confirmCreditCardCycle(ccFail, {
      cycleNumber: 3,
      newPurchases: 0,
      purchaseSummary: 'Không quẹt thêm',
      paymentPlanId: 'minimum',
    }).state;
    ccFail = advanceCreditCardCycle(ccFail).state;

    const ccRankF = calculateCreditCardRank(ccFail);
    assert.equal(ccRankF.rank, 'F');
    assert.ok(ccRankF.extraCostFromInterestAndFees > 500_000);
    assert.equal(ccRankF.totalActualCost, ccFail.totalPaid + ccFail.currentBalance);
    assert.equal(
      ccRankF.totalActualCost - ccFail.totalSpent,
      ccRankF.extraCostFromInterestAndFees,
      'Total actual cost minus original spending must equal exact total interest + late fees'
    );
    console.log('✓ Test 4 passed: Credit Card Rank S/F & exact compound cost identity verified.');
  }

  // -------------------------------------------------------------------------
  // 5. PERSONAL RECORDS SERVICE: UID Isolation, Idempotency & Corrupt Fallback
  // -------------------------------------------------------------------------
  {
    assert.ok(compareGameRank('S', 'A') > 0);
    assert.equal(formatGameRankBadge('S'), 'Hạng S');
    assert.equal(formatGameRankBadge('F'), 'Thất bại');

    const r1 = recordHardCaseCompletion(
      {
        caseId: BOSS_BATTLE_CONFIG.id,
        runId: 'run-1',
        rank: 'B',
        score: 50_000,
        metricLabel: 'Còn 10.000 đ',
        isWin: true,
      },
      'uid-alpha'
    );
    assert.equal(r1.isNewRecord, true);
    assert.equal(r1.record.bestRank, 'B');
    assert.equal(r1.record.playsCount, 1);

    // Same runId must be idempotent
    const r1Dup = recordHardCaseCompletion(
      {
        caseId: BOSS_BATTLE_CONFIG.id,
        runId: 'run-1',
        rank: 'B',
        score: 50_000,
        metricLabel: 'Còn 10.000 đ',
        isWin: true,
      },
      'uid-alpha'
    );
    assert.equal(r1Dup.isNewRecord, false);
    assert.equal(r1Dup.record.playsCount, 1);

    // Better rank upgrades record and triggers isNewRecord
    const r2 = recordHardCaseCompletion(
      {
        caseId: BOSS_BATTLE_CONFIG.id,
        runId: 'run-2',
        rank: 'S',
        score: 85_000,
        metricLabel: 'Còn 35.000 đ',
        isWin: true,
      },
      'uid-alpha'
    );
    assert.equal(r2.isNewRecord, true);
    assert.equal(r2.record.bestRank, 'S');
    assert.equal(r2.record.playsCount, 2);

    // Worse rank preserves S
    const r3 = recordHardCaseCompletion(
      {
        caseId: BOSS_BATTLE_CONFIG.id,
        runId: 'run-3',
        rank: 'C',
        score: 20_000,
        metricLabel: 'Còn 0 đ',
        isWin: true,
      },
      'uid-alpha'
    );
    assert.equal(r3.isNewRecord, false);
    assert.equal(r3.record.bestRank, 'S');
    assert.equal(r3.record.playsCount, 3);

    // UID isolation
    assert.deepEqual(loadHardCasesRecords('uid-beta'), {});

    // Corrupt localStorage JSON must NOT crash and must auto-clean
    localStorage.setItem('moneycare_academy_hard_cases_records_v1_uid-corrupt', '{broken json!!!');
    assert.deepEqual(loadHardCasesRecords('uid-corrupt'), {});
    assert.equal(
      localStorage.getItem('moneycare_academy_hard_cases_records_v1_uid-corrupt'),
      null,
      'Corrupt JSON key should be safely removed'
    );
    console.log('✓ Test 5 passed: Personal records UID isolation, idempotency & corrupt JSON fallback.');
  }

  // -------------------------------------------------------------------------
  // 6. WEB AUDIO SYNTH: Safe No-Throw in Node & Mute Persistence
  // -------------------------------------------------------------------------
  {
    assert.equal(isGameSoundMuted(), false);
    // Must never throw when AudioContext is absent (Node / blocked autoplay)
    playGameSound('swipe');
    playGameSound('coin');
    playGameSound('spend');
    playGameSound('warning');
    playGameSound('win');
    playGameSound('lose');

    const mutedNow = toggleGameSoundMuted();
    assert.equal(mutedNow, true);
    assert.equal(isGameSoundMuted(), true);
    setGameSoundMuted(false);
    assert.equal(isGameSoundMuted(), false);
    console.log('✓ Test 6 passed: Web Audio synth autoplay-safe & mute persistence verified.');
  }

  console.log('===============================================================');
  console.log('🎉 ALL HARD CASES ARCADE UPGRADE TESTS PASSED!');
  console.log('===============================================================');
}

runHardCasesArcadeTests();
