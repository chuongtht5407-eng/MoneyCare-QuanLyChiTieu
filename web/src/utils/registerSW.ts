/**
 * Registers the MoneyCare PWA Service Worker safely in production builds only.
 * Avoids interfering with Vite HMR during local `npm run dev`.
 */
export function registerServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  // Register only in production builds (vite build / vite preview / Firebase Hosting)
  if (!import.meta.env.PROD) {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registration) => {
        // Proactively check for updated SW whenever user returns to the installed PWA
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            registration.update().catch(() => {});
          }
        });
      })
      .catch((error) => {
        console.warn('MoneyCare Service Worker registration skipped:', error);
      });
  });
}
