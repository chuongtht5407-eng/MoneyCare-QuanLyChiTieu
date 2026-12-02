import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { TextInput } from '../components/common/TextInput';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import {
  Trash2,
  Calendar,
  FileText,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Camera,
  ExternalLink,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionLocation, TransactionType } from '../types/transaction';
import { Category, CategoryType } from '../types/category';
import { DEFAULT_CATEGORIES, getCategories, addCategory } from '../services/categoryService';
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
import {
  CompressedTransactionImage,
  compressTransactionImage,
} from '../utils/imageCompression';
import {
  AiCaptureResult,
  analyzeTransactionImage,
  analyzeVoiceTranscript,
} from '../services/aiCaptureService';
import {
  getTransactionMedia,
  saveTransactionMedia,
} from '../services/transactionMediaService';
import { buildManualLocation, requestCurrentLocation } from '../services/locationService';
import { CategoryIcon } from '../components/transactions/CategoryIcon';
import { AiCaptureCameraView } from '../components/transactions/AiCaptureCameraView';
import {
  AiTransactionReviewView,
  AiReviewSavePayload,
} from '../components/transactions/AiTransactionReviewView';

const QUICK_AMOUNTS = [
  { value: 50_000, label: '50K' },
  { value: 100_000, label: '100K' },
  { value: 200_000, label: '200K' },
  { value: 500_000, label: '500K' },
  { value: 1_000_000, label: '1M' },
] as const;

type EntryMode = 'ai' | 'manual';
type AiStage = 'capture' | 'review';

function parseValidQueryDate(raw: string | null): string {
  if (raw && /^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [y, m, d] = raw.split('-').map(Number);
    const check = new Date(y, m - 1, d);
    if (check.getFullYear() === y && check.getMonth() === m - 1 && check.getDate() === d) {
      return raw;
    }
  }
  return getLocalIsoDate();
}

