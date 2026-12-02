import {
  doc,
  getDoc,
  runTransaction,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import { getCurrentUserProfile } from './authService';

export interface AcademyProgress {
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  updatedAt: string;
}

export interface AcademyDailyRecord {
  dateKey: string;
  questionId: string;
  selectedAnswerId: 'A' | 'B' | 'C';
  isCorrect: boolean;
  completed: boolean;
  earnedXP: number;
  completedAt: string;
}

export interface LevelInfo {
  level: number;
  totalXP: number;
  xpInCurrentLevel: number;
  xpToNextLevel: number;
  progressPercent: number;
}

const VIETNAM_TIMEZONE = 'Asia/Ho_Chi_Minh';

const DEFAULT_PROGRESS: AcademyProgress = {
  totalXP: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
  updatedAt: new Date().toISOString(),
};

/**
 * In-flight lock per `${uid}:${dateKey}` to prevent duplicate concurrent submissions
 * (rapid double-click or parallel effect triggers).
 */
const inFlightSubmissions = new Map<string, Promise<SubmitQuizResult>>();

function createDefaultProgress(nowIso: string = new Date().toISOString()): AcademyProgress {
  return {
    totalXP: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastCompletedDate: null,
    updatedAt: nowIso,
  };
}

function sanitizeProgress(raw: Partial<AcademyProgress> | null | undefined): AcademyProgress {
  if (!raw || typeof raw !== 'object') {
    return createDefaultProgress();
  }
  const totalXP =
    typeof raw.totalXP === 'number' && Number.isFinite(raw.totalXP)
      ? Math.max(0, Math.floor(raw.totalXP))
      : 0;
  const currentStreak =
    typeof raw.currentStreak === 'number' && Number.isFinite(raw.currentStreak)
      ? Math.max(0, Math.floor(raw.currentStreak))
      : 0;
  const longestStreak =
    typeof raw.longestStreak === 'number' && Number.isFinite(raw.longestStreak)
      ? Math.max(currentStreak, Math.floor(raw.longestStreak))
      : currentStreak;
  const lastCompletedDate =
    typeof raw.lastCompletedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastCompletedDate)
      ? raw.lastCompletedDate
      : null;
  const updatedAt =
    typeof raw.updatedAt === 'string' && raw.updatedAt.length > 0
      ? raw.updatedAt
      : new Date().toISOString();

  return {
    totalXP,
    currentStreak,
    longestStreak,
    lastCompletedDate,
    updatedAt,
  };
}

/**
 * Calculate level, current level XP and progress percentage
 */
export function calculateLevelInfo(totalXP: number): LevelInfo {
  const safeXP = Math.max(0, Number.isFinite(totalXP) ? Math.floor(totalXP) : 0);
  const level = Math.floor(safeXP / 100) + 1;
  const xpInCurrentLevel = safeXP % 100;
  const progressPercent = Math.min(100, Math.floor((xpInCurrentLevel / 100) * 100));

  return {
    level,
    totalXP: safeXP,
    xpInCurrentLevel,
    xpToNextLevel: 100,
    progressPercent,
  };
}

/**
 * Get YYYY-MM-DD date key strictly in Asia/Ho_Chi_Minh timezone (UTC+7),
 * independent of the host OS/browser timezone.
 */
export function getVietnamDateKey(dateObj: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: VIETNAM_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(dateObj);

  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';

  return `${year}-${month}-${day}`;
}

/**
 * Get yesterday's YYYY-MM-DD date key using pure UTC calendar arithmetic
 * (immune to host timezone and DST transitions).
 */
