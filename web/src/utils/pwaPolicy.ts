/**
 * Mirror of MoneyCare PWA Service Worker caching policy for automated unit testing.
 * Ensures private financial data, Firebase Auth, Firestore, App Check, and AI responses
 * are strictly excluded from Service Worker caching.
 */

export interface CacheCheckInput {
  url: string;
  method: string;
  appOrigin: string;
  mode?: string;
}

export type CacheDecision = 'bypass' | 'network-first-spa' | 'cache-first-static';

export function evaluatePwaCacheDecision(input: CacheCheckInput): CacheDecision {
  const { url, method, appOrigin, mode } = input;
  if (method.toUpperCase() !== 'GET') return 'bypass';

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return 'bypass';
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return 'bypass';
  if (parsed.origin !== appOrigin) return 'bypass';
  if (parsed.pathname === '/sw.js') return 'bypass';
  if (parsed.pathname.startsWith('/__/') || parsed.pathname.startsWith('/api/')) return 'bypass';

  if (mode === 'navigate') return 'network-first-spa';

  if (
    parsed.pathname.startsWith('/assets/') ||
    parsed.pathname.startsWith('/icons/') ||
    parsed.pathname === '/favicon.svg' ||
    parsed.pathname === '/manifest.webmanifest'
  ) {
    return 'cache-first-static';
  }

  return 'bypass';
}
