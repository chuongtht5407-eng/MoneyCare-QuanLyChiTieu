import { onAuthStateChanged } from 'firebase/auth';
import { isFirebaseConfigured, auth } from '../lib/firebase';

export type SyncMode = 'connecting' | 'cloud' | 'local' | 'degraded';

export interface SyncStatus {
  mode: SyncMode;
  lastError: string | null;
  lastSyncedAt: Date | null;
}

function isBrowserOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

function computeInitialMode(): SyncMode {
  if (!isFirebaseConfigured) return 'local';
  if (isBrowserOffline()) return 'local';
  if (auth?.currentUser) return 'cloud';
  // Firebase IS configured and device is online: wait for Auth session hydration instead of falsely flashing "Ngoại tuyến"
  return 'connecting';
}

let syncStatus: SyncStatus = {
  mode: computeInitialMode(),
  lastError: null,
  lastSyncedAt: null,
};

const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((listener) => listener());
}

// Keep sync status reactive to real network transitions & Firebase Auth hydration
if (typeof window !== 'undefined') {
  window.addEventListener('offline', () => {
    if (syncStatus.mode !== 'local') {
      syncStatus = {
        ...syncStatus,
        mode: 'local',
        lastError: null,
      };
      notify();
    }
  });

  window.addEventListener('online', () => {
    if (isFirebaseConfigured && auth?.currentUser) {
      syncStatus = {
        ...syncStatus,
        mode: 'cloud',
        lastError: null,
      };
      notify();
    }
  });
}

if (isFirebaseConfigured && auth && typeof window !== 'undefined') {
  onAuthStateChanged(auth, (firebaseUser) => {
    if (isBrowserOffline()) {
      if (syncStatus.mode !== 'local') {
        syncStatus = { ...syncStatus, mode: 'local', lastError: null };
        notify();
      }
      return;
    }

    if (firebaseUser) {
      if (syncStatus.mode === 'connecting' || syncStatus.mode === 'local') {
        syncStatus = { ...syncStatus, mode: 'cloud', lastError: null };
        notify();
      }
    } else if (syncStatus.mode !== 'local') {
      syncStatus = { mode: 'local', lastError: null, lastSyncedAt: null };
      notify();
    }
  });
}

export function getSyncStatus(): SyncStatus {
  if (isBrowserOffline() && syncStatus.mode !== 'local') {
    syncStatus = { ...syncStatus, mode: 'local', lastError: null };
  }
  return syncStatus;
}

export function subscribeSyncStatus(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function reportCloudSuccess(): void {
  syncStatus = {
    mode: 'cloud',
    lastError: null,
    lastSyncedAt: new Date(),
  };
  notify();
}

export function reportCloudFailure(err: unknown): void {
  const errCode = (err as { code?: string })?.code || '';
  const errMsg = err instanceof Error ? err.message : String(err);

  // Khi thiết bị đang ngoại tuyến thật: chuyển êm sang chế độ 'local', KHÔNG đăng xuất người dùng
  if (isBrowserOffline() || errCode === 'unavailable' || errMsg.toLowerCase().includes('offline')) {
    syncStatus = {
      ...syncStatus,
      mode: 'local',
      lastError: null,
    };
    notify();
    return;
  }

  // Kiểm tra lỗi hết hạn phiên hoặc không có quyền (permission-denied / unauthenticated) khi đang online
  const isAuthExpired =
    errCode === 'permission-denied' ||
    errCode === 'unauthenticated' ||
    errMsg.includes('permission-denied') ||
    errMsg.includes('unauthenticated');

  if (isAuthExpired) {
    try {
      localStorage.removeItem('moneycare_current_user');
      if (auth) {
        auth.signOut().catch(() => {});
      }
    } catch {
      // Bỏ qua lỗi local storage
    }

    if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
      window.location.href = '/login?expired=1';
    }
    return;
  }

  // Lỗi máy chủ hoặc kết nối khi đang online: chuyển sang 'degraded', không đăng xuất
  syncStatus = {
    ...syncStatus,
    mode: 'degraded',
    lastError: errMsg,
  };
  notify();
}

export function setLocalSyncMode(): void {
  syncStatus = {
    mode: 'local',
    lastError: null,
    lastSyncedAt: null,
  };
  notify();
}
