import assert from 'node:assert/strict';
import { DEFAULT_CATEGORIES } from './categoryService';
import {
  parseAiCaptureJson,
  parseVietnameseAmountSlang,
  analyzeTransactionImage,
  analyzeVoiceTranscript,
} from './aiCaptureService';
import {
  getDaysInMonth,
  getMondayFirstOffset,
  formatCompactVndSigned,
  buildMonthCalendarGrid,
} from '../utils/calendarUtils';
import {
  buildGoogleMapsUrl,
  formatBigDataCloudAddress,
  formatNominatimAddress,
  requestCurrentLocation,
  buildManualLocation,
} from './locationService';
import {
  saveTransactionMedia,
  getTransactionMedia,
  getAllTransactionMediaForUser,
  deleteTransactionMedia,
  __resetMemoryMediaStoreForTests,
} from './transactionMediaService';
import { applyVndInputEdit } from '../utils/transactionFormat';
import { Transaction } from '../types/transaction';

async function runTests() {
  console.log('===============================================================');
  console.log('📸 RUNNING AI CAPTURE, LOCATION, MEDIA & PHOTO CALENDAR TESTS');
  console.log('===============================================================');

  // -------------------------------------------------------------------------
  // TEST 1: AI Receipt JSON Parsing & Strict Anti-Hallucination (0 đ)
  // -------------------------------------------------------------------------
  const receiptJson = JSON.stringify({
    hasDetectedAmount: true,
    amount: 3492000,
    type: 'expense',
    category: 'food',
    date: '2026-12-04',
    note: 'Ăn tối nhà hàng – Phiếu tính tiền',
    confidence: 'high',
  });
  const parsedReceipt = parseAiCaptureJson(receiptJson, DEFAULT_CATEGORIES);
  assert.equal(parsedReceipt.hasDetectedAmount, true);
  assert.equal(parsedReceipt.amount, 3492000);
  assert.equal(parsedReceipt.type, 'expense');
  assert.equal(parsedReceipt.category, 'food');
  assert.equal(parsedReceipt.date, '2026-12-04');
  assert.equal(parsedReceipt.note, 'Ăn tối nhà hàng – Phiếu tính tiền');

  // Anti-hallucination: even if AI erroneously emits a guessed amount when hasDetectedAmount is false,
  // parser MUST force amount === 0 while keeping helpful category/note suggestions
  const freehandHallucinatedJson = `\`\`\`json
  {
    "hasDetectedAmount": false,
    "amount": 55000,
    "type": "expense",
    "category": "Ăn uống",
    "date": null,
    "note": "Ly cà phê sữa đá",
    "confidence": "low"
  }
  \`\`\``;
  const parsedFreehand = parseAiCaptureJson(freehandHallucinatedJson, DEFAULT_CATEGORIES);
  assert.equal(parsedFreehand.hasDetectedAmount, false);
  assert.equal(parsedFreehand.amount, 0, 'Freehand photo MUST strictly enforce amount === 0');
  assert.equal(parsedFreehand.category, 'food', 'Category name matches MoneyCare food ID');
  assert.equal(parsedFreehand.note, 'Ly cà phê sữa đá');

  // Test analyzeTransactionImage via injected mock + offline + error fallback
  const imgReceipt = await analyzeTransactionImage('ZmFrZQ==', 'image/jpeg', DEFAULT_CATEGORIES, {
    isOnline: true,
    generateContentFn: async () => receiptJson,
  });
  assert.equal(imgReceipt.hasDetectedAmount, true);
  assert.equal(imgReceipt.amount, 3492000);

  const imgOffline = await analyzeTransactionImage('ZmFrZQ==', 'image/jpeg', DEFAULT_CATEGORIES, {
    isOnline: false,
  });
  assert.equal(imgOffline.hasDetectedAmount, false);
  assert.equal(imgOffline.amount, 0);

  const imgErrorFallback = await analyzeTransactionImage(
    'ZmFrZQ==',
    'image/jpeg',
    DEFAULT_CATEGORIES,
    {
      isOnline: true,
      generateContentFn: async () => {
        throw new Error('503 Service Unavailable');
      },
    }
  );
  assert.equal(imgErrorFallback.hasDetectedAmount, false);
  assert.equal(imgErrorFallback.amount, 0);
  assert.equal(imgErrorFallback.scanError, true);
  assert.ok(imgErrorFallback.reason && imgErrorFallback.reason.length > 0);
  console.log('✓ Test 1 passed: AI receipt parsing, anti-hallucination (0 đ) & offline/error fallback.');

  // -------------------------------------------------------------------------
  // TEST 2: Vietnamese Voice Slang Parser & Voice Fallback
  // -------------------------------------------------------------------------
  assert.equal(parseVietnameseAmountSlang('45k'), 45_000);
  assert.equal(parseVietnameseAmountSlang('200k'), 200_000);
  assert.equal(parseVietnameseAmountSlang('2 xị'), 200_000);
  assert.equal(parseVietnameseAmountSlang('2 xị rưỡi'), 250_000);
  assert.equal(parseVietnameseAmountSlang('1 củ rưỡi'), 1_500_000);
  assert.equal(parseVietnameseAmountSlang('3 triệu 2'), 3_200_000);
  assert.equal(parseVietnameseAmountSlang('3.492.000đ'), 3_492_000);
  assert.equal(parseVietnameseAmountSlang('Sáng ăn phở 45k, gửi xe 5k'), 50_000);
  assert.equal(parseVietnameseAmountSlang('Hôm nay trời đẹp đi chơi với bạn'), null);

  const voiceOffline = await analyzeVoiceTranscript(
    'Sáng ăn phở 45k, gửi xe 5k',
    DEFAULT_CATEGORIES,
    { isOnline: false }
  );
  assert.equal(voiceOffline.hasDetectedAmount, true);
  assert.equal(voiceOffline.amount, 50_000);
  assert.equal(voiceOffline.type, 'expense');
  assert.equal(voiceOffline.category, 'food');

  const voiceNoAmount = await analyzeVoiceTranscript(
    'Chụp lại ly trà sữa với bạn',
    DEFAULT_CATEGORIES,
    { isOnline: false }
  );
  assert.equal(voiceNoAmount.hasDetectedAmount, false);
  assert.equal(voiceNoAmount.amount, 0);
  assert.equal(voiceNoAmount.note, 'Chụp lại ly trà sữa với bạn');

  const voiceIncome = await analyzeVoiceTranscript(
    'Nhận lương tháng này 1 củ rưỡi',
    DEFAULT_CATEGORIES,
    { isOnline: false }
  );
  assert.equal(voiceIncome.hasDetectedAmount, true);
  assert.equal(voiceIncome.amount, 1_500_000);
  assert.equal(voiceIncome.type, 'income');
  assert.equal(voiceIncome.category, 'salary');
  console.log('✓ Test 2 passed: Vietnamese money slang (45k, 2 xị, 1 củ rưỡi, 3 triệu 2, 3.492.000đ) & voice fallback.');

  // -------------------------------------------------------------------------
  // TEST 3: Calendar Math (Leap Years, Monday-First, Grouping & Compact VND)
  // -------------------------------------------------------------------------
  assert.equal(getDaysInMonth(2024, 2), 29, 'Feb 2024 leap year has 29 days');
  assert.equal(getDaysInMonth(2026, 2), 28, 'Feb 2026 non-leap year has 28 days');
  assert.equal(getDaysInMonth(2026, 12), 31, 'Dec 2026 has 31 days');
  assert.equal(getMondayFirstOffset(2026, 12), 1, 'Dec 1, 2026 is Tuesday (offset 1 from T2)');
  assert.equal(getMondayFirstOffset(2026, 6), 0, 'Jun 1, 2026 is Monday (offset 0)');
  assert.equal(getMondayFirstOffset(2026, 11), 6, 'Nov 1, 2026 is Sunday (offset 6)');

  assert.equal(formatCompactVndSigned(-3_492_000), '-3,5tr');
  assert.equal(formatCompactVndSigned(-45_000), '-45k');
  assert.equal(formatCompactVndSigned(-200_000), '-200k');
  assert.equal(formatCompactVndSigned(3_000_000), '+3tr');
  assert.equal(formatCompactVndSigned(0), '');

  const sampleTxs: Transaction[] = [
    {
      id: 'tx-1',
      type: 'expense',
      amount: 3_492_000,
      categoryId: 'food',
      categoryName: 'Ăn uống',
      date: '2026-12-04',
      formattedTime: '04/12/2026',
      note: 'Ăn tối nhà hàng',
    },
    {
      id: 'tx-2',
      type: 'expense',
      amount: 45_000,
      categoryId: 'food',
      categoryName: 'Ăn uống',
      date: '2026-12-06',
      formattedTime: '06/12/2026',
      note: 'Cà phê',
    },
    {
      id: 'tx-3',
      type: 'income',
      amount: 5_000_000,
      categoryId: 'salary',
      categoryName: 'Lương',
      date: '2026-12-06',
      formattedTime: '06/12/2026',
      note: 'Lương part-time',
    },
  ];
  const grid = buildMonthCalendarGrid(
    2026,
    12,
    sampleTxs,
    {
      'tx-1': {
        compoundKey: 'u1::tx-1',
        uid: 'u1',
        transactionId: 'tx-1',
        thumbnailDataUrl: 'data:image/jpeg;base64,thumb1',
        fullDataUrl: 'data:image/jpeg;base64,full1',
        updatedAt: '2026-12-04T10:00:00Z',
      },
    },
    new Date(2026, 11, 6)
  );
  assert.equal(grid.days.length, 31);
  assert.equal(grid.leadingEmptyCount, 1);
  const dec4 = grid.days[3];
  assert.equal(dec4.isoDate, '2026-12-04');
  assert.equal(dec4.compactAmountLabel, '-3,5tr');
  assert.equal(dec4.photos.length, 1);

  const dec6 = grid.days[5];
  assert.equal(dec6.isToday, true);
  assert.equal(dec6.totalIncome, 5_000_000);
  assert.equal(dec6.totalExpense, 45_000);
  assert.equal(dec6.netAmount, 4_955_000);
  assert.equal(dec6.compactAmountLabel, '+5tr');
  console.log('✓ Test 3 passed: Monthly calendar grid (T2-CN, leap year, grouping & compact VND).');

  // -------------------------------------------------------------------------
  // TEST 4: Screen 2 Amount Input (0 đ -> 55.000 & 4000000 -> 4.000.000)
  // -------------------------------------------------------------------------
  let display = '0';
  let caret = 1;
  for (const ch of '55000') {
    const raw = display.slice(0, caret) + ch + display.slice(caret);
    const edit = applyVndInputEdit(raw, caret + 1);
    display = edit.displayValue;
    caret = edit.nextCaretPos;
  }
  assert.equal(display, '55.000', 'Typing 55000 from default "0" MUST produce "55.000" (no leading 0)');

  display = '';
  caret = 0;
  for (const ch of '4000000') {
    const raw = display.slice(0, caret) + ch + display.slice(caret);
    const edit = applyVndInputEdit(raw, caret + 1);
    display = edit.displayValue;
    caret = edit.nextCaretPos;
  }
  assert.equal(display, '4.000.000', 'Typing 4000000 keystroke-by-keystroke MUST produce "4.000.000"');
  console.log('✓ Test 4 passed: Amount Input transitions (0 đ -> 55.000 & 4000000 -> 4.000.000).');

  // -------------------------------------------------------------------------
  // TEST 5: Location Service (Google Maps URL, Nominatim, GPS Denied, Offline)
  // -------------------------------------------------------------------------
  assert.equal(
    buildGoogleMapsUrl(10.776889, 106.700806),
    'https://www.google.com/maps?q=10.776889,106.700806'
  );
  assert.equal(
    formatNominatimAddress({
      address: { city_district: 'Quận 1', city: 'Thành phố Hồ Chí Minh' },
    }),
    'Q.1, TP.HCM'
  );
  assert.equal(
    formatBigDataCloudAddress({
      city: 'Châu Thành',
      locality: 'Châu Thành',
      principalSubdivision: 'Tây Ninh',
      localityInfo: {
        administrative: [
          { adminLevel: 4, order: 8, name: 'Tây Ninh', description: 'tỉnh thuộc vùng Đông Nam Bộ của Việt Nam' },
          { adminLevel: 6, order: 11, name: 'Châu Thành', description: 'xã thuộc tỉnh Tây Ninh, Việt Nam' },
        ],
      },
    }),
    'Xã Châu Thành, Tây Ninh'
  );
  assert.equal(
    formatBigDataCloudAddress({
      city: 'Thành phố Hồ Chí Minh',
      locality: 'Sài Gòn',
      principalSubdivision: 'Thành phố Hồ Chí Minh',
      localityInfo: {
        administrative: [
          { adminLevel: 4, order: 8, name: 'Thành phố Hồ Chí Minh', description: 'thành phố trực thuộc trung ương của Việt Nam' },
          { adminLevel: 6, order: 11, name: 'Sài Gòn', description: 'trung tâm hành chính, phường thuộc Thành phố Hồ Chí Minh, Việt Nam' },
        ],
      },
    }),
    'Phường Sài Gòn, TP.HCM'
  );
  assert.equal(
    formatBigDataCloudAddress({
      city: 'Hà Nội',
      locality: 'Hoàn Kiếm',
      principalSubdivision: 'Hà Nội',
      localityInfo: {
        administrative: [
          { adminLevel: 4, order: 8, name: 'Hà Nội', description: 'thủ đô của Việt Nam' },
          { adminLevel: 6, order: 11, name: 'Hoàn Kiếm', description: 'phường nội thành Hà Nội, Việt Nam' },
        ],
      },
    }),
    'Phường Hoàn Kiếm, Hà Nội'
  );

  const deniedRes = await requestCurrentLocation({
    geolocation: {
      getCurrentPosition: (_ok, err) => err?.({ code: 1 } as GeolocationPositionError),
    },
  });
  assert.equal(deniedRes.location, null);
  assert.ok(deniedRes.errorMessage && deniedRes.errorMessage.includes('từ chối'));

  const offlineGpsRes = await requestCurrentLocation({
    isOnline: false,
    geolocation: {
      getCurrentPosition: (ok) =>
        ok({
          coords: { latitude: 10.7769, longitude: 106.7009 },
        } as GeolocationPosition),
    },
  });
  assert.ok(offlineGpsRes.location !== null);
  assert.equal(
    offlineGpsRes.location.googleMapsUrl,
    'https://www.google.com/maps?q=10.7769,106.7009'
  );
  assert.equal(offlineGpsRes.location.label, '10.7769, 106.7009');

  const manualLoc = buildManualLocation('Chợ Bến Thành, Q.1');
  assert.ok(manualLoc !== null);
  assert.ok(manualLoc.googleMapsUrl.includes('google.com/maps/search'));
  console.log('✓ Test 5 passed: Location Service (Google Maps URL, Nominatim & offline/denied fallbacks).');

  // -------------------------------------------------------------------------
  // TEST 6: Transaction Media Service (UID Isolation & Delete Cleanup)
  // -------------------------------------------------------------------------
  __resetMemoryMediaStoreForTests();
  await saveTransactionMedia(
    'tx-alpha',
    {
      fullDataUrl: 'data:image/jpeg;base64,fullA',
      thumbnailDataUrl: 'data:image/jpeg;base64,thumbA',
      location: offlineGpsRes.location,
    },
    'uid-user-A'
  );
  await saveTransactionMedia(
    'tx-beta',
    {
      fullDataUrl: 'data:image/jpeg;base64,fullB',
      thumbnailDataUrl: 'data:image/jpeg;base64,thumbB',
    },
    'uid-user-B'
  );

  const userAMap = await getAllTransactionMediaForUser('uid-user-A');
  const userBMap = await getAllTransactionMediaForUser('uid-user-B');
  assert.equal(Object.keys(userAMap).length, 1);
  assert.equal(Boolean(userAMap['tx-alpha']), true);
  assert.equal(Boolean(userAMap['tx-beta']), false, 'UID isolation enforced');
  assert.equal(Object.keys(userBMap).length, 1);

  await deleteTransactionMedia('tx-alpha', 'uid-user-A');
  const afterDel = await getTransactionMedia('tx-alpha', 'uid-user-A');
  assert.equal(afterDel, null, 'Media record deleted cleanly');
  console.log('✓ Test 6 passed: Transaction Media Service UID isolation & cleanup.');

  console.log('===============================================================');
  console.log('🎉 ALL AI CAPTURE, LOCATION, MEDIA & PHOTO CALENDAR TESTS PASSED!');
  console.log('===============================================================');
}

runTests().catch((err) => {
  console.error('❌ TEST FAILED:', err);
  process.exit(1);
});
