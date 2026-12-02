import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { TransactionItem } from '../components/TransactionItem';
import { BottomNavigation } from '../components/BottomNavigation';
import { LoadingState } from '../components/common/LoadingState';
import { EmptyState } from '../components/common/EmptyState';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
  ArrowDownLeft,
  ArrowUpRight,
  List,
  CalendarDays,
} from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { DEFAULT_CATEGORIES } from '../services/categoryService';
import { TransactionType, Transaction, TransactionMediaRecord } from '../types/transaction';
import { formatCurrency } from '../utils/finance';
import { formatTransactionDateGroupLabel } from '../utils/transactionFormat';
import {
  getAllTransactionMediaForUser,
  subscribeTransactionMediaChanges,
} from '../services/transactionMediaService';
import { useAuth } from '../hooks/useAuth';
import { CalendarDaySummary, buildMonthCalendarGrid } from '../utils/calendarUtils';
import { PhotoCalendarView } from '../components/transactions/PhotoCalendarView';
import { DayTransactionsBottomSheet } from '../components/transactions/DayTransactionsBottomSheet';

/**
 * Loại bỏ dấu tiếng Việt để tìm kiếm không phân biệt có dấu / không dấu
 */
export function removeVietnameseTones(str: string): string {
  if (!str) return '';
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

type SortOrder = 'newest' | 'amount_desc';
type HistoryViewMode = 'list' | 'calendar';

const SHOW_DAILY_AMOUNTS_KEY = 'moneycare_calendar_show_daily_amount_v1';

function loadShowDailyAmountsPref(): boolean {
  try {
    const raw = localStorage.getItem(SHOW_DAILY_AMOUNTS_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export const TransactionHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { transactions, loading, deleteTx } = useTransactions();

  const today = new Date();
  const [viewMode, setViewMode] = useState<HistoryViewMode>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | TransactionType>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [showDailyAmounts, setShowDailyAmounts] = useState<boolean>(loadShowDailyAmountsPref);

  // IndexedDB receipt photos & locations map keyed by transactionId
  const [mediaMap, setMediaMap] = useState<Record<string, TransactionMediaRecord>>({});
  const [selectedCalendarDateIso, setSelectedCalendarDateIso] = useState<string | null>(null);
  const [lightboxImageUrl, setLightboxImageUrl] = useState<string | null>(null);

  // Quản lý tháng / năm chọn để lọc (mặc định tháng hiện tại)
  const [selectedYear, setSelectedYear] = useState<number>(today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(today.getMonth() + 1);

  const loadMediaMap = useCallback(async () => {
    try {
      const map = await getAllTransactionMediaForUser(user?.uid);
      setMediaMap(map);
    } catch {
      // ignore IndexedDB errors
    }
  }, [user?.uid]);

  useEffect(() => {
    loadMediaMap();
    const unsub = subscribeTransactionMediaChanges(() => {
      loadMediaMap();
    });
    return () => unsub();
  }, [loadMediaMap]);

  const handleToggleDailyAmounts = (next: boolean) => {
    setShowDailyAmounts(next);
    try {
      localStorage.setItem(SHOW_DAILY_AMOUNTS_KEY, next ? 'true' : 'false');
    } catch {
      // ignore
    }
  };

  const handlePrevMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear((prev) => prev - 1);
    } else {
      setSelectedMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear((prev) => prev + 1);
    } else {
      setSelectedMonth((prev) => prev + 1);
    }
  };

  const currentMonthFilterStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}`;
  const currentMonthDisplay = `Tháng ${selectedMonth}/${selectedYear}`;

  const filterCategories = useMemo(() => {
    if (selectedType === 'all') return DEFAULT_CATEGORIES;
    return DEFAULT_CATEGORIES.filter((c) => c.type === selectedType);
  }, [selectedType]);

  const activeAdvancedFilterCount =
    (selectedCategoryId !== 'all' ? 1 : 0) + (sortOrder !== 'newest' ? 1 : 0);

  const hasAnyFilter =
    searchTerm.trim().length > 0 ||
    selectedType !== 'all' ||
    selectedCategoryId !== 'all' ||
    sortOrder !== 'newest';

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedType('all');
    setSelectedCategoryId('all');
    setSortOrder('newest');
  };

  // Lọc giao dịch kết hợp: Tháng + Loại + Danh mục + Tìm kiếm tiếng Việt không dấu
  const filtered = useMemo(() => {
    const normalizedSearch = removeVietnameseTones(searchTerm);

    const list = transactions.filter((tx) => {
      const matchesMonth = Boolean(tx.date && tx.date.startsWith(currentMonthFilterStr));
      const matchesType = selectedType === 'all' || tx.type === selectedType;
      const matchesCategory =
        selectedCategoryId === 'all' || tx.categoryId === selectedCategoryId;

      let matchesSearch = true;
      if (normalizedSearch) {
        const categoryMatch = removeVietnameseTones(tx.categoryName || '').includes(
          normalizedSearch
        );
        const noteMatch = tx.note
          ? removeVietnameseTones(tx.note).includes(normalizedSearch)
          : false;
        const locLabel = mediaMap[tx.id]?.location?.label || tx.locationLabel || '';
        const locationMatch = locLabel
          ? removeVietnameseTones(locLabel).includes(normalizedSearch)
          : false;
        matchesSearch = categoryMatch || noteMatch || locationMatch;
      }

      return matchesMonth && matchesType && matchesCategory && matchesSearch;
    });

    if (sortOrder === 'amount_desc') {
      return [...list].sort((a, b) => b.amount - a.amount);
    }
    return list;
  }, [
    transactions,
    currentMonthFilterStr,
    selectedType,
    selectedCategoryId,
    searchTerm,
    sortOrder,
    mediaMap,
  ]);

  // Tính tổng thu / tổng chi theo danh sách đã lọc
  const totalIncome = useMemo(
    () =>
      filtered
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0),
    [filtered]
  );

  const totalExpense = useMemo(
    () =>
      filtered
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0),
    [filtered]
  );

  // Gom nhóm giao dịch theo ngày thực tế (local calendar date)
  const grouped = useMemo(() => {
    return filtered.reduce(
      (groups, tx) => {
        const groupKey = formatTransactionDateGroupLabel(tx.date);
        if (!groups[groupKey]) {
          groups[groupKey] = [];
        }
        groups[groupKey].push(tx);
        return groups;
      },
      {} as Record<string, Transaction[]>
    );
  }, [filtered]);

  // Keep selected Day Detail Bottom Sheet live-synced after deleting a transaction
  const selectedDaySummary: CalendarDaySummary | null = useMemo(() => {
    if (!selectedCalendarDateIso) return null;
    const grid = buildMonthCalendarGrid(selectedYear, selectedMonth, filtered, mediaMap);
    const match = grid.days.find((d) => d.isoDate === selectedCalendarDateIso);
    if (!match || match.transactions.length === 0) return null;
    return match;
  }, [selectedCalendarDateIso, selectedYear, selectedMonth, filtered, mediaMap]);

  return (
    <div className="flex-1 flex flex-col justify-between horizon-page-bg text-[#142348]">
      <div className="flex-1">
        {/* Blue Horizon Hero Header with View Mode Switcher + Search + Type Tabs */}
        <section className="relative overflow-hidden horizon-header-bg rounded-b-[28px] px-4 sm:px-5 pt-4 pb-8 text-white shadow-[0_14px_30px_-14px_rgba(18,63,199,0.52)]">
          <div className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 space-y-3.5">
            {/* Title Row + View Switcher [Danh sách | Lịch ảnh] */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h1 className="text-[20px] font-bold tracking-[-0.02em] leading-tight">
                  Giao dịch
                </h1>
                <p className="text-xs text-white/80 font-medium mt-0.5 truncate">
                  {!loading
                    ? `${filtered.length} giao dịch trong tháng`
                    : 'Quản lý thu chi chi tiết theo tháng'}
                </p>
              </div>

              {/* Smooth Sliding Blue Horizon Glass Switcher: Danh sách | Lịch ảnh */}
              <div
                role="tablist"
                aria-label="Chế độ xem giao dịch"
                className="relative bg-white/16 border border-white/25 backdrop-blur-md p-1 rounded-full grid grid-cols-2 shrink-0 shadow-[inset_0_1px_2px_rgba(15,23,42,0.12)]"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_4px_10px_rgba(15,23,42,0.14)] transition-transform duration-200 ease-out ${
                    viewMode === 'calendar' ? 'translate-x-full' : 'translate-x-0'
                  }`}
                />
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  className={`relative z-10 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    viewMode === 'list'
                      ? 'text-[#2457ED]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  <List className="w-3.5 h-3.5 stroke-[2.3]" />
                  <span>Danh sách</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'calendar'}
                  onClick={() => setViewMode('calendar')}
                  className={`relative z-10 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    viewMode === 'calendar'
                      ? 'text-[#2457ED]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  <CalendarDays className="w-3.5 h-3.5 stroke-[2.3]" />
                  <span>Lịch ảnh</span>
                </button>
              </div>
            </div>

            {/* Search Input + Advanced Filter Button */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71809C] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Tìm danh mục, ghi chú, vị trí..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Tìm kiếm giao dịch"
                  className="w-full py-2.5 pl-10 pr-9 bg-white border border-white/80 focus:ring-2 focus:ring-white/60 rounded-[15px] text-[13px] font-medium text-[#142348] placeholder:text-[#8E9BB3] outline-none transition-all shadow-[0_6px_16px_-8px_rgba(9,32,115,0.4)]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#EAF3FF] text-[#71809C] hover:text-[#142348] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Xóa từ khóa tìm kiếm"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                aria-expanded={showFilters}
                aria-label="Bộ lọc nâng cao"
                className={`relative w-10 h-10 rounded-[15px] border flex items-center justify-center transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  showFilters || activeAdvancedFilterCount > 0
                    ? 'bg-white text-[#2457ED] border-white shadow-sm'
                    : 'bg-white/18 border-white/25 text-white hover:bg-white/28 backdrop-blur-xs'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 stroke-[2.1]" />
                {activeAdvancedFilterCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F59E0B] text-white text-[10px] font-bold flex items-center justify-center font-tabular shadow-xs">
                    {activeAdvancedFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Glassy Segmented Control: Tất cả / Thu nhập / Chi tiêu */}
            <div
              role="tablist"
              aria-label="Lọc theo loại giao dịch"
              className="bg-white/16 border border-white/20 backdrop-blur-xs p-1 rounded-[15px] grid grid-cols-3 gap-1 text-center text-xs font-bold"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedType === 'all'}
                onClick={() => {
                  setSelectedType('all');
                  setSelectedCategoryId('all');
                }}
                className={`py-2 rounded-[11px] transition-all cursor-pointer ${
                  selectedType === 'all'
                    ? 'bg-white text-[#2457ED] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Tất cả
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedType === 'income'}
                onClick={() => {
                  setSelectedType('income');
                  if (
                    selectedCategoryId !== 'all' &&
                    !DEFAULT_CATEGORIES.some(
                      (c) => c.id === selectedCategoryId && c.type === 'income'
                    )
                  ) {
                    setSelectedCategoryId('all');
                  }
                }}
                className={`py-2 rounded-[11px] transition-all cursor-pointer ${
                  selectedType === 'income'
                    ? 'bg-[#0BA877] text-white shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Thu nhập
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedType === 'expense'}
                onClick={() => {
                  setSelectedType('expense');
                  if (
                    selectedCategoryId !== 'all' &&
                    !DEFAULT_CATEGORIES.some(
                      (c) => c.id === selectedCategoryId && c.type === 'expense'
                    )
                  ) {
                    setSelectedCategoryId('all');
                  }
                }}
                className={`py-2 rounded-[11px] transition-all cursor-pointer ${
                  selectedType === 'expense'
                    ? 'bg-[#F04452] text-white shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Chi tiêu
              </button>
            </div>
          </div>
        </section>

        {/* Main Content overlapping gently over Blue Horizon header (pb-28 guarantees Bottom Nav clearance) */}
        <div className="px-4 sm:px-5 -mt-4 pb-28 space-y-3.5 relative z-20">
          {/* Month Selector + Tổng thu / Tổng chi Card */}
          <div className="fintech-card rounded-[22px] overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#EDF3FC]">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-[#71809C] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer"
                aria-label="Tháng trước"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.3]" />
              </button>
              <span className="text-[14px] font-bold text-[#142348] font-tabular">
                {currentMonthDisplay}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-[#71809C] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer"
                aria-label="Tháng tiếp theo"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.3]" />
              </button>
            </div>

            <div className="grid grid-cols-2 divide-x divide-[#EDF3FC]">
              <div className="px-4 py-3 space-y-1 bg-gradient-to-br from-white to-[#F3FCF8]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#71809C]">
                  <span className="w-4 h-4 rounded-md bg-[#DFF7EE] text-[#0BA877] flex items-center justify-center">
                    <ArrowDownLeft className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>Tổng thu</span>
                </div>
                <p className="text-[14px] sm:text-[15px] font-extrabold text-[#0BA877] font-tabular truncate">
                  +{formatCurrency(totalIncome)}
                </p>
              </div>

              <div className="px-4 py-3 space-y-1 bg-gradient-to-br from-white to-[#FFF5F6]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#71809C]">
                  <span className="w-4 h-4 rounded-md bg-[#FFE7EA] text-[#F04452] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>Tổng chi</span>
                </div>
                <p className="text-[14px] sm:text-[15px] font-extrabold text-[#F04452] font-tabular truncate">
                  -{formatCurrency(totalExpense)}
                </p>
              </div>
            </div>
          </div>

          {/* Expandable Quick Filter Panel */}
          {showFilters && (
            <div className="fintech-card rounded-[20px] p-4 space-y-3 academy-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#142348]">Bộ lọc nhanh</span>
                {hasAnyFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-[11px] font-bold text-[#2457ED] hover:underline cursor-pointer"
                  >
                    Đặt lại
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#71809C] block">Sắp xếp</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSortOrder('newest')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      sortOrder === 'newest'
                        ? 'bg-[#EAF3FF] border-[#2457ED] text-[#2457ED]'
                        : 'bg-[#F5F9FF] border-transparent text-[#71809C] hover:text-[#142348]'
                    }`}
                  >
                    Mới nhất
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortOrder('amount_desc')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      sortOrder === 'amount_desc'
                        ? 'bg-[#EAF3FF] border-[#2457ED] text-[#2457ED]'
                        : 'bg-[#F5F9FF] border-transparent text-[#71809C] hover:text-[#142348]'
                    }`}
                  >
                    Số tiền cao nhất
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#71809C] block">Danh mục</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCategoryId('all')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                      selectedCategoryId === 'all'
                        ? 'bg-[#2457ED] border-[#2457ED] text-white'
                        : 'bg-[#F5F9FF] border-[#DCE7F9] text-[#71809C] hover:text-[#142348]'
                    }`}
                  >
                    Tất cả
                  </button>
                  {filterCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                        selectedCategoryId === cat.id
                          ? 'bg-[#2457ED] border-[#2457ED] text-white'
                          : 'bg-[#F5F9FF] border-[#DCE7F9] text-[#71809C] hover:text-[#142348]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Main View Content: Loading | Photo Calendar | Traditional List */}
          {loading ? (
            <LoadingState message="Đang tải lịch sử giao dịch..." />
          ) : viewMode === 'calendar' ? (
            <PhotoCalendarView
              year={selectedYear}
              month={selectedMonth}
              transactions={filtered}
              mediaMap={mediaMap}
              showDailyAmounts={showDailyAmounts}
              onToggleShowDailyAmounts={handleToggleDailyAmounts}
              onSelectDayWithTransactions={(summary) =>
                setSelectedCalendarDateIso(summary.isoDate)
              }
              onSelectEmptyDay={(isoDate) =>
                navigate(`/transactions/new?date=${encodeURIComponent(isoDate)}`)
              }
            />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="Chưa có giao dịch phù hợp"
              description={
                hasAnyFilter
                  ? 'Không có giao dịch nào khớp với bộ lọc hiện tại trong tháng này.'
                  : `Bạn chưa ghi nhận giao dịch nào trong ${currentMonthDisplay.toLowerCase()}.`
              }
              action={
                hasAnyFilter ? (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-xl bg-[#EAF3FF] text-[#2457ED] text-xs font-bold hover:bg-[#DCEBFF] transition-colors cursor-pointer"
                  >
                    Xóa bộ lọc
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/transactions/new')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white text-xs font-bold hover:brightness-105 transition-all cursor-pointer"
                  >
                    Thêm giao dịch mới
                  </button>
                )
              }
            />
          ) : (
            <div className="space-y-4 pt-0.5">
              {Object.entries(grouped).map(([dateLabel, items]) => (
                <section key={dateLabel} className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h4 className="text-xs font-bold text-[#5C6D8A] tracking-[0.01em]">
                      {dateLabel}
                    </h4>
                    <span className="text-[11px] font-semibold text-[#71809C] bg-white/80 border border-[#DCE7F9] px-2 py-0.5 rounded-full font-tabular">
                      {items.length} giao dịch
                    </span>
                  </div>
                  <div className="fintech-card rounded-[20px] px-2.5 py-1 divide-y divide-[#EDF3FC]">
                    {items.map((tx) => (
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
                        className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ED]/30 rounded-2xl"
                      >
                        <TransactionItem
                          transaction={tx}
                          subtitleMode="grouped"
                          media={mediaMap[tx.id] || null}
                          onOpenPhoto={(url) => setLightboxImageUrl(url)}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Day Detail Bottom Sheet for Photo Calendar */}
      <DayTransactionsBottomSheet
        daySummary={selectedDaySummary}
        mediaMap={mediaMap}
        onClose={() => setSelectedCalendarDateIso(null)}
        onAddForDate={(isoDate) => {
          setSelectedCalendarDateIso(null);
          navigate(`/transactions/new?date=${encodeURIComponent(isoDate)}`);
        }}
        onEditTransaction={(tx) => {
          setSelectedCalendarDateIso(null);
          navigate(`/transactions/${tx.id}/edit`);
        }}
        onDeleteTransaction={async (txId) => {
          await deleteTx(txId);
        }}
        onOpenLightbox={(url) => setLightboxImageUrl(url)}
      />

      {/* Fullscreen Frosted Receipt / Photo Lightbox */}
      {lightboxImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh hóa đơn phóng to"
          onClick={() => setLightboxImageUrl(null)}
          className="fixed inset-0 z-[60] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setLightboxImageUrl(null)}
            aria-label="Đóng ảnh"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md text-white flex items-center justify-center active:scale-[0.94] transition-all cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[2.4]" />
          </button>
          <img
            src={lightboxImageUrl}
            alt="Ảnh hóa đơn phóng to"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-[24px] object-contain ring-1 ring-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
          />
        </div>
      )}

      <BottomNavigation
        activeTab="transactions"
        onTabClick={(tab) => {
          if (tab === 'home') navigate('/home');
          if (tab === 'add') navigate('/transactions/new');
          if (tab === 'statistics') navigate('/analytics');
          if (tab === 'profile') navigate('/profile');
        }}
      />
    </div>
  );
};