export const TransactionFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { transactions, addTx, updateTx, deleteTx, isSubmitting, getTxById } =
    useTransactions();

  const isEdit = Boolean(id);
  const editingTx = isEdit ? transactions.find((t) => t.id === id) : null;
  const queryDate = parseValidQueryDate(searchParams.get('date'));
  const queryMode = searchParams.get('mode');

  // Mode Switcher: Edit always opens in 'manual'; New opens in 'ai' unless ?mode=manual
  const [entryMode, setEntryMode] = useState<EntryMode>(() =>
    isEdit || queryMode === 'manual' ? 'manual' : 'ai'
  );
  const [aiStage, setAiStage] = useState<AiStage>('capture');
  const [aiSourceKind, setAiSourceKind] = useState<'photo' | 'voice'>('photo');
  const [capturedImage, setCapturedImage] = useState<CompressedTransactionImage | null>(null);
  const [capturedVoiceText, setCapturedVoiceText] = useState<string>('');
  const [isAiScanning, setIsAiScanning] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<AiCaptureResult | null>(null);
  const scanTokenRef = useRef<number>(0);

  // Categories (defaults + optional user custom categories)
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);

  useEffect(() => {
    let active = true;
    getCategories().then((list) => {
      if (active && list.length > 0) setCategories(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCreateCustomCategory = useCallback(
    async (name: string, catType: CategoryType): Promise<Category> => {
      const created = await addCategory({
        name,
        type: catType,
        icon: catType === 'expense' ? 'more-horizontal' : 'circle-dollar-sign',
        bgTint: catType === 'expense' ? 'bg-[#EAF3FF]' : 'bg-[#E6FAF2]',
        color: catType === 'expense' ? 'text-[#2457ED]' : 'text-[#0BA877]',
        isDefault: false,
      });
      setCategories((prev) => [...prev, created]);
      return created;
    },
    []
  );

  // --- Manual / Edit Form State (100% preserved V3 behavior + optional Edit media/location) ---
  const [type, setType] = useState<TransactionType>('expense');
  const [amountDigits, setAmountDigits] = useState<string>('200000');
  const [composingValue, setComposingValue] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string>('food');
  const [date, setDate] = useState<string>(() => queryDate);
  const [note, setNote] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Optional photo & location attached in Manual/Edit mode
  const [manualPhoto, setManualPhoto] = useState<{
    fullDataUrl: string;
    thumbnailDataUrl: string;
  } | null>(null);
  const [manualLocation, setManualLocation] = useState<TransactionLocation | null>(null);
  const [manualLocating, setManualLocating] = useState<boolean>(false);
  const [manualLocError, setManualLocError] = useState<string>('');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const submitLockRef = useRef<boolean>(false);
  const initializedEditIdRef = useRef<string | null>(null);
  const amountInputRef = useRef<HTMLInputElement>(null);
  const isComposingRef = useRef<boolean>(false);
  const pendingCaretRef = useRef<number | null>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const manualPhotoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEdit || !id) return;
    setEntryMode('manual');
    if (initializedEditIdRef.current === id) return;

    const hydrateTx = (tx: typeof editingTx) => {
      if (!tx) return;
      initializedEditIdRef.current = id;
      setType(tx.type);
      setAmountDigits(sanitizeVndDigits(String(Math.round(tx.amount))));
      setComposingValue(null);
      setCategoryId(tx.categoryId);
      setDate(tx.date);
      setNote(tx.note || '');
    };

    if (editingTx) {
      hydrateTx(editingTx);
    } else {
      getTxById(id).then((tx) => {
        if (tx && initializedEditIdRef.current !== id) {
          hydrateTx(tx);
        }
      });
    }

    // Load saved photo & location from IndexedDB for this transaction
    getTransactionMedia(id).then((media) => {
      if (!media) return;
      if (media.fullDataUrl || media.thumbnailDataUrl) {
        setManualPhoto({
          fullDataUrl: media.fullDataUrl || media.thumbnailDataUrl || '',
          thumbnailDataUrl: media.thumbnailDataUrl || media.fullDataUrl || '',
        });
      }
      if (media.location) {
        setManualLocation(media.location);
      }
    });
  }, [editingTx, isEdit, id, getTxById]);

  // --- AI Capture Handlers ---
  const handlePhotoCaptured = async (compressed: CompressedTransactionImage) => {
    const token = ++scanTokenRef.current;
    setAiSourceKind('photo');
    setCapturedImage(compressed);
    setCapturedVoiceText('');
    setAiResult(null);
    setAiStage('review');
    setIsAiScanning(true);

    const result = await analyzeTransactionImage(
      compressed.aiPayloadBase64,
      compressed.aiMimeType,
      categories
    );

    if (scanTokenRef.current !== token) return;
    setAiResult(result);
    setIsAiScanning(false);
  };

  const handleVoiceTranscriptReady = async (transcript: string) => {
    const token = ++scanTokenRef.current;
    setAiSourceKind('voice');
    setCapturedImage(null);
    setCapturedVoiceText(transcript);
    setAiResult(null);
    setAiStage('review');
    setIsAiScanning(true);

    const result = await analyzeVoiceTranscript(transcript, categories);

    if (scanTokenRef.current !== token) return;
    setAiResult(result);
    setIsAiScanning(false);
  };

  const handleRetakeAi = () => {
    scanTokenRef.current += 1;
    setIsAiScanning(false);
    setAiResult(null);
    setCapturedImage(null);
    setCapturedVoiceText('');
    setAiStage('capture');
  };

  const handleRetryAiScan = async () => {
    if (aiSourceKind === 'photo' && capturedImage) {
      await handlePhotoCaptured(capturedImage);
    } else if (aiSourceKind === 'voice' && capturedVoiceText.trim()) {
      await handleVoiceTranscriptReady(capturedVoiceText);
    }
  };

  const handleSaveAiReview = async (payload: AiReviewSavePayload) => {
    if (isLoading || isSubmitting || submitLockRef.current) return;

    const formattedTime = formatVietnameseDateDisplay(payload.date);
    submitLockRef.current = true;
    setIsLoading(true);
    try {
      const createdTx = await addTx({
        type: payload.type,
        amount: payload.amount,
        categoryId: payload.categoryId,
        categoryName: payload.categoryName,
        date: payload.date,
        formattedTime,
        note: payload.note,
        hasReceiptPhoto: Boolean(payload.image),
        locationLabel: payload.location?.label,
      });

      if (payload.image || payload.location) {
        await saveTransactionMedia(createdTx.id, {
          fullDataUrl: payload.image?.fullDataUrl,
          thumbnailDataUrl: payload.image?.thumbnailDataUrl,
          location: payload.location,
        });
      }

      navigate('/transactions');
    } catch (err) {
      submitLockRef.current = false;
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // --- Manual Form Helpers (100% preserved V3 Amount Input logic) ---
  const formattedAmount = formatVndDigits(amountDigits);
  const numericAmount = parseVndInteger(amountDigits);
  const displayedInputValue = composingValue !== null ? composingValue : formattedAmount;
  const availableCategories = categories.filter((c) => c.type === type);
  const isProcessing = isLoading || isSubmitting;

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
    const isCurrentValid = categories.some(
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

  const handleManualPhotoPicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await compressTransactionImage(file);
      setManualPhoto({
        fullDataUrl: compressed.fullDataUrl,
        thumbnailDataUrl: compressed.thumbnailDataUrl,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể đọc file ảnh này.');
    }
  };

  const handleManualLocate = async () => {
    setManualLocating(true);
    setManualLocError('');
    const res = await requestCurrentLocation();
    setManualLocating(false);
    if (res.location) {
      setManualLocation(res.location);
    } else {
      setManualLocError(res.errorMessage || 'Không thể lấy vị trí GPS.');
    }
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

    const selectedCategory = categories.find((c) => c.id === categoryId);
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
          hasReceiptPhoto: Boolean(manualPhoto),
          locationLabel: manualLocation?.label || '',
        });
        await saveTransactionMedia(id, {
          fullDataUrl: manualPhoto?.fullDataUrl,
          thumbnailDataUrl: manualPhoto?.thumbnailDataUrl,
          location: manualLocation,
        });
      } else {
        const created = await addTx({
          type,
          amount: parsedAmount,
          categoryId,
          categoryName,
          date,
          formattedTime,
          note: note.trim(),
          hasReceiptPhoto: Boolean(manualPhoto),
          locationLabel: manualLocation?.label,
        });
        if (manualPhoto || manualLocation) {
          await saveTransactionMedia(created.id, {
            fullDataUrl: manualPhoto?.fullDataUrl,
            thumbnailDataUrl: manualPhoto?.thumbnailDataUrl,
            location: manualLocation,
          });
        }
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

  const relativeDateTag = getRelativeDateLabel(date);
  const formattedVietnameseDate = formatVietnameseDateDisplay(date);
  const showRelativeBadge =
    relativeDateTag === 'Hôm nay' || relativeDateTag === 'Hôm qua';

  const isInAiReview = !isEdit && entryMode === 'ai' && aiStage === 'review';

  return (
    <div className="flex-1 flex flex-col horizon-page-bg text-[#142348]">
      {/* Seamless Blue Horizon V3.5 Header */}
      {isInAiReview ? (
        <header className="relative overflow-hidden horizon-header-bg px-4 sm:px-5 pt-4 pb-4 text-white sticky top-0 z-30 shadow-[0_12px_28px_-14px_rgba(18,63,199,0.55)]">
          <div className="pointer-events-none absolute -top-12 -right-8 w-40 h-40 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleRetakeAi}
              aria-label="Quay lại chụp hoặc tải ảnh"
              className="w-9 h-9 rounded-full bg-white/18 border border-white/25 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/28 active:scale-[0.95] transition-all duration-150 shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[2.3]" />
            </button>
            <h1 className="text-[18px] font-bold text-white tracking-[-0.015em]">
              Thêm giao dịch
            </h1>
            <button
              type="button"
              onClick={() => {
                scanTokenRef.current += 1;
                setIsAiScanning(false);
                setEntryMode('manual');
              }}
              className="px-3.5 py-1.5 rounded-full bg-white/18 border border-white/25 backdrop-blur-md text-[11px] font-bold text-white hover:bg-white/28 active:scale-[0.96] transition-all duration-150 cursor-pointer shrink-0"
            >
              Nhập tay
            </button>
          </div>
        </header>
      ) : isEdit ? (
        <PageHeader
          title="Sửa giao dịch"
          variant="horizon"
          rightElement={
            <button
              type="button"
              onClick={() => setShowConfirmDelete(true)}
              className="w-9 h-9 rounded-full bg-white/18 border border-white/25 text-white hover:bg-[#F04452] hover:border-[#F04452] active:scale-[0.95] flex items-center justify-center transition-all duration-150 cursor-pointer"
              aria-label="Xóa giao dịch"
            >
              <Trash2 className="w-4 h-4 stroke-[2.2]" />
            </button>
          }
        />
      ) : (
        /* Unified Continuous Gradient Header + Smooth Sliding Glass Switch (No Seam!) */
        <header className="relative overflow-hidden horizon-header-bg rounded-b-[28px] px-4 sm:px-5 pt-4 pb-5 text-white sticky top-0 z-30 shadow-[0_14px_30px_-14px_rgba(18,63,199,0.52)]">
          <div className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Quay lại"
                className="w-9 h-9 rounded-full bg-white/18 border border-white/25 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/28 active:scale-[0.95] transition-all duration-150 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.4]" />
              </button>

              <h1 className="text-[18px] font-bold text-white tracking-[-0.015em]">
                Thêm giao dịch
              </h1>

              {/* Balanced spacer so title stays mathematically centered */}
              <div className="w-9 h-9 shrink-0" aria-hidden="true" />
            </div>

            {/* Smooth Sliding Glass Pill: Quét AI | Nhập tay */}
            <div
              role="tablist"
              aria-label="Chế độ thêm giao dịch"
              className="relative bg-white/16 border border-white/25 backdrop-blur-md p-1 rounded-full grid grid-cols-2 max-w-[264px] mx-auto shadow-[inset_0_1px_2px_rgba(15,23,42,0.12)]"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_4px_12px_rgba(15,23,42,0.16)] transition-transform duration-200 ease-out ${
                  entryMode === 'manual' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              <button
                type="button"
                role="tab"
                aria-selected={entryMode === 'ai'}
                onClick={() => {
                  setEntryMode('ai');
                  setAiStage('capture');
                }}
                className={`relative z-10 py-2 px-3 rounded-full text-xs font-extrabold transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                  entryMode === 'ai'
                    ? 'text-[#2457ED]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quét AI</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={entryMode === 'manual'}
                onClick={() => setEntryMode('manual')}
                className={`relative z-10 py-2 px-3 rounded-full text-xs font-extrabold transition-colors duration-200 cursor-pointer ${
                  entryMode === 'manual'
                    ? 'text-[#2457ED]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                Nhập tay
              </button>
            </div>
          </div>
        </header>
      )}

      {/* MODE 1: QUÉT AI — Screen 1 (Camera/Upload/Voice) or Screen 2 (AI Review) */}
      {!isEdit && entryMode === 'ai' ? (
        aiStage === 'capture' ? (
          <AiCaptureCameraView
            onPhotoCaptured={handlePhotoCaptured}
            onVoiceTranscriptReady={handleVoiceTranscriptReady}
          />
        ) : (
          <AiTransactionReviewView
            sourceKind={aiSourceKind}
            initialImage={capturedImage}
            voiceTranscript={capturedVoiceText}
            initialDate={date}
            categories={categories}
            isScanning={isAiScanning}
            aiResult={aiResult}
            isSaving={isProcessing}
            onCreateCategory={handleCreateCustomCategory}
            onSave={handleSaveAiReview}
            onRetake={handleRetakeAi}
            onRetryScan={handleRetryAiScan}
          />
        )
      ) : (
        /* MODE 2: NHẬP TAY (100% preserved MoneyCare V3 form + Edit/Manual optional media & location) */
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
                <label className="text-xs font-bold text-[#142348] block">Danh mục</label>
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
                        <CategoryIcon iconName={cat.icon} />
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

            {/* Optional Compact Photo & Location Attachment Strip (Edit / Manual mode) */}
            <div className="fintech-card rounded-[18px] p-3 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => manualPhotoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F9FF] border border-[#DCE7F9] hover:border-[#2457ED] text-xs font-bold text-[#2457ED] cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{manualPhoto ? 'Đổi ảnh' : 'Đính kèm ảnh'}</span>
                </button>

                <button
                  type="button"
                  disabled={manualLocating}
                  onClick={handleManualLocate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F9FF] border border-[#DCE7F9] hover:border-[#2457ED] text-xs font-bold text-[#2457ED] cursor-pointer"
                >
                  {manualLocating ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5" />
                  )}
                  <span>{manualLocation ? 'Cập nhật GPS' : 'Thêm vị trí'}</span>
                </button>

                <input
                  ref={manualPhotoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleManualPhotoPicked}
                  className="hidden"
                />
              </div>

              {manualLocError && (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Hoặc nhập tên địa điểm (VD: Q.1, TP.HCM)"
                    onBlur={(e) => {
                      if (e.target.value.trim()) {
                        setManualLocation(buildManualLocation(e.target.value.trim()));
                        setManualLocError('');
                      }
                    }}
                    className="flex-1 min-w-0 bg-white border border-[#DCE7F9] rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#142348] outline-none"
                  />
                </div>
              )}

              {(manualPhoto || manualLocation) && (
                <div className="flex items-center gap-3 pt-1">
                  {manualPhoto && (
                    <div className="relative shrink-0">
                      <button
                        type="button"
                        onClick={() => setLightboxUrl(manualPhoto.fullDataUrl)}
                        className="w-14 h-14 rounded-xl overflow-hidden border border-[#DCE7F9] block cursor-pointer"
                        aria-label="Xem ảnh hóa đơn phóng to"
                      >
                        <img
                          src={manualPhoto.thumbnailDataUrl}
                          alt="Ảnh đính kèm"
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setManualPhoto(null)}
                        aria-label="Xóa ảnh đính kèm"
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#F04452] text-white flex items-center justify-center shadow-xs cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {manualLocation && (
                    <div className="min-w-0 flex-1 bg-[#F5F9FF] border border-[#DCE7F9] rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#142348] truncate">
                          {manualLocation.label}
                        </p>
                        <a
                          href={manualLocation.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2457ED] hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Mở Google Maps</span>
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => setManualLocation(null)}
                        aria-label="Xóa vị trí"
                        className="text-[#71809C] hover:text-[#DC2626] p-1 cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Bottom CTA */}
          <div className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#DCE7F9] px-4 sm:px-5 pt-3 pb-[max(18px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-10px_rgba(20,35,72,0.12)]">
            <PrimaryButton type="submit" isLoading={isProcessing} disabled={isProcessing}>
              {isEdit ? 'Cập nhật giao dịch' : 'Lưu giao dịch'}
            </PrimaryButton>
          </div>
        </form>
      )}

      {/* Lightbox for viewing attached photo in Edit mode */}
      {lightboxUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh hóa đơn"
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 bg-[#0E1B3D]/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            aria-label="Đóng ảnh"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Ảnh hóa đơn phóng to"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}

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
