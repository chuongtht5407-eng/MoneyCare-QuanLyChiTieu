import React, { useState } from 'react';
import { GraduationCap, Flame, Star, Award } from 'lucide-react';
import { AcademyProgress, LevelInfo } from '../../services/academyService';
import {
  ViBeMascot,
  VIBE_QUOTES,
  VIBE_COMPLETED_QUOTES,
  getInitialViBeQuoteIndex,
} from './ViBeMascot';

interface AcademyOverviewCardProps {
  progress: AcademyProgress;
  levelInfo: LevelInfo;
  dateKey: string;
  isDailyCompleted: boolean;
  loading?: boolean;
}

export function getLevelTitle(level: number): string {
  if (level <= 1) return 'Người mới khởi đầu';
  if (level === 2) return 'Người quản lý chi tiêu';
  if (level === 3) return 'Người giữ ví thông minh';
  if (level === 4) return 'Chuyên gia ngân sách';
  return 'Bậc thầy tài chính';
}

export const AcademyOverviewCard: React.FC<AcademyOverviewCardProps> = ({
  progress,
  levelInfo,
  dateKey,
  isDailyCompleted,
  loading = false,
}) => {
  const quotes = isDailyCompleted ? VIBE_COMPLETED_QUOTES : VIBE_QUOTES;
  const [quoteOffset, setQuoteOffset] = useState<number>(0);

  const baseIdx = getInitialViBeQuoteIndex(dateKey);
  const currentQuote = quotes[(baseIdx + quoteOffset) % quotes.length];

  const handleNextQuote = () => {
    setQuoteOffset((prev) => prev + 1);
  };

  return (
    <section aria-label="Tổng quan tiến độ học tập" className="space-y-3">
      {/* Ví Bé Greeting + Speech Bubble */}
      <div className="flex items-center gap-3 px-0.5">
        <button
          type="button"
          onClick={handleNextQuote}
          className="shrink-0 focus:outline-none active:scale-95 transition-transform duration-200 cursor-pointer"
          aria-label="Chạm vào Ví Bé để xem lời động viên khác"
          title="Chạm để đổi lời nhắn của Ví Bé"
        >
          <ViBeMascot variant="hero" className="w-[82px] h-[76px]" />
        </button>

        <button
          type="button"
          onClick={handleNextQuote}
          className="relative flex-1 text-left fintech-card rounded-[20px] rounded-bl-md px-3.5 py-2.5 hover:border-[#79BDFF] transition-colors duration-200 cursor-pointer"
        >
          <p className="text-[11px] font-bold text-[#2457ED] mb-0.5">
            Ví Bé nhắn nhủ
          </p>
          <p className="text-xs sm:text-[13px] font-medium text-[#142348] leading-snug">
            “{currentQuote}”
          </p>
        </button>
      </div>

      {/* Level & XP Progress Card */}
      <div className="fintech-card rounded-[20px] p-3.5 space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0 border border-[#D4E6FF]">
            <GraduationCap className="w-5 h-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs sm:text-[13px] font-bold text-[#142348] truncate">
                Cấp {levelInfo.level} - {getLevelTitle(levelInfo.level)}
              </p>
              <span className="text-[11px] font-bold font-tabular text-[#2457ED] shrink-0">
                {loading ? '...' : `${levelInfo.xpInCurrentLevel} / ${levelInfo.xpToNextLevel} XP`}
              </span>
            </div>

            {/* Smooth V3 Gradient XP Progress Bar */}
            <div
              className="w-full bg-[#EAF2FE] h-2 rounded-full overflow-hidden mt-2"
              role="progressbar"
              aria-valuenow={levelInfo.progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ lên cấp tiếp theo"
            >
              <div
                className="bg-gradient-to-r from-[#2457ED] via-[#378CFF] to-[#7C5CFC] h-full rounded-full transition-[width] duration-500 ease-out"
                style={{ width: `${loading ? 0 : levelInfo.progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3 Stat Tiles: Streak | Tổng XP | Kỷ lục */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="fintech-card rounded-[18px] p-3 flex flex-col items-center text-center">
          <div className="w-8 h-8 rounded-xl bg-[#FFF4E5] flex items-center justify-center mb-1.5">
            <Flame className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
          </div>
          <p className="text-sm font-extrabold font-tabular text-[#142348] leading-tight">
            {loading ? '—' : `${progress.currentStreak} ngày`}
          </p>
          <p className="text-[11px] font-medium text-[#71809C] mt-0.5">Streak</p>
        </div>

        <div className="fintech-card rounded-[18px] p-3 flex flex-col items-center text-center">
          <div className="w-8 h-8 rounded-xl bg-[#FEF9C3] flex items-center justify-center mb-1.5">
            <Star className="w-4 h-4 text-[#F59E0B] fill-[#FACC15]" />
          </div>
          <p className="text-sm font-extrabold font-tabular text-[#142348] leading-tight">
            {loading ? '—' : `${progress.totalXP} XP`}
          </p>
          <p className="text-[11px] font-medium text-[#71809C] mt-0.5">Tổng XP</p>
        </div>

        <div className="fintech-card rounded-[18px] p-3 flex flex-col items-center text-center">
          <div className="w-8 h-8 rounded-xl bg-[#EAF3FF] flex items-center justify-center mb-1.5">
            <Award className="w-4 h-4 text-[#2457ED]" />
          </div>
          <p className="text-sm font-extrabold font-tabular text-[#142348] leading-tight">
            {loading ? '—' : `${progress.longestStreak} ngày`}
          </p>
          <p className="text-[11px] font-medium text-[#71809C] mt-0.5">Kỷ lục</p>
        </div>
      </div>
    </section>
  );
};
