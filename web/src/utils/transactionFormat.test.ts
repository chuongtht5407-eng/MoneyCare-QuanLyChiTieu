import assert from 'node:assert/strict';
import {
  getLocalIsoDate,
  formatVietnameseDateDisplay,
  getRelativeDateLabel,
  formatTransactionDateGroupLabel,
  formatTransactionSubtitle,
  parseAndFormatVndInput,
  applyVndInputEdit,
  deleteVndDigitAcrossSeparator,
} from './transactionFormat';

function runTests() {
  console.log('=== RUNNING TRANSACTION FORMAT & DATE UTILITY TESTS ===');

  const refDate = new Date(2026, 10, 28, 1, 30, 0); // 2026-11-28 01:30 local (critical early-morning UTC boundary)

  // Test 1: Local ISO date has zero UTC drift
  assert.equal(getLocalIsoDate(refDate), '2026-11-28');
  console.log('✓ Test 1 passed: getLocalIsoDate avoids UTC early-morning off-by-one bug.');

  // Test 2: Vietnamese dd/MM/yyyy formatting
  assert.equal(formatVietnameseDateDisplay('2026-11-28'), '28/11/2026');
  assert.equal(formatVietnameseDateDisplay('2026-01-05'), '05/01/2026');
  console.log('✓ Test 2 passed: formatVietnameseDateDisplay outputs dd/MM/yyyy.');

  // Test 3: Relative date labels & group headings match actual transaction date
  assert.equal(getRelativeDateLabel('2026-11-28', refDate), 'Hôm nay');
  assert.equal(getRelativeDateLabel('2026-11-27', refDate), 'Hôm qua');
  assert.equal(getRelativeDateLabel('2026-11-26', refDate), '26/11/2026');
  assert.equal(formatTransactionDateGroupLabel('2026-11-28', refDate), 'Hôm nay, 28/11');
  assert.equal(formatTransactionDateGroupLabel('2026-11-27', refDate), 'Hôm qua, 27/11');
  assert.equal(formatTransactionDateGroupLabel('2026-11-26', refDate), '26/11/2026');
  console.log('✓ Test 3 passed: Relative date labels and group headers stay consistent.');

  // Test 4: Eliminates stale "Hôm nay" stored in formattedTime for older transactions
  assert.equal(
    formatTransactionSubtitle(
      { date: '2026-11-27', formattedTime: 'Hôm nay', note: '' },
      { mode: 'grouped', referenceDate: refDate }
    ),
    'Hôm qua'
  );
  assert.equal(
    formatTransactionSubtitle(
      { date: '2026-11-26', formattedTime: 'Hôm nay', note: '' },
      { mode: 'grouped', referenceDate: refDate }
    ),
    '26/11/2026'
  );
  assert.equal(
    formatTransactionSubtitle(
      { date: '2026-11-27', formattedTime: 'Hôm nay', note: 'Tiền điện nước' },
      { mode: 'grouped', referenceDate: refDate }
    ),
    'Tiền điện nước'
  );
  assert.equal(
    formatTransactionSubtitle(
      { date: '2026-11-27', formattedTime: 'Hôm nay, 14:20', note: '' },
      { mode: 'recent', referenceDate: refDate }
    ),
    'Hôm qua, 14:20'
  );
  assert.equal(
    formatTransactionSubtitle(
      { date: '2026-11-28', formattedTime: 'Hôm nay', note: 'Áo thun' },
      { mode: 'recent', referenceDate: refDate }
    ),
    'Hôm nay · Áo thun'
  );
  console.log('✓ Test 4 passed: Stale "Hôm nay" never appears on yesterday or older transactions.');

  // Test 5: Vietnamese VND input parser & mandatory formatting table
  const mandatoryTable: Array<[string, string, number]> = [
    ['4', '4', 4],
    ['40', '40', 40],
    ['400', '400', 400],
    ['4000', '4.000', 4000],
    ['40000', '40.000', 40000],
    ['400000', '400.000', 400000],
    ['4000000', '4.000.000', 4000000],
    ['200000', '200.000', 200000],
    ['10000000', '10.000.000', 10000000],
  ];
  for (const [input, expectedDisplay, expectedNum] of mandatoryTable) {
    const res = parseAndFormatVndInput(input);
    assert.equal(res.displayValue, expectedDisplay, `Expected ${input} -> ${expectedDisplay}`);
    assert.equal(res.numericValue, expectedNum, `Expected numeric ${expectedNum}`);
    assert.equal(res.rawDigits, String(expectedNum));
  }
  assert.deepEqual(parseAndFormatVndInput('250.000 đ'), {
    numericValue: 250000,
    rawDigits: '250000',
    displayValue: '250.000',
  });
  assert.deepEqual(parseAndFormatVndInput('1,500,000'), {
    numericValue: 1500000,
    rawDigits: '1500000',
    displayValue: '1.500.000',
  });
  assert.deepEqual(parseAndFormatVndInput('000500'), {
    numericValue: 500,
    rawDigits: '500',
    displayValue: '500',
  });
  assert.deepEqual(parseAndFormatVndInput('0'), {
    numericValue: 0,
    rawDigits: '0',
    displayValue: '0',
  });
  assert.deepEqual(parseAndFormatVndInput(''), {
    numericValue: 0,
    rawDigits: '',
    displayValue: '',
  });
  assert.deepEqual(parseAndFormatVndInput('-abc!@#'), {
    numericValue: 0,
    rawDigits: '',
    displayValue: '',
  });
  console.log('✓ Test 5 passed: Mandatory VND table (4 -> 4.000.000, 10.000.000) & pasting verified.');

  // Test 6: Sequential keystroke simulation for "4000000" (strictly zero duplication of '4')
  {
    let display = '';
    let caret = 0;
    const expectedSteps = ['4', '40', '400', '4.000', '40.000', '400.000', '4.000.000'];
    const keys = ['4', '0', '0', '0', '0', '0', '0'];
    keys.forEach((key, idx) => {
      const nextRaw = display.slice(0, caret) + key + display.slice(caret);
      const res = applyVndInputEdit(nextRaw, caret + 1);
      display = res.displayValue;
      caret = res.nextCaretPos;
      assert.equal(display, expectedSteps[idx], `Step ${idx + 1} expected ${expectedSteps[idx]}, got ${display}`);
      assert.equal(caret, display.length, `Step ${idx + 1} caret should track end of string`);
    });
    assert.equal(display, '4.000.000');
  }
  console.log('✓ Test 6 passed: Typing 4000000 keystroke-by-keystroke yields exactly 4.000.000 with zero duplication.');

  // Test 7: Mid-string insertion & Backspace/Delete across thousand separator '.'
  {
    // Insert '5' after "4.0" in "4.000.000" -> "40.500.000", caret right after '5' (index 4)
    const midInsert = applyVndInputEdit('4.0500.000', 4);
    assert.equal(midInsert.displayValue, '40.500.000');
    assert.equal(midInsert.numericValue, 40500000);
    assert.equal(midInsert.nextCaretPos, 4);

    // Backspace right after '.' in "14.|000" removes '4' -> "1.000", caret after '1' (index 1)
    const bsOverDot = deleteVndDigitAcrossSeparator('14.000', 3, 'backward');
    assert.ok(bsOverDot, 'Backspace over dot should return edit result');
    assert.equal(bsOverDot.displayValue, '1.000');
    assert.equal(bsOverDot.numericValue, 1000);
    assert.equal(bsOverDot.nextCaretPos, 1);

    // Delete right before '.' in "4|.000" removes first '0' -> "400", caret stays at index 1
    const delOverDot = deleteVndDigitAcrossSeparator('4.000', 1, 'forward');
    assert.ok(delOverDot, 'Delete over dot should return edit result');
    assert.equal(delOverDot.displayValue, '400');
    assert.equal(delOverDot.numericValue, 400);
    assert.equal(delOverDot.nextCaretPos, 1);
  }
  console.log('✓ Test 7 passed: Mid-string edit and Backspace/Delete across dots preserve caret cleanly.');

  console.log('🎉 ALL TRANSACTION FORMAT & DATE UTILITY TESTS PASSED!');
}

runTests();
