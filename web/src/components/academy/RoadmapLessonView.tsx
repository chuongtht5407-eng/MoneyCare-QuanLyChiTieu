import React, { useState } from 'react';
import {
  ChevronLeft,
  Clock,
  BookOpen,
  CheckCircle2,
  XCircle,
  Lightbulb,
  AlertCircle,
  RotateCcw,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  RoadmapDay,
  getStageById,
} from '../../data/academyRoadmap';
import {
  CompleteRoadmapLessonResult,
  RoadmapLessonCompletion,
} from '../../services/academyRoadmapService';
import { ViBeMascot } from './ViBeMascot';

interface RoadmapLessonViewProps {
  lesson: RoadmapDay;
  existingCompletion: RoadmapLessonCompletion | null;
  nextLesson: RoadmapDay | null;
  chapterCompletedCount: number;
  chapterTotalCount: number;
  onCompleteLesson: (lessonId: string) => Promise<CompleteRoadmapLessonResult>;
  onSelectLesson: (lessonId: string) => void;
  onBackToRoadmap: () => void;
}

export const RoadmapLessonView: React.FC<RoadmapLessonViewProps> = ({
  lesson,
  existingCompletion,
  nextLesson,
  chapterCompletedCount,
  chapterTotalCount,
  onCompleteLesson,
  onSelectLesson,
  onBackToRoadmap,
}) => {
  const stage = getStageById(lesson.stageId);
  const content = lesson.content;

  // Interactive exercise states
  const [selectedQuizOption, setSelectedQuizOption] = useState<'A' | 'B' | 'C' | null>(null);
  const [selectedCalcValue, setSelectedCalcValue] = useState<number | null>(null);
  const [classificationAnswers, setClassificationAnswers] = useState<
    Record<string, 'need' | 'want'>
  >({});
  const [isExerciseChecked, setIsExerciseChecked] = useState<boolean>(false);

  // Completion persistence states
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveResult, setSaveResult] = useState<CompleteRoadmapLessonResult | null>(null);

  if (!content) {
    return (
      <div className="bg-white rounded-[20px] p-5 border border-[#E8EAF0] text-center space-y-3">
        <p className="text-sm font-bold text-[#171923]">
          Bài học này đang phát triển nội dung.
        </p>
        <button
          onClick={onBackToRoadmap}
          type="button"
          className="px-4 py-2.5 rounded-xl bg-[#2F5BEA] text-white text-xs font-bold"
        >
          Quay về Lộ trình
        </button>
      </div>
    );
  }

  const isCompleted = Boolean(existingCompletion?.completed);
  const isChapterFinished = chapterTotalCount > 0 && chapterCompletedCount >= chapterTotalCount;
  const interaction = content.interaction;

  const canCheckExercise = (() => {
    if (interaction.type === 'quiz') return selectedQuizOption !== null;
    if (interaction.type === 'calculation') return selectedCalcValue !== null;
    return interaction.items.every((item) => Boolean(classificationAnswers[item.id]));
  })();

  const isExerciseCorrect = (() => {
    if (!isExerciseChecked) return false;
    if (interaction.type === 'quiz') return selectedQuizOption === interaction.correctOptionId;
    if (interaction.type === 'calculation') return selectedCalcValue === interaction.correctValue;
    return interaction.items.every(
      (item) => classificationAnswers[item.id] === item.correctCategory
    );
  })();

  const handleResetExercise = () => {
    setSelectedQuizOption(null);
    setSelectedCalcValue(null);
    setClassificationAnswers({});
    setIsExerciseChecked(false);
  };

  const handleSaveCompletion = async () => {
    if (isSaving || isCompleted) return;
    setIsSaving(true);
    setSaveResult(null);
    try {
      const result = await onCompleteLesson(lesson.lessonId);
      setSaveResult(result);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4 academy-tab-enter">
      {/* Sub-navigation bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBackToRoadmap}
          type="button"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2457ED] hover:text-[#123FC7] bg-white border border-[#DCE7F9] px-3 py-2 rounded-xl active:scale-95 transition-all cursor-pointer shadow-2xs"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.25]" />
          <span>Quay về Lộ trình</span>
        </button>

        {stage && (
          <span className="text-[11px] font-bold font-tabular text-[#71809C] bg-white border border-[#DCE7F9] px-2.5 py-1.5 rounded-xl">
            {stage.label} • {chapterCompletedCount}/{chapterTotalCount} bài
          </span>
        )}
      </div>

      {/* Lesson Hero Card */}
      <section className="fintech-card rounded-[22px] overflow-hidden">
        <div className="bg-gradient-to-br from-[#EAF3FF] via-[#DFEBFD] to-[#F4F8FF] p-4 flex items-center justify-between gap-3 border-b border-[#DCE7F9]">
          <div className="space-y-1.5 min-w-0 flex-1">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#2457ED] bg-white px-2.5 py-0.5 rounded-full border border-[#D4E6FF]">
              {stage?.label} • Bài {lesson.dayNumber}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-[#142348] leading-snug">
              Bài {lesson.dayNumber}: {lesson.title}
            </h2>
          </div>

          <ViBeMascot variant="hero" className="w-20 h-18 shrink-0" />
        </div>

        {/* Meta Pills */}
        <div className="p-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2457ED] bg-[#EAF3FF] px-2.5 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5" />
              {lesson.durationMinutes} phút
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#52627E] bg-[#F4F8FF] px-2.5 py-1 rounded-full">
              <BookOpen className="w-3.5 h-3.5" />
              Bài học Lộ trình
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0BA877] bg-[#E6FAF2] px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đã hoàn thành
              </span>
            )}
          </div>

          {/* Learning Objectives */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#71809C]">
              Bạn sẽ học được
            </h3>
            <ul className="space-y-2">
              {content.objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-[#142348] leading-snug"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0BA877] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Short, Easy-to-Read Lesson Content + Real Vietnam Example */}
      <section className="fintech-card rounded-[22px] p-4 space-y-3.5">
        <h3 className="text-sm font-extrabold text-[#142348]">Nội dung bài học</h3>

        <div className="space-y-2.5 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
          {content.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Highlighted Example Box */}
        <div className="bg-[#F4F8FF] border border-[#D4E6FF] rounded-2xl p-3.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#2457ED]">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>{content.exampleTitle}</span>
          </div>
          <p className="text-xs text-[#334155] leading-relaxed">{content.exampleBody}</p>
        </div>

        {/* Ví Bé Speech Bubble */}
        <div className="flex items-center gap-2.5 bg-[#F8FBFF] border border-[#DCE7F9] rounded-2xl px-3 py-2.5">
          <ViBeMascot variant="compact" className="w-10 h-10 shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-[#2457ED]">Ví Bé nhắn nhủ</p>
            <p className="text-xs font-semibold text-[#142348] leading-snug">
              “{content.vibeQuote}”
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Practice Section */}
      <section className="fintech-card rounded-[22px] p-4 border-[#C7DCFF] space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#2457ED]">
            {isCompleted ? 'Bài tập ôn tập' : 'Bài tập củng cố'}
          </h3>
          {isExerciseChecked && (
            <button
              onClick={handleResetExercise}
              type="button"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#71809C] hover:text-[#2457ED] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          )}
        </div>

        <p className="text-xs sm:text-[13px] font-bold text-[#142348] leading-relaxed">
          {interaction.prompt}
        </p>

        {/* INTERACTION TYPE 1: QUIZ */}
        {interaction.type === 'quiz' && (
          <div className="space-y-2.5">
            {interaction.options.map((opt) => {
              const isSelected = selectedQuizOption === opt.id;
              const isRight = opt.id === interaction.correctOptionId;

              let style =
                'bg-white border-[#DCE7F9] hover:border-[#79BDFF] hover:bg-[#F4F9FF] text-[#142348]';
              let badge = 'border-[#C8D9F2] text-[#71809C] bg-white';
              let icon = null;

              if (isExerciseChecked) {
                if (isRight) {
                  style = 'border-[#0BA877] bg-[#E6FAF2] text-[#065F46] font-bold';
                  badge = 'bg-[#0BA877] text-white border-[#0BA877]';
                  icon = <CheckCircle2 className="w-4 h-4 text-[#0BA877] shrink-0" />;
                } else if (isSelected && !isRight) {
                  style = 'border-[#F04452] bg-[#FFF0F2] text-[#991B1B] font-bold';
                  badge = 'bg-[#F04452] text-white border-[#F04452]';
                  icon = <XCircle className="w-4 h-4 text-[#F04452] shrink-0" />;
                } else {
                  style = 'border-[#EAF1FC] bg-[#F8FAFF] text-[#93A3BE] opacity-75';
                }
              } else if (isSelected) {
                style = 'border-[#2457ED] bg-[#EAF3FF] text-[#123FC7] font-bold';
                badge = 'bg-[#2457ED] text-white border-[#2457ED]';
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => !isExerciseChecked && setSelectedQuizOption(opt.id)}
                  disabled={isExerciseChecked}
                  type="button"
                  className={`w-full p-3 rounded-2xl border text-left text-xs sm:text-[13px] font-semibold transition-all flex items-center justify-between gap-2.5 cursor-pointer ${style}`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full border text-xs flex items-center justify-center font-extrabold shrink-0 mt-0.5 ${badge}`}
                    >
                      {opt.id}
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </div>
                  {icon}
                </button>
              );
            })}
          </div>
        )}

        {/* INTERACTION TYPE 2: CALCULATION */}
        {interaction.type === 'calculation' && (
          <div className="space-y-3">
            <div className="bg-[#EAF3FF] border border-[#D4E6FF] rounded-xl px-3 py-2 text-xs font-bold text-[#2457ED]">
              {interaction.formulaHint}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {interaction.options.map((opt) => {
                const isSelected = selectedCalcValue === opt.value;
                const isRight = opt.value === interaction.correctValue;

                let style =
                  'bg-white border-[#DCE7F9] hover:border-[#79BDFF] text-[#142348]';

                if (isExerciseChecked) {
                  if (isRight) {
                    style = 'border-[#0BA877] bg-[#E6FAF2] text-[#065F46] ring-1 ring-[#0BA877]/30';
                  } else if (isSelected && !isRight) {
                    style = 'border-[#F04452] bg-[#FFF0F2] text-[#991B1B] ring-1 ring-[#F04452]/30';
                  } else {
                    style = 'border-[#EAF1FC] bg-[#F8FAFF] text-[#93A3BE] opacity-75';
                  }
                } else if (isSelected) {
                  style = 'border-[#2457ED] bg-[#EAF3FF] text-[#2457ED] ring-1 ring-[#2457ED]/30';
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => !isExerciseChecked && setSelectedCalcValue(opt.value)}
                    disabled={isExerciseChecked}
                    type="button"
                    className={`py-3.5 px-3 rounded-2xl border text-sm font-extrabold font-tabular transition-all active:scale-[0.98] cursor-pointer ${style}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* INTERACTION TYPE 3: CLASSIFICATION */}
        {interaction.type === 'classification' && (
          <div className="space-y-2.5">
            {interaction.items.map((item) => {
              const userChoice = classificationAnswers[item.id];
              const isItemCorrect = userChoice === item.correctCategory;
              const labelA = interaction.categoryALabel ?? 'Cần (Thiết yếu)';
              const labelB = interaction.categoryBLabel ?? 'Muốn (Mong muốn)';

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl p-3 border space-y-2 transition-colors ${
                    isExerciseChecked
                      ? isItemCorrect
                        ? 'bg-[#E6FAF2] border-[#B7EDD7]'
                        : 'bg-[#FFF0F2] border-[#FDD5DA]'
                      : 'bg-[#F8FBFF] border-[#DCE7F9]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-bold text-[#142348]">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#71809C]">{item.detail}</p>
                    </div>
                    {isExerciseChecked &&
                      (isItemCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[#0BA877] shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#F04452] shrink-0 mt-0.5" />
                      ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(['need', 'want'] as const).map((cat) => {
                      const active = userChoice === cat;
                      const label = cat === 'need' ? labelA : labelB;
                      return (
                        <button
                          key={cat}
                          type="button"
                          disabled={isExerciseChecked}
                          onClick={() =>
                            setClassificationAnswers((prev) => ({
                              ...prev,
                              [item.id]: cat,
                            }))
                          }
                          className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#2457ED] text-white border-[#2457ED] shadow-2xs'
                              : 'bg-white text-[#52627E] border-[#CBD8EE] hover:border-[#79BDFF]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  {isExerciseChecked && (
                    <p className="text-[11px] text-[#334155] leading-relaxed pt-1 border-t border-black/10">
                      {item.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Check Exercise Button / Explanation Box */}
        {!isExerciseChecked ? (
          <button
            onClick={() => setIsExerciseChecked(true)}
            disabled={!canCheckExercise}
            type="button"
            className="w-full py-3 px-4 rounded-[14px] bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 disabled:opacity-45 text-white text-xs sm:text-sm font-bold transition-all active:scale-[0.98] shadow-[0_8px_18px_-8px_rgba(36,87,237,0.5)] cursor-pointer"
          >
            Kiểm tra đáp án
          </button>
        ) : (
          <div
            className={`p-3.5 rounded-2xl border space-y-1.5 text-xs leading-relaxed academy-fade-in ${
              isExerciseCorrect
                ? 'bg-[#E6FAF2] border-[#B7EDD7]'
                : 'bg-[#FFF7E6] border-[#FDE2A8]'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm">
              {isExerciseCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#0BA877] shrink-0" />
                  <span className="text-[#0B7A56]">Chính xác! Bạn nắm bài rất tốt.</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                  <span className="text-[#92400E]">Xem lại lời giải thích nhé!</span>
                </>
              )}
            </div>
            <p className="text-[#142348]">
              {interaction.type === 'classification'
                ? interaction.summaryExplanation
                : interaction.explanation}
            </p>
          </div>
        )}
      </section>

      {/* Lesson Completion Section */}
      <section className="fintech-card rounded-[22px] p-4 space-y-3">
        {saveResult && !saveResult.success && (
          <div
            role="alert"
            className="bg-[#FFF0F2] border border-[#FDD5DA] text-[#991B1B] rounded-2xl p-3 text-xs flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-[#F04452] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Chưa thể ghi nhận hoàn thành bài học</p>
              <p>{saveResult.errorMessage}</p>
            </div>
          </div>
        )}

        {saveResult && saveResult.success && (
          <div
            role="status"
            className="bg-[#E6FAF2] border border-[#B7EDD7] text-[#065F46] rounded-2xl p-3 text-xs flex items-start gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-[#0BA877] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-bold">
                {saveResult.alreadyCompleted
                  ? 'Bài học này đã được ghi nhận hoàn thành trước đó.'
                  : saveResult.savedToCloud
                  ? 'Đã lưu hoàn thành bài học lên Cloud Firestore!'
                  : 'Đã lưu hoàn thành bài học cục bộ trên thiết bị.'}
              </p>
              <p className="text-[11px] text-[#047857]">
                Tiến độ Lộ trình được cập nhật ngay và không làm thay đổi XP hay Streak hiện có.
              </p>
            </div>
          </div>
        )}

        {isChapterFinished && stage && stage.id < 4 && (
          <div
            role="status"
            className="bg-[#EAF3FF] border border-[#C6DFFF] text-[#123FC7] rounded-2xl p-3 text-xs flex items-start gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#2457ED] shrink-0 mt-0.5" />
            <span>
              Chúc mừng! Bạn đã hoàn thành {chapterTotalCount}/{chapterTotalCount} bài {stage.label} và tự động mở khóa Chương {stage.id + 1}!
            </span>
          </div>
        )}

        {isChapterFinished && stage && stage.id === 4 && (
          <div
            role="status"
            className="bg-[#E6FAF2] border border-[#B7EDD7] text-[#065F46] rounded-2xl p-3 text-xs flex items-start gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#0BA877] shrink-0 mt-0.5" />
            <span>
              Xuất sắc! Bạn đã hoàn thành trọn vẹn 90/90 bài học của MoneyCare Academy — chính thức tốt nghiệp Lộ trình Tài chính Cá nhân!
            </span>
          </div>
        )}

        {isCompleted ? (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0BA877] bg-[#E6FAF2] border border-[#B7EDD7] rounded-xl px-3 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Bạn đã hoàn thành Bài {lesson.dayNumber} trong Lộ trình 90 bài học.</span>
            </div>

            {nextLesson && (
              <button
                onClick={() => onSelectLesson(nextLesson.lessonId)}
                type="button"
                className="w-full py-3 px-4 rounded-[14px] bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 text-white text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-[0_8px_18px_-8px_rgba(36,87,237,0.5)] cursor-pointer"
              >
                <span>Học tiếp Bài {nextLesson.dayNumber}: {nextLesson.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}

            <button
              onClick={onBackToRoadmap}
              type="button"
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                nextLesson
                  ? 'border border-[#DCE7F9] bg-white hover:bg-[#F4F8FF] text-[#52627E]'
                  : 'bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 text-white py-3 text-sm rounded-[14px]'
              }`}
            >
              <span>Quay về Lộ trình</span>
              {!nextLesson && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {!isExerciseChecked && (
              <p className="text-[11px] text-[#71809C] text-center">
                Hãy hoàn thành bài tập củng cố ở trên để mở nút Hoàn thành bài học.
              </p>
            )}

            <button
              onClick={handleSaveCompletion}
              disabled={!isExerciseChecked || isSaving}
              type="button"
              className="w-full py-3.5 px-4 rounded-[14px] bg-[#0BA877] hover:bg-[#099468] disabled:opacity-45 text-white text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isSaving
                  ? 'Đang lưu tiến độ...'
                  : saveResult && !saveResult.success
                  ? 'Thử lưu hoàn thành lại'
                  : 'Hoàn thành bài học'}
              </span>
            </button>

            <button
              onClick={onBackToRoadmap}
              type="button"
              className="w-full py-2.5 px-4 rounded-xl border border-[#DCE7F9] bg-white hover:bg-[#F4F8FF] text-[#52627E] text-xs font-bold transition-colors cursor-pointer"
            >
              Quay về Lộ trình
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
