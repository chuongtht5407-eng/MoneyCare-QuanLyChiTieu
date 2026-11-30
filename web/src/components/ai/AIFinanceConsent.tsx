import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface AIFinanceConsentProps {
  includeFinanceContext: boolean;
  onToggle: (value: boolean) => void;
}

export const AIFinanceConsent: React.FC<AIFinanceConsentProps> = ({
  includeFinanceContext,
  onToggle,
}) => {
  return (
    <div className="fintech-card rounded-[20px] p-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-[18px] h-[18px]" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <p className="text-[13px] font-bold text-[#142348] leading-snug">
            Ngữ cảnh tài chính cá nhân
          </p>
          <p className="text-[11px] text-[#71809C] leading-relaxed">
            Cho phép AI tham khảo tổng quan thu chi &amp; ngân sách để tư vấn sát thực tế.
          </p>
        </div>
      </div>

      <label className="relative inline-flex items-center cursor-pointer shrink-0">
        <input
          type="checkbox"
          checked={includeFinanceContext}
          onChange={(e) => onToggle(e.target.checked)}
          aria-label="Cho phép AI tham khảo tổng quan thu chi và ngân sách"
          className="sr-only peer"
        />
        <div className="w-10 h-[22px] bg-[#D0DCF0] peer-focus-visible:ring-2 peer-focus-visible:ring-[#2457ED]/30 rounded-full peer peer-checked:after:translate-x-[18px] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[18px] after:w-[18px] after:shadow-xs after:transition-all peer-checked:bg-[#2457ED]" />
      </label>
    </div>
  );
};
