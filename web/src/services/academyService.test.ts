import {
  AcademyDailyRecord,
  AcademyProgress,
  AcademyStorageAdapter,
  calculateLevelInfo,
  calculateNewStreak,
  fetchAcademyProgress,
  getEffectiveCurrentStreak,
  getVietnamDateKey,
  getYesterdayDateKey,
  selectAuthoritativeProgress,
  submitDailyQuiz,
  submitDailyQuizWithAdapter,
} from './academyService';

// Polyfill localStorage for Node test environment
const memoryStore: Record<string, string> = {};
if (typeof localStorage === 'undefined') {
  (global as unknown as { localStorage: Storage }).localStorage = {
    getItem: (key: string) => (key in memoryStore ? memoryStore[key] : null),
    setItem: (key: string, val: string) => {
      memoryStore[key] = val;
    },
    removeItem: (key: string) => {
      delete memoryStore[key];
    },
    clear: () => {
      Object.keys(memoryStore).forEach((k) => delete memoryStore[k]);
    },
    key: (i: number) => Object.keys(memoryStore)[i] || null,
    get length() {
      return Object.keys(memoryStore).length;
    },
  };
}

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function createMockCloudAdapter(
  initialProgress: AcademyProgress | null = null,
  initialDaily: Record<string, AcademyDailyRecord> = {}
) {
  let cloudProgress: AcademyProgress | null = initialProgress ? { ...initialProgress } : null;
  const cloudDaily: Record<string, AcademyDailyRecord> = { ...initialDaily };
  let txCount = 0;

  const adapter: AcademyStorageAdapter = {
    readDaily: async (dateKey) => cloudDaily[dateKey] ?? null,
    readProgress: async () => (cloudProgress ? { ...cloudProgress } : null),
    runAtomicSubmit: async (dateKey, buildNext) => {
      txCount += 1;
      const existingDaily = cloudDaily[dateKey] ?? null;
      const existingProgress = cloudProgress ? { ...cloudProgress } : null;
      const built = buildNext(existingDaily, existingProgress);
      if (!built.alreadyCompleted) {
        cloudDaily[dateKey] = built.dailyRecord;
        cloudProgress = built.progress;
      }
      return built;
    },
  };

  return {
    adapter,
    getProgress: () => cloudProgress,
    getDaily: (dateKey: string) => cloudDaily[dateKey] ?? null,
    getTxCount: () => txCount,
  };
}

