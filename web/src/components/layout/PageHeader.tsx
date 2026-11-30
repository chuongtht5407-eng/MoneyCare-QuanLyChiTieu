import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: React.ReactNode;
  variant?: 'horizon' | 'light';
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightElement,
  variant = 'horizon',
}) => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  if (variant === 'light') {
    return (
      <header className="flex items-center justify-between py-3.5 px-5 bg-[#F4F8FF]/95 backdrop-blur-md border-b border-[#DCE7F9]/90 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          {showBack && (
            <button
              onClick={handleBackClick}
              type="button"
              className="w-9 h-9 rounded-full bg-white border border-[#DCE7F9] shadow-[0_2px_8px_rgba(20,35,72,0.06)] flex items-center justify-center text-[#142348] hover:bg-[#EAF3FF] hover:text-[#2457ED] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ED]/30 transition-all shrink-0 cursor-pointer"
              aria-label="Quay lại"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-[17px] sm:text-lg font-bold text-[#142348] tracking-[-0.015em] truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[11px] font-medium text-[#71809C] truncate">{subtitle}</p>
            )}
          </div>
        </div>

        {rightElement && <div className="shrink-0 ml-2">{rightElement}</div>}
      </header>
    );
  }

  return (
    <header className="relative overflow-hidden horizon-header-bg px-5 py-4 text-white sticky top-0 z-30 shadow-[0_10px_24px_-14px_rgba(18,63,199,0.55)]">
      {/* Subtle sky glow accent */}
      <div className="pointer-events-none absolute -top-10 -right-8 w-36 h-36 rounded-full bg-[#79BDFF]/25 blur-xl" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          {showBack && (
            <button
              onClick={handleBackClick}
              type="button"
              className="w-9 h-9 rounded-full bg-white/18 border border-white/25 backdrop-blur-xs flex items-center justify-center text-white hover:bg-white/28 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-all shrink-0 cursor-pointer"
              aria-label="Quay lại"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.3]" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-[18px] font-bold text-white tracking-[-0.015em] truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[11px] font-medium text-white/80 truncate">{subtitle}</p>
            )}
          </div>
        </div>

        {rightElement && <div className="shrink-0 ml-2">{rightElement}</div>}
      </div>
    </header>
  );
};
