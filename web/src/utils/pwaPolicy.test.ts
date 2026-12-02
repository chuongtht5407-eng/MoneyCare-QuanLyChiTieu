import assert from 'node:assert/strict';
import { evaluatePwaCacheDecision } from './pwaPolicy';

const APP_ORIGIN = 'https://moneycare-2cde5.web.app';

console.log('=== RUNNING MONEYCARE PWA CACHE & PRIVACY POLICY TESTS ===');

// 1. NEVER cache Firebase / Firestore / Auth / App Check / Gemini AI / reCAPTCHA
const forbiddenUrls = [
  'https://firestore.googleapis.com/v1/projects/moneycare-2cde5/databases/(default)/documents/users/uid1/transactions',
  'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword',
  'https://securetoken.googleapis.com/v1/token',
  'https://firebaseappcheck.googleapis.com/v1/projects/moneycare-2cde5/apps/1:web:exchangeRecaptchaEnterpriseToken',
  'https://firebasevertexai.googleapis.com/v1beta/projects/moneycare-2cde5/models/gemini-3.5-flash-lite:generateContent',
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
  'https://www.google.com/recaptcha/enterprise.js',
  `${APP_ORIGIN}/__/auth/handler`,
  `${APP_ORIGIN}/__/firebase/init.json`,
  `${APP_ORIGIN}/api/transactions`,
  `${APP_ORIGIN}/sw.js`,
];

for (const url of forbiddenUrls) {
  assert.equal(
    evaluatePwaCacheDecision({ url, method: 'GET', appOrigin: APP_ORIGIN }),
    'bypass',
    `MUST bypass private/API URL: ${url}`
  );
  assert.equal(
    evaluatePwaCacheDecision({ url, method: 'POST', appOrigin: APP_ORIGIN }),
    'bypass',
    `MUST bypass POST request: ${url}`
  );
}
console.log('✓ Test 1 passed: All Firestore, Auth, App Check, Gemini AI, reCAPTCHA, and /__/ URLs strictly bypassed.');

// 2. React Router SPA navigation routes use network-first-spa
const spaRoutes = [
  '/',
  '/home',
  '/transactions',
  '/transactions/new',
  '/transactions/tx-123/edit',
  '/analytics',
  '/budget',
  '/profile',
  '/ai-assistant',
  '/academy',
  '/login',
  '/register',
  '/onboarding/1',
];

for (const route of spaRoutes) {
  assert.equal(
    evaluatePwaCacheDecision({
      url: `${APP_ORIGIN}${route}`,
      method: 'GET',
      appOrigin: APP_ORIGIN,
      mode: 'navigate',
    }),
    'network-first-spa',
    `SPA navigation route ${route} should use network-first-spa`
  );
}
console.log('✓ Test 2 passed: All 13 React Router SPA routes use network-first with offline index.html fallback.');

// 3. Static hashed assets & PWA icons use cache-first-static
const staticAssets = [
  '/assets/index-Abc123.js',
  '/assets/index-Def456.css',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/favicon.svg',
  '/manifest.webmanifest',
];

for (const asset of staticAssets) {
  assert.equal(
    evaluatePwaCacheDecision({
      url: `${APP_ORIGIN}${asset}`,
      method: 'GET',
      appOrigin: APP_ORIGIN,
    }),
    'cache-first-static',
    `Static asset ${asset} should use cache-first-static`
  );
}
console.log('✓ Test 3 passed: Static hashed assets, icons, and manifest use cache-first.');

// 4. Non-GET same-origin requests strictly bypassed
for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
  assert.equal(
    evaluatePwaCacheDecision({
      url: `${APP_ORIGIN}/assets/index-Abc123.js`,
      method,
      appOrigin: APP_ORIGIN,
    }),
    'bypass'
  );
}
console.log('✓ Test 4 passed: Non-GET mutations are never cached.');

console.log('🎉 ALL MONEYCARE PWA CACHE & PRIVACY POLICY TESTS PASSED!');
