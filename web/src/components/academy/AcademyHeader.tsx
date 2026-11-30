import React from 'react';
import { ChevronLeft, GraduationCap, Flame } from 'lucide-react';
import { LevelInfo } from '../../services/academyService';

export type AcademyTab = 'today' | 'roadmap' | 'advanced';

interface AcademyHeaderProps {
  levelInfo: LevelInfo;
  currentStreak: number;
  activeTab: AcademyTab;
  onBack: () => void;
  onTabChange: (tab: AcademyTab) => void;
}

const TABS: { id: AcademyTab; label: string }[] = [
  { id: 'today', label: 'Hôm nay' },
  { id: 'roadmap', label: 'Lộ trình' },
  { id: 'advanced', label: 'Hồ sơ khó' },
];

export const AcademyHeader: React.FC<AcademyHeaderProps> = ({
  levelInfo,
  currentStreak,
  activeTab,
  onBack,
  onTabChange,
}) => {
  return (
    <header className="sticky top-0 z-30 shadow-[0_10px_24px_-14px_rgba(18,63,199,0.42)]">
      {/* Vibrant Blue Horizon + Academy Blue-Purple Top Bar */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#123FC7] via-[#2457ED] to-[#5D66F4] text-white px-4 pt-3.5 pb-3 flex items-center justify-between gap-2">
        <div className="pointer-events-none absolute -top-10 -right-8 w-32 h-32 rounded-full bg-[#79BDFF]/25 blur-xl" />
        <div className="pointer-events-none absolute -bottom-8 left-12 w-24 h-24 rounded-full bg-[#A78BFA]/20 blur-xl" />

        <div className="relative z-10 flex items-center gap-2.5 min-w-0">
          <button
            onClick={onBack}
            type="button"
            className="w-9 h-9 rounded-full bg-white/18 border border-white/25 flex items-center justify-center text-white hover:bg-white/28 transition-colors duration-200 active:scale-95 shrink-0 cursor-pointer backdrop-blur-xs"
            aria-label="Quay lại trang chủ"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.25]" />
          </button>

          <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 text-white flex items-center justify-center shrink-0 backdrop-blur-xs">
            <GraduationCap className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <h1 className="text-[15px] font-bold text-white tracking-tight leading-tight truncate">
              MoneyCare Academy
            </h1>
            <p className="text-[11px] text-white/85 font-semibold font-tabular leading-tight mt-0.5 truncate">
              Cấp {levelInfo.level} • {levelInfo.totalXP} XP
            </p>
          </div>
        </div>

        {/* Glowing Streak Badge */}
        <div
          className="relative z-10 flex items-center gap-1 bg-white/18 border border-white/25 px-2.5 py-1.5 rounded-full text-xs font-bold font-tabular text-white shrink-0 backdrop-blur-xs"
          title={`Chuỗi học hiện tại: ${currentStreak} ngày`}
        >
          <Flame className="w-3.5 h-3.5 text-[#FDE047] fill-[#FDE047] shrink-0" />
          <span>{currentStreak} ngày</span>
        </div>
      </div>

      {/* 3 Mandatory Tabs — fixed 3-column grid, zero horizontal scroll */}
      <nav
        aria-label="Điều hướng MoneyCare Academy"
        className="grid grid-cols-3 px-3 bg-white border-b border-[#DCE7F9]"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`relative py-2.5 px-1 text-[13px] font-bold text-center transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'text-[#2457ED]'
                  : 'text-[#71809C] hover:text-[#142348]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`absolute left-3 right-3 bottom-0 h-[3px] rounded-full bg-gradient-to-r from-[#2457ED] to-[#5D66F4] transition-all duration-200 ${
                  isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </header>
  );
};
