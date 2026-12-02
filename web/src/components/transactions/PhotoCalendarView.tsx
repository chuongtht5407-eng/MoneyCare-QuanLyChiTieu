import React, { useMemo } from 'react';
import { Plus } from 'lucide-react';
import { Transaction, TransactionMediaRecord } from '../../types/transaction';
import { DEFAULT_CATEGORIES } from '../../services/categoryService';
import {
  VIETNAMESE_WEEKDAYS,
  CalendarDaySummary,
  buildMonthCalendarGrid,
} from '../../utils/calendarUtils';
import { CategoryIcon } from './CategoryIcon';

interface PhotoCalendarViewProps {
  year: number;
  month: number;
  transactions: Transaction[];
  mediaMap: Record<string, TransactionMediaRecord>;
  showDailyAmounts: boolean;
  onToggleShowDailyAmounts: (next: boolean) => void;
  onSelectDayWithTransactions: (daySummary: CalendarDaySummary) => void;
  onSelectEmptyDay: (isoDate: string) => void;
}

function getCategoryStyle(categoryId: string | null) {
  const found = DEFAULT_CATEGORIES.find((c) => c.id === categoryId);
  if (found) {
    return {
      icon: found.icon,
      bgTint: found.bgTint,
      color: found.color,
    };
  }
  return {
    icon: 'wallet',
    bgTint: 'bg-[#EAF3FF]',
    color: 'text-[#2457ED]',
  };
}

