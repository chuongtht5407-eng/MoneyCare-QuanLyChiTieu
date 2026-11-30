import React from 'react';
import { CalendarDays, ChevronRight, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../utils/finance';

interface BudgetProgressProps {
  spent: number;
  limit: number;
  percentage: number;
}

export const BudgetProgress: React.FC<BudgetProgressProps> = ({
  spent,
  limit,
  percentage,
}) => {
  const fillWidth = Math.min(Math.max(percentage, 0), 100);
  const isExceeded = percentage >= 100;
  const isWarning = !isExceeded && percentage >= 80;
  const overAmount = Math.max(0, spent - limit);

  const badgeClass = isExceeded
    ? 'bg-[#FFE8EB] text-[#E03140] border-[#FFD0D6]'
    : isWarning
      ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
      : 'bg-[#EAF3FF] text-[#2457ED] border-[#D4E6FF]';

  const barClass = isExceeded
    ? 'bg-gradient-to-r from-[#FF6B74] to-[#F04452]'
    : isWarning
      ? 'bg-gradient-to-r from-[#FBBF24] to-[#F59E0B]'
      : 'bg-gradient-to-r from-[#378CFF] to-[#2457ED]';

  return (
    <section
      aria-label="Ngân sách tháng"
      className="v3-card rounded-[22px] p-4 space-y-3 hover:brightness-[1.01] transition-all"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-[11px] bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
            <CalendarDays className="w-4 h-4 stroke-[2.2]" />
          </span>
          <h3 className="text-[14px] font-bold text-[#142348] tracking-[-0.01em] truncate">
            Ngân sách tháng
          </h3>
          <ChevronRight className="w-4 h-4 text-[#71809C] shrink-0" />
        </div>

        <span
          className={`text-xs font-bold font-tabular px-2.5 py-0.5 rounded-full border shrink-0 ${badgeClass}`}
        >
          {percentage.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
        </span>
      </div>

      <div className="w-full h-2.5 bg-[#EAF2FE] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barClass}`}
          style={{ width: `${fillWidth}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-2 text-xs text-[#71809C]">
        <span className="truncate">
          Đã chi:{' '}
          <strong className="text-[#142348] font-bold font-tabular">
            {formatCurrency(spent)}
          </strong>
        </span>
        <span className="truncate text-right">
          Hạn mức:{' '}
          <strong className="text-[#142348] font-bold font-tabular">
            {formatCurrency(limit)}
          </strong>
        </span>
      </div>

      {isExceeded && overAmount > 0 && (
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#D42F3D] bg-[#FFF0F2] border border-[#FFD6DC] rounded-xl px-3 py-2 font-tabular">
          <AlertCircle className="w-4 h-4 text-[#F04452] shrink-0" />
          <span className="leading-snug">
            Đã vượt hạn mức {formatCurrency(overAmount)} trong tháng này
          </span>
        </div>
      )}
    </section>
  );
};
