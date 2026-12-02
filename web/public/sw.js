/**
 * MoneyCare V3 PWA Service Worker
 *
 * Security & Privacy Cache Policy:
 * - ONLY caches same-origin static shell files (/index.html, /assets/*, /icons/*, /favicon.svg, /manifest.webmanifest).
 * - Precaches the exact built JS/CSS bundles on install so the installed PWA boots cleanly offline even after first visit.
 * - NEVER caches non-GET requests (POST/PUT/DELETE/PATCH).
 * - NEVER caches Firebase Auth, Cloud Firestore, Firebase App Check, Firebase AI Logic (Gemini),
 *   reCAPTCHA Enterprise, /__/auth/*, /__/firebase/*, or any cross-origin API response.
 * - SPA navigation uses Network-First with offline fallback to cached /index.html so React Router
 *   deep links (/?source=pwa, /home, /transactions, /academy, /ai-assistant, ...) always resolve cleanly.
 */

const CACHE_NAME = 'moneycare-v3-static-__BUILD_HASH__';
const BUILD_ASSETS = /*__PRECACHE_ASSETS__*/ [];

const APP_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon-180.png',
  ...BUILD_ASSETS,
];

const NEVER_CACHE_HOST_PATTERNS = [
  'firestore.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'firebaseappcheck.googleapis.com',
  'firebasevertexai.googleapis.com',
  'generativelanguage.googleapis.com',
  'firebasestorage.googleapis.com',
  'firebaseinstallations.googleapis.com',
  'googleapis.com',
  'recaptcha.net',
  'google.com',
];

function shouldBypassCache(request) {
  if (request.method !== 'GET') return true;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return true;
  }

  // Strictly bypass non-HTTP(S) schemes (chrome-extension://, data:, blob:)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return true;

  // Strictly bypass Firebase reserved paths & API endpoints
  if (
    url.pathname.startsWith('/__/') ||
    url.pathname.startsWith('/api/')
  ) {
    return true;
  }

  // Strictly bypass all cross-origin requests (Firebase, Firestore, Auth, Gemini AI, reCAPTCHA, etc.)
  if (url.origin !== self.location.origin) {
    return true;
  }

  // Defense-in-depth hostname check
  for (const host of NEVER_CACHE_HOST_PATTERNS) {
    if (url.hostname === host || url.hostname.endsWith('.' + host)) {
      return true;
    }
  }

  return false;
}

function isStaticCacheableAsset(pathname) {
  return (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/icons/') ||
    pathname === '/favicon.svg' ||
    pathname === '/manifest.webmanifest'
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (shouldBypassCache(request)) {
    return;
  }

  const url = new URL(request.url);

  // Never cache sw.js itself
  if (url.pathname === '/sw.js') {
    return;
  }

  // 1. SPA Navigation Requests (React Router routes): Network-First, fallback to /index.html offline
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.match('/index.html', { ignoreSearch: true }).then(
            (cachedIndex) => cachedIndex || caches.match('/', { ignoreSearch: true })
          )
        )
    );
    return;
  }

  // 2. Content-hashed static assets (/assets/*, /icons/*, manifest, favicon): Cache-First
  if (isStaticCacheableAsset(url.pathname)) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
