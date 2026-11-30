/**
 * Pure formatting & date utilities for MoneyCare transactions UI.
 * Avoids UTC timezone drift and prevents stale relative labels (e.g. "Hôm nay" on older dates).
 */

const MAX_VND_DIGITS = 12; // Up to 999.999.999.999 đ

/**
 * Returns local calendar date string in YYYY-MM-DD format (no UTC shift).
 */
export function getLocalIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parses an ISO YYYY-MM-DD string into integer parts without timezone conversion.
 */
function parseIsoDateParts(isoDate: string): { year: string; month: string; day: string } | null {
  if (!isoDate || typeof isoDate !== 'string') return null;
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  return { year: match[1], month: match[2], day: match[3] };
}

/**
 * Formats an ISO YYYY-MM-DD date string to Vietnamese dd/MM/yyyy display.
 */
export function formatVietnameseDateDisplay(isoDate: string): string {
  const parts = parseIsoDateParts(isoDate);
  if (!parts) return isoDate || '';
  return `${parts.day}/${parts.month}/${parts.year}`;
}

/**
 * Computes a truthful relative date label ("Hôm nay", "Hôm qua", or "dd/MM/yyyy")
 * using local calendar dates.
 */
export function getRelativeDateLabel(
  isoDate: string,
  referenceDate: Date = new Date()
): string {
  const parts = parseIsoDateParts(isoDate);
  if (!parts) return isoDate || '';

  const todayStr = getLocalIsoDate(referenceDate);
  if (isoDate === todayStr) {
    return 'Hôm nay';
  }

  const yesterday = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate() - 1
  );
  if (isoDate === getLocalIsoDate(yesterday)) {
    return 'Hôm qua';
  }

  return `${parts.day}/${parts.month}/${parts.year}`;
}

/**
 * Computes group heading label for Transaction History:
 * - Today -> "Hôm nay, dd/MM"
 * - Yesterday -> "Hôm qua, dd/MM"
 * - Older -> "dd/MM/yyyy"
 */
export function formatTransactionDateGroupLabel(
  isoDate: string,
  referenceDate: Date = new Date()
): string {
  const parts = parseIsoDateParts(isoDate);
  if (!parts) return isoDate || '';

  const todayStr = getLocalIsoDate(referenceDate);
  const yesterday = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate() - 1
  );
  const yesterdayStr = getLocalIsoDate(yesterday);

  if (isoDate === todayStr) {
    return `Hôm nay, ${parts.day}/${parts.month}`;
  }
  if (isoDate === yesterdayStr) {
    return `Hôm qua, ${parts.day}/${parts.month}`;
  }
  return `${parts.day}/${parts.month}/${parts.year}`;
}

/**
 * Extracts optional HH:mm clock time from legacy formattedTime (e.g. "Hôm nay, 12:30").
 */
function extractClockTime(formattedTime?: string): string | null {
  if (!formattedTime) return null;
  const match = formattedTime.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
  return match ? `${match[1].padStart(2, '0')}:${match[2]}` : null;
}

export interface TransactionSubtitleInput {
  date?: string;
  formattedTime?: string;
  note?: string;
}

/**
 * Builds an accurate, non-stale subtitle for a TransactionItem row.
 * - Never shows "Hôm nay" for transactions whose `date` is not today.
 * - In 'grouped' mode (TransactionHistoryPage), prioritizes note or truthful date/time.
 * - In 'recent' mode (DashboardPage), shows truthful date and optional note.
 */
