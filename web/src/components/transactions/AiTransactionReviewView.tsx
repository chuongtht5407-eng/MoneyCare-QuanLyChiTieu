import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import {
  Sparkles,
  Camera,
  Calendar,
  MapPin,
  X,
  Check,
  ArrowUpRight,
  ArrowDownLeft,
  Loader2,
  ExternalLink,
  Trash2,
  Mic,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { Category, CategoryType } from '../../types/category';
import { TransactionLocation, TransactionType } from '../../types/transaction';
import { CompressedTransactionImage, compressTransactionImage } from '../../utils/imageCompression';
import { AiCaptureResult } from '../../services/aiCaptureService';
import { buildManualLocation, requestCurrentLocation } from '../../services/locationService';
import {
  applyVndInputEdit,
  deleteVndDigitAcrossSeparator,
  formatVietnameseDateDisplay,
  formatVndDigits,
  getRelativeDateLabel,
  parseVndInteger,
  sanitizeVndDigits,
} from '../../utils/transactionFormat';
import { CategoryIcon } from './CategoryIcon';
import { CategoryBottomSheet } from './CategoryBottomSheet';

export interface AiReviewSavePayload {
  type: TransactionType;
  amount: number;
  categoryId: string;
  categoryName: string;
  date: string;
  note: string;
  image: CompressedTransactionImage | null;
  location: TransactionLocation | null;
}

interface AiTransactionReviewViewProps {
  sourceKind: 'photo' | 'voice';
  initialImage: CompressedTransactionImage | null;
  voiceTranscript?: string;
  initialDate: string;
  categories: Category[];
  isScanning: boolean;
  aiResult: AiCaptureResult | null;
  isSaving: boolean;
  onCreateCategory: (name: string, type: CategoryType) => Promise<Category>;
  onSave: (payload: AiReviewSavePayload) => Promise<void>;
  onRetake: () => void;
  onRetryScan?: () => void;
}

const QUICK_REVIEW_AMOUNTS = [
  { value: 50_000, label: '50K' },
  { value: 100_000, label: '100K' },
  { value: 200_000, label: '200K' },
  { value: 500_000, label: '500K' },
] as const;

export const AiTransactionReviewView: React.FC<AiTransactionReviewViewProps> = ({
  sourceKind,
  initialImage,
  voiceTranscript = '',
  initialDate,
  categories,
  isScanning,
  aiResult,
  isSaving,
  onCreateCategory,
  onSave,
  onRetake,
  onRetryScan,
}) => {
  const [image, setImage] = useState<CompressedTransactionImage | null>(initialImage);
  const [type, setType] = useState<TransactionType>('expense');
  // Start at '0' so freehand photos visibly show "0 đ" without fabricating a number
  const [amountDigits, setAmountDigits] = useState<string>('0');
  const [composingValue, setComposingValue] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [date, setDate] = useState<string>(initialDate);
  const [note, setNote] = useState<string>(voiceTranscript);
  const [location, setLocation] = useState<TransactionLocation | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationPanelOpen, setLocationPanelOpen] = useState<boolean>(false);
  const [manualLocationText, setManualLocationText] = useState<string>('');
  const [locationError, setLocationError] = useState<string>('');
  const [categorySheetOpen, setCategorySheetOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Track whether user already manually edited fields before AI finished scanning
  const userTouchedAmountRef = useRef<boolean>(false);
  const userTouchedTypeRef = useRef<boolean>(false);
  const userTouchedCategoryRef = useRef<boolean>(false);
  const userTouchedNoteRef = useRef<boolean>(false);
  const userTouchedDateRef = useRef<boolean>(false);

  const amountInputRef = useRef<HTMLInputElement | null>(null);
  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const addPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const isComposingRef = useRef<boolean>(false);
  const pendingCaretRef = useRef<number | null>(null);

  useEffect(() => {
    setImage(initialImage);
  }, [initialImage]);

  // Apply AI scan result smoothly without overwriting fields user already edited
  useEffect(() => {
    if (!aiResult) return;

    if (!userTouchedTypeRef.current) {
      setType(aiResult.type);
    }

    if (!userTouchedAmountRef.current) {
      if (aiResult.hasDetectedAmount && aiResult.amount > 0) {
        setAmountDigits(sanitizeVndDigits(String(Math.round(aiResult.amount))));
      } else {
        setAmountDigits('0');
      }
      setComposingValue(null);
    }

    if (!userTouchedCategoryRef.current && aiResult.category) {
      setCategoryId(aiResult.category);
    }

    if (!userTouchedDateRef.current && aiResult.date) {
      setDate(aiResult.date);
    }

    if (!userTouchedNoteRef.current && aiResult.note) {
      setNote(aiResult.note);
    }
  }, [aiResult]);

  const formattedAmount = amountDigits === '' ? '' : formatVndDigits(amountDigits);
  const numericAmount = parseVndInteger(amountDigits);
  const displayedInputValue = composingValue !== null ? composingValue : formattedAmount;

  const isFreehandZeroState =
    !isScanning &&
    aiResult !== null &&
    !aiResult.hasDetectedAmount &&
    numericAmount === 0;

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
    userTouchedAmountRef.current = true;
    const rawValue = e.target.value;
    const nativeEvent = e.nativeEvent as InputEvent | undefined;

    if (isComposingRef.current || nativeEvent?.isComposing) {
      setComposingValue(rawValue);
      setAmountDigits(sanitizeVndDigits(rawValue));
      if (error) setError('');
      return;
    }

    const result = applyVndInputEdit(rawValue, e.target.selectionStart);
    pendingCaretRef.current = result.nextCaretPos;
    if (composingValue !== null) setComposingValue(null);

    if (result.rawDigits === amountDigits) {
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
    userTouchedAmountRef.current = true;
    pendingCaretRef.current = edit.nextCaretPos;
    setComposingValue(null);
    setAmountDigits(edit.rawDigits);
    if (error) setError('');
  };

  const handleAmountPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    userTouchedAmountRef.current = true;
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

  const handleAmountFocus = () => {
    // When default is "0", select it so typing the first digit cleanly replaces "0"
    if (amountDigits === '0' && amountInputRef.current) {
      requestAnimationFrame(() => {
        amountInputRef.current?.select();
      });
    }
  };

  const handleClearAmount = () => {
    userTouchedAmountRef.current = true;
    isComposingRef.current = false;
    pendingCaretRef.current = 0;
    setComposingValue(null);
    setAmountDigits('');
    if (error) setError('');
    amountInputRef.current?.focus();
  };

  const handleQuickAmount = (val: number) => {
    userTouchedAmountRef.current = true;
    isComposingRef.current = false;
    pendingCaretRef.current = null;
    setComposingValue(null);
    setAmountDigits(String(Math.round(val)));
    if (error) setError('');
  };

  const handleTypeSwitch = (nextType: TransactionType) => {
    userTouchedTypeRef.current = true;
    setType(nextType);
    if (categoryId && !categories.some((c) => c.id === categoryId && c.type === nextType)) {
      setCategoryId(null);
    }
  };

  const handleLocationChipClick = async () => {
    if (location) {
      setManualLocationText(location.label);
      setLocationPanelOpen((prev) => !prev);
      setLocationError('');
      return;
    }

    setIsLocating(true);
    setLocationError('');
    const result = await requestCurrentLocation();
    setIsLocating(false);

    if (result.location) {
      setLocation(result.location);
      setManualLocationText(result.location.label);
    } else {
      setLocationError(result.errorMessage || 'Không thể lấy vị trí GPS.');
      setManualLocationText('');
      setLocationPanelOpen(true);
    }
  };

  const handleSaveLocationLabel = () => {
    const trimmed = manualLocationText.trim();
    if (!trimmed) {
      setLocation(null);
      setLocationPanelOpen(false);
      return;
    }
    if (location && (location.lat !== 0 || location.lng !== 0)) {
      setLocation({
        ...location,
        label: trimmed,
      });
    } else {
      setLocation(buildManualLocation(trimmed));
    }
    setLocationError('');
    setLocationPanelOpen(false);
  };

  const handleOptionalPhotoPicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await compressTransactionImage(file);
      setImage(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể đọc ảnh đã chọn.');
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
        // fallback
      }
    }
    input.focus();
  };

  const selectedCategory = categoryId
    ? categories.find((c) => c.id === categoryId && c.type === type) || null
    : null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    setError('');

    if (!Number.isSafeInteger(numericAmount) || numericAmount <= 0) {
      setError('Vui lòng nhập số tiền lớn hơn 0 đ trước khi lưu giao dịch.');
      amountInputRef.current?.focus();
      return;
    }

    if (!selectedCategory) {
      setError('Vui lòng chọn danh mục giao dịch.');
      setCategorySheetOpen(true);
      return;
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError('Vui lòng chọn ngày giao dịch hợp lệ.');
      return;
    }

    try {
      await onSave({
        type,
        amount: numericAmount,
        categoryId: selectedCategory.id,
        categoryName: selectedCategory.name,
        date,
        note: note.trim(),
        image,
        location,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu giao dịch. Vui lòng thử lại.');
    }
  };

  const relativeDate = getRelativeDateLabel(date);
  const dateChipText =
    relativeDate === 'Hôm nay' || relativeDate === 'Hôm qua'
      ? relativeDate
      : formatVietnameseDateDisplay(date);

  return (
    <form onSubmit={handleFormSubmit} className="flex-1 flex flex-col justify-between">
      <div className="px-4 sm:px-5 pt-3 pb-6 space-y-3.5">
        {error && (
          <div
            role="alert"
            className="px-3.5 py-2.5 bg-[#FFF0F2] border border-[#FFD0D6] text-[#D42F3D] text-xs rounded-[14px] font-semibold"
          >
            {error}
          </div>
        )}

        {/* Top Receipt / Photo Preview OR Voice Summary Card */}
        <div className="relative pb-5">
          {image ? (
            <div className="relative rounded-[24px] overflow-hidden border border-blue-100/90 bg-[#0F172A]/5 shadow-[0_12px_30px_-14px_rgba(37,99,235,0.22),0_2px_6px_rgba(15,23,42,0.06)]">
              {/* Ambient Blurred Backdrop eliminates flat letterbox bars on tall receipts */}
              <img
                src={image.fullDataUrl}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 saturate-125"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-900/10 via-transparent to-slate-900/18"
              />

              {/* Crisp Main Receipt / Photo */}
              <img
                src={image.fullDataUrl}
                alt="Ảnh giao dịch đã chụp"
                className="relative z-10 w-full max-h-[258px] object-contain mx-auto"
              />

              {/* Vertical Blue AI Shimmer Scan Beam while AI is reading */}
              {isScanning && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  <div className="w-full h-16 bg-gradient-to-b from-transparent via-[#3B82F6]/35 to-transparent border-b-2 border-[#60A5FA] shadow-[0_4px_20px_rgba(59,130,246,0.65)] animate-ai-scan-beam" />
                </div>
              )}

              {/* Top-Right Frosted Smart AI Status Badge */}
              <div className="absolute top-3 right-3 z-20">
                {isScanning ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold shadow-[0_6px_16px_rgba(15,23,42,0.28)]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#7DD3FC]" />
                    <span>AI đang đọc...</span>
                  </span>
                ) : aiResult?.hasDetectedAmount ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#2563EB]/95 to-[#0EA5E9]/95 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold shadow-[0_8px_18px_-4px_rgba(37,99,235,0.6)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI đã nhận diện</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/65 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold shadow-[0_6px_16px_rgba(15,23,42,0.28)]">
                    <Camera className="w-3.5 h-3.5 text-[#7DD3FC]" />
                    <span>Đã lưu ảnh • Chạm để nhập số tiền</span>
                  </span>
                )}
              </div>

              {/* Top-Left Frosted Retake Pill */}
              <button
                type="button"
                onClick={onRetake}
                className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/88 hover:bg-white backdrop-blur-md border border-white/60 text-[#142348] text-[11px] font-bold shadow-[0_6px_16px_rgba(15,23,42,0.16)] active:scale-[0.96] transition-all duration-150 cursor-pointer"
              >
                <Camera className="w-3 h-3 text-[#2457ED]" />
                <span>Chụp lại</span>
              </button>
            </div>
          ) : (
            <div className="flagship-card rounded-[24px] p-4 pb-7 bg-gradient-to-br from-[#F4F8FF] via-white to-[#F7FAFF] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF3FF] border border-blue-100 text-[#2457ED] text-[11px] font-bold">
                  {isScanning ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>AI đang phân tích giọng nói...</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-3.5 h-3.5" />
                      <span>{sourceKind === 'voice' ? 'Ghi âm tiếng Việt' : 'Quét AI'}</span>
                    </>
                  )}
                </span>

                <button
                  type="button"
                  onClick={() => addPhotoInputRef.current?.click()}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-blue-100 text-[#2457ED] text-[11px] font-bold hover:border-[#2457ED] active:scale-[0.96] transition-all duration-150 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Thêm ảnh</span>
                </button>
              </div>

              <p className="text-sm font-bold text-[#142348] leading-snug">
                “{voiceTranscript || note || 'Chưa có câu ghi âm'}”
              </p>

              <input
                ref={addPhotoInputRef}
                type="file"
                accept="image/*"
                onChange={handleOptionalPhotoPicked}
                className="hidden"
              />
            </div>
          )}

          {/* Overlapping Frosted Glass Expense / Income Sliding Pill */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-20 bg-white/95 backdrop-blur-md border border-blue-100/90 rounded-full p-1 shadow-[0_10px_24px_-6px_rgba(20,35,72,0.22),0_0_0_2px_rgba(255,255,255,0.85)] grid grid-cols-2 min-w-[206px]">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full shadow-xs transition-all duration-200 ease-out ${
                type === 'expense'
                  ? 'translate-x-0 bg-gradient-to-r from-[#F04452] to-[#FB7185]'
                  : 'translate-x-full bg-gradient-to-r from-[#0BA877] to-[#10B981]'
              }`}
            />
            <button
              type="button"
              onClick={() => handleTypeSwitch('expense')}
              aria-pressed={type === 'expense'}
              className={`relative z-10 inline-flex items-center justify-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                type === 'expense'
                  ? 'text-white'
                  : 'text-slate-500 hover:text-[#142348]'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Chi tiêu</span>
            </button>
            <button
              type="button"
              onClick={() => handleTypeSwitch('income')}
              aria-pressed={type === 'income'}
              className={`relative z-10 inline-flex items-center justify-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                type === 'income'
                  ? 'text-white'
                  : 'text-slate-500 hover:text-[#142348]'
              }`}
            >
              <ArrowDownLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Thu nhập</span>
            </button>
          </div>
        </div>

        {/* Gentle AI Reason Banner (e.g. freehand photo or retryable scan error) */}
        {!isScanning && aiResult && !aiResult.hasDetectedAmount && aiResult.reason && (
          <div className="px-3.5 py-2.5 rounded-2xl bg-[#F0F6FF] border border-blue-100/90 text-[11px] font-semibold text-[#1E40AF] flex items-center justify-between gap-2 shadow-[0_4px_14px_rgba(37,99,235,0.06)]">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" />
              <span className="leading-snug">{aiResult.reason}</span>
            </div>
            {aiResult.scanError && onRetryScan && (
              <button
                type="button"
                onClick={() => {
                  userTouchedAmountRef.current = false;
                  userTouchedTypeRef.current = false;
                  userTouchedCategoryRef.current = false;
                  userTouchedNoteRef.current = false;
                  userTouchedDateRef.current = false;
                  onRetryScan();
                }}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white text-[11px] font-extrabold shadow-xs active:scale-[0.96] transition-all duration-150 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Quét lại AI</span>
              </button>
            )}
          </div>
        )}

        {/* Uniform 36px Metadata Chips Row: Category | Date | Location */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Chip */}
          <button
            type="button"
            onClick={() => setCategorySheetOpen(true)}
            className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-full border text-xs font-bold shadow-[0_4px_12px_rgba(37,99,235,0.06)] active:scale-[0.97] transition-all duration-150 cursor-pointer ${
              selectedCategory
                ? 'bg-[#EFF6FF] border-[#3B82F6]/65 text-[#142348]'
                : 'bg-white border-blue-100/90 text-[#2457ED] hover:border-[#3B82F6]'
            }`}
          >
            {selectedCategory ? (
              <>
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${selectedCategory.bgTint} ${selectedCategory.color}`}
                >
                  <CategoryIcon iconName={selectedCategory.icon} className="w-3 h-3 stroke-[2.2]" />
                </span>
                <span className="leading-none">{selectedCategory.name}</span>
                <Plus className="w-3 h-3 text-[#2563EB] shrink-0" />
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span className="leading-none">Thêm danh mục</span>
              </>
            )}
          </button>

          {/* Date Chip */}
          <div
            onClick={handleOpenDatePicker}
            className="relative h-9 inline-flex items-center gap-1.5 px-3 rounded-full bg-white border border-blue-100/90 hover:border-[#3B82F6] text-xs font-bold text-[#142348] shadow-[0_4px_12px_rgba(37,99,235,0.06)] active:scale-[0.97] transition-all duration-150 cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0 pointer-events-none">
              <Calendar className="w-3 h-3 stroke-[2.3]" />
            </span>
            <span className="font-tabular leading-none pointer-events-none">{dateChipText}</span>
            <input
              ref={dateInputRef}
              type="date"
              value={date}
              onChange={(e) => {
                if (e.target.value) {
                  userTouchedDateRef.current = true;
                  setDate(e.target.value);
                }
              }}
              aria-label="Chọn ngày giao dịch"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          {/* Location Chip */}
          <button
            type="button"
            disabled={isLocating}
            onClick={handleLocationChipClick}
            className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-full border text-xs font-bold shadow-[0_4px_12px_rgba(37,99,235,0.06)] active:scale-[0.97] transition-all duration-150 cursor-pointer max-w-full ${
              location
                ? 'bg-[#EFF6FF] border-blue-200 text-[#142348]'
                : 'bg-white border-blue-100/90 text-slate-600 hover:border-[#3B82F6] hover:text-[#2563EB]'
            }`}
          >
            {isLocating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2563EB] shrink-0" />
                <span className="leading-none">Đang xác định vị trí...</span>
              </>
            ) : location ? (
              <>
                <span className="w-5 h-5 rounded-full bg-white text-[#2563EB] flex items-center justify-center shrink-0 shadow-2xs">
                  <MapPin className="w-3 h-3 stroke-[2.3]" />
                </span>
                <span className="truncate max-w-[185px] leading-none">{location.label}</span>
              </>
            ) : (
              <>
                <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                  <MapPin className="w-3 h-3 stroke-[2.3]" />
                </span>
                <span className="leading-none">Thêm vị trí</span>
              </>
            )}
          </button>
        </div>

        {/* Inline Location Editor / Google Maps Card */}
        {locationPanelOpen && (
          <div className="flagship-card rounded-[20px] p-3.5 space-y-2.5 bg-[#F8FBFF]">
            {locationError && (
              <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-2">
                {locationError}
              </p>
            )}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={manualLocationText}
                onChange={(e) => setManualLocationText(e.target.value)}
                placeholder="Nhập tên địa điểm (VD: Xã Châu Thành, Tây Ninh)"
                maxLength={80}
                className="flex-1 min-w-0 bg-white border border-blue-100 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 rounded-xl px-3 py-2 text-xs font-semibold text-[#142348] outline-none transition-all"
              />
              <button
                type="button"
                onClick={handleSaveLocationLabel}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white text-xs font-bold shadow-xs active:scale-[0.96] transition-all cursor-pointer shrink-0"
              >
                Lưu
              </button>
            </div>
            {location && (
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-blue-100/70">
                <a
                  href={location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF2FF] hover:bg-[#DCEBFF] text-[11px] font-bold text-[#2457ED] transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Google Maps</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLocation(null);
                    setManualLocationText('');
                    setLocationPanelOpen(false);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-[11px] font-bold text-rose-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Xóa vị trí</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Flagship Amount & Description Slip Card */}
        <div
          className={`flagship-card rounded-[24px] p-4 sm:p-5 space-y-3.5 transition-all ${
            isFreehandZeroState
              ? 'border-[#3B82F6] ring-2 ring-blue-500/18 bg-gradient-to-b from-white to-[#F5F9FF] animate-ai-focus-pulse'
              : 'focus-within:border-[#3B82F6] focus-within:ring-2 focus-within:ring-blue-500/15'
          }`}
        >
          <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
            <div className="flex items-baseline gap-2 min-w-0 flex-1">
              <input
                ref={amountInputRef}
                id="ai-review-amount-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9.]*"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="done"
                value={displayedInputValue}
                onFocus={handleAmountFocus}
                onCompositionStart={(e) => {
                  isComposingRef.current = true;
                  setComposingValue(e.currentTarget.value);
                }}
                onCompositionUpdate={(e) => {
                  setComposingValue(e.currentTarget.value);
                }}
                onCompositionEnd={(e) => {
                  isComposingRef.current = false;
                  userTouchedAmountRef.current = true;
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
                aria-label="Số tiền giao dịch (VND)"
                className={`min-w-0 w-full text-[30px] sm:text-[34px] font-bold tracking-tight font-tabular outline-none bg-transparent placeholder:text-slate-300 ${
                  type === 'income' ? 'text-[#0BA877]' : 'text-[#142348]'
                }`}
              />
              <span
                className={`text-xl font-bold shrink-0 select-none ${
                  type === 'income' ? 'text-[#0BA877]/75' : 'text-slate-400'
                }`}
              >
                đ
              </span>
            </div>

            {displayedInputValue && displayedInputValue !== '0' && (
              <button
                type="button"
                onClick={handleClearAmount}
                aria-label="Xóa số tiền"
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-[#EAF2FF] text-slate-500 hover:text-[#2457ED] flex items-center justify-center shrink-0 active:scale-[0.94] transition-all duration-150 cursor-pointer"
              >
                <X className="w-3.5 h-3.5 stroke-[2.4]" />
              </button>
            )}
          </div>

          {/* Scanning Progress Hint or Quick Amount Row */}
          {isScanning ? (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F0F6FF] border border-blue-100 text-[11px] font-bold text-[#2563EB]">
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span>AI đang đọc hóa đơn và tự điền số tiền...</span>
            </div>
          ) : (
            numericAmount === 0 && (
              <div className="grid grid-cols-4 gap-1.5">
                {QUICK_REVIEW_AMOUNTS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleQuickAmount(item.value)}
                    className="py-2 rounded-xl bg-[#F4F8FF] border border-blue-100/90 hover:border-[#3B82F6] hover:bg-[#EAF2FF] text-[11px] font-bold text-[#2457ED] font-tabular cursor-pointer active:scale-[0.96] transition-all duration-150"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )
          )}

          {/* Description / Note Field */}
          <input
            type="text"
            value={note}
            onChange={(e) => {
              userTouchedNoteRef.current = true;
              setNote(e.target.value);
            }}
            placeholder="Nhập mô tả (VD: Ăn tối nhà hàng, Cà phê...)"
            maxLength={500}
            aria-label="Mô tả giao dịch"
            className="w-full text-[14px] font-semibold text-[#142348] placeholder:text-slate-400 outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Sticky Save CTA */}
      <div className="sticky bottom-0 z-20 bg-white/90 backdrop-blur-md border-t border-blue-100/80 px-4 sm:px-5 pt-3 pb-[max(18px,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(37,99,235,0.14)]">
        <button
          type="submit"
          disabled={isSaving}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] hover:brightness-105 disabled:opacity-60 text-white text-[15px] font-extrabold tracking-[-0.01em] shadow-[0_12px_26px_-8px_rgba(37,99,235,0.52)] active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Đang lưu giao dịch...</span>
            </>
          ) : (
            <>
              <Check className="w-4 h-4 stroke-[2.8]" />
              <span>Lưu giao dịch</span>
            </>
          )}
        </button>
      </div>

      {/* Screen 3: Category Bottom Sheet */}
      <CategoryBottomSheet
        isOpen={categorySheetOpen}
        type={type}
        categories={categories}
        selectedCategoryId={categoryId}
        onSelect={(id) => {
          userTouchedCategoryRef.current = true;
          setCategoryId(id);
          if (error) setError('');
        }}
        onClose={() => setCategorySheetOpen(false)}
        onCreateCategory={onCreateCategory}
      />
    </form>
  );
};
