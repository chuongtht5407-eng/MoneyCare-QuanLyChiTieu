import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNavigation } from '../components/BottomNavigation';
import {
  FinanceBarChart,
  BarChartDataPoint,
} from '../components/finance/FinanceBarChart';
import {
  ExpenseDonutChart,
  CategoryExpenseData,
} from '../components/finance/ExpenseDonutChart';
import {
  ChevronLeft,
  ChevronRight,
  ArrowDownLeft,
  ArrowUpRight,
  Target,
} from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { DEFAULT_CATEGORIES } from '../services/categoryService';
import {
  formatCurrency,
  calculateMonthlyIncome,
  calculateMonthlyExpense,
  calculateYearlyChartData,
} from '../utils/finance';

export const AnalyticsPage: React.FC = () => {
  const navigate = useNavigate();
  const { transactions } = useTransactions();

  const today = new Date();
  const [period, setPeriod] = useState<'month' | 'year'>('month');
  const [selectedYear, setSelectedYear] = useState<number>(today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(today.getMonth() + 1);

  const handlePrevPeriod = () => {
    if (period === 'month') {
      if (selectedMonth === 1) {
        setSelectedMonth(12);
        setSelectedYear((y) => y - 1);
      } else {
        setSelectedMonth((m) => m - 1);
      }
    } else {
      setSelectedYear((y) => y - 1);
    }
  };

  const handleNextPeriod = () => {
    if (period === 'month') {
      if (selectedMonth === 12) {
        setSelectedMonth(1);
        setSelectedYear((y) => y + 1);
      } else {
        setSelectedMonth((m) => m + 1);
      }
    } else {
      setSelectedYear((y) => y + 1);
    }
  };

  // Dynamic calculations (unchanged business logic)
  let periodIncome = 0;
  let periodExpense = 0;
  let barChartData: BarChartDataPoint[] = [];

  if (period === 'month') {
    periodIncome = calculateMonthlyIncome(transactions, selectedYear, selectedMonth);
    periodExpense = calculateMonthlyExpense(transactions, selectedYear, selectedMonth);

    barChartData = Array.from({ length: 6 }).map((_, i) => {
      const idx = 5 - i;
      let m = selectedMonth - idx;
      let y = selectedYear;
      if (m <= 0) {
        m += 12;
        y -= 1;
      }
      const inc = calculateMonthlyIncome(transactions, y, m);
      const exp = calculateMonthlyExpense(transactions, y, m);
      return { month: `T${m}`, income: inc, expense: exp };
    });
  } else {
    barChartData = calculateYearlyChartData(transactions, selectedYear);
    periodIncome = barChartData.reduce((sum, item) => sum + item.income, 0);
    periodExpense = barChartData.reduce((sum, item) => sum + item.expense, 0);
  }

  const netPeriodCashflow = periodIncome - periodExpense;

  const categoryTotals: Record<string, number> = {};
  transactions.forEach((t) => {
    if (t.type !== 'expense') return;
    const d = new Date(t.date);
    const matchesPeriod =
      period === 'month'
        ? d.getFullYear() === selectedYear && d.getMonth() + 1 === selectedMonth
        : d.getFullYear() === selectedYear;

    if (matchesPeriod) {
      categoryTotals[t.categoryId] = (categoryTotals[t.categoryId] || 0) + t.amount;
    }
  });

  const categoryColorPalette = [
    '#2457ED',
    '#0BA877',
    '#F04452',
    '#F59E0B',
    '#7C5CFC',
    '#378CFF',
    '#EC4899',
    '#64748B',
  ];

  const expenseCategories = DEFAULT_CATEGORIES.filter((c) => c.type === 'expense');

  const donutData: CategoryExpenseData[] = expenseCategories
    .map((cat, idx) => {
      const val = categoryTotals[cat.id] || 0;
      const pct = periodExpense > 0 ? (val / periodExpense) * 100 : 0;
      return {
        name: cat.name,
        value: val,
        color: categoryColorPalette[idx % categoryColorPalette.length],
        percentage: Number(pct.toFixed(1)),
      };
    })
    .filter((d) => d.value > 0);

  return (
    <div className="flex-1 flex flex-col justify-between horizon-page-bg text-[#142348]">
      <div className="flex-1">
        {/* Blue Horizon Hero Header */}
        <section className="relative overflow-hidden horizon-header-bg rounded-b-[28px] px-4 sm:px-5 pt-4 pb-8 text-white shadow-[0_14px_30px_-14px_rgba(18,63,199,0.52)]">
          <div className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h1 className="text-[20px] font-bold tracking-[-0.02em] leading-tight">
                  Thống kê
                </h1>
                <p className="text-xs text-white/80 font-medium mt-0.5">
                  Phân tích dòng tiền & tỷ trọng chi tiêu
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/budget')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/18 border border-white/25 text-white hover:bg-white/28 text-xs font-bold transition-all cursor-pointer backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 shrink-0"
              >
                <Target className="w-3.5 h-3.5 stroke-[2.2]" />
                <span>Ngân sách</span>
              </button>
            </div>

            {/* Glassy Period Toggle Tabs: Tháng vs Năm */}
            <div
              role="tablist"
              aria-label="Kỳ thống kê"
              className="bg-white/15 border border-white/20 p-1 rounded-[15px] grid grid-cols-2 gap-1 text-center font-bold text-xs backdrop-blur-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={period === 'month'}
                onClick={() => setPeriod('month')}
                className={`py-2.5 rounded-[11px] transition-all cursor-pointer ${
                  period === 'month'
                    ? 'bg-white text-[#123FC7] shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Theo tháng
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={period === 'year'}
                onClick={() => setPeriod('year')}
                className={`py-2.5 rounded-[11px] transition-all cursor-pointer ${
                  period === 'year'
                    ? 'bg-white text-[#123FC7] shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Theo năm
              </button>
            </div>
          </div>
        </section>

        <div className="px-4 sm:px-5 -mt-4 pb-9 space-y-4 relative z-20">
          {/* Unified Overlapping Period Selector + Summary Card */}
          <div className="v3-card rounded-[22px] overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#EAF1FC]">
              <button
                type="button"
                onClick={handlePrevPeriod}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-[#71809C] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer"
                aria-label="Kỳ trước"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
              </button>
              <span className="text-[13px] font-bold text-[#142348] font-tabular">
                {period === 'month'
                  ? `Tháng ${selectedMonth < 10 ? '0' : ''}${selectedMonth}/${selectedYear}`
                  : `Năm ${selectedYear}`}
              </span>
              <button
                type="button"
                onClick={handleNextPeriod}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-[#71809C] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer"
                aria-label="Kỳ sau"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>

            <div className="grid grid-cols-2 divide-x divide-[#EAF1FC]">
              <div className="px-4 py-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#71809C]">
                  <span className="w-4 h-4 rounded-md bg-[#E6FAF2] text-[#0BA877] flex items-center justify-center">
                    <ArrowDownLeft className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>Thu nhập</span>
                </div>
                <p className="text-[15px] font-extrabold text-[#0BA877] font-tabular truncate">
                  {formatCurrency(periodIncome)}
                </p>
              </div>

              <div className="px-4 py-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#71809C]">
                  <span className="w-4 h-4 rounded-md bg-[#FFF0F2] text-[#F04452] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>Chi tiêu</span>
                </div>
                <p className="text-[15px] font-extrabold text-[#F04452] font-tabular truncate">
                  {formatCurrency(periodExpense)}
                </p>
              </div>
            </div>

            <div className="px-4 py-2.5 bg-[#F5F9FF] border-t border-[#EAF1FC] flex items-center justify-between text-xs">
              <span className="text-[#71809C] font-semibold">Chênh lệch ròng</span>
              <span
                className={`font-extrabold font-tabular ${
                  netPeriodCashflow >= 0 ? 'text-[#0BA877]' : 'text-[#F04452]'
                }`}
              >
                {formatCurrency(netPeriodCashflow, true)}
              </span>
            </div>
          </div>

          {/* 1. Dynamic Bar Chart */}
          <FinanceBarChart data={barChartData} />

          {/* 2. Dynamic Donut Chart */}
          <ExpenseDonutChart data={donutData} totalExpense={periodExpense} />
        </div>
      </div>

      <BottomNavigation
        activeTab="statistics"
        onTabClick={(tab) => {
          if (tab === 'home') navigate('/home');
          if (tab === 'transactions') navigate('/transactions');
          if (tab === 'add') navigate('/transactions/new');
          if (tab === 'profile') navigate('/profile');
        }}
      />
    </div>
  );
};
