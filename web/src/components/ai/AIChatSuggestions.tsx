import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface AIChatSuggestionsProps {
  onSelectSuggestion: (text: string) => void;
}

export const AIChatSuggestions: React.FC<AIChatSuggestionsProps> = ({
  onSelectSuggestion,
}) => {
  const suggestions = [
    'Tháng này tôi chi bao nhiêu?',
    'Tôi chi nhiều nhất vào khoản nào?',
    'Tôi có sắp vượt ngân sách không?',
    'So sánh chi tiêu tháng này và tháng trước',
    'Làm sao để tiết kiệm 2 triệu/tháng?',
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-1.5 text-xs text-[#71809C] font-bold px-1">
        <Sparkles className="w-3.5 h-3.5 text-[#2457ED]" />
        <span>Gợi ý câu hỏi nhanh</span>
      </div>

      <div className="space-y-2">
        {suggestions.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onSelectSuggestion(item)}
            type="button"
            className="w-full px-3.5 py-2.5 fintech-card hover:border-[#79BDFF] hover:bg-[#F4F9FF] text-[13px] font-semibold text-[#142348] rounded-[16px] transition-all flex items-center justify-between gap-2 text-left active:scale-[0.99] cursor-pointer"
          >
            <span className="leading-snug">{item}</span>
            <span className="w-7 h-7 rounded-lg bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
