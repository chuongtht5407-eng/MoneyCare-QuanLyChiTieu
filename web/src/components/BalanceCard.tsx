import React, { useState } from 'react';
import { Eye, EyeOff, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/finance';
import { PiggyBankIllustration } from './illustrations/FintechIllustrations';

interface BalanceCardProps {
  balance: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ balance }) => {
  const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);

  const toggleVisibility = () => {
    setIsBalanceVisible((prev) => !prev);
  };

  const formattedBalance =
    balance < 0 ? `-${formatCurrency(balance)}` : formatCurrency(balance);

  return (
    <section
      aria-label="Số dư hiện tại"
      className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#113DC4] via-[#2152E5] to-[#2F75F6] p-4 sm:p-5 text-white shadow-[0_18px_36px_-14px_rgba(9,32,115,0.62)] border border-white/25 transition-all"
    >
      {/* Glassy sheen & soft bottom curve */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/14 via-transparent to-transparent" />
      <svg
        viewBox="0 0 360 150"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <path
          d="M170 150 C220 110, 290 95, 360 112 L360 150 Z"
          fill="#79BDFF"
          fillOpacity="0.28"
        />
        <circle cx="310" cy="30" r="65" fill="#79BDFF" fillOpacity="0.16" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        {/* Left column: Label, Amount & Controls */}
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-center justify-between gap-2 pr-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-8 h-8 rounded-[11px] bg-[#4D94FF]/45 border border-white/25 flex items-center justify-center shrink-0">
                <Wallet className="w-4 h-4 text-white stroke-[2.1]" />
              </span>
              <span className="text-[13px] font-semibold text-white/95 tracking-[-0.01em] truncate">
                Số dư hiện tại
              </span>
            </div>

            <button
              onClick={toggleVisibility}
              type="button"
              className="h-7 px-3 rounded-full bg-white/18 hover:bg-white/28 border border-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-all flex items-center justify-center text-white cursor-pointer shrink-0 backdrop-blur-xs"
              aria-label={isBalanceVisible ? 'Ẩn số dư' : 'Hiện số dư'}
              title={isBalanceVisible ? 'Ẩn số dư' : 'Hiện số dư'}
            >
              {isBalanceVisible ? (
                <Eye className="w-3.5 h-3.5 stroke-[2.2]" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 stroke-[2.2]" />
              )}
            </button>
          </div>

          <div className="space-y-1.5">
            <p
              key={`${balance}-${isBalanceVisible}`}
              className="text-[25px] sm:text-[28px] font-extrabold tracking-[-0.025em] leading-none font-tabular animate-balance-reveal drop-shadow-[0_2px_8px_rgba(9,32,115,0.28)]"
            >
              {isBalanceVisible ? formattedBalance : '•••••••• đ'}
            </p>
            <span className="inline-flex items-center text-[10px] font-bold tracking-wider text-white/90 bg-white/16 border border-white/15 px-2.5 py-0.5 rounded-full">
              VND
            </span>
          </div>
        </div>

        {/* Right column: Bespoke Glossy Piggy Bank + Gold Coins */}
        <div className="shrink-0 -mr-1.5 -mb-2.5 self-end">
          <PiggyBankIllustration className="w-[96px] h-[80px] sm:w-[106px] sm:h-[88px] drop-shadow-[0_10px_14px_rgba(9,32,115,0.35)]" />
        </div>
      </div>
    </section>
  );
};