export function formatTransactionSubtitle(
  tx: TransactionSubtitleInput,
  options: { mode?: 'recent' | 'grouped'; referenceDate?: Date } = {}
): string {
  const { mode = 'recent', referenceDate = new Date() } = options;
  const cleanNote = tx.note?.trim() || '';
  const clockTime = extractClockTime(tx.formattedTime);

  const dateLabel = tx.date
    ? getRelativeDateLabel(tx.date, referenceDate)
    : tx.formattedTime || '';

  if (mode === 'grouped') {
    if (cleanNote && clockTime) {
      return `${clockTime} · ${cleanNote}`;
    }
    if (cleanNote) {
      return cleanNote;
    }
    if (clockTime) {
      return `${dateLabel}, ${clockTime}`;
    }
    return dateLabel;
  }

  // 'recent' mode (ungrouped list such as Dashboard)
  const dateWithClock = clockTime && dateLabel ? `${dateLabel}, ${clockTime}` : dateLabel;
  if (cleanNote && dateWithClock) {
    return `${dateWithClock} · ${cleanNote}`;
  }
  return cleanNote || dateWithClock;
}

export interface FormattedVndInput {
  /** Exact integer VND amount (0 when empty or zero) */
  numericValue: number;
  /** Clean unformatted digit string ("" when empty, "0" when zero) */
  rawDigits: string;
  /** Vietnamese thousand-separated string (e.g. "200.000", or "" when empty) */
  displayValue: string;
}

export interface VndInputEditResult extends FormattedVndInput {
  /** Exact caret index in `displayValue` preserving user cursor intent */
  nextCaretPos: number;
}

/**
 * Extracts only valid ASCII digits, normalizes leading zeros, and caps at MAX_VND_DIGITS.
 * Pure string operation — never uses floating-point arithmetic.
 */
export function sanitizeVndDigits(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const digitsOnly = raw.replace(/\D/g, '');
  if (!digitsOnly) return '';
  const normalized = digitsOnly.replace(/^0+(?=\d)/, '');
  return normalized.slice(0, MAX_VND_DIGITS);
}

/**
 * Formats a clean digit string with Vietnamese thousand separators ('.').
 * Deterministic across all browsers/OS locales and immune to floating-point rounding.
 */
