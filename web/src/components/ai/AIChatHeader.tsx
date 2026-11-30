import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles, Menu, Plus } from 'lucide-react';

interface AIChatHeaderProps {
  onToggleDrawer: () => void;
  onNewChat: () => void;
  activeTitle?: string;
}

export const AIChatHeader: React.FC<AIChatHeaderProps> = ({
  onToggleDrawer,
  onNewChat,
  activeTitle,
}) => {
  const navigate = useNavigate();

  return (
    <header className="relative overflow-hidden flex items-center justify-between gap-2 py-3.5 px-4 horizon-header-bg text-white shrink-0 z-30 shadow-[0_10px_24px_-12px_rgba(18,63,199,0.5)]">
      <div className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#79BDFF]/25 blur-xl" />

      <div className="relative z-10 flex items-center gap-2 min-w-0 flex-1">
        <button
          onClick={() => navigate(-1)}
          type="button"
          className="w-9 h-9 rounded-full bg-white/18 border border-white/25 flex items-center justify-center text-white hover:bg-white/28 transition-colors active:scale-95 shrink-0 cursor-pointer backdrop-blur-xs"
          aria-label="Quay lại"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.25]" />
        </button>

        <button
          onClick={onToggleDrawer}
          type="button"
          className="w-9 h-9 rounded-full bg-white/18 border border-white/25 flex items-center justify-center text-white hover:bg-white/28 transition-colors active:scale-95 shrink-0 cursor-pointer backdrop-blur-xs"
          title="Lịch sử trò chuyện"
          aria-label="Lịch sử trò chuyện"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0 ml-0.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 text-white flex items-center justify-center shrink-0 backdrop-blur-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="text-[14px] font-bold text-white tracking-tight leading-snug truncate">
              {activeTitle || 'MoneyCare AI'}
            </h1>
            <p className="text-[11px] text-white/85 font-semibold flex items-center gap-1.5 leading-none mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] inline-block shrink-0" />
              <span className="truncate">Sẵn sàng tư vấn</span>
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onNewChat}
        type="button"
        className="relative z-10 px-3 py-1.5 bg-white text-[#123FC7] hover:bg-[#EAF3FF] rounded-full text-xs font-bold transition-colors flex items-center gap-1 active:scale-95 shrink-0 shadow-xs cursor-pointer"
        title="Cuộc trò chuyện mới"
      >
        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
        <span>Tạo mới</span>
      </button>
    </header>
  );
};
