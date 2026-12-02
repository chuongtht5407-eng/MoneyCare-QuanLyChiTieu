/**
 * Pure monthly calendar & daily transaction aggregation utilities for MoneyCare Photo Calendar.
 * - Monday-first (T2 -> CN) standard Vietnamese calendar layout.
 * - Handles 28 / 29 (leap year) / 30 / 31 day months accurately without UTC timezone drift.
 */

import { Transaction, TransactionMediaRecord } from '../types/transaction';
import { getLocalIsoDate } from './transactionFormat';

export const VIETNAMESE_WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const;

export interface CalendarDayPhoto {
  transactionId: string;
  thumbnailDataUrl: string;
  fullDataUrl: string;
}

export interface CalendarDaySummary {
  day: number;
  isoDate: string;
  isToday: boolean;
  transactions: Transaction[];
  totalIncome: number;
  totalExpense: number;
  netAmount: number;
  photos: CalendarDayPhoto[];
  primaryCategoryId: string | null;
  compactAmountLabel: string;
  compactAmountTone: 'income' | 'expense' | 'neutral';
}

export interface CalendarMonthGrid {
  year: number;
  month: number; // 1..12
  daysInMonth: number;
  leadingEmptyCount: number; // 0 (Mon) .. 6 (Sun)
  days: CalendarDaySummary[];
}

/**
 * Exact number of days in a calendar month (1-based month: 1 = Jan .. 12 = Dec).
 */
export function getDaysInMonth(year: number, month1Based: number): number {
  return new Date(year, month1Based, 0).getDate();
}

/**
 * Returns 0-based Monday-first column offset for the 1st day of the month.
 * Monday (T2) = 0, Tuesday (T3) = 1, ..., Sunday (CN) = 6.
 */
export function getMondayFirstOffset(year: number, month1Based: number): number {
  const jsDay = new Date(year, month1Based - 1, 1).getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  return (jsDay + 6) % 7;
}

/**
 * Formats a signed VND amount compactly for calendar day cells:
 * - -3_492_000 -> "-3,5tr"
 * - +3_000_000 -> "+3tr"
 * - -45_000    -> "-45k"
 * - -200_000   -> "-200k"
 * - +500       -> "+500đ"
 * - 0          -> ""
 */
export function formatCompactVndSigned(amount: number): string {
  if (!Number.isFinite(amount) || amount === 0) return '';
  const sign = amount > 0 ? '+' : '-';
  const abs = Math.abs(amount);

  if (abs >= 1_000_000) {
    const millions = Math.round((abs / 1_000_000) * 10) / 10;
    const str = Number.isInteger(millions)
      ? String(millions)
      : millions.toFixed(1).replace('.', ',');
    return `${sign}${str}tr`;
  }

  if (abs >= 1_000) {
    if (abs < 10_000 && abs % 1_000 !== 0) {
      const kDec = Math.round((abs / 1_000) * 10) / 10;
      const str = Number.isInteger(kDec) ? String(kDec) : kDec.toFixed(1).replace('.', ',');
      return `${sign}${str}k`;
    }
    const kInt = Math.round(abs / 1_000);
    return `${sign}${kInt}k`;
  }

  return `${sign}${Math.round(abs)}đ`;
}

/**
 * Builds the complete Monday-first calendar grid for (year, month1Based),
 * aggregating daily totals and attaching stored receipt thumbnails.
 */
export function buildMonthCalendarGrid(
  year: number,
  month1Based: number,
  transactions: Transaction[],
  mediaMap: Record<string, TransactionMediaRecord>,
  referenceDate: Date = new Date()
): CalendarMonthGrid {
  const daysInMonth = getDaysInMonth(year, month1Based);
  const leadingEmptyCount = getMondayFirstOffset(year, month1Based);
  const monthPrefix = `${year}-${String(month1Based).padStart(2, '0')}`;
  const todayIso = getLocalIsoDate(referenceDate);

  // Bucket transactions by YYYY-MM-DD
  const byDate = new Map<string, Transaction[]>();
  for (const tx of transactions) {
    if (!tx.date || !tx.date.startsWith(monthPrefix)) continue;
    const list = byDate.get(tx.date);
    if (list) {
      list.push(tx);
    } else {
      byDate.set(tx.date, [tx]);
    }
  }

  const days: CalendarDaySummary[] = [];

  for (let d = 1; d <= daysInMonth; d++) {
    const isoDate = `${monthPrefix}-${String(d).padStart(2, '0')}`;
    const dayTxs = byDate.get(isoDate) || [];

    let totalIncome = 0;
    let totalExpense = 0;
    const photos: CalendarDayPhoto[] = [];

    for (const tx of dayTxs) {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
      } else {
        totalExpense += tx.amount;
      }

      const media = mediaMap[tx.id];
      if (media && (media.thumbnailDataUrl || media.fullDataUrl)) {
        photos.push({
          transactionId: tx.id,
          thumbnailDataUrl: media.thumbnailDataUrl || media.fullDataUrl || '',
          fullDataUrl: media.fullDataUrl || media.thumbnailDataUrl || '',
        });
      }
    }

    const netAmount = totalIncome - totalExpense;
    let compactAmountLabel = '';
    let compactAmountTone: 'income' | 'expense' | 'neutral' = 'neutral';

    if (dayTxs.length > 0) {
      if (netAmount !== 0) {
        compactAmountLabel = formatCompactVndSigned(netAmount);
        compactAmountTone = netAmount > 0 ? 'income' : 'expense';
      } else if (totalExpense > 0) {
        compactAmountLabel = '0đ';
        compactAmountTone = 'neutral';
      }
    }

    days.push({
      day: d,
      isoDate,
      isToday: isoDate === todayIso,
      transactions: dayTxs,
      totalIncome,
      totalExpense,
      netAmount,
      photos,
      primaryCategoryId: dayTxs[0]?.categoryId || null,
      compactAmountLabel,
      compactAmountTone,
    });
  }

  return {
    year,
    month: month1Based,
    daysInMonth,
    leadingEmptyCount,
    days,
  };
}