export function formatVndDigits(rawDigits: string): string {
  const clean = sanitizeVndDigits(rawDigits);
  if (!clean) return '';
  return clean.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Converts clean VND digits into an exact safe integer (0 when empty).
 */
export function parseVndInteger(rawDigits: string): number {
  const clean = sanitizeVndDigits(rawDigits);
  if (!clean) return 0;
  const parsed = Number.parseInt(clean, 10);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : 0;
}

/**
 * Parses and formats user amount input (typing, deleting, pasting "200.000 đ", "200,000", etc.)
 * into clean Vietnamese thousand-separated notation while preserving exact integer VND.
 */
export function parseAndFormatVndInput(raw: string): FormattedVndInput {
  const rawDigits = sanitizeVndDigits(raw);
  if (!rawDigits) {
    return { numericValue: 0, rawDigits: '', displayValue: '' };
  }
  return {
    numericValue: parseVndInteger(rawDigits),
    rawDigits,
    displayValue: formatVndDigits(rawDigits),
  };
}

/**
 * Counts how many ASCII digits [0-9] appear strictly before `position` in `text`.
 */
export function countDigitsBeforePosition(text: string, position: number): number {
  const clamped = Math.max(0, Math.min(position, text.length));
  let count = 0;
  for (let i = 0; i < clamped; i++) {
    const code = text.charCodeAt(i);
    if (code >= 48 && code <= 57) {
      count++;
    }
  }
  return count;
}

/**
 * Maps a digit offset (number of digits to the left of the caret) to the exact
 * character index inside a dot-formatted VND string.
 */
export function getCaretPositionForDigitIndex(
  formattedText: string,
  digitIndex: number
): number {
  if (digitIndex <= 0 || !formattedText) return 0;
  let seenDigits = 0;
  for (let i = 0; i < formattedText.length; i++) {
    const code = formattedText.charCodeAt(i);
    if (code >= 48 && code <= 57) {
      seenDigits++;
      if (seenDigits === digitIndex) {
        return i + 1;
      }
    }
  }
  return formattedText.length;
}

/**
 * Processes an amount input edit (typing, deleting, mid-string edit, paste) in one pass:
 * - Single source of truth (`rawDigits`)
 * - Single deterministic format (`displayValue`)
 * - Exact integer (`numericValue`)
 * - Exact caret mapping (`nextCaretPos`) accounting for inserted/removed '.' and stripped leading zeros.
 */
export function applyVndInputEdit(
  rawInputValue: string,
  selectionStart: number | null
): VndInputEditResult {
  const safeRaw = typeof rawInputValue === 'string' ? rawInputValue : '';
  const allDigits = safeRaw.replace(/\D/g, '');
  const leadingZerosMatch = allDigits.match(/^0+(?=\d)/);
  const strippedLeadingZeros = leadingZerosMatch ? leadingZerosMatch[0].length : 0;

  const rawDigits = sanitizeVndDigits(safeRaw);
  const displayValue = formatVndDigits(rawDigits);
  const numericValue = parseVndInteger(rawDigits);

  const caretSourcePos =
    selectionStart !== null && selectionStart >= 0 ? selectionStart : safeRaw.length;
  const digitsBeforeCaret = countDigitsBeforePosition(safeRaw, caretSourcePos);
  const adjustedDigitIndex = Math.max(
    0,
    Math.min(rawDigits.length, digitsBeforeCaret - strippedLeadingZeros)
  );
  const nextCaretPos = getCaretPositionForDigitIndex(displayValue, adjustedDigitIndex);

  return {
    numericValue,
    rawDigits,
    displayValue,
    nextCaretPos,
  };
}

/**
 * Handles Backspace immediately after '.' or Delete immediately before '.'
 * so deleting across a thousand separator removes the adjacent digit cleanly
 * instead of appearing stuck. Returns null when caret is not adjacent to '.'.
 */
export function deleteVndDigitAcrossSeparator(
  formattedValue: string,
  caretPos: number,
  direction: 'backward' | 'forward'
): VndInputEditResult | null {
  if (!formattedValue) return null;

  if (direction === 'backward' && caretPos > 0 && formattedValue[caretPos - 1] === '.') {
    const digitsBefore = countDigitsBeforePosition(formattedValue, caretPos);
    if (digitsBefore <= 0) return null;
    const allDigits = sanitizeVndDigits(formattedValue);
    const removeIdx = digitsBefore - 1;
    const nextRaw = allDigits.slice(0, removeIdx) + allDigits.slice(removeIdx + 1);
    const sanitized = sanitizeVndDigits(nextRaw);
    const displayValue = formatVndDigits(sanitized);
    const leadingMatch = nextRaw.match(/^0+(?=\d)/);
    const stripped = leadingMatch ? leadingMatch[0].length : 0;
    const targetDigitOffset = Math.max(0, Math.min(sanitized.length, removeIdx - stripped));
    return {
      numericValue: parseVndInteger(sanitized),
      rawDigits: sanitized,
      displayValue,
      nextCaretPos: getCaretPositionForDigitIndex(displayValue, targetDigitOffset),
    };
  }

  if (direction === 'forward' && caretPos < formattedValue.length && formattedValue[caretPos] === '.') {
    const digitsBefore = countDigitsBeforePosition(formattedValue, caretPos);
    const allDigits = sanitizeVndDigits(formattedValue);
    if (digitsBefore >= allDigits.length) return null;
    const nextRaw = allDigits.slice(0, digitsBefore) + allDigits.slice(digitsBefore + 1);
    const sanitized = sanitizeVndDigits(nextRaw);
    const displayValue = formatVndDigits(sanitized);
    const leadingMatch = nextRaw.match(/^0+(?=\d)/);
    const stripped = leadingMatch ? leadingMatch[0].length : 0;
    const targetDigitOffset = Math.max(0, Math.min(sanitized.length, digitsBefore - stripped));
    return {
      numericValue: parseVndInteger(sanitized),
      rawDigits: sanitized,
      displayValue,
      nextCaretPos: getCaretPositionForDigitIndex(displayValue, targetDigitOffset),
    };
  }

  return null;
}
