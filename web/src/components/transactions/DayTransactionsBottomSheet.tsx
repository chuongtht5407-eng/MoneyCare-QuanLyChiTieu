import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  MapPin,
  ExternalLink,
  Pencil,
  Trash2,
  Camera,
} from 'lucide-react';
import { Transaction, TransactionMediaRecord } from '../../types/transaction';
import { DEFAULT_CATEGORIES } from '../../services/categoryService';
import { CalendarDaySummary } from '../../utils/calendarUtils';
import { formatCurrency } from '../../utils/finance';
import { formatVietnameseDateDisplay, getRelativeDateLabel } from '../../utils/transactionFormat';
import { CategoryIcon } from './CategoryIcon';
import { ConfirmDialog } from '../common/ConfirmDialog';

interface DayTransactionsBottomSheetProps {
  daySummary: CalendarDaySummary | null;
  mediaMap: Record<string, TransactionMediaRecord>;
  onClose: () => void;
  onAddForDate: (isoDate: string) => void;
  onEditTransaction: (tx: Transaction) => void;
  onDeleteTransaction: (txId: string) => Promise<void>;
  onOpenLightbox: (imageUrl: string) => void;
}

export const DayTransactionsBottomSheet: React.FC<DayTransactionsBottomSheetProps> = ({
  daySummary,
  mediaMap,
  onClose,
  onAddForDate,
  onEditTransaction,
  onDeleteTransaction,
  onOpenLightbox,
}) => {
  const [deletingTxId, setDeletingTxId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    if (!daySummary) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !deletingTxId) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [daySummary, deletingTxId, onClose]);

  if (!daySummary) return null;

  const formattedDate = formatVietnameseDateDisplay(daySummary.isoDate);
  const relative = getRelativeDateLabel(daySummary.isoDate);
  const titleBadge = relative === 'Hôm nay' || relative === 'Hôm qua' ? relative : null;

  const handleConfirmDelete = async () => {
    if (!deletingTxId || isDeleting) return;
    setIsDeleting(true);
    try {
      await onDeleteTransaction(deletingTxId);
      setDeletingTxId(null);
      if (daySummary.transactions.length <= 1) {
        onClose();
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Sao kê ngày ${formattedDate}`}
        className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="w-full max-w-[430px] bg-[#F8FAFF] rounded-t-[28px] border-t border-blue-100/90 shadow-[0_-20px_48px_-12px_rgba(15,23,42,0.34)] px-4 sm:px-5 pt-3 pb-[max(22px,env(safe-area-inset-bottom))] max-h-[82vh] flex flex-col animate-sheet-up">
          {/* Drag Handle */}
          <div className="w-10 h-1 rounded-full bg-slate-300/80 mx-auto mb-3 shrink-0" />

          {/* Sheet Header */}
          <div className="flex items-start justify-between gap-2 pb-3.5 border-b border-blue-100/80 shrink-0">
            <div className="min-w-0 space-y-1.5">
              <div className="flex items-center gap-2">
                <h3 className="text-[16px] font-extrabold text-[#142348] font-tabular tracking-[-0.015em]">
                  Ngày {formattedDate}
                </h3>
                {titleBadge && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#EAF2FF] border border-blue-100 text-[#2563EB]">
                    {titleBadge}
                  </span>
                )}
              </div>

              {/* Income & Expense Summary Pills */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold font-tabular">
                {daySummary.totalIncome > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#E6FAF2] text-[#0BA877]">
                    +{formatCurrency(daySummary.totalIncome)}
                  </span>
                )}
                {daySummary.totalExpense > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#FFF0F2] text-[#F04452]">
                    -{formatCurrency(daySummary.totalExpense)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onAddForDate(daySummary.isoDate)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EAF2FF] hover:bg-[#DCEBFF] text-[#2563EB] text-xs font-extrabold active:scale-[0.96] transition-all duration-150 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Thêm</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng sao kê ngày"
                className="w-8 h-8 rounded-full bg-white border border-blue-100/80 text-slate-500 hover:text-[#142348] flex items-center justify-center active:scale-[0.95] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Transaction Mini-Cards List (Hidden native scrollbar for clean native mobile feel) */}
          <div className="overflow-y-auto no-scrollbar py-3.5 space-y-2.5 flex-1">
            {daySummary.transactions.map((tx) => {
              const media = mediaMap[tx.id];
              const cat = DEFAULT_CATEGORIES.find((c) => c.id === tx.categoryId);
              const isExpense = tx.type === 'expense';
              const location = media?.location || null;
              const locationLabel = location?.label || tx.locationLabel || '';
              const mapsUrl =
                location?.googleMapsUrl ||
                (locationLabel
                  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      locationLabel
                    )}`
                  : null);

              return (
                <div
                  key={tx.id}
                  className="flagship-card rounded-[20px] p-3 space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    {/* Photo Thumb OR Pastel Category Icon */}
                    {media && (media.thumbnailDataUrl || media.fullDataUrl) ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox(media.fullDataUrl || media.thumbnailDataUrl || '')
                        }
                        aria-label="Phóng to ảnh hóa đơn"
                        className="relative w-14 h-14 rounded-2xl overflow-hidden p-[1.5px] bg-white ring-1 ring-blue-200/80 shadow-[0_6px_14px_-4px_rgba(15,23,42,0.18)] shrink-0 cursor-pointer group active:scale-[0.96] transition-transform"
                      >
                        <img
                          src={media.thumbnailDataUrl || media.fullDataUrl}
                          alt="Ảnh giao dịch"
                          className="w-full h-full object-cover rounded-[14px] group-hover:scale-105 transition-transform duration-200"
                        />
                        <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-slate-900/70 backdrop-blur-xs text-white flex items-center justify-center">
                          <Camera className="w-2.5 h-2.5" />
                        </span>
                      </button>
                    ) : (
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                          cat?.bgTint || 'bg-[#EAF3FF]'
                        } ${cat?.color || 'text-[#2457ED]'}`}
                      >
                        <CategoryIcon iconName={cat?.icon} />
                      </div>
                    )}

                    {/* Title, Amount & Note */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[14px] font-extrabold text-[#142348] truncate">
                          {tx.categoryName}
                        </h4>
                        <span
                          className={`text-[14px] font-extrabold font-tabular tracking-[-0.01em] whitespace-nowrap ${
                            isExpense ? 'text-[#F04452]' : 'text-[#0BA877]'
                          }`}
                        >
                          {formatCurrency(isExpense ? -tx.amount : tx.amount, true)}
                        </span>
                      </div>

                      {tx.note && (
                        <p className="text-xs font-medium text-slate-500 mt-0.5 leading-snug break-words">
                          {tx.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Unified Ice-Blue Location + Google Maps Pill Card */}
                  {locationLabel && (
                    <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-[#F0F6FF] border border-blue-100/90">
                      <span className="inline-flex items-center gap-1.5 min-w-0 text-[11px] font-bold text-[#142348]">
                        <MapPin className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                        <span className="truncate">{locationLabel}</span>
                      </span>
                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-blue-100 text-[10.5px] font-extrabold text-[#2563EB] hover:bg-[#EAF2FF] transition-colors"
                        >
                          <span>Google Maps</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Compact Action Bar: Edit / Delete */}
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onEditTransaction(tx)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F8FAFF] border border-blue-100 hover:border-[#2563EB] text-[11px] font-bold text-[#142348] hover:text-[#2563EB] active:scale-[0.96] transition-all duration-150 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Sửa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingTxId(tx.id)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF5F6] border border-rose-200/80 hover:bg-rose-100 text-[11px] font-bold text-rose-600 active:scale-[0.96] transition-all duration-150 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Xóa</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(deletingTxId)}
        title="Xóa giao dịch?"
        message="Bạn có chắc chắn muốn xóa giao dịch này (kèm ảnh/vị trí đính kèm nếu có)?"
        confirmText="Xóa"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTxId(null)}
        isLoading={isDeleting}
      />
    </>
  );
};
