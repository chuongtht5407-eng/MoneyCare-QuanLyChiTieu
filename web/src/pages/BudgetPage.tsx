import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNavigation } from '../components/BottomNavigation';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { TextInput } from '../components/common/TextInput';
import {
  ChevronLeft,
  ChevronRight,
  Edit3,
  X,
  AlertTriangle,
  Home,
  Utensils,
  ShoppingBag,
  Car,
} from 'lucide-react';
import { useBudgets } from '../hooks/useBudgets';
import { useTransactions } from '../hooks/useTransactions';
import {
  formatCurrency,
  calculateMonthlyExpense,
  calculateMonthlyCategoryExpense,
  calculateBudgetUsage,
} from '../utils/finance';

export const BudgetPage: React.FC = () => {
  const navigate = useNavigate();
  const { transactions } = useTransactions();

  const today = new Date();
  const [selectedYear, setSelectedYear] = useState<number>(today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(today.getMonth() + 1);

  const monthKey = `${selectedYear}-${selectedMonth < 10 ? '0' : ''}${selectedMonth}`;
  const monthDisplayStr = `Tháng ${selectedMonth < 10 ? '0' : ''}${selectedMonth}/${selectedYear}`;

  const { budget, updateBudget } = useBudgets(monthKey);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [totalLimitInput, setTotalLimitInput] = useState<string>('3000000');
  const [rentLimitInput, setRentLimitInput] = useState<string>('2000000');
  const [foodLimitInput, setFoodLimitInput] = useState<string>('800000');
  const [shoppingLimitInput, setShoppingLimitInput] = useState<string>('300000');
  const [transportLimitInput, setTransportLimitInput] = useState<string>('700000');

  const handlePrevMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  // Dynamic calculations (unchanged business logic)
  const totalLimit = budget ? budget.totalLimit : 3000000;
  const totalSpent = calculateMonthlyExpense(transactions, selectedYear, selectedMonth);
  const budgetUsage = calculateBudgetUsage(totalSpent, totalLimit);

  const categorySpentMap = calculateMonthlyCategoryExpense(
    transactions,
    selectedYear,
    selectedMonth
  );

  const openEditModal = () => {
    setTotalLimitInput(totalLimit.toString());
    setRentLimitInput((budget?.categoryLimits?.rent ?? 2000000).toString());
    setFoodLimitInput((budget?.categoryLimits?.food ?? 800000).toString());
    setShoppingLimitInput((budget?.categoryLimits?.shopping ?? 300000).toString());
    setTransportLimitInput((budget?.categoryLimits?.transport ?? 700000).toString());
    setIsEditModalOpen(true);
  };

  const handleSaveBudget = async () => {
    const parsedTotal = parseInt(totalLimitInput, 10) || 3000000;
    const parsedRent = parseInt(rentLimitInput, 10) || 2000000;
    const parsedFood = parseInt(foodLimitInput, 10) || 800000;
    const parsedShopping = parseInt(shoppingLimitInput, 10) || 300000;
    const parsedTransport = parseInt(transportLimitInput, 10) || 700000;

    await updateBudget({
      id: monthKey,
      monthYear: monthDisplayStr,
      totalLimit: parsedTotal,
      categoryLimits: {
        rent: parsedRent,
        food: parsedFood,
        shopping: parsedShopping,
        transport: parsedTransport,
      },
    });

    setIsEditModalOpen(false);
  };

  const categoryConfigs = [
    {
      id: 'rent',
      name: 'Tiền trọ',
      limit: budget?.categoryLimits?.rent ?? 2000000,
      icon: <Home className="w-4 h-4 stroke-[2]" />,
      bg: 'bg-[#FEF6E7]',
      color: 'text-[#C97D0C]',
    },
    {
      id: 'food',
      name: 'Ăn uống',
      limit: budget?.categoryLimits?.food ?? 800000,
      icon: <Utensils className="w-4 h-4 stroke-[2]" />,
      bg: 'bg-[#FEF1F2]',
      color: 'text-[#E5484D]',
    },
    {
      id: 'shopping',
      name: 'Mua sắm',
      limit: budget?.categoryLimits?.shopping ?? 300000,
      icon: <ShoppingBag className="w-4 h-4 stroke-[2]" />,
      bg: 'bg-[#FDF0F6]',
      color: 'text-[#DB4785]',
    },
    {
      id: 'transport',
      name: 'Di chuyển',
      limit: budget?.categoryLimits?.transport ?? 700000,
      icon: <Car className="w-4 h-4 stroke-[2]" />,
      bg: 'bg-[#EDF7FE]',
      color: 'text-[#1D82C9]',
    },
  ];

  const overallBadgeClass =
    budgetUsage.status === 'exceeded'
      ? 'bg-[#FFF0F2] text-[#D93040] border-[#FDD5DA]'
      : budgetUsage.status === 'warning'
        ? 'bg-[#FFF7E6] text-[#B86E08] border-[#FDE2A8]'
        : 'bg-[#EAF3FF] text-[#2457ED] border-[#D4E6FF]';

  const overallBarClass =
    budgetUsage.status === 'exceeded'
      ? 'bg-gradient-to-r from-[#FF6B78] to-[#F04452]'
      : budgetUsage.status === 'warning'
        ? 'bg-gradient-to-r from-[#FBBF24] to-[#F59E0B]'
        : 'bg-gradient-to-r from-[#378CFF] to-[#2457ED]';

  return (
    <div className="flex-1 flex flex-col justify-between horizon-page-bg text-[#142348]">
      <div className="flex-1">
        {/* Blue Horizon Hero Header */}
        <section className="relative overflow-hidden horizon-header-bg rounded-b-[28px] px-4 sm:px-5 pt-4 pb-8 text-white shadow-[0_14px_30px_-14px_rgba(18,63,199,0.52)]">
          <div className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-9 h-9 rounded-full bg-white/18 border border-white/25 flex items-center justify-center text-white hover:bg-white/28 active:scale-95 transition-all shrink-0 cursor-pointer backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                aria-label="Quay lại"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
              </button>
              <div className="min-w-0">
                <h1 className="text-[19px] font-bold tracking-[-0.02em] leading-tight truncate">
                  Ngân sách
                </h1>
                <p className="text-xs text-white/80 font-medium mt-0.5 truncate">
                  Kiểm soát hạn mức chi tiêu thông minh
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openEditModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/18 border border-white/25 text-white hover:bg-white/28 text-xs font-bold transition-all cursor-pointer backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 shrink-0"
              aria-label="Chỉnh sửa hạn mức"
            >
              <Edit3 className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Thiết lập</span>
            </button>
          </div>
        </section>

        <div className="px-4 sm:px-5 -mt-4 pb-9 space-y-4 relative z-20">
          {/* Month Selector */}
          <div className="v3-card rounded-[18px] flex items-center justify-between px-3 py-2.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#71809C] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer"
              aria-label="Tháng trước"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
            </button>
            <span className="text-[13px] font-bold text-[#142348] font-tabular">
              {monthDisplayStr}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#71809C] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer"
              aria-label="Tháng sau"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>

          {/* Main Monthly Budget Card */}
          <section className="fintech-card rounded-[22px] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#71809C] font-semibold">
                Hạn mức chi tiêu tháng
              </span>
              <span
                className={`text-xs font-bold font-tabular px-2.5 py-0.5 rounded-full border ${overallBadgeClass}`}
              >
                {budgetUsage.percentage.toLocaleString('vi-VN', {
                  maximumFractionDigits: 1,
                })}
                %
              </span>
            </div>

            <p className="text-[26px] font-extrabold text-[#142348] tracking-[-0.02em] leading-none font-tabular">
              {formatCurrency(totalLimit)}
            </p>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-[#EAF2FE] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${overallBarClass}`}
                style={{ width: `${Math.min(budgetUsage.percentage, 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 text-xs pt-0.5">
              <span className="text-[#71809C]">
                Đã chi:{' '}
                <strong className="text-[#142348] font-bold font-tabular">
                  {formatCurrency(totalSpent)}
                </strong>
              </span>
              <span className="text-[#71809C] text-right">
                {budgetUsage.isOver ? 'Vượt mức: ' : 'Còn lại: '}
                <strong
                  className={`font-bold font-tabular ${
                    budgetUsage.isOver ? 'text-[#F04452]' : 'text-[#0BA877]'
                  }`}
                >
                  {formatCurrency(Math.abs(budgetUsage.remaining))}
                </strong>
              </span>
            </div>

            {/* Alert Banners */}
            {budgetUsage.status === 'warning' && (
              <div className="p-3 bg-[#FFF7E6] border border-[#FDE2A8] rounded-[14px] flex items-start gap-2 text-xs text-[#9A5B06] font-medium">
                <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>Bạn đã sử dụng hơn 80% ngân sách tháng này.</span>
              </div>
            )}

            {budgetUsage.status === 'exceeded' && (
              <div className="p-3 bg-[#FFF2F3] border border-[#FDD5DA] rounded-[14px] flex items-start gap-2 text-xs text-[#C9303E] font-medium">
                <AlertTriangle className="w-4 h-4 text-[#F04452] shrink-0 mt-0.5" />
                <span>
                  Đã vượt hạn mức ngân sách tháng này{' '}
                  <strong className="font-tabular">
                    {formatCurrency(budgetUsage.overAmount)}
                  </strong>
                  .
                </span>
              </div>
            )}
          </section>

          {/* Category Breakdown */}
          <section className="space-y-2.5 pt-1">
            <h3 className="text-[15px] font-bold text-[#142348] tracking-[-0.01em] px-0.5">
              Chi tiết theo danh mục
            </h3>

            <div className="space-y-2.5">
              {categoryConfigs.map((cat) => {
                const spent = categorySpentMap[cat.id] || 0;
                const catUsage = calculateBudgetUsage(spent, cat.limit);
                const tagClass =
                  catUsage.status === 'exceeded'
                    ? 'bg-[#FFF0F2] text-[#D93040] border-[#FDD5DA]'
                    : catUsage.status === 'warning'
                      ? 'bg-[#FFF7E6] text-[#B86E08] border-[#FDE2A8]'
                      : 'bg-[#E6FAF2] text-[#0BA877] border-[#C3F0DD]';

                const catBarClass =
                  catUsage.status === 'exceeded'
                    ? 'bg-gradient-to-r from-[#FF6B78] to-[#F04452]'
                    : catUsage.status === 'warning'
                      ? 'bg-gradient-to-r from-[#FBBF24] to-[#F59E0B]'
                      : 'bg-gradient-to-r from-[#378CFF] to-[#2457ED]';

                return (
                  <div
                    key={cat.id}
                    className="fintech-card rounded-[20px] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl ${cat.bg} ${cat.color} flex items-center justify-center shrink-0`}
                        >
                          {cat.icon}
                        </div>
                        <span className="text-[13px] font-bold text-[#142348] truncate">
                          {cat.name}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border font-bold text-[11px] font-tabular shrink-0 ${tagClass}`}
                      >
                        {catUsage.percentage.toFixed(1)}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-[#EAF2FE] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${catBarClass}`}
                        style={{ width: `${Math.min(catUsage.percentage, 100)}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#71809C] font-tabular">
                      <span>
                        Đã chi:{' '}
                        <strong className="text-[#142348] font-bold">
                          {formatCurrency(spent)}
                        </strong>
                      </span>
                      <span>Hạn mức: {formatCurrency(cat.limit)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <BottomNavigation
        activeTab="home"
        onTabClick={(tab) => {
          if (tab === 'home') navigate('/home');
          if (tab === 'transactions') navigate('/transactions');
          if (tab === 'add') navigate('/transactions/new');
          if (tab === 'statistics') navigate('/analytics');
          if (tab === 'profile') navigate('/profile');
        }}
      />

      {/* Edit Budget Bottom Sheet Modal */}
      {isEditModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Thiết lập ngân sách ${monthDisplayStr}`}
          className="fixed inset-0 z-50 bg-[#0D1A3B]/55 backdrop-blur-xs flex items-end justify-center p-0 animate-fade-in"
        >
          <div className="bg-white rounded-t-[28px] p-5 pb-7 w-full max-w-[430px] space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl border-t border-[#DCE7F9]">
            <div className="w-10 h-1 bg-[#D4E2F7] rounded-full mx-auto -mt-1 mb-1" />
            <div className="flex items-center justify-between border-b border-[#EAF1FC] pb-3">
              <h3 className="text-[15px] font-bold text-[#142348]">
                Thiết lập ngân sách {monthDisplayStr}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#EAF3FF] text-[#71809C] hover:text-[#142348] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <TextInput
              label="Hạn mức ngân sách tháng tổng (VNĐ)"
              type="number"
              inputMode="numeric"
              value={totalLimitInput}
              onChange={(e) => setTotalLimitInput(e.target.value)}
            />

            <div className="space-y-3 pt-1">
              <h4 className="text-xs font-bold text-[#71809C] uppercase tracking-wider">
                Hạn mức từng danh mục
              </h4>
              <TextInput
                label="Tiền trọ (VNĐ)"
                type="number"
                inputMode="numeric"
                value={rentLimitInput}
                onChange={(e) => setRentLimitInput(e.target.value)}
              />
              <TextInput
                label="Ăn uống (VNĐ)"
                type="number"
                inputMode="numeric"
                value={foodLimitInput}
                onChange={(e) => setFoodLimitInput(e.target.value)}
              />
              <TextInput
                label="Mua sắm (VNĐ)"
                type="number"
                inputMode="numeric"
                value={shoppingLimitInput}
                onChange={(e) => setShoppingLimitInput(e.target.value)}
              />
              <TextInput
                label="Di chuyển (VNĐ)"
                type="number"
                inputMode="numeric"
                value={transportLimitInput}
                onChange={(e) => setTransportLimitInput(e.target.value)}
              />
            </div>

            <div className="pt-2">
              <PrimaryButton onClick={handleSaveBudget}>Lưu thay đổi</PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
