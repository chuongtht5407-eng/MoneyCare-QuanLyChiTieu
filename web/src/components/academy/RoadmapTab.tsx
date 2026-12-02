import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lock,
  Clock,
  Wallet,
  ShoppingBag,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import {
  ROADMAP_STAGES,
  ROADMAP_DAYS,
  RoadmapStage,
  getDaysByStage,
  getStageProgress,
  hasStageAvailableContent,
  isStageUnlocked,
} from '../../data/academyRoadmap';
import { RoadmapProgressMap } from '../../services/academyRoadmapService';
import { ViBeMascot } from './ViBeMascot';

interface RoadmapTabProps {
  completedLessons: RoadmapProgressMap;
  expandedStageId: number | null;
  loading: boolean;
  syncError: string | null;
  accessNotice: string | null;
  onDismissAccessNotice: () => void;
  onToggleStage: (stageId: number) => void;
  onSelectLesson: (lessonId: string) => void;
}

function getStageIcon(stageId: RoadmapStage['id']) {
  switch (stageId) {
    case 1:
      return Wallet;
    case 2:
      return ShoppingBag;
    case 3:
      return ShieldCheck;
    case 4:
      return TrendingUp;
  }
}

function getViBeEncouragement(
  totalCompleted: number,
  completedLessons: RoadmapProgressMap
): string {
  const totalLessons = ROADMAP_DAYS.length;
  if (totalCompleted >= totalLessons) {
    return 'Chúc mừng Thủ khoa MoneyCare! Bạn đã hoàn thành trọn vẹn 90/90 bài học trên toàn Lộ trình. Hãy ôn tập bất kỳ bài nào bất cứ lúc nào nhé!';
  }

  // Find the highest unlocked chapter that is not yet completed
  for (const stage of ROADMAP_STAGES) {
    const unlocked = isStageUnlocked(stage.id, completedLessons);
    const stats = getStageProgress(stage.id, completedLessons);
    if (unlocked && !stats.isCompleted) {
      if (stage.id === 1 && stats.completedCount === 0) {
        return 'Bạn có thể học tự do bất kỳ bài nào trong Chương 1 theo tốc độ của riêng mình — không cần chờ qua ngày mới đâu!';
      }
      if (stats.completedCount === 0 && stage.id > 1) {
        return `Tuyệt vời! ${stage.label} "${stage.title}" đã mở khóa đầy đủ ${stats.totalDays} bài học. Chọn bất kỳ bài nào để chinh phục ngay nhé!`;
      }
      const remaining = stats.totalDays - stats.completedCount;
      if (stage.id < 4) {
        return `Phong độ quá đỉnh! Bạn đã xong ${stats.completedCount}/${stats.totalDays} bài ${stage.label}. Còn ${remaining} bài nữa để tự động mở khóa Chương ${stage.id + 1}!`;
      }
      return `Chặng cuối rồi (${stats.completedCount}/${stats.totalDays} bài Chương 4)! Chỉ còn ${remaining} bài nữa là tốt nghiệp trọn vẹn 90 bài học!`;
    }
  }

  return 'Bạn có thể chọn bất kỳ bài học nào trong các chương đã mở để học hoặc ôn tập theo tốc độ của riêng mình!';
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({
  completedLessons,
  expandedStageId,
  loading,
  syncError,
  accessNotice,
  onDismissAccessNotice,
  onToggleStage,
  onSelectLesson,
}) => {
  const totalLessons = ROADMAP_DAYS.length;
  const totalCompleted = ROADMAP_DAYS.filter((d) => Boolean(completedLessons[d.lessonId])).length;
  const overallPercent =
    totalLessons > 0 ? Math.min(100, Math.round((totalCompleted / totalLessons) * 100)) : 0;

  const encouragement = getViBeEncouragement(totalCompleted, completedLessons);

  return (
    <div className="space-y-4 academy-tab-enter">
      {/* 1. Self-Paced 90-Lesson Roadmap Header Banner (V3 Blue Horizon + Academy Accent) */}
      <section
        aria-label="Tổng quan Lộ trình 90 bài học"
        className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#123FC7] via-[#2457ED] to-[#6366F1] text-white p-4 shadow-[0_14px_28px_-14px_rgba(36,87,237,0.58)] space-y-3"
      >
        <div className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/12" />
        <div className="pointer-events-none absolute -bottom-10 right-16 w-24 h-24 rounded-full bg-white/10" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white px-2.5 py-0.5 rounded-full">
                4 chương • {totalLessons} bài học
              </span>
              <span className="text-[10px] font-bold font-tabular bg-white/15 text-white/95 px-2 py-0.5 rounded-full">
                {loading ? 'Đang tải...' : `${totalCompleted}/${totalLessons} bài`}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-extrabold leading-tight tracking-tight">
              Lộ trình 90 bài học – Học theo tốc độ của bạn
            </h2>

            <p className="text-xs text-white/88 leading-relaxed">
              Học tự do không giới hạn mỗi ngày. Hoàn thành chương trước để mở khóa chương tiếp theo.
            </p>
          </div>

          <div className="shrink-0 -mr-1 -mb-2">
            <ViBeMascot variant="banner" className="w-[82px] h-[76px]" />
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="relative z-10 space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-blue-50">
            <span>Tiến độ tổng thể</span>
            <span className="font-extrabold text-white font-tabular">
              {loading ? '...' : `${totalCompleted}/${totalLessons} bài (${overallPercent}%)`}
            </span>
          </div>
          <div
            className="w-full h-2 bg-white/25 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={loading ? 0 : overallPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Tiến độ tổng thể Lộ trình 90 bài học"
          >
            <div
              className="h-full bg-white rounded-full transition-[width] duration-500 ease-out"
              style={{ width: `${loading ? 0 : overallPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 2. Ví Bé Motivational Message */}
      <div className="fintech-card rounded-[20px] flex items-center gap-3 px-3.5 py-2.5">
        <ViBeMascot variant="compact" className="w-10 h-10 shrink-0" />
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#2457ED]">
            Ví Bé đồng hành
          </p>
          <p className="text-xs font-medium text-[#142348] leading-snug">{encouragement}</p>
        </div>
      </div>

      {/* 3. Unauthorized URL Guard Notice */}
      {accessNotice && (
        <div
          role="alert"
          className="bg-[#FFF0F2] border border-[#FDD5DA] text-[#991B1B] rounded-2xl p-3 text-xs flex items-start justify-between gap-2"
        >
          <div className="flex items-start gap-2">
            <Lock className="w-4 h-4 text-[#F04452] shrink-0 mt-0.5" />
            <span>{accessNotice}</span>
          </div>
          <button
            onClick={onDismissAccessNotice}
            type="button"
            className="text-[11px] font-bold text-[#991B1B] underline shrink-0 cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* 4. Honest Cloud Sync Error (Never unlocks chapters from fake data) */}
      {syncError && (
        <div
          role="alert"
          className="bg-[#FFF7E6] border border-[#FDE2A8] text-[#92400E] rounded-2xl p-3 text-xs flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
          <span>{syncError}</span>
        </div>
      )}

      {/* 5. Four Collapsible / Expandable Chapter Cards */}
      <section aria-label="Danh sách 4 chương học" className="space-y-3">
        {ROADMAP_STAGES.map((stage) => {
          const unlocked = isStageUnlocked(stage.id, completedLessons);
          const stats = getStageProgress(stage.id, completedLessons);
          const hasContent = hasStageAvailableContent(stage.id);
          const stageLessons = getDaysByStage(stage.id);
          const isExpanded = expandedStageId === stage.id;
          const Icon = getStageIcon(stage.id);

          const statusBadge = (() => {
            if (stats.isCompleted) {
              return {
                text: 'Hoàn thành',
                className: 'text-[#0BA877] bg-[#E6FAF2] border border-[#C3F0DD]',
                icon: <CheckCircle2 className="w-3 h-3" />,
              };
            }
            if (unlocked && hasContent) {
              return {
                text: 'Đang mở',
                className: 'text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF]',
                icon: <Sparkles className="w-3 h-3" />,
              };
            }
            if (unlocked && !hasContent) {
              return {
                text: 'Đang phát triển nội dung',
                className: 'text-[#B86E08] bg-[#FFF7E6] border border-[#FDE2A8]',
                icon: <Clock className="w-3 h-3" />,
              };
            }
            return {
              text: 'Chưa mở khóa',
              className: 'text-[#71809C] bg-[#EDF2FA]',
              icon: <Lock className="w-3 h-3" />,
            };
          })();

          return (
            <div
              key={stage.id}
              className={`rounded-[22px] border transition-all overflow-hidden ${
                unlocked
                  ? 'bg-white border-[#DCE7F9] shadow-[0_8px_22px_-14px_rgba(20,35,72,0.16)]'
                  : 'bg-[#F6F9FF] border-dashed border-[#C7D7F2]'
              }`}
            >
              {/* Chapter Card Header — Clickable to expand/collapse */}
              <button
                type="button"
                onClick={() => onToggleStage(stage.id)}
                aria-expanded={isExpanded}
                className="w-full p-4 text-left space-y-3 hover:bg-[#F8FBFF]/80 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      stats.isCompleted
                        ? 'bg-[#E6FAF2] text-[#0BA877] border border-[#C3F0DD]'
                        : unlocked
                        ? 'bg-[#EAF3FF] text-[#2457ED] border border-[#D4E6FF]'
                        : 'bg-[#EDF2FA] text-[#93A3BE]'
                    }`}
                  >
                    {stats.isCompleted ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            unlocked
                              ? 'text-[#2457ED] bg-[#EAF3FF]'
                              : 'text-[#71809C] bg-[#EDF2FA]'
                          }`}
                        >
                          {stage.label}
                        </span>
                        <span className="text-[11px] font-semibold text-[#71809C]">
                          Bài {stage.dayStart}–{stage.dayEnd} ({stats.totalDays} bài)
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${statusBadge.className}`}
                      >
                        {statusBadge.icon}
                        <span>{statusBadge.text}</span>
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h3
                        className={`text-sm font-extrabold leading-snug ${
                          unlocked ? 'text-[#142348]' : 'text-[#71809C]'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <span className="text-[#71809C] shrink-0 mt-0.5">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    <p className="text-xs text-[#71809C] leading-relaxed">{stage.description}</p>
                  </div>
                </div>

                {/* Chapter Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#71809C] font-medium truncate">
                      {unlocked
                        ? hasContent
                          ? 'Chọn bất kỳ bài nào để học ngay'
                          : 'Đã mở khóa • Đang phát triển nội dung'
                        : stage.unlockRequirementText}
                    </span>
                    <span
                      className={`font-bold font-tabular shrink-0 ${
                        stats.isCompleted
                          ? 'text-[#0BA877]'
                          : unlocked
                          ? 'text-[#2457ED]'
                          : 'text-[#93A3BE]'
                      }`}
                    >
                      {loading
                        ? '...'
                        : `${stats.completedCount}/${stats.totalDays} bài (${stats.progressPercent}%)`}
                    </span>
                  </div>

                  <div
                    className="w-full h-2 bg-[#EAF2FE] rounded-full overflow-hidden"
                    role="progressbar"
                    aria-valuenow={loading ? 0 : stats.progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Tiến độ ${stage.label}`}
                  >
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ease-out ${
                        stats.isCompleted
                          ? 'bg-[#0BA877]'
                          : unlocked
                          ? 'bg-gradient-to-r from-[#2457ED] to-[#378CFF]'
                          : 'bg-[#CBD8EE]'
                      }`}
                      style={{ width: `${loading ? 0 : stats.progressPercent}%` }}
                    />
                  </div>
                </div>
              </button>

              {/* Expanded Chapter Content */}
              {isExpanded && (
                <div className="border-t border-[#EAF1FC] bg-[#F7FAFF] px-3.5 py-3 space-y-2.5">
                  {unlocked && hasContent ? (
                    <>
                      <div className="flex items-center justify-between px-0.5">
                        <span className="text-[11px] font-bold text-[#52627E]">
                          Danh sách {stageLessons.length} bài học ({stage.label})
                        </span>
                        <span className="text-[10px] font-bold text-[#2457ED] bg-[#EAF3FF] px-2 py-0.5 rounded-full">
                          Học theo thứ tự bất kỳ
                        </span>
                      </div>

                      <div className="space-y-2">
                        {stageLessons.map((lesson) => {
                          const isDone = Boolean(completedLessons[lesson.lessonId]);
                          return (
                            <div
                              key={lesson.lessonId}
                              className={`rounded-2xl p-3 border transition-all space-y-2.5 ${
                                isDone
                                  ? 'bg-[#F5FDF9] border-[#B7EDD7]'
                                  : 'bg-white border-[#DCE7F9]'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <div
                                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-[11px] ${
                                    isDone
                                      ? 'bg-[#E6FAF2] text-[#0BA877]'
                                      : 'bg-[#EAF3FF] text-[#2457ED]'
                                  }`}
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-5 h-5" />
                                  ) : (
                                    `B${lesson.dayNumber}`
                                  )}
                                </div>

                                <div className="flex-1 min-w-0 space-y-1">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[10px] font-extrabold text-[#2457ED] bg-[#EAF3FF] px-2 py-0.5 rounded-full">
                                      Bài {lesson.dayNumber}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#71809C]">
                                      <Clock className="w-3 h-3" />
                                      {lesson.durationMinutes} phút
                                    </span>
                                    {isDone ? (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0BA877] bg-[#E6FAF2] px-2 py-0.5 rounded-full">
                                        <CheckCircle2 className="w-3 h-3" />
                                        Đã hoàn thành
                                      </span>
                                    ) : (
                                      <span className="text-[10px] font-semibold text-[#71809C] bg-[#F1F5FC] px-2 py-0.5 rounded-full">
                                        Chưa học
                                      </span>
                                    )}
                                  </div>

                                  <h4 className="text-xs sm:text-[13px] font-bold text-[#142348] leading-snug">
                                    {lesson.title}
                                  </h4>
                                  <p className="text-[11px] text-[#71809C] leading-relaxed">
                                    {lesson.shortDescription}
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={() => onSelectLesson(lesson.lessonId)}
                                type="button"
                                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer ${
                                  isDone
                                    ? 'bg-[#EAF3FF] text-[#2457ED] hover:bg-[#D4E6FF]'
                                    : 'bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white shadow-xs hover:brightness-105'
                                }`}
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>{isDone ? 'Ôn tập' : 'Học ngay'}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : unlocked && !hasContent ? (
                    <div className="rounded-2xl bg-[#FFF7E6] border border-[#FDE2A8] p-3.5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#92400E]">
                        <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
                        <span>
                          {stage.label} đã mở khóa — Đang phát triển nội dung
                        </span>
                      </div>
                      <p className="text-xs text-[#78350F] leading-relaxed">
                        Chúc mừng bạn đã đạt đủ tiến độ mở khóa {stage.label} (Bài {stage.dayStart}–
                        {stage.dayEnd})! Nội dung bài học chi tiết của chương này đang được phát triển và sẽ sớm ra mắt.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-white border border-[#DCE7F9] p-3.5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#52627E]">
                        <Lock className="w-4 h-4 text-[#71809C] shrink-0" />
                        <span>{stage.label} chưa mở khóa</span>
                      </div>
                      <p className="text-xs text-[#71809C] leading-relaxed">
                        {stage.unlockRequirementText}. Không cần chờ qua ngày mới — chương sẽ tự động mở khóa ngay khi bạn hoàn thành đủ tiến độ chương trước.
                      </p>
                      {hasContent ? (
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0BA877] bg-[#E6FAF2] border border-[#C3F0DD] px-2.5 py-1 rounded-full">
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span>Nội dung đã sẵn sàng ({stats.totalDays} bài học)</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B86E08] bg-[#FFF7E6] border border-[#FDE2A8] px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>Trạng thái nội dung: Đang phát triển nội dung</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
};