export function getYesterdayDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utcPrev = new Date(Date.UTC(y, m - 1, d - 1));
  const year = utcPrev.getUTCFullYear();
  const month = String(utcPrev.getUTCMonth() + 1).padStart(2, '0');
  const day = String(utcPrev.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Compute the live effective current streak for read-only display without
 * mutating Firestore.
 * - If lastCompletedDate is today or yesterday (or ahead due to minor clock skew): streak is active.
 * - If lastCompletedDate is older than yesterday (missed >= 1 full VN day): effective streak is 0.
 */
export function getEffectiveCurrentStreak(
  progress: Pick<AcademyProgress, 'currentStreak' | 'lastCompletedDate'>,
  todayDateKey: string = getVietnamDateKey()
): number {
  const safeStreak = Number.isFinite(progress.currentStreak)
    ? Math.max(0, Math.floor(progress.currentStreak))
    : 0;

  if (safeStreak === 0 || !progress.lastCompletedDate) {
    return 0;
  }

  const yesterday = getYesterdayDateKey(todayDateKey);
  if (progress.lastCompletedDate >= yesterday) {
    return safeStreak;
  }

  return 0;
}

/**
 * Calculate new streak when completing a daily mission on `todayDateKey`.
 * - First ever completion -> 1
 * - Already completed today (or clock behind lastCompletedDate) -> preserve >= 1
 * - Completed yesterday -> currentStreak + 1
 * - Missed >= 1 full day -> reset to 1
 */
export function calculateNewStreak(
  lastCompletedDate: string | null,
  todayDateKey: string,
  currentStreak: number
): number {
  const safeStreak = Number.isFinite(currentStreak)
    ? Math.max(0, Math.floor(currentStreak))
    : 0;

  if (!lastCompletedDate) {
    return 1;
  }

  if (lastCompletedDate >= todayDateKey) {
    return Math.max(1, safeStreak);
  }

  const yesterday = getYesterdayDateKey(todayDateKey);
  if (lastCompletedDate === yesterday) {
    return safeStreak + 1;
  }

  return 1; // Broken streak reset to 1 after missing >= 1 full Vietnam day
}

/**
 * Resolve conflict between Cloud progress and local cache safely.
 * Cloud is authoritative when present; stale local cache must never downgrade Cloud.
 */
export function selectAuthoritativeProgress(
  cloudProgress: AcademyProgress | null,
  localProgress: AcademyProgress | null
): AcademyProgress {
  if (cloudProgress) {
    return sanitizeProgress(cloudProgress);
  }
  if (localProgress) {
    return sanitizeProgress(localProgress);
  }
  return createDefaultProgress();
}

const getProgressKey = (uid: string) => `moneycare_academy_progress_${uid}`;
const getDailyKey = (uid: string, dateKey: string) => `moneycare_academy_daily_${uid}_${dateKey}`;

function getLocalProgress(uid: string): AcademyProgress {
  if (typeof localStorage === 'undefined') return createDefaultProgress();
  const saved = localStorage.getItem(getProgressKey(uid));
  if (!saved) return createDefaultProgress();
  try {
    return sanitizeProgress(JSON.parse(saved) as Partial<AcademyProgress>);
  } catch {
    return createDefaultProgress();
  }
}

function saveLocalProgress(uid: string, prog: AcademyProgress): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(getProgressKey(uid), JSON.stringify(sanitizeProgress(prog)));
}

function getLocalDailyRecord(uid: string, dateKey: string): AcademyDailyRecord | null {
  if (typeof localStorage === 'undefined') return null;
  const saved = localStorage.getItem(getDailyKey(uid, dateKey));
  if (!saved) return null;
  try {
    return JSON.parse(saved) as AcademyDailyRecord;
  } catch {
    return null;
  }
}

function saveLocalDailyRecord(uid: string, dateKey: string, rec: AcademyDailyRecord): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(getDailyKey(uid, dateKey), JSON.stringify(rec));
}

/**
 * Verify Firebase Auth has actually hydrated the same UID before hitting Cloud Firestore.
 * Prevents stale localStorage profile from triggering permission-denied fallback races.
 */
function isCloudAuthReady(uid: string | undefined): uid is string {
  const online = typeof navigator === 'undefined' || navigator.onLine !== false;
  return Boolean(
    online &&
      isFirebaseConfigured &&
      db &&
      auth &&
      uid &&
      auth.currentUser &&
      auth.currentUser.uid === uid
  );
}

/**
 * Fetch user's Academy progress (Cloud authoritative when authenticated).
 */
export async function fetchAcademyProgress(): Promise<AcademyProgress> {
  const user = getCurrentUserProfile();
  const uid = auth?.currentUser?.uid || user?.uid || 'guest';

  if (isCloudAuthReady(uid) && db) {
    try {
      const docRef = doc(db, 'users', uid, 'academy', 'progress');
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        const data = sanitizeProgress(snapshot.data() as Partial<AcademyProgress>);
        saveLocalProgress(uid, data);
        return data;
      }
      // Cloud document genuinely does not exist yet for this authenticated user
      return DEFAULT_PROGRESS;
    } catch (err) {
      console.warn('Firestore fetch academy progress failed, using local cache:', err);
    }
  }

  return getLocalProgress(uid);
}