export const PhotoCalendarView: React.FC<PhotoCalendarViewProps> = ({
  year,
  month,
  transactions,
  mediaMap,
  showDailyAmounts,
  onToggleShowDailyAmounts,
  onSelectDayWithTransactions,
  onSelectEmptyDay,
}) => {
  const grid = useMemo(
    () => buildMonthCalendarGrid(year, month, transactions, mediaMap),
    [year, month, transactions, mediaMap]
  );

  const leadingPlaceholders = Array.from({ length: grid.leadingEmptyCount }, (_, i) => i);

  return (
    <div className="flagship-card rounded-[24px] p-3.5 sm:p-4 space-y-3.5">
      {/* Weekday Header Row (T2..T7 muted slate-blue, CN soft coral red) */}
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {VIETNAMESE_WEEKDAYS.map((dayLabel, idx) => (
          <span
            key={dayLabel}
            className={`text-[11px] font-extrabold tracking-[0.02em] ${
              idx === 6 ? 'text-[#F04452]' : 'text-slate-500'
            }`}
          >
            {dayLabel}
          </span>
        ))}
      </div>

      {/* Calendar Days Grid (Locket-inspired photo frames + clean tabular-nums amounts) */}
      <div className="grid grid-cols-7 gap-x-1.5 gap-y-2.5">
        {leadingPlaceholders.map((idx) => (
          <div key={`empty-${idx}`} aria-hidden="true" className="min-w-0" />
        ))}

        {grid.days.map((daySummary) => {
          const hasTx = daySummary.transactions.length > 0;
          const leadPhoto = daySummary.photos[0] || null;
          const extraPhotos = daySummary.photos.length - 1;
          const catStyle = getCategoryStyle(daySummary.primaryCategoryId);

          const amountColorClass =
            daySummary.compactAmountTone === 'income'
              ? 'text-[#0BA877]'
              : daySummary.compactAmountTone === 'expense'
              ? 'text-[#F04452]'
              : 'text-slate-400';

          return (
            <div key={daySummary.isoDate} className="min-w-0 flex flex-col items-center gap-1">
              {hasTx ? (
                <button
                  type="button"
                  onClick={() => onSelectDayWithTransactions(daySummary)}
                  aria-label={`Ngày ${daySummary.day}/${month}: ${daySummary.transactions.length} giao dịch`}
                  className={`relative w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center transition-all duration-150 active:scale-[0.95] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    leadPhoto
                      ? `p-[1.5px] bg-white shadow-[0_6px_14px_-4px_rgba(15,23,42,0.22)] ${
                          daySummary.isToday
                            ? 'ring-2 ring-[#2563EB] ring-offset-1'
                            : 'ring-1 ring-blue-200/80'
                        }`
                      : `bg-gradient-to-br from-[#F0F6FF] to-[#E3EEFF] shadow-[0_3px_10px_rgba(37,99,235,0.08)] ${
                          daySummary.isToday
                            ? 'ring-2 ring-[#2563EB] ring-offset-1'
                            : 'border border-blue-200/75'
                        }`
                  }`}
                >
                  {leadPhoto ? (
                    <div className="relative w-full h-full rounded-[10px] overflow-hidden">
                      <img
                        src={leadPhoto.thumbnailDataUrl}
                        alt={`Ảnh giao dịch ngày ${daySummary.day}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-slate-950/45 to-transparent"
                      />
                      {/* Day Number Frosted Pill */}
                      <span className="absolute top-1 left-1 px-1 py-px rounded-md bg-slate-900/65 backdrop-blur-xs text-white text-[9px] font-extrabold font-tabular leading-tight">
                        {daySummary.day}
                      </span>
                      {/* Extra Photo Counter Badge (+N) */}
                      {extraPhotos > 0 && (
                        <span className="absolute top-1 right-1 px-1 py-px rounded-md bg-[#2563EB]/95 text-white text-[8.5px] font-extrabold font-tabular leading-tight shadow-xs">
                          +{extraPhotos}
                        </span>
                      )}
                    </div>
                  ) : (
                    <>
                      <span
                        className={`absolute top-1 left-1.5 text-[9px] font-extrabold font-tabular leading-tight ${
                          daySummary.isToday ? 'text-[#2563EB]' : 'text-slate-500'
                        }`}
                      >
                        {daySummary.day}
                      </span>
                      {daySummary.isToday && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB]"
                        />
                      )}
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center mt-2 shadow-2xs ${catStyle.bgTint} ${catStyle.color}`}
                      >
                        <CategoryIcon iconName={catStyle.icon} className="w-3.5 h-3.5 stroke-[2.2]" />
                      </span>
                      {daySummary.transactions.length > 1 && (
                        <span className="absolute bottom-0.5 right-0.5 px-1 rounded-full bg-white/95 border border-blue-100 text-[#2563EB] text-[8px] font-extrabold font-tabular leading-tight shadow-2xs">
                          {daySummary.transactions.length}
                        </span>
                      )}
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectEmptyDay(daySummary.isoDate)}
                  aria-label={`Thêm giao dịch cho ngày ${daySummary.day}/${month}/${year}`}
                  className={`relative w-full aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all duration-150 active:scale-[0.95] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${
                    daySummary.isToday
                      ? 'bg-[#EFF6FF] ring-2 ring-[#2563EB] ring-offset-1 text-[#2563EB]'
                      : 'bg-slate-50/90 border border-dashed border-slate-200/90 hover:border-blue-300 hover:bg-[#EFF6FF]/70 text-slate-500'
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold font-tabular leading-none ${
                      daySummary.isToday ? 'text-[#2563EB] font-extrabold' : 'text-slate-600'
                    }`}
                  >
                    {daySummary.day}
                  </span>
                  <Plus
                    className={`w-2.5 h-2.5 transition-colors ${
                      daySummary.isToday
                        ? 'text-[#2563EB]'
                        : 'text-slate-300 group-hover:text-[#2563EB]'
                    }`}
                  />
                </button>
              )}

              {/* Compact Daily Total Underneath Cell */}
              {showDailyAmounts && (
                <span
                  className={`text-[9.5px] sm:text-[10px] font-extrabold font-tabular tracking-[-0.01em] leading-none truncate max-w-full min-h-[11px] ${amountColorClass}`}
                >
                  {daySummary.compactAmountLabel}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Toggle: Hiển thị số tiền hàng ngày (iOS-style Blue Switch) */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-[#142348]">Hiển thị số tiền hàng ngày</span>
        <button
          type="button"
          role="switch"
          aria-checked={showDailyAmounts}
          aria-label="Hiển thị số tiền hàng ngày"
          onClick={() => onToggleShowDailyAmounts(!showDailyAmounts)}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${
            showDailyAmounts ? 'bg-[#2563EB]' : 'bg-slate-300'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-[0_2px_6px_rgba(15,23,42,0.2)] transition-transform duration-200 ease-out ${
              showDailyAmounts ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
};
