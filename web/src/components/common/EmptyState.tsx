import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Chưa có dữ liệu',
  description = 'Hiện tại chưa có thông tin giao dịch nào được ghi nhận.',
  icon,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-8 space-y-2.5 bg-white rounded-[22px] border border-dashed border-[#C8DBF8] shadow-[0_6px_18px_-10px_rgba(18,63,199,0.12)]">
      <div className="w-12 h-12 rounded-2xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center mb-0.5">
        {icon || <Inbox className="w-5 h-5 stroke-[2]" />}
      </div>
      <h4 className="text-sm font-bold text-[#142348] tracking-[-0.01em]">{title}</h4>
      <p className="text-xs text-[#71809C] max-w-[240px] leading-relaxed">
        {description}
      </p>
      {action && <div className="pt-1.5">{action}</div>}
    </div>
  );
};
