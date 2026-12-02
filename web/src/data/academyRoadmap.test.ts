import {
  ROADMAP_STAGES,
  ROADMAP_DAYS,
  getDaysByStage,
  getLessonById,
  hasStageAvailableContent,
  isStageUnlocked,
  canAccessLesson,
  getStageProgress,
} from './academyRoadmap';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function buildCompletedMap(start: number, end: number): Record<string, boolean> {
  const map: Record<string, boolean> = {};
  for (let i = start; i <= end; i++) {
    map[`day-${i}`] = true;
  }
  return map;
}

function runAcademyRoadmapTests() {
  console.log('===============================================================');
  console.log('🎓 RUNNING ACADEMY SELF-PACED 90-LESSON ROADMAP DATA TESTS');
  console.log('===============================================================');

  // Test 1: Exactly 4 chapters with exact labels, ranges & titles
  assert(ROADMAP_STAGES.length === 4, `Expected 4 chapters, got ${ROADMAP_STAGES.length}`);
  assert(
    ROADMAP_STAGES[0].label === 'Chương 1' &&
      ROADMAP_STAGES[0].dayStart === 1 &&
      ROADMAP_STAGES[0].dayEnd === 15 &&
      ROADMAP_STAGES[0].title === 'Tiền đi đâu hết rồi?',
    'Chapter 1 metadata mismatch'
  );
  assert(
    ROADMAP_STAGES[1].label === 'Chương 2' &&
      ROADMAP_STAGES[1].dayStart === 16 &&
      ROADMAP_STAGES[1].dayEnd === 30 &&
      ROADMAP_STAGES[1].title === 'Shopee gọi, lý trí có nghe?',
    'Chapter 2 metadata mismatch'
  );
  assert(
    ROADMAP_STAGES[2].label === 'Chương 3' &&
      ROADMAP_STAGES[2].dayStart === 31 &&
      ROADMAP_STAGES[2].dayEnd === 60 &&
      ROADMAP_STAGES[2].title === 'Cuối tháng không ăn mì gói',
    'Chapter 3 metadata mismatch'
  );
  assert(
    ROADMAP_STAGES[3].label === 'Chương 4' &&
      ROADMAP_STAGES[3].dayStart === 61 &&
      ROADMAP_STAGES[3].dayEnd === 90 &&
      ROADMAP_STAGES[3].title === 'Ví chưa giàu nhưng đã trưởng thành',
    'Chapter 4 metadata mismatch'
  );
  console.log('✓ Test 1 passed: 4 chapters with exact labels, titles, and lesson ranges verified.');

  // Test 2: Exact 90 lessons, contiguous 1..90, Firestore-compatible lessonId ('day-1'..'day-90')
  assert(ROADMAP_DAYS.length === 90, `Expected 90 lessons, got ${ROADMAP_DAYS.length}`);
  const seenNumbers = new Set<number>();
  const seenIds = new Set<string>();
  ROADMAP_DAYS.forEach((lesson, idx) => {
    const expectedNum = idx + 1;
    assert(lesson.dayNumber === expectedNum, `Expected lesson ${expectedNum}, got ${lesson.dayNumber}`);
    assert(lesson.lessonId === `day-${expectedNum}`, `Expected lessonId day-${expectedNum}, got ${lesson.lessonId}`);
    assert(!seenNumbers.has(lesson.dayNumber), `Duplicate dayNumber: ${lesson.dayNumber}`);
    assert(!seenIds.has(lesson.lessonId), `Duplicate lessonId: ${lesson.lessonId}`);
    seenNumbers.add(lesson.dayNumber);
    seenIds.add(lesson.lessonId);
  });
  assert(
    getDaysByStage(1).length === 15 &&
      getDaysByStage(2).length === 15 &&
      getDaysByStage(3).length === 30 &&
      getDaysByStage(4).length === 30,
    'Chapter lesson counts must be 15, 15, 30, 30'
  );
  console.log('✓ Test 2 passed: Exact 90 contiguous lessons (15 + 15 + 30 + 30) verified.');

  // Test 3: ALL 90 lessons across Chapters 1-4 have complete, distinct, valid interactive content
  const availableLessons = ROADMAP_DAYS.filter((d) => d.isAvailable);
  const unavailableLessons = ROADMAP_DAYS.filter((d) => !d.isAvailable);
  assert(availableLessons.length === 90, `Expected 90 available lessons across all 4 chapters, got ${availableLessons.length}`);
  assert(unavailableLessons.length === 0, `Expected 0 unavailable lessons, got ${unavailableLessons.length}`);
  assert(hasStageAvailableContent(1) === true, 'Chapter 1 must have available content');
  assert(hasStageAvailableContent(2) === true, 'Chapter 2 must have available content');
  assert(hasStageAvailableContent(3) === true, 'Chapter 3 must have available content');
  assert(hasStageAvailableContent(4) === true, 'Chapter 4 must have available content');

  const allTitles = new Set<string>();
  const allExampleBodies = new Set<string>();
  const allPrompts = new Set<string>();
  const interactionCounts = { quiz: 0, calculation: 0, classification: 0 };

  for (const lesson of ROADMAP_DAYS) {
    assert(lesson.isAvailable === true, `${lesson.lessonId} must be available`);
    assert(Boolean(lesson.content), `${lesson.lessonId} must have full content`);
    const c = lesson.content!;
    assert(c.objectives.length >= 2, `${lesson.lessonId} must have at least 2 learning objectives`);
    assert(c.paragraphs.length >= 2, `${lesson.lessonId} must have at least 2 paragraphs`);
    assert(c.exampleBody.length >= 40, `${lesson.lessonId} must have a real detailed example`);
    assert(c.vibeQuote.length >= 10, `${lesson.lessonId} must have a Ví Bé quote`);
    assert(!allTitles.has(lesson.title), `Duplicate title across 90 lessons: ${lesson.title}`);
    assert(!allExampleBodies.has(c.exampleBody), `Duplicate example body: ${lesson.lessonId}`);
    assert(!allPrompts.has(c.interaction.prompt), `Duplicate prompt: ${lesson.lessonId}`);
    allTitles.add(lesson.title);
    allExampleBodies.add(c.exampleBody);
    allPrompts.add(c.interaction.prompt);

    const interaction = c.interaction;
    interactionCounts[interaction.type] += 1;
    if (interaction.type === 'quiz') {
      assert(interaction.options.length === 3, `${lesson.lessonId} quiz must have 3 options`);
      assert(
        interaction.options.some((o) => o.id === interaction.correctOptionId),
        `${lesson.lessonId} quiz correctOptionId must match an option`
      );
      assert(interaction.explanation.length >= 20, `${lesson.lessonId} quiz must have explanation`);
    } else if (interaction.type === 'calculation') {
      assert(interaction.options.length >= 3, `${lesson.lessonId} calculation must have >= 3 options`);
      assert(
        interaction.options.some((o) => o.value === interaction.correctValue),
        `${lesson.lessonId} calculation correctValue must exist in options`
      );
      assert(interaction.explanation.length >= 20, `${lesson.lessonId} calculation must have explanation`);
    } else {
      assert(interaction.items.length >= 3, `${lesson.lessonId} classification must have >= 3 items`);
      const itemIds = new Set<string>();
      for (const item of interaction.items) {
        assert(!itemIds.has(item.id), `${lesson.lessonId} duplicate classification item id ${item.id}`);
        itemIds.add(item.id);
        assert(
          item.correctCategory === 'need' || item.correctCategory === 'want',
          `${lesson.lessonId} invalid classification category`
        );
      }
      assert(interaction.summaryExplanation.length >= 20, `${lesson.lessonId} must have summaryExplanation`);
    }
  }

  // Spot-check original Lessons 1-3 preserved + new chapters diverse interaction types
  assert(getLessonById('day-1')?.content?.interaction.type === 'quiz', 'Lesson 1 must remain quiz');
  const l2Interaction = getLessonById('day-2')?.content?.interaction;
  assert(
    l2Interaction?.type === 'calculation' && l2Interaction.correctValue === 900000,
    'Lesson 2 must remain 900,000 VND calculation'
  );
  assert(getLessonById('day-3')?.content?.interaction.type === 'classification', 'Lesson 3 must remain classification');
  assert(getLessonById('day-17')?.content?.interaction.type === 'calculation', 'Lesson 17 must be 50/30/20 calculation');
  assert(getLessonById('day-33')?.content?.interaction.type === 'calculation', 'Lesson 33 must be emergency fund calculation');
  assert(getLessonById('day-62')?.content?.interaction.type === 'calculation', 'Lesson 62 must be compound interest calculation');
  assert(getLessonById('day-90')?.content?.interaction.type === 'classification', 'Lesson 90 must be graduation classification');
  console.log(
    `✓ Test 3 passed: All 90/90 lessons have distinct, verified interactive content (quiz=${interactionCounts.quiz}, calc=${interactionCounts.calculation}, class=${interactionCounts.classification}).`
  );

  // Test 4: Self-paced out-of-order access inside unlocked Chapter 1 (ZERO time/day/order lock)
  assert(canAccessLesson('day-1', {}) === true, 'day-1 must be accessible with 0 completed');
  assert(canAccessLesson('day-5', {}) === true, 'day-5 must be accessible BEFORE completing day-1..4');
  assert(canAccessLesson('day-15', {}) === true, 'day-15 must be accessible BEFORE completing day-1..14');
  assert(canAccessLesson('day-16', {}) === false, 'day-16 (locked Chapter 2) must be blocked');
  assert(canAccessLesson('day-31', {}) === false, 'day-31 (locked Chapter 3) must be blocked');
  assert(canAccessLesson('day-61', {}) === false, 'day-61 (locked Chapter 4) must be blocked');
  assert(canAccessLesson('day-90', {}) === false, 'day-90 (locked Chapter 4) must be blocked');
  assert(canAccessLesson('invalid-lesson', {}) === false, 'Invalid lesson ID must be blocked');
  console.log('✓ Test 4 passed: Self-paced out-of-order access inside Chapter 1 works without date/time lock.');

  // Test 5: Pure progress-based Chapter unlocking & immediate access once unlocked
  assert(isStageUnlocked(1, {}) === true, 'Chapter 1 must be unlocked by default');
  assert(isStageUnlocked(2, {}) === false, 'Chapter 2 must be locked at 0/15');

  const ch1Fourteen = buildCompletedMap(1, 14);
  assert(
    isStageUnlocked(2, ch1Fourteen) === false,
    'Chapter 2 MUST stay locked at 14/15 lessons completed in Chapter 1'
  );
  assert(canAccessLesson('day-16', ch1Fourteen) === false, 'day-16 must stay blocked at 14/15');

  const ch1AllFifteen = buildCompletedMap(1, 15);
  assert(
    isStageUnlocked(2, ch1AllFifteen) === true,
    'Chapter 2 MUST unlock immediately once 15/15 lessons of Chapter 1 are completed'
  );
  assert(canAccessLesson('day-16', ch1AllFifteen) === true, 'day-16 must be immediately openable once Ch.2 unlocks');
  assert(canAccessLesson('day-30', ch1AllFifteen) === true, 'day-30 must be openable out-of-order inside unlocked Ch.2');
  assert(
    isStageUnlocked(3, ch1AllFifteen) === false && canAccessLesson('day-31', ch1AllFifteen) === false,
    'Chapter 3 must stay locked until 15/15 of Chapter 2 are completed'
  );

  const ch1And2Done = buildCompletedMap(1, 30);
  assert(isStageUnlocked(3, ch1And2Done) === true, 'Chapter 3 must unlock after 15/15 of Chapter 2');
  assert(canAccessLesson('day-31', ch1And2Done) === true, 'day-31 must be immediately openable once Ch.3 unlocks');
  assert(canAccessLesson('day-60', ch1And2Done) === true, 'day-60 must be openable out-of-order inside unlocked Ch.3');
  assert(isStageUnlocked(4, ch1And2Done) === false, 'Chapter 4 must stay locked at 0/30 of Chapter 3');

  const ch3TwentyNine = buildCompletedMap(1, 59);
  assert(isStageUnlocked(4, ch3TwentyNine) === false, 'Chapter 4 must stay locked at 29/30 of Chapter 3');
  assert(canAccessLesson('day-61', ch3TwentyNine) === false, 'day-61 must stay blocked at 29/30 of Chapter 3');

  const ch1To3Done = buildCompletedMap(1, 60);
  assert(isStageUnlocked(4, ch1To3Done) === true, 'Chapter 4 must unlock after 30/30 of Chapter 3');
  assert(canAccessLesson('day-61', ch1To3Done) === true, 'day-61 must be immediately openable once Ch.4 unlocks');
  assert(canAccessLesson('day-90', ch1To3Done) === true, 'day-90 must be openable inside unlocked Ch.4');
  assert(isStageUnlocked(99, ch1To3Done) === false, 'Invalid chapter ID must be blocked');
  console.log('✓ Test 5 passed: Exact chapter unlock thresholds & full lesson access (Ch.1 -> Ch.2 -> Ch.3 -> Ch.4) verified.');

  // Test 6: Progress stats math across all 4 chapters
  const stats0 = getStageProgress(1, {});
  assert(
    stats0.completedCount === 0 &&
      stats0.totalDays === 15 &&
      stats0.availableCount === 15 &&
      stats0.progressPercent === 0 &&
      stats0.isCompleted === false,
    'Initial Chapter 1 stats mismatch'
  );

  const statsCh2 = getStageProgress(2, {});
  assert(statsCh2.totalDays === 15 && statsCh2.availableCount === 15, 'Chapter 2 must have 15/15 available lessons');
  const statsCh3 = getStageProgress(3, {});
  assert(statsCh3.totalDays === 30 && statsCh3.availableCount === 30, 'Chapter 3 must have 30/30 available lessons');
  const statsCh4 = getStageProgress(4, {});
  assert(statsCh4.totalDays === 30 && statsCh4.availableCount === 30, 'Chapter 4 must have 30/30 available lessons');

  const stats15 = getStageProgress(1, ch1AllFifteen);
  assert(stats15.completedCount === 15 && stats15.progressPercent === 100 && stats15.isCompleted === true, '15/15 must be 100% and isCompleted=true');
  console.log('✓ Test 6 passed: Chapter progress & availability calculations verified for all 4 chapters.');

  console.log('===============================================================');
  console.log('🎉 ALL ACADEMY SELF-PACED 90-LESSON ROADMAP DATA TESTS PASSED!');
  console.log('===============================================================');
}

runAcademyRoadmapTests();
