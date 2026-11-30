import React from 'react';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../utils/finance';

interface FinanceSummaryCardProps {
  income: number;
  expense: number;
}

export const FinanceSummaryCard: React.FC<FinanceSummaryCardProps> = ({
  income,
  expense,
}) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Thu nhập Card */}
      <div className="relative overflow-hidden v3-card rounded-[20px] bg-gradient-to-br from-white via-[#F6FFFB] to-[#E6FAF2] p-3.5 sm:p-4 flex flex-col justify-between gap-2.5">
        {/* Soft bottom-right mint wave */}
        <svg
          viewBox="0 0 160 60"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-24 h-12"
        >
          <path
            d="M25 60 C55 34, 85 52, 118 24 C135 10, 150 14, 160 22 L160 60 Z"
            fill="#0BA877"
            fillOpacity="0.16"
          />
        </svg>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 rounded-[10px] bg-[#DFF7EE] flex items-center justify-center text-[#0BA877] shrink-0">
            <ArrowDownLeft className="w-4 h-4 stroke-[2.3]" />
          </div>
          <span className="text-xs font-semibold text-[#5C6D8A]">Thu nhập</span>
        </div>

        <p className="relative z-10 text-[15px] sm:text-[17px] font-extrabold text-[#0BA877] font-tabular tracking-[-0.02em] truncate">
          {formatCurrency(income)}
        </p>
      </div>

      {/* Chi tiêu Card */}
      <div className="relative overflow-hidden v3-card rounded-[20px] bg-gradient-to-br from-white via-[#FFF7F8] to-[#FFECEF] p-3.5 sm:p-4 flex flex-col justify-between gap-2.5">
        {/* Soft bottom-right rose wave */}
        <svg
          viewBox="0 0 160 60"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-24 h-12"
        >
          <path
            d="M25 60 C55 34, 85 52, 118 24 C135 10, 150 14, 160 22 L160 60 Z"
            fill="#F04452"
            fillOpacity="0.15"
          />
        </svg>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 rounded-[10px] bg-[#FFE7EA] flex items-center justify-center text-[#F04452] shrink-0">
            <ArrowUpRight className="w-4 h-4 stroke-[2.3]" />
          </div>
          <span className="text-xs font-semibold text-[#5C6D8A]">Chi tiêu</span>
        </div>

        <p className="relative z-10 text-[15px] sm:text-[17px] font-extrabold text-[#F04452] font-tabular tracking-[-0.02em] truncate">
          {formatCurrency(expense)}
        </p>
      </div>
    </div>
  );
};
