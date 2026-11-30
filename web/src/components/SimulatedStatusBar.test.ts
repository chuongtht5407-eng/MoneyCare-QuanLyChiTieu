import {
  formatDeviceTimeHHmm,
  shouldShowSimulatedStatusBar,
} from './SimulatedStatusBar';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

console.log('--- Running SimulatedStatusBar Unit Tests ---');

// 1. Live device time formatting (HH:mm, zero-padded, 24h, not hardcoded 9:41)
{
  const morning = new Date(2026, 10, 30, 8, 5, 0);
  const midnight = new Date(2026, 10, 30, 0, 0, 0);
  const afternoon = new Date(2026, 10, 30, 15, 42, 30);
  const lateNight = new Date(2026, 10, 30, 23, 59, 59);

  assert(formatDeviceTimeHHmm(morning) === '08:05', `Expected 08:05, got ${formatDeviceTimeHHmm(morning)}`);
  assert(formatDeviceTimeHHmm(midnight) === '00:00', `Expected 00:00, got ${formatDeviceTimeHHmm(midnight)}`);
  assert(formatDeviceTimeHHmm(afternoon) === '15:42', `Expected 15:42, got ${formatDeviceTimeHHmm(afternoon)}`);
  assert(formatDeviceTimeHHmm(lateNight) === '23:59', `Expected 23:59, got ${formatDeviceTimeHHmm(lateNight)}`);
  console.log('✓ Test 1: formatDeviceTimeHHmm formats live device time accurately in HH:mm');
}

// 2. Desktop / Web responsive preview shows simulated status bar
{
  const desktopWin = shouldShowSimulatedStatusBar({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
    isStandaloneDisplay: false,
    isIosStandalone: false,
    isCoarsePointer: false,
  });
  assert(desktopWin === true, 'Desktop browser should show simulated status bar');

  const desktopDevToolsMobileWidth = shouldShowSimulatedStatusBar({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
    isStandaloneDisplay: false,
    isIosStandalone: false,
    isCoarsePointer: false,
  });
  assert(desktopDevToolsMobileWidth === true, 'Desktop responsive preview should show simulated status bar');
  console.log('✓ Test 2: Desktop web & responsive preview render SimulatedStatusBar');
}

// 3. Real mobile phone & standalone PWA hide simulated status bar (zero duplicate OS bar)
{
  const realIphone = shouldShowSimulatedStatusBar({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
    isStandaloneDisplay: false,
    isIosStandalone: false,
    isCoarsePointer: true,
  });
  assert(realIphone === false, 'Real iPhone Safari must hide simulated status bar');

  const realAndroidPhone = shouldShowSimulatedStatusBar({
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36',
    isStandaloneDisplay: false,
    isIosStandalone: false,
    isCoarsePointer: true,
  });
  assert(realAndroidPhone === false, 'Real Android mobile Chrome must hide simulated status bar');

  const standalonePwa = shouldShowSimulatedStatusBar({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0',
    isStandaloneDisplay: true,
    isIosStandalone: false,
    isCoarsePointer: false,
  });
  assert(standalonePwa === false, 'Standalone PWA must hide simulated status bar');

  const iosStandalonePwa = shouldShowSimulatedStatusBar({
    userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) Safari/604.1',
    isStandaloneDisplay: false,
    isIosStandalone: true,
    isCoarsePointer: true,
  });
  assert(iosStandalonePwa === false, 'iOS standalone web app must hide simulated status bar');
  console.log('✓ Test 3: Real phones & standalone PWA hide SimulatedStatusBar cleanly');
}

console.log('✅ ALL SIMULATED STATUS BAR TESTS PASSED!');
