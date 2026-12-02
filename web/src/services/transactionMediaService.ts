/**
 * Device-local IndexedDB storage for transaction receipt photos and GPS locations.
 * Keyed strictly by (uid, transactionId) so accounts are isolated, works 100% offline,
 * incurs 0 Firebase Storage cost, and never bloats Firestore documents or triggers rule errors.
 */

import { TransactionLocation, TransactionMediaRecord } from '../types/transaction';
import { getCurrentUserProfile } from './authService';

const DB_NAME = 'moneycare_tx_media_v1';
const DB_VERSION = 1;
const STORE_NAME = 'media';

// Safe in-memory fallback for environments without IndexedDB (e.g. Node unit tests or strict private mode)
const memoryStore = new Map<string, TransactionMediaRecord>();

type MediaChangeListener = () => void;
const listeners = new Set<MediaChangeListener>();

function notifyMediaListeners(): void {
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore listener errors
    }
  });
}

export function subscribeTransactionMediaChanges(cb: MediaChangeListener): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function resolveUid(explicitUid?: string): string {
  if (explicitUid && explicitUid.trim().length > 0) return explicitUid.trim();
  const user = getCurrentUserProfile();
  return user?.uid || 'guest';
}

export function makeMediaCompoundKey(uid: string, transactionId: string): string {
  return `${uid}::${transactionId}`;
}

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openMediaDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'compoundKey' });
          store.createIndex('byUid', 'uid', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        dbPromise = null;
        reject(request.error || new Error('IndexedDB open failed'));
      };
    } catch (err) {
      dbPromise = null;
      reject(err);
    }
  });
  return dbPromise;
}

export interface SaveTransactionMediaInput {
  fullDataUrl?: string;
  thumbnailDataUrl?: string;
  location?: TransactionLocation | null;
}

/**
 * Saves or updates receipt image & location for a transaction.
 * If neither image nor location is present, removes any stale record cleanly.
 */
export async function saveTransactionMedia(
  transactionId: string,
  input: SaveTransactionMediaInput,
  explicitUid?: string
): Promise<TransactionMediaRecord | null> {
  if (!transactionId || !transactionId.trim()) return null;

  const uid = resolveUid(explicitUid);
  const compoundKey = makeMediaCompoundKey(uid, transactionId);

  const hasPhoto = Boolean(input.fullDataUrl || input.thumbnailDataUrl);
  const hasLocation = Boolean(input.location);

  if (!hasPhoto && !hasLocation) {
    await deleteTransactionMedia(transactionId, uid);
    return null;
  }

  const record: TransactionMediaRecord = {
    compoundKey,
    uid,
    transactionId,
    fullDataUrl: input.fullDataUrl || undefined,
    thumbnailDataUrl: input.thumbnailDataUrl || undefined,
    location: input.location || null,
    updatedAt: new Date().toISOString(),
  };

  memoryStore.set(compoundKey, record);

  if (hasIndexedDb()) {
    try {
      const db = await openMediaDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.warn('IndexedDB saveTransactionMedia fallback to memory:', err);
    }
  }

  notifyMediaListeners();
  return record;
}

/**
 * Reads the media & location record for a single transaction.
 */
export async function getTransactionMedia(
  transactionId: string,
  explicitUid?: string
): Promise<TransactionMediaRecord | null> {
  if (!transactionId || !transactionId.trim()) return null;

  const uid = resolveUid(explicitUid);
  const compoundKey = makeMediaCompoundKey(uid, transactionId);

  if (hasIndexedDb()) {
    try {
      const db = await openMediaDb();
      const result = await new Promise<TransactionMediaRecord | null>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(compoundKey);
        req.onsuccess = () => resolve((req.result as TransactionMediaRecord) || null);
        req.onerror = () => reject(req.error);
      });
      if (result) {
        memoryStore.set(compoundKey, result);
        return result;
      }
      return null;
    } catch (err) {
      console.warn('IndexedDB getTransactionMedia fallback to memory:', err);
    }
  }

  return memoryStore.get(compoundKey) || null;
}

/**
 * Loads all media & location records belonging to the current (or specified) user,
 * indexed by transactionId for O(1) lookup in Transaction List & Photo Calendar.
 */
export async function getAllTransactionMediaForUser(
  explicitUid?: string
): Promise<Record<string, TransactionMediaRecord>> {
  const uid = resolveUid(explicitUid);
  const map: Record<string, TransactionMediaRecord> = {};

  if (hasIndexedDb()) {
    try {
      const db = await openMediaDb();
      const rows = await new Promise<TransactionMediaRecord[]>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const index = tx.objectStore(STORE_NAME).index('byUid');
        const req = index.getAll(IDBKeyRange.only(uid));
        req.onsuccess = () => resolve((req.result as TransactionMediaRecord[]) || []);
        req.onerror = () => reject(req.error);
      });
      for (const row of rows) {
        if (row && row.transactionId) {
          map[row.transactionId] = row;
          memoryStore.set(row.compoundKey, row);
        }
      }
      return map;
    } catch (err) {
      console.warn('IndexedDB getAllTransactionMediaForUser fallback to memory:', err);
    }
  }

  memoryStore.forEach((row) => {
    if (row.uid === uid) {
      map[row.transactionId] = row;
    }
  });
  return map;
}

/**
 * Deletes the stored photo & location associated with a deleted transaction.
 */
export async function deleteTransactionMedia(
  transactionId: string,
  explicitUid?: string
): Promise<void> {
  if (!transactionId || !transactionId.trim()) return;

  const uid = resolveUid(explicitUid);
  const compoundKey = makeMediaCompoundKey(uid, transactionId);
  memoryStore.delete(compoundKey);

  if (hasIndexedDb()) {
    try {
      const db = await openMediaDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(compoundKey);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.warn('IndexedDB deleteTransactionMedia warning:', err);
    }
  }

  notifyMediaListeners();
}

/**
 * Helper for unit tests to reset in-memory store cleanly.
 */
export function __resetMemoryMediaStoreForTests(): void {
  memoryStore.clear();
}