async function runAcademyServiceTests() {
  console.log('====================================================');
  console.log('🤖 RUNNING ACADEMY SERVICE & STREAK INTEGRITY TESTS');
  console.log('====================================================');

  // Test 1: Level Formula & XP Calculation
  const l1 = calculateLevelInfo(0);
  assert(l1.level === 1 && l1.progressPercent === 0, `Expected L1 0%, got L${l1.level} ${l1.progressPercent}%`);
  const l2 = calculateLevelInfo(150);
  assert(l2.level === 2 && l2.progressPercent === 50, `Expected L2 50%, got L${l2.level} ${l2.progressPercent}%`);
  const l3 = calculateLevelInfo(320);
  assert(l3.level === 4 && l3.progressPercent === 20, `Expected L4 20%, got L${l3.level} ${l3.progressPercent}%`);
  console.log('✓ Test 1 passed: XP & Level formulas verified.');

  // Test 2: Asia/Ho_Chi_Minh Timezone near 00:00 boundary & month/year rollovers
  // 2026-11-29T16:59:59Z == 2026-11-29 23:59:59 Asia/Ho_Chi_Minh
  const beforeVnMidnight = new Date('2026-11-29T16:59:59.000Z');
  assert(
    getVietnamDateKey(beforeVnMidnight) === '2026-11-29',
    `Expected 2026-11-29 at 23:59:59 VN, got ${getVietnamDateKey(beforeVnMidnight)}`
  );
  // 2026-11-29T17:00:01Z == 2026-11-30 00:00:01 Asia/Ho_Chi_Minh
  const afterVnMidnight = new Date('2026-11-29T17:00:01.000Z');
  assert(
    getVietnamDateKey(afterVnMidnight) === '2026-11-30',
    `Expected 2026-11-30 at 00:00:01 VN, got ${getVietnamDateKey(afterVnMidnight)}`
  );
  assert(getYesterdayDateKey('2026-11-30') === '2026-11-29', 'Yesterday of 2026-11-30 must be 2026-11-29');
  assert(getYesterdayDateKey('2026-03-01') === '2026-02-28', 'Month rollover failed');
  assert(getYesterdayDateKey('2027-01-01') === '2026-12-31', 'Year rollover failed');
  console.log('✓ Test 2 passed: Asia/Ho_Chi_Minh timezone boundary (23:59:59 -> 00:00:01 VN) & rollovers verified.');

  // Test 3: Streak 3 -> 4 on consecutive valid day & full 27->28->29->30 sequence
  assert(calculateNewStreak('2026-11-29', '2026-11-30', 3) === 4, 'Streak 3 -> 4 failed');
  const seqCloud = createMockCloudAdapter();
  const days = ['2026-11-27', '2026-11-28', '2026-11-29', '2026-11-30'];
  for (let i = 0; i < days.length; i++) {
    const res = await submitDailyQuizWithAdapter(seqCloud.adapter, days[i], `q-${i + 1}`, 'A', true);
    assert(res.isFirstSubmission === true, `Day ${days[i]} should be first submission`);
    assert(res.progress.currentStreak === i + 1, `Day ${days[i]} expected streak ${i + 1}, got ${res.progress.currentStreak}`);
    assert(res.progress.longestStreak === i + 1, `Day ${days[i]} expected longest ${i + 1}`);
    assert(res.progress.totalXP === (i + 1) * 20, `Day ${days[i]} expected XP ${(i + 1) * 20}`);
  }
  console.log('✓ Test 3 passed: Streak 3 -> 4 and consecutive 27..30/11/2026 -> Streak 4 verified.');

  // Test 4: Same-day re-open / re-submit NEVER drops Streak and NEVER double-awards XP
  const repeatRes = await submitDailyQuizWithAdapter(seqCloud.adapter, '2026-11-30', 'q-4', 'B', false);
  assert(repeatRes.isFirstSubmission === false, 'Repeat same-day submit must not be first submission');
  assert(repeatRes.earnedXP === 0, 'Repeat same-day submit must award 0 XP');
  assert(repeatRes.progress.currentStreak === 4, `Repeat submit dropped streak to ${repeatRes.progress.currentStreak}`);
  assert(repeatRes.progress.totalXP === 80, `Repeat submit altered XP to ${repeatRes.progress.totalXP}`);
  // Clock-skew protection (device clock behind lastCompletedDate)
  assert(
    calculateNewStreak('2026-11-30', '2026-11-29', 4) === 4,
    'Clock skew behind lastCompletedDate must not drop streak to 1'
  );
  console.log('✓ Test 4 passed: Same-day repeat & concurrent tx guard preserve Streak=4 and block double XP.');

  // Test 5: Missed day rule (27, 28, skip 29, complete 30) + read-time effective streak
  const gapCloud = createMockCloudAdapter();
  await submitDailyQuizWithAdapter(gapCloud.adapter, '2026-11-27', 'q-5', 'A', true);
  await submitDailyQuizWithAdapter(gapCloud.adapter, '2026-11-28', 'q-6', 'B', true);
  const progBeforeDay30 = gapCloud.getProgress()!;
  assert(progBeforeDay30.currentStreak === 2, 'Expected streak 2 after Nov 27-28');
  // On Nov 29 (yesterday was Nov 28), streak is STILL alive (2)
  assert(getEffectiveCurrentStreak(progBeforeDay30, '2026-11-29') === 2, 'Effective streak on Nov 29 should still be 2');
  // On Nov 30 (missed Nov 29), read-time effective streak is 0 (no misleading stale 2 -> 1 shock!)
  assert(getEffectiveCurrentStreak(progBeforeDay30, '2026-11-30') === 0, 'Effective streak on Nov 30 after missing Nov 29 must be 0');
  const day30Res = await submitDailyQuizWithAdapter(gapCloud.adapter, '2026-11-30', 'q-8', 'A', true);
  assert(day30Res.progress.currentStreak === 1, 'Expected streak 1 after skipping Nov 29');
  assert(day30Res.progress.longestStreak === 2, 'Longest streak 2 must be preserved');
  assert(day30Res.progress.totalXP === 60, 'XP must still accumulate cleanly (60 XP)');
  console.log('✓ Test 5 passed: Missed day (27-28, skip 29, complete 30) resets to 1 cleanly & shows 0 before submit.');

  // Test 6: Cloud-authoritative resolution (stale local cache NEVER overwrites Cloud)
  const cloudTruth: AcademyProgress = {
    totalXP: 190,
    currentStreak: 3,
    longestStreak: 5,
    lastCompletedDate: '2026-11-29',
    updatedAt: '2026-11-29T10:00:00.000Z',
  };
  const staleLocal: AcademyProgress = {
    totalXP: 20,
    currentStreak: 1,
    longestStreak: 1,
    lastCompletedDate: '2026-11-27',
    updatedAt: '2026-11-27T10:00:00.000Z',
  };
  const resolved = selectAuthoritativeProgress(cloudTruth, staleLocal);
  assert(
    resolved.currentStreak === 3 && resolved.totalXP === 190 && resolved.lastCompletedDate === '2026-11-29',
    'Cloud progress must override stale local cache'
  );
  console.log('✓ Test 6 passed: Stale local cache cannot overwrite authoritative Cloud progress.');

  // Test 7: Concurrent double-click race guard + reload/tab-switch stability (local mode)
  localStorage.clear();
  const raceDate = '2026-11-25';
  const [rA, rB] = await Promise.all([
    submitDailyQuiz(raceDate, 'q-1', 'A', true),
    submitDailyQuiz(raceDate, 'q-1', 'A', true),
  ]);
  const awardedCount = Number(rA.isFirstSubmission) + Number(rB.isFirstSubmission);
  const totalAwardedXP = rA.earnedXP + rB.earnedXP;
  assert(awardedCount === 1 && totalAwardedXP === 20, `Concurrent submit awarded ${totalAwardedXP} XP (${awardedCount} times)`);
  assert(rA.progress.currentStreak === 1 && rB.progress.currentStreak === 1, 'Concurrent submit corrupted streak');

  // Simulate reload / tab switch (re-fetching progress does not reset streak)
  const reloadedProg = await fetchAcademyProgress();
  assert(
    reloadedProg.currentStreak === 1 &&
      reloadedProg.totalXP === 20 &&
      reloadedProg.lastCompletedDate === raceDate,
    'Reload/tab switch altered persisted streak or XP'
  );
  // Consecutive next day after reload -> streak 1 -> 2, XP 20 -> 40
  const nextDayRes = await submitDailyQuiz('2026-11-26', 'q-2', 'B', true);
  assert(
    nextDayRes.isFirstSubmission &&
      nextDayRes.progress.currentStreak === 2 &&
      nextDayRes.progress.totalXP === 40,
    'Next-day completion after reload failed to increment streak 1 -> 2'
  );
  console.log('✓ Test 7 passed: Concurrent double-click lock, reload & tab-switch persistence verified.');

  console.log('====================================================');
  console.log('🎉 ALL 7 COMPREHENSIVE STREAK & ACADEMY TESTS PASSED!');
  console.log('====================================================');
}

runAcademyServiceTests().catch((err) => {
  console.error('Academy Service Test Failed:', err);
  process.exit(1);
});
