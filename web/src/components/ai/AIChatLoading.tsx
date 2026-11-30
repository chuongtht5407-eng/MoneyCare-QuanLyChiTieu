import React from 'react';
import { Sparkles } from 'lucide-react';

export const AIChatLoading: React.FC = () => {
  return (
    <div className="flex gap-2.5 py-1.5 flex-row animate-fade-in">
      <div className="w-8 h-8 rounded-xl bg-[#EAF3FF] text-[#2457ED] border border-[#D4E6FF] flex items-center justify-center shrink-0">
        <Sparkles className="w-4 h-4" />
      </div>

      <div className="bg-white border border-[#DCE7F9] px-3.5 py-2.5 rounded-2xl rounded-tl-md text-xs text-[#71809C] flex items-center gap-2 shadow-xs">
        <span>MoneyCare AI đang phân tích</span>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-[#2457ED] rounded-full animate-bounce" />
          <span className="w-1.5 h-1.5 bg-[#378CFF] rounded-full animate-bounce [animation-delay:0.2s]" />
          <span className="w-1.5 h-1.5 bg-[#79BDFF] rounded-full animate-bounce [animation-delay:0.4s]" />
        </div>
      </div>
    </div>
  );
};
