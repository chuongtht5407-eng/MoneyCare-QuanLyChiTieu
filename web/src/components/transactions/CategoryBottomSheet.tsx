import React, { useState, useEffect } from 'react';
import { X, Check, Plus } from 'lucide-react';
import { Category, CategoryType } from '../../types/category';
import { CategoryIcon } from './CategoryIcon';

interface CategoryBottomSheetProps {
  isOpen: boolean;
  type: CategoryType;
  categories: Category[];
  selectedCategoryId: string | null;
  onSelect: (categoryId: string) => void;
  onClose: () => void;
  onCreateCategory?: (name: string, type: CategoryType) => Promise<Category>;
}

interface CategoryGroup {
  label: string;
  ids: string[];
}

const EXPENSE_GROUPS: CategoryGroup[] = [
  { label: 'Cố định', ids: ['rent', 'bills'] },
  { label: 'Thiết yếu', ids: ['food', 'transport', 'health'] },
  { label: 'Hưởng thụ', ids: ['shopping', 'entertainment', 'other_expense'] },
];

const INCOME_GROUPS: CategoryGroup[] = [
  { label: 'Nguồn thu nhập', ids: ['salary', 'bonus', 'investment', 'other_income'] },
];

export const CategoryBottomSheet: React.FC<CategoryBottomSheetProps> = ({
  isOpen,
  type,
  categories,
  selectedCategoryId,
  onSelect,
  onClose,
  onCreateCategory,
}) => {
  const [draftId, setDraftId] = useState<string | null>(selectedCategoryId);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [addError, setAddError] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraftId(selectedCategoryId);
      setShowAddForm(false);
      setNewName('');
      setAddError('');
    }
  }, [isOpen, selectedCategoryId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const typedCategories = categories.filter((c) => c.type === type);
  const groups = type === 'expense' ? EXPENSE_GROUPS : INCOME_GROUPS;
  const knownIds = new Set(groups.flatMap((g) => g.ids));
  const customCategories = typedCategories.filter((c) => !knownIds.has(c.id));

  const handleConfirm = () => {
    if (draftId) {
      onSelect(draftId);
    }
    onClose();
  };

  const handleQuickTap = (catId: string) => {
    setDraftId(catId);
    onSelect(catId);
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setAddError('Vui lòng nhập tên danh mục.');
      return;
    }
    if (trimmed.length > 24) {
      setAddError('Tên danh mục tối đa 24 ký tự.');
      return;
    }
    if (!onCreateCategory) return;

    setIsCreating(true);
    setAddError('');
    try {
      const created = await onCreateCategory(trimmed, type);
      setDraftId(created.id);
      onSelect(created.id);
      setNewName('');
      setShowAddForm(false);
      onClose();
    } catch (err) {
      setAddError(err instanceof Error ? err.message : 'Không thể tạo danh mục mới.');
    } finally {
      setIsCreating(false);
    }
  };

  const renderChip = (cat: Category) => {
    const isSelected = draftId === cat.id;
    return (
      <button
        key={cat.id}
        type="button"
        onClick={() => handleQuickTap(cat.id)}
        aria-pressed={isSelected}
        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-[12.5px] transition-all duration-150 active:scale-[0.96] cursor-pointer whitespace-nowrap ${
          isSelected
            ? 'bg-[#EFF6FF] border-[#2563EB] text-[#142348] font-bold ring-2 ring-blue-500/25 shadow-[0_6px_16px_-6px_rgba(37,99,235,0.45)]'
            : 'bg-[#F8FAFF] border-blue-100/90 text-[#142348] font-semibold hover:border-blue-300 hover:bg-white'
        }`}
      >
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${cat.bgTint} ${cat.color}`}
        >
          <CategoryIcon iconName={cat.icon} className="w-3.5 h-3.5 stroke-[2.2]" />
        </span>
        <span className="leading-none">{cat.name}</span>
      </button>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={type === 'expense' ? 'Danh mục chi tiêu' : 'Danh mục thu nhập'}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/35 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[430px] bg-white rounded-t-[28px] shadow-[0_-20px_48px_-12px_rgba(15,23,42,0.32)] border-t border-blue-100/90 px-4 sm:px-5 pt-3 pb-[max(22px,env(safe-area-inset-bottom))] max-h-[82vh] overflow-y-auto no-scrollbar animate-sheet-up">
        {/* Drag Handle */}
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-3" />

        {/* Sheet Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chọn danh mục"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-500 flex items-center justify-center active:scale-[0.95] transition-all duration-150 cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.3]" />
          </button>

          <h3 className="text-[16px] font-extrabold text-[#142348] tracking-[-0.015em]">
            {type === 'expense' ? 'Danh mục chi tiêu' : 'Danh mục thu nhập'}
          </h3>

          <button
            type="button"
            onClick={handleConfirm}
            aria-label="Xác nhận danh mục"
            className="w-9 h-9 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] text-white flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(37,99,235,0.55)] active:scale-[0.95] transition-all duration-150 cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[2.8]" />
          </button>
        </div>

        {/* Grouped Category Chips */}
        <div className="py-4 space-y-4">
          {groups.map((group) => {
            const items = group.ids
              .map((id) => typedCategories.find((c) => c.id === id))
              .filter((c): c is Category => Boolean(c));
            if (items.length === 0) return null;

            return (
              <div key={group.label} className="space-y-2">
                <p className="text-xs font-extrabold text-[#5C6D8A] tracking-[0.01em] px-0.5">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">{items.map(renderChip)}</div>
              </div>
            );
          })}

          {customCategories.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-extrabold text-[#5C6D8A] tracking-[0.01em] px-0.5">
                Danh mục của bạn
              </p>
              <div className="flex flex-wrap gap-2">{customCategories.map(renderChip)}</div>
            </div>
          )}
        </div>

        {/* Optional Create Custom Category */}
        {onCreateCategory && (
          <div className="pt-1">
            {showAddForm ? (
              <form
                onSubmit={handleCreateSubmit}
                className="bg-[#F5F9FF] border border-[#DCE7F9] rounded-2xl p-3 space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => {
                      setNewName(e.target.value);
                      if (addError) setAddError('');
                    }}
                    placeholder="Tên danh mục mới (VD: Thú cưng)"
                    maxLength={24}
                    autoFocus
                    className="flex-1 min-w-0 bg-white border border-[#CBD9F2] focus:border-[#2457ED] rounded-xl px-3 py-2 text-xs font-semibold text-[#142348] outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isCreating}
                    className="px-3.5 py-2 rounded-xl bg-[#2457ED] text-white text-xs font-bold hover:brightness-105 disabled:opacity-60 cursor-pointer shrink-0"
                  >
                    Lưu
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-2.5 py-2 rounded-xl bg-white border border-[#DCE7F9] text-[#5C6D8A] text-xs font-bold cursor-pointer shrink-0"
                  >
                    Hủy
                  </button>
                </div>
                {addError && <p className="text-[11px] font-semibold text-[#DC2626]">{addError}</p>}
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowAddForm(true)}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 text-white text-sm font-bold flex items-center justify-center gap-1.5 shadow-[0_8px_18px_-6px_rgba(36,87,237,0.45)] active:scale-[0.985] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Tạo danh mục mới</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
