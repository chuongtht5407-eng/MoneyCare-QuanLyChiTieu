import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Xác nhận',
  cancelText = 'Hủy bỏ',
  onConfirm,
  onCancel,
  isLoading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#0F1B3A]/55 backdrop-blur-xs flex items-center justify-center p-5 animate-fade-in"
    >
      <div className="bg-white rounded-[24px] p-6 max-w-sm w-full shadow-2xl border border-[#DCE7F9] space-y-4 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#FFF0F2] text-[#F04452] mx-auto flex items-center justify-center border border-[#FECDD3]">
          <AlertTriangle className="w-6 h-6 stroke-[2]" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-[17px] font-bold text-[#142348] tracking-[-0.015em]">
            {title}
          </h3>
          <p className="text-xs sm:text-[13px] text-[#71809C] leading-relaxed">
            {message}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <PrimaryButton variant="secondary" onClick={onCancel} disabled={isLoading}>
            {cancelText}
          </PrimaryButton>
          <PrimaryButton variant="danger" onClick={onConfirm} isLoading={isLoading}>
            {confirmText}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
