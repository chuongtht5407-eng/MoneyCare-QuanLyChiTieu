import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { TextInput } from '../components/common/TextInput';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import {
  Utensils,
  ShoppingBag,
  Car,
  Home,
  Sparkles,
  Receipt,
  HeartPulse,
  MoreHorizontal,
  Wallet,
  Gift,
  TrendingUp,
  CircleDollarSign,
  Trash2,
  Calendar,
  FileText,
  X,
  Check,
  ChevronRight,
} from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionType } from '../types/transaction';
import { DEFAULT_CATEGORIES } from '../services/categoryService';
import {
  getLocalIsoDate,
  formatVietnameseDateDisplay,
  getRelativeDateLabel,
  sanitizeVndDigits,
  formatVndDigits,
  parseVndInteger,
  applyVndInputEdit,
  deleteVndDigitAcrossSeparator,
} from '../utils/transactionFormat';

const QUICK_AMOUNTS = [
  { value: 50_000, label: '50K' },
  { value: 100_000, label: '100K' },
  { value: 200_000, label: '200K' },
  { value: 500_000, label: '500K' },
  { value: 1_000_000, label: '1M' },
] as const;

export const TransactionFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { transactions, addTx, updateTx, deleteTx, isSubmitting, getTxById } =
    useTransactions();

  const isEdit = Boolean(id);
  const editingTx = isEdit ? transactions.find((t) => t.id === id) : null;

  const [type, setType] = useState<TransactionType>('expense');
  // Single source of truth for transaction amount: clean ASCII digits only (no formatting)
  const [amountDigits, setAmountDigits] = useState<string>('200000');
  // Unmutated text buffer kept strictly while an IME/mobile keyboard composition is active
  const [composingValue, setComposingValue] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string>('food');
  const [date, setDate] = useState<string>(() => getLocalIsoDate());
  const [note, setNote] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const submitLockRef = useRef<boolean>(false);
  const initializedEditIdRef = useRef<string | null>(null);
  const amountInputRef = useRef<HTMLInputElement>(null);
  const isComposingRef = useRef<boolean>(false);
  const pendingCaretRef = useRef<number | null>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEdit || !id) return;
    if (initializedEditIdRef.current === id) return;

    if (editingTx) {
      initializedEditIdRef.current = id;
      setType(editingTx.type);
      setAmountDigits(sanitizeVndDigits(String(Math.round(editingTx.amount))));
      setComposingValue(null);
      setCategoryId(editingTx.categoryId);
      setDate(editingTx.date);
      setNote(editingTx.note || '');
    } else {
      getTxById(id).then((tx) => {
        if (tx && initializedEditIdRef.current !== id) {
          initializedEditIdRef.current = id;
          setType(tx.type);
          setAmountDigits(sanitizeVndDigits(String(Math.round(tx.amount))));
          setComposingValue(null);
          setCategoryId(tx.categoryId);
          setDate(tx.date);
          setNote(tx.note || '');
        }
      });
    }
  }, [editingTx, isEdit, id, getTxById]);

  const formattedAmount = formatVndDigits(amountDigits);
  const numericAmount = parseVndInteger(amountDigits);
  const displayedInputValue = composingValue !== null ? composingValue : formattedAmount;
  const availableCategories = DEFAULT_CATEGORIES.filter((c) => c.type === type);
  const isProcessing = isLoading || isSubmitting;

  // Restore exact caret index synchronously after React commits formatted display value
  useLayoutEffect(() => {
    if (
      pendingCaretRef.current !== null &&
      amountInputRef.current &&
      document.activeElement === amountInputRef.current &&
      composingValue === null
    ) {
      const clamped = Math.max(0, Math.min(pendingCaretRef.current, formattedAmount.length));
      amountInputRef.current.setSelectionRange(clamped, clamped);
      pendingCaretRef.current = null;
    }
  }, [formattedAmount, composingValue]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const nativeEvent = e.nativeEvent as InputEvent | undefined;

    if (isComposingRef.current || nativeEvent?.isComposing) {
      // Never inject '.' mid-composition — prevents Android/Windows IME from duplicating prefix digits (e.g. 4 -> 4.444.000.000)
      setComposingValue(rawValue);
      setAmountDigits(sanitizeVndDigits(rawValue));
      if (error) setError('');
      return;
    }

    const result = applyVndInputEdit(rawValue, e.target.selectionStart);
    pendingCaretRef.current = result.nextCaretPos;
    if (composingValue !== null) setComposingValue(null);

    if (result.rawDigits === amountDigits) {
      // Underlying digits unchanged (e.g. non-digit char or max length): restore DOM text & caret immediately
      e.target.value = result.displayValue;
      const clamped = Math.max(0, Math.min(result.nextCaretPos, result.displayValue.length));
      e.target.setSelectionRange(clamped, clamped);
      pendingCaretRef.current = null;
    } else {
      setAmountDigits(result.rawDigits);
    }
    if (error) setError('');
  };

  const handleAmountKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isComposingRef.current || e.nativeEvent.isComposing) return;
    if (e.key !== 'Backspace' && e.key !== 'Delete') return;

    const input = e.currentTarget;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    if (start === null || end === null || start !== end) return;

    const edit = deleteVndDigitAcrossSeparator(
      formattedAmount,
      start,
      e.key === 'Backspace' ? 'backward' : 'forward'
    );
    if (!edit) return;

    e.preventDefault();
    pendingCaretRef.current = edit.nextCaretPos;
    setComposingValue(null);
    setAmountDigits(edit.rawDigits);
    if (error) setError('');
  };

  const handleAmountPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData.getData('text').replace(/\D/g, '');
    const input = e.currentTarget;
    const start = input.selectionStart ?? displayedInputValue.length;
    const end = input.selectionEnd ?? displayedInputValue.length;

    const mergedRaw =
      displayedInputValue.slice(0, start) +
      pastedDigits +
      displayedInputValue.slice(end);
    const mergedCaret = start + pastedDigits.length;

    isComposingRef.current = false;
    setComposingValue(null);
    const result = applyVndInputEdit(mergedRaw, mergedCaret);
    pendingCaretRef.current = result.nextCaretPos;
    setAmountDigits(result.rawDigits);
    if (error) setError('');
  };

  const handleClearAmount = () => {
    isComposingRef.current = false;
    pendingCaretRef.current = 0;
    setComposingValue(null);
    setAmountDigits('');
    if (error) setError('');
    amountInputRef.current?.focus();
  };

  const handleQuickAmount = (value: number) => {
    isComposingRef.current = false;
    pendingCaretRef.current = null;
    setComposingValue(null);
    setAmountDigits(String(Math.round(value)));
    if (error) setError('');
  };

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    const isCurrentValid = DEFAULT_CATEGORIES.some(
      (c) => c.id === categoryId && c.type === nextType
    );
    if (!isCurrentValid) {
      setCategoryId(nextType === 'expense' ? 'food' : 'salary');
    }
  };

  const handleOpenDatePicker = () => {
    const input = dateInputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
        return;
      } catch {
        // Fallback below if showPicker is restricted
      }
    }
    input.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing || submitLockRef.current) return;

    setError('');

    const parsedAmount = numericAmount;
    if (!Number.isSafeInteger(parsedAmount) || parsedAmount <= 0) {
      setError('Vui lòng nhập số tiền hợp lệ (lớn hơn 0).');
      return;
    }

    if (!categoryId) {
      setError('Vui lòng chọn danh mục giao dịch.');
      return;
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError('Vui lòng chọn ngày giao dịch hợp lệ.');
      return;
    }

    const selectedCategory = DEFAULT_CATEGORIES.find((c) => c.id === categoryId);
    const categoryName = selectedCategory ? selectedCategory.name : 'Khác';
    const formattedTime = formatVietnameseDateDisplay(date);

    submitLockRef.current = true;
    setIsLoading(true);
    try {
      if (isEdit && id) {
        await updateTx(id, {
          type,
          amount: parsedAmount,
          categoryId,
          categoryName,
          date,
          formattedTime,
          note: note.trim(),
        });
      } else {
        await addTx({
          type,
          amount: parsedAmount,
          categoryId,
          categoryName,
          date,
          formattedTime,
          note: note.trim(),
        });
      }
      navigate('/transactions');
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Lỗi khi lưu giao dịch. Vui lòng thử lại.'
      );
      submitLockRef.current = false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id || isProcessing || submitLockRef.current) return;
    submitLockRef.current = true;
    setIsLoading(true);
    try {
      await deleteTx(id);
      setShowConfirmDelete(false);
      navigate('/transactions');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Lỗi khi xóa giao dịch.');
      submitLockRef.current = false;
      setIsLoading(false);
    }
  };

  const getCategoryIconComponent = (iconName: string) => {
    const iconClass = 'w-[18px] h-[18px] stroke-[2]';
    switch (iconName) {
      case 'utensils':
        return <Utensils className={iconClass} />;
      case 'shopping-bag':
        return <ShoppingBag className={iconClass} />;
      case 'car':
        return <Car className={iconClass} />;
      case 'home':
        return <Home className={iconClass} />;
      case 'sparkles':
        return <Sparkles className={iconClass} />;
      case 'receipt':
        return <Receipt className={iconClass} />;
      case 'heart-pulse':
        return <HeartPulse className={iconClass} />;
      case 'more-horizontal':
        return <MoreHorizontal className={iconClass} />;
      case 'wallet':
        return <Wallet className={iconClass} />;
      case 'gift':
        return <Gift className={iconClass} />;
      case 'trending-up':
        return <TrendingUp className={iconClass} />;
      case 'circle-dollar-sign':
        return <CircleDollarSign className={iconClass} />;
      default:
        return <Wallet className={iconClass} />;
    }
  };

  const relativeDateTag = getRelativeDateLabel(date);
  const formattedVietnameseDate = formatVietnameseDateDisplay(date);
  const showRelativeBadge =
    relativeDateTag === 'Hôm nay' || relativeDateTag === 'Hôm qua';

  return (
    <div className="flex-1 flex flex-col horizon-page-bg text-[#142348]">
      {/* Blue Horizon Header */}
      <PageHeader
        title={isEdit ? 'Sửa giao dịch' : 'Thêm giao dịch'}
        variant="horizon"
        rightElement={
          isEdit ? (
            <button
              type="button"
              onClick={() => setShowConfirmDelete(true)}
              className="w-9 h-9 rounded-full bg-white/18 border border-white/25 text-white hover:bg-[#F04452] hover:border-[#F04452] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
              aria-label="Xóa giao dịch"
            >
              <Trash2 className="w-4 h-4 stroke-[2.2]" />
            </button>
          ) : null
        }
      />

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between">
        <div className="px-4 sm:px-5 pt-4 pb-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="px-3.5 py-2.5 bg-[#FFF0F2] border border-[#FFD0D6] text-[#D42F3D] text-xs rounded-[14px] font-semibold"
            >
              {error}
            </div>
          )}

          {/* Segmented Control: Chi tiêu vs Thu nhập */}
          <div
            role="tablist"
            aria-label="Loại giao dịch"
            className="bg-[#DFEBFB] p-1 rounded-[15px] grid grid-cols-2 gap-1 text-center font-bold text-[13px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={type === 'expense'}
              onClick={() => handleTypeChange('expense')}
              className={`py-2.5 rounded-[11px] transition-all cursor-pointer ${
                type === 'expense'
                  ? 'bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white shadow-[0_6px_14px_-4px_rgba(36,87,237,0.45)]'
                  : 'text-[#5C6D8A] hover:text-[#142348]'
              }`}
            >
              Chi tiêu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={type === 'income'}
              onClick={() => handleTypeChange('income')}
              className={`py-2.5 rounded-[11px] transition-all cursor-pointer ${
                type === 'income'
                  ? 'bg-gradient-to-r from-[#0BA877] to-[#12BC87] text-white shadow-[0_6px_14px_-4px_rgba(11,168,119,0.45)]'
                  : 'text-[#5C6D8A] hover:text-[#142348]'
              }`}
            >
              Thu nhập
            </button>
          </div>

          {/* Card Nhập số tiền (Live Vietnamese Thousand Separators) */}
          <div className="fintech-card rounded-[24px] px-4 py-5 space-y-2 focus-within:border-[#2457ED] focus-within:ring-2 focus-within:ring-[#2457ED]/15 transition-all bg-gradient-to-b from-white to-[#F9FBFF]">
            <div className="flex items-center justify-between">
              <label
                htmlFor="transaction-amount-input"
                className="text-xs font-bold text-[#71809C]"
              >
                Số tiền giao dịch
              </label>
              {displayedInputValue && (
                <button
                  type="button"
                  onClick={handleClearAmount}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#71809C] hover:text-[#142348] px-2 py-0.5 rounded-lg hover:bg-[#EAF3FF] transition-colors cursor-pointer"
                  aria-label="Xóa số tiền"
                >
                  <X className="w-3 h-3" />
                  <span>Xóa</span>
                </button>
              )}
            </div>

            <div className="flex items-baseline justify-center gap-1.5 pt-1">
              <input
                ref={amountInputRef}
                id="transaction-amount-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9.]*"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="done"
                value={displayedInputValue}
                onCompositionStart={(e) => {
                  isComposingRef.current = true;
                  setComposingValue(e.currentTarget.value);
                }}
                onCompositionUpdate={(e) => {
                  setComposingValue(e.currentTarget.value);
                }}
                onCompositionEnd={(e) => {
                  isComposingRef.current = false;
                  const result = applyVndInputEdit(
                    e.currentTarget.value,
                    e.currentTarget.selectionStart
                  );
                  pendingCaretRef.current = result.nextCaretPos;
                  setComposingValue(null);
                  setAmountDigits(result.rawDigits);
                  if (error) setError('');
                }}
                onKeyDown={handleAmountKeyDown}
                onChange={handleAmountChange}
                onPaste={handleAmountPaste}
                placeholder="0"
                aria-label="Số tiền (VND)"
                className={`min-w-0 w-full text-center text-[32px] sm:text-[36px] font-extrabold tracking-[-0.025em] font-tabular outline-none bg-transparent placeholder:text-[#C5D5EE] ${
                  type === 'income' ? 'text-[#0BA877]' : 'text-[#142348]'
                }`}
              />
              <span
                className={`text-lg sm:text-xl font-extrabold shrink-0 select-none ${
                  type === 'income' ? 'text-[#0BA877]/80' : 'text-[#71809C]'
                }`}
              >
                đ
              </span>
            </div>

            <p className="text-center text-[11px] font-medium text-[#71809C]">
              {type === 'income'
                ? 'Khoản thu nhập sẽ được cộng vào số dư'
                : 'Khoản chi tiêu sẽ được trừ vào số dư'}
            </p>
          </div>

          {/* Nút tiền nhanh — 5 cột đều nhau */}
          <div className="grid grid-cols-5 gap-2">
            {QUICK_AMOUNTS.map((item) => {
              const isSelected = numericAmount === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleQuickAmount(item.value)}
                  className={`py-2.5 rounded-[13px] text-xs font-bold font-tabular border transition-all active:scale-95 cursor-pointer ${
                    isSelected
                      ? 'bg-[#EAF3FF] border-[#2457ED] text-[#2457ED] shadow-[0_4px_10px_-4px_rgba(36,87,237,0.3)]'
                      : 'bg-white border-[#DCE7F9] text-[#142348] hover:border-[#79BDFF] hover:text-[#2457ED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Lưới chọn Danh mục */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <label className="text-xs font-bold text-[#142348] block">
                Danh mục
              </label>
              <span className="text-[11px] font-bold text-[#2457ED] bg-[#EAF3FF] px-2.5 py-0.5 rounded-full">
                {availableCategories.find((c) => c.id === categoryId)?.name || 'Chọn mục'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {availableCategories.map((cat) => {
                const isSelected = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    aria-pressed={isSelected}
                    className={`relative px-1.5 py-3 rounded-[16px] flex flex-col items-center justify-center gap-1.5 border transition-all active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ED]/30 ${
                      isSelected
                        ? 'border-[#2457ED] bg-[#EAF3FF] text-[#2457ED] ring-1 ring-[#2457ED]/20 shadow-[0_6px_14px_-6px_rgba(36,87,237,0.3)]'
                        : 'border-[#DCE7F9] bg-white text-[#71809C] hover:border-[#AEC8FA] hover:text-[#142348]'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#2457ED] text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${cat.bgTint} ${cat.color}`}
                    >
                      {getCategoryIconComponent(cat.icon)}
                    </div>
                    <span
                      className={`text-[11px] leading-tight text-center truncate max-w-full px-0.5 ${
                        isSelected ? 'font-bold text-[#142348]' : 'font-semibold'
                      }`}
                    >
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chọn Ngày giao dịch — Hiển thị chuẩn Việt Nam dd/MM/yyyy */}
          <div className="space-y-1.5">
            <label
              htmlFor="transaction-date-input"
              className="block text-xs font-bold text-[#142348] tracking-[-0.01em]"
            >
              Ngày giao dịch
            </label>
            <div
              onClick={handleOpenDatePicker}
              className="relative flex items-center justify-between bg-white border border-[#DCE7F9] hover:border-[#AEC8FA] focus-within:border-[#2457ED] focus-within:ring-2 focus-within:ring-[#2457ED]/15 rounded-[15px] px-3.5 py-3 shadow-[0_2px_6px_rgba(20,35,72,0.03)] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0 pointer-events-none">
                <Calendar className="w-4 h-4 text-[#2457ED] shrink-0" />
                <span className="text-sm font-bold text-[#142348] font-tabular">
                  {formattedVietnameseDate}
                </span>
                {showRelativeBadge && (
                  <span className="text-[11px] font-bold text-[#2457ED] bg-[#EAF3FF] px-2 py-0.5 rounded-full">
                    {relativeDateTag}
                  </span>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-[#71809C] shrink-0 pointer-events-none" />

              <input
                ref={dateInputRef}
                id="transaction-date-input"
                type="date"
                value={date}
                onChange={(e) => {
                  if (e.target.value) setDate(e.target.value);
                }}
                required
                aria-label="Ngày giao dịch"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Ghi chú */}
          <TextInput
            label="Ghi chú (tùy chọn)"
            placeholder="Ví dụ: Ăn trưa với bạn"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            icon={<FileText className="w-4 h-4" />}
          />
        </div>

        {/* Sticky Bottom CTA */}
        <div className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#DCE7F9] px-4 sm:px-5 pt-3 pb-[max(18px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-10px_rgba(20,35,72,0.12)]">
          <PrimaryButton
            type="submit"
            isLoading={isProcessing}
            disabled={isProcessing}
          >
            {isEdit ? 'Cập nhật giao dịch' : 'Lưu giao dịch'}
          </PrimaryButton>
        </div>
      </form>

      <ConfirmDialog
        isOpen={showConfirmDelete}
        title="Xóa giao dịch?"
        message="Bạn có chắc chắn muốn xóa giao dịch này không? Thao tác này không thể hoàn tác."
        confirmText="Xóa"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirmDelete(false)}
        isLoading={isProcessing}
      />
    </div>
  );
};