/**
 * Fetch daily quiz completion record (Cloud authoritative when authenticated).
 */
export async function fetchDailyRecord(dateKey: string): Promise<AcademyDailyRecord | null> {
  const user = getCurrentUserProfile();
  const uid = auth?.currentUser?.uid || user?.uid || 'guest';

  if (isCloudAuthReady(uid) && db) {
    try {
      const docRef = doc(db, 'users', uid, 'academyDaily', dateKey);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        const data = snapshot.data() as AcademyDailyRecord;
        saveLocalDailyRecord(uid, dateKey, data);
        return data;
      }
      return null;
    } catch (err) {
      console.warn('Firestore fetch daily record failed, using local cache:', err);
    }
  }

  return getLocalDailyRecord(uid, dateKey);
}

export interface SubmitQuizResult {
  isFirstSubmission: boolean;
  earnedXP: number;
  progress: AcademyProgress;
  dailyRecord: AcademyDailyRecord;
  savedToCloud?: boolean;
}

export interface AcademyStorageAdapter {
  readDaily: (dateKey: string) => Promise<AcademyDailyRecord | null>;
  readProgress: () => Promise<AcademyProgress | null>;
  runAtomicSubmit: (
    dateKey: string,
    buildNext: (
      existingDaily: AcademyDailyRecord | null,
      existingProgress: AcademyProgress | null
    ) => {
      alreadyCompleted: boolean;
      dailyRecord: AcademyDailyRecord;
      progress: AcademyProgress;
    }
  ) => Promise<{
    alreadyCompleted: boolean;
    dailyRecord: AcademyDailyRecord;
    progress: AcademyProgress;
  }>;
}

/**
 * Pure testable submission coordinator usable by both Cloud Firestore transactions
 * and unit-test mock adapters without touching production Firebase.
 */
export async function submitDailyQuizWithAdapter(
  adapter: AcademyStorageAdapter,
  dateKey: string,
  questionId: string,
  selectedAnswerId: 'A' | 'B' | 'C',
  isCorrect: boolean,
  nowIso: string = new Date().toISOString()
): Promise<SubmitQuizResult> {
  const earnedXP = 20;

  const txResult = await adapter.runAtomicSubmit(dateKey, (existingDaily, existingProgress) => {
    const safeCurrent = sanitizeProgress(existingProgress);

    if (existingDaily && existingDaily.completed) {
      return {
        alreadyCompleted: true,
        dailyRecord: existingDaily,
        progress: safeCurrent,
      };
    }

    const newStreak = calculateNewStreak(
      safeCurrent.lastCompletedDate,
      dateKey,
      safeCurrent.currentStreak
    );
    const newLongest = Math.max(safeCurrent.longestStreak, newStreak);
    const newTotalXP = safeCurrent.totalXP + earnedXP;

    const nextProgress: AcademyProgress = {
      totalXP: newTotalXP,
      currentStreak: newStreak,
      longestStreak: newLongest,
      lastCompletedDate: dateKey,
      updatedAt: nowIso,
    };

    const nextDaily: AcademyDailyRecord = {
      dateKey,
      questionId,
      selectedAnswerId,
      isCorrect,
      completed: true,
      earnedXP,
      completedAt: nowIso,
    };

    return {
      alreadyCompleted: false,
      dailyRecord: nextDaily,
      progress: nextProgress,
    };
  });

  return {
    isFirstSubmission: !txResult.alreadyCompleted,
    earnedXP: txResult.alreadyCompleted ? 0 : earnedXP,
    progress: txResult.progress,
    dailyRecord: txResult.dailyRecord,
    savedToCloud: true,
  };
}

/**
 * Atomic submission of daily quiz answer with double-XP protection,
 * concurrent submission deduplication, and Cloud-authoritative streak update.
 */
