import { HardCaseId } from '../data/bossBattle200k';
import { getCurrentUserProfile } from './authService';

export type GameRank = 'S' | 'A' | 'B' | 'C' | 'F';

export interface HardCasePersonalRecord {
  caseId: HardCaseId;
  bestRank: GameRank;
  bestScore: number;
  bestMetricLabel: string;
  playsCount: number;
  winsCount: number;
  lastPlayedAt: string;
  lastRecordedRunId: string;
}

export type HardCasesRecordsMap = Partial<Record<HardCaseId, HardCasePersonalRecord>>;

interface StoredRecordsEnvelope {
  version: number;
  records: HardCasesRecordsMap;
}

const RECORDS_SCHEMA_VERSION = 1;
const VALID_RANKS = new Set<GameRank>(['S', 'A', 'B', 'C', 'F']);
const VALID_CASE_IDS = new Set<HardCaseId>([
  'boss-battle-200k',
  'ganh-xoi-khoi-nghiep',
  'mat-viec-bat-ngo',
  'the-tin-dung',
]);

const RANK_WEIGHT: Record<GameRank, number> = {
  S: 5,
  A: 4,
  B: 3,
  C: 2,
  F: 1,
};

const getRecordsKey = (uid: string) =>
  `moneycare_academy_hard_cases_records_v1_${uid}`;

function resolveUid(explicitUid?: string): string {
  if (explicitUid && explicitUid.trim().length > 0) return explicitUid;
  const user = getCurrentUserProfile();
  return user ? user.uid : 'guest';
}

export function compareGameRank(a: GameRank, b: GameRank): number {
  return RANK_WEIGHT[a] - RANK_WEIGHT[b];
}

export function formatGameRankBadge(rank: GameRank): string {
  return rank === 'F' ? 'Thất bại' : `Hạng ${rank}`;
}

function sanitizeRecord(raw: unknown, expectedId: HardCaseId): HardCasePersonalRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<HardCasePersonalRecord>;
  if (obj.caseId !== expectedId) return null;
  if (!obj.bestRank || !VALID_RANKS.has(obj.bestRank)) return null;
  if (typeof obj.bestScore !== 'number' || !Number.isFinite(obj.bestScore)) return null;
  if (typeof obj.bestMetricLabel !== 'string') return null;
  if (typeof obj.playsCount !== 'number' || !Number.isInteger(obj.playsCount) || obj.playsCount < 0) {
    return null;
  }
  if (typeof obj.winsCount !== 'number' || !Number.isInteger(obj.winsCount) || obj.winsCount < 0) {
    return null;
  }
  if (typeof obj.lastPlayedAt !== 'string') return null;

  return {
    caseId: expectedId,
    bestRank: obj.bestRank,
    bestScore: Math.round(obj.bestScore),
    bestMetricLabel: obj.bestMetricLabel.slice(0, 80),
    playsCount: obj.playsCount,
    winsCount: obj.winsCount,
    lastPlayedAt: obj.lastPlayedAt,
    lastRecordedRunId: typeof obj.lastRecordedRunId === 'string' ? obj.lastRecordedRunId : '',
  };
}

/**
 * Safely loads UID-scoped Hard Cases personal records from localStorage.
 * If stored JSON is corrupted or schema-mismatched, clears ONLY the broken records key
 * and returns an empty map so the UI never crashes.
 */
export function loadHardCasesRecords(explicitUid?: string): HardCasesRecordsMap {
  if (typeof localStorage === 'undefined') return {};
  const uid = resolveUid(explicitUid);
  const key = getRecordsKey(uid);
  const raw = localStorage.getItem(key);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw) as Partial<StoredRecordsEnvelope>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== RECORDS_SCHEMA_VERSION) {
      localStorage.removeItem(key);
      return {};
    }
    if (!parsed.records || typeof parsed.records !== 'object') {
      localStorage.removeItem(key);
      return {};
    }

    const clean: HardCasesRecordsMap = {};
    for (const [id, val] of Object.entries(parsed.records)) {
      if (!VALID_CASE_IDS.has(id as HardCaseId)) continue;
      const safe = sanitizeRecord(val, id as HardCaseId);
      if (safe) {
        clean[id as HardCaseId] = safe;
      }
    }
    return clean;
  } catch {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
    return {};
  }
}

function saveHardCasesRecords(records: HardCasesRecordsMap, explicitUid?: string): void {
  if (typeof localStorage === 'undefined') return;
  const uid = resolveUid(explicitUid);
  const payload: StoredRecordsEnvelope = {
    version: RECORDS_SCHEMA_VERSION,
    records,
  };
  try {
    localStorage.setItem(getRecordsKey(uid), JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export interface RecordCompletionInput {
  caseId: HardCaseId;
  runId: string;
  rank: GameRank;
  score: number;
  metricLabel: string;
  isWin: boolean;
}

export interface RecordCompletionResult {
  record: HardCasePersonalRecord;
  allRecords: HardCasesRecordsMap;
  isNewRecord: boolean;
}

/**
 * Idempotently records a completed run (deduplicated by runId so re-viewing a result
 * screen never inflates playsCount or triggers false "Kỷ lục mới!").
 */
export function recordHardCaseCompletion(
  input: RecordCompletionInput,
  explicitUid?: string,
  nowIso: string = new Date().toISOString()
): RecordCompletionResult {
  const existingMap = loadHardCasesRecords(explicitUid);
  const prev = existingMap[input.caseId];

  // Already recorded this exact runId (e.g., reopening completed screen)
  if (prev && prev.lastRecordedRunId === input.runId && input.runId.length > 0) {
    return {
      record: prev,
      allRecords: existingMap,
      isNewRecord: false,
    };
  }

  const roundedScore = Math.round(input.score);
  let isNewRecord = false;
  let bestRank: GameRank = input.rank;
  let bestScore = roundedScore;
  let bestMetricLabel = input.metricLabel;

  if (!prev) {
    isNewRecord = input.rank !== 'F';
  } else {
    const rankCmp = compareGameRank(input.rank, prev.bestRank);
    if (rankCmp > 0 || (rankCmp === 0 && roundedScore > prev.bestScore)) {
      isNewRecord = input.rank !== 'F';
    } else {
      bestRank = prev.bestRank;
      bestScore = prev.bestScore;
      bestMetricLabel = prev.bestMetricLabel;
    }
  }

  const updatedRecord: HardCasePersonalRecord = {
    caseId: input.caseId,
    bestRank,
    bestScore,
    bestMetricLabel,
    playsCount: (prev?.playsCount ?? 0) + 1,
    winsCount: (prev?.winsCount ?? 0) + (input.isWin ? 1 : 0),
    lastPlayedAt: nowIso,
    lastRecordedRunId: input.runId,
  };

  const nextMap: HardCasesRecordsMap = {
    ...existingMap,
    [input.caseId]: updatedRecord,
  };
  saveHardCasesRecords(nextMap, explicitUid);

  return {
    record: updatedRecord,
    allRecords: nextMap,
    isNewRecord,
  };
}
