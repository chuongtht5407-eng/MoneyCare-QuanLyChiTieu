import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Flame } from 'lucide-react';
import { BalanceCard } from '../components/BalanceCard';
import { FinanceSummaryCard } from '../components/FinanceSummaryCard';
import { BudgetProgress } from '../components/BudgetProgress';
import { TransactionItem } from '../components/TransactionItem';
import { BottomNavigation } from '../components/BottomNavigation';
import { LoadingState } from '../components/common/LoadingState';
import { EmptyState } from '../components/common/EmptyState';
import {
  HorizonWavesBackground,
  AIMascotIllustration,
  AcademyBooksIllustration,
} from '../components/illustrations/FintechIllustrations';
import { useAuth } from '../hooks/useAuth';
import { useTransactions } from '../hooks/useTransactions';
import { useBudgets } from '../hooks/useBudgets';
import {
  calculateTotalBalance,
  calculateMonthlyIncome,
  calculateMonthlyExpense,
  calculateBudgetUsage,
} from '../utils/finance';
import {
  fetchAcademyProgress,
  calculateLevelInfo,
  getEffectiveCurrentStreak,
  getVietnamDateKey,
  AcademyProgress,
} from '../services/academyService';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { transactions, loading: txLoading } = useTransactions();

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;
  const monthKey = `${currentYear}-${currentMonth < 10 ? '0' : ''}${currentMonth}`;

  const { budget } = useBudgets(monthKey);

  const [academyProg, setAcademyProg] = useState<AcademyProgress>({
    totalXP: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastCompletedDate: null,
    updatedAt: new Date().toISOString(),
  });

  useEffect(() => {
    if (authLoading) return;
    let isMounted = true;
    async function loadProg() {
      const prog = await fetchAcademyProgress();
      if (isMounted) {
        setAcademyProg(prog);
      }
    }
    loadProg();
    return () => {
      isMounted = false;
    };
  }, [user?.uid, authLoading]);

  const levelInfo = calculateLevelInfo(academyProg.totalXP);
  const effectiveStreak = getEffectiveCurrentStreak(academyProg, getVietnamDateKey());

  const totalBalance = calculateTotalBalance(transactions);
  const monthlyIncome = calculateMonthlyIncome(transactions, currentYear, currentMonth);
  const monthlyExpense = calculateMonthlyExpense(transactions, currentYear, currentMonth);

  const budgetLimit = budget ? budget.totalLimit : 3000000;
  const budgetUsage = calculateBudgetUsage(monthlyExpense, budgetLimit);

  const recentTransactions = transactions.slice(0, 3);

  const handleTabClick = (tabName: string) => {
    if (tabName === 'home') return;
    if (tabName === 'transactions') {
      navigate('/transactions');
    } else if (tabName === 'add') {
      navigate('/transactions/new');
    } else if (tabName === 'statistics') {
      navigate('/analytics');
    } else if (tabName === 'profile') {
      navigate('/profile');
    }
  };

  const displayName = user?.displayName || 'Minh Hùng';

  return (
    <div className="relative min-h-full shrink-0 flex flex-col justify-between horizon-bg text-[#142348] overflow-x-clip">
      {/* Signature Blue Horizon Soft Flowing Waves */}
      <HorizonWavesBackground />

      <div className="relative z-10 px-4 sm:px-5 pt-2 pb-12 space-y-3.5 flex-1">
        {/* Header Section on Blue Horizon */}
        <header className="flex items-center gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="relative shrink-0">
              {/* Cute playful sparkle lines beside avatar */}
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="w-4 h-4 absolute -top-1.5 -left-2 pointer-events-none"
              >
                <path d="M9 2L11 6" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M3 6L7 8.5" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M2 12L6 12" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="w-11 h-11 rounded-full bg-white p-0.5 ring-2 ring-white/80 shadow-[0_6px_16px_rgba(9,32,115,0.35)] overflow-hidden">
                <div className="w-full h-full rounded-full bg-[#EAF3FF] flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
                    <rect width="100" height="100" fill="#E8F1FF" />
                    <path d="M 20 42 C 20 20, 80 20, 80 42 L 80 50 L 20 50 Z" fill="#142348" />
                    <circle cx="50" cy="50" r="20" fill="#FFEDD5" />
                    <circle cx="43" cy="48" r="2.6" fill="#142348" />
                    <circle cx="57" cy="48" r="2.6" fill="#142348" />
                    <path
                      d="M 44 56 Q 50 62 56 56"
                      stroke="#142348"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path d="M 15 95 C 20 70, 80 70, 85 95 Z" fill="#2457ED" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-white/85 leading-tight">Xin chào,</p>
              <h2 className="text-[18px] font-bold text-white tracking-[-0.015em] leading-snug truncate">
                {displayName}
              </h2>
            </div>
          </div>
        </header>

        {/* 1. Primary Hero: Dynamic Overall Balance Card with Piggy Bank */}
        <BalanceCard balance={totalBalance} />

        {/* 2. Dynamic Monthly Income & Expense Summary */}
        <FinanceSummaryCard income={monthlyIncome} expense={monthlyExpense} />

        {/* 3. Smart Tools: MoneyCare AI & MoneyCare Academy */}
        <div className="space-y-3">
          {/* Trợ lý MoneyCare AI — Crisp White-to-Ice-Blue Card with Robot Mascot */}
          <button
            type="button"
            onClick={() => navigate('/ai-assistant')}
            className="w-full text-left v3-card rounded-[22px] bg-gradient-to-r from-white via-[#F7FBFF] to-[#EBF3FF] px-3.5 py-3 flex items-center justify-between gap-2.5 hover:brightness-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <AIMascotIllustration className="w-[54px] h-[54px] shrink-0 -ml-1" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-[14px] sm:text-[15px] font-extrabold text-[#142348] leading-snug truncate">
                    Trợ lý MoneyCare AI
                  </h3>
                  <span className="text-[10px] font-extrabold text-[#2457ED] bg-[#DCEBFF] px-1.5 py-0.5 rounded-md shrink-0">
                    AI
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#64748B] mt-0.5 truncate">
                  Hỏi AI về thu chi, ngân sách &amp; mẹo tiết kiệm
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#5C6D8A] group-hover:text-[#2457ED] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>

          {/* MoneyCare Academy — Vibrant Blue-Purple Card with Cap & Stacked Books */}
          <button
            type="button"
            onClick={() => navigate('/academy')}
            className="relative overflow-hidden w-full text-left rounded-[22px] bg-gradient-to-r from-[#5472F7] via-[#666AEF] to-[#8C6BFF] border border-white/25 px-3.5 py-3.5 flex items-center justify-between gap-2.5 shadow-[0_14px_28px_-12px_rgba(37,43,146,0.52)] hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 transition-all cursor-pointer group"
          >
            {/* Subtle glossy wave inside Academy Card */}
            <svg
              viewBox="0 0 360 90"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <path
                d="M150 90 C210 55, 290 72, 360 35 L360 90 Z"
                fill="#FFFFFF"
                fillOpacity="0.12"
              />
            </svg>

            <div className="relative z-10 flex items-center gap-2.5 min-w-0 flex-1">
              <AcademyBooksIllustration className="w-[54px] h-[52px] shrink-0 -ml-1 drop-shadow-[0_6px_10px_rgba(25,22,90,0.28)]" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-[14px] sm:text-[15px] font-extrabold text-white leading-snug">
                    MoneyCare Academy
                  </h3>
                  <span className="text-[10px] font-bold text-[#2457ED] bg-white/95 px-2 py-0.5 rounded-full shrink-0 shadow-2xs">
                    Cấp {levelInfo.level}
                  </span>
                </div>
                <p className="text-xs text-white/95 mt-1 flex items-center gap-1.5 font-tabular">
                  <span className="font-bold">{academyProg.totalXP} XP</span>
                  <span className="text-white/60">•</span>
                  <span className="inline-flex items-center gap-0.5 text-[#FDE047] font-bold">
                    <Flame className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FDE047]" />
                    {effectiveStreak} ngày
                  </span>
                </p>
              </div>
            </div>

            <span className="relative z-10 inline-flex items-center gap-0.5 text-xs font-bold text-[#2457ED] bg-white px-3 py-1.5 rounded-full shadow-[0_4px_10px_rgba(20,30,100,0.22)] group-hover:scale-[1.03] transition-transform shrink-0">
              <span>Học</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
          </button>
        </div>

        {/* 4. Monthly Budget Progress Card */}
        <div
          onClick={() => navigate('/budget')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/budget');
            }
          }}
          className="cursor-pointer rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <BudgetProgress
            spent={monthlyExpense}
            limit={budgetLimit}
            percentage={budgetUsage.percentage}
          />
        </div>

        {/* 5. Dynamic Recent Transactions directly over Blue Horizon */}
        <section className="space-y-2.5 pt-0.5">
          <div className="flex items-center justify-between px-0.5">
            <h3 className="text-[15px] font-bold text-white tracking-[-0.01em]">
              Giao dịch gần đây
            </h3>
            <button
              onClick={() => navigate('/transactions')}
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-white/90 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded px-1 py-0.5 cursor-pointer"
              type="button"
            >
              <span>Xem tất cả</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {txLoading ? (
            <div className="v3-card rounded-[20px] p-4">
              <LoadingState message="Đang tải giao dịch..." />
            </div>
          ) : recentTransactions.length === 0 ? (
            <div className="v3-card rounded-[20px] p-2">
              <EmptyState
                title="Chưa có giao dịch"
                description="Hãy nhấn nút (+) bên dưới để ghi lại giao dịch đầu tiên."
              />
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  onClick={() => navigate(`/transactions/${tx.id}/edit`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/transactions/${tx.id}/edit`);
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-[20px]"
                >
                  <TransactionItem
                    transaction={tx}
                    subtitleMode="recent"
                    variant="card"
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <BottomNavigation activeTab="home" onTabClick={handleTabClick} />
    </div>
  );
};