export async function submitDailyQuiz(
  dateKey: string,
  questionId: string,
  selectedAnswerId: 'A' | 'B' | 'C',
  isCorrect: boolean
): Promise<SubmitQuizResult> {
  const user = getCurrentUserProfile();
  const uid = auth?.currentUser?.uid || user?.uid || 'guest';
  const lockKey = `${uid}:${dateKey}`;

  const existingFlight = inFlightSubmissions.get(lockKey);
  if (existingFlight) {
    const firstResult = await existingFlight;
    return {
      isFirstSubmission: false,
      earnedXP: 0,
      progress: firstResult.progress,
      dailyRecord: firstResult.dailyRecord,
      savedToCloud: firstResult.savedToCloud,
    };
  }

  const runPromise = (async (): Promise<SubmitQuizResult> => {
    const now = new Date().toISOString();

    // 1. Fast pre-check if user already completed today
    const existingRecord = await fetchDailyRecord(dateKey);
    if (existingRecord && existingRecord.completed) {
      const currentProg = await fetchAcademyProgress();
      return {
        isFirstSubmission: false,
        earnedXP: 0,
        progress: currentProg,
        dailyRecord: existingRecord,
        savedToCloud: isCloudAuthReady(uid),
      };
    }

    const earnedXP = 20;

    if (isCloudAuthReady(uid) && db) {
      try {
        const firestoreDb = db;
        const cloudAdapter: AcademyStorageAdapter = {
          readDaily: async (dk) => {
            const snap = await getDoc(doc(firestoreDb, 'users', uid, 'academyDaily', dk));
            return snap.exists() ? (snap.data() as AcademyDailyRecord) : null;
          },
          readProgress: async () => {
            const snap = await getDoc(doc(firestoreDb, 'users', uid, 'academy', 'progress'));
            return snap.exists() ? (snap.data() as AcademyProgress) : null;
          },
          runAtomicSubmit: async (dk, buildNext) => {
            let outcome: {
              alreadyCompleted: boolean;
              dailyRecord: AcademyDailyRecord;
              progress: AcademyProgress;
            } | null = null;

            await runTransaction(firestoreDb, async (transaction) => {
              const dailyDocRef = doc(firestoreDb, 'users', uid, 'academyDaily', dk);
              const progDocRef = doc(firestoreDb, 'users', uid, 'academy', 'progress');

              const [dailySnap, progSnap] = await Promise.all([
                transaction.get(dailyDocRef),
                transaction.get(progDocRef),
              ]);

              const existingDaily = dailySnap.exists()
                ? (dailySnap.data() as AcademyDailyRecord)
                : null;
              const existingProgress = progSnap.exists()
                ? (progSnap.data() as AcademyProgress)
                : null;

              const built = buildNext(existingDaily, existingProgress);
              outcome = built;

              if (!built.alreadyCompleted) {
                transaction.set(dailyDocRef, built.dailyRecord);
                transaction.set(progDocRef, built.progress);
              }
            });

            if (!outcome) {
              throw new Error('Academy transaction produced no outcome.');
            }
            return outcome;
          },
        };

        const cloudResult = await submitDailyQuizWithAdapter(
          cloudAdapter,
          dateKey,
          questionId,
          selectedAnswerId,
          isCorrect,
          now
        );

        saveLocalDailyRecord(uid, dateKey, cloudResult.dailyRecord);
        saveLocalProgress(uid, cloudResult.progress);

        return cloudResult;
      } catch (err) {
        console.warn('Firestore transaction failed, falling back to local cache:', err);
      }
    }

    // Local fallback persistence (offline or unconfigured Firebase)
    const localExistingDaily = getLocalDailyRecord(uid, dateKey);
    if (localExistingDaily && localExistingDaily.completed) {
      return {
        isFirstSubmission: false,
        earnedXP: 0,
        progress: getLocalProgress(uid),
        dailyRecord: localExistingDaily,
        savedToCloud: false,
      };
    }

    const currentProg = getLocalProgress(uid);
    const newStreak = calculateNewStreak(
      currentProg.lastCompletedDate,
      dateKey,
      currentProg.currentStreak
    );
    const newLongest = Math.max(currentProg.longestStreak, newStreak);
    const newTotalXP = currentProg.totalXP + earnedXP;

    const newProg: AcademyProgress = {
      totalXP: newTotalXP,
      currentStreak: newStreak,
      longestStreak: newLongest,
      lastCompletedDate: dateKey,
      updatedAt: now,
    };

    const newDaily: AcademyDailyRecord = {
      dateKey,
      questionId,
      selectedAnswerId,
      isCorrect,
      completed: true,
      earnedXP,
      completedAt: now,
    };

    saveLocalDailyRecord(uid, dateKey, newDaily);
    saveLocalProgress(uid, newProg);

    return {
      isFirstSubmission: true,
      earnedXP,
      progress: newProg,
      dailyRecord: newDaily,
      savedToCloud: false,
    };
  })();

  inFlightSubmissions.set(lockKey, runPromise);
  try {
    return await runPromise;
  } finally {
    inFlightSubmissions.delete(lockKey);
  }
}
