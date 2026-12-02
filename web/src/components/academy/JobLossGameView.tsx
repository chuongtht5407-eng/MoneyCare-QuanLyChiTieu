import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Heart,
  Info,
  Receipt,
  RotateCcw,
  Sparkles,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  JOB_LOSS_CONFIG,
  JOB_LOSS_STAGES,
  JobLossGameState,
  JobLossOptionId,
  calculateJobLossRank,
  evaluateJobLossOutcome,
  formatJobLossVnd,
  getJobLossStage,
  getJobLossStageRecord,
  getPendingJobLossRandomEvent,
} from '../../data/jobLossGame';
import { playGameSound } from '../../utils/gameSound';
import { GameHudBar, HudStatItem } from './gamekit/GameHudBar';
import { GameResultScreen, SparklinePoint } from './gamekit/GameResultScreen';
import { SwipeChoiceOption, SwipeDecisionCard } from './gamekit/SwipeDecisionCard';
import { ViBeGameMascot, ViBeGameMood } from './gamekit/ViBeGameMascot';
import { ViBeMascot } from './ViBeMascot';

interface JobLossGameViewProps {
  gameState: JobLossGameState;
  isNewRecord?: boolean;
  onStartGame: () => void;
  onResolveRandomEvent?: (stageNumber: number) => void;
  onConfirmChoice: (stageNumber: number, optionId: JobLossOptionId) => void;
  onAdvanceStage: () => void;
  onRestartGame: () => void;
  onBackToHardCases: () => void;
}

function EmergencyBriefcaseHeroSvg() {
  return (
    <svg
      viewBox="0 0 132 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-24 shrink-0"
      role="img"
      aria-label="Quỹ dự phòng khi mất việc bất ngờ"
    >
      <circle cx="66" cy="56" r="44" fill="#EDE9FE" />
      <path
        d="M50 38V31C50 27.5 53 25 56.5 25H75.5C79 25 82 27.5 82 31V38"
        stroke="#2457ED"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="24" y="38" width="84" height="50" rx="12" fill="#FFFFFF" stroke="#2457ED" strokeWidth="3" />
      <path d="M24 56C44 63 88 63 108 56" stroke="#2457ED" strokeWidth="2.6" />
      <rect x="57" y="51" width="18" height="16" rx="5" fill="#6D28D9" />
      <path d="M63 59L65.5 61.5L70 56.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="78" y="20" width="38" height="18" rx="9" fill="#2457ED" />
      <text x="97" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">
        30 NGÀY
      </text>
    </svg>
  );
}

function getShortLabel(label: string): string {
  const words = label.split(/\s+/);
  if (words.length <= 4) return label;
  return `${words.slice(0, 4).join(' ')}…`;
}

export const JobLossGameView: React.FC<JobLossGameViewProps> = ({
  gameState,
  isNewRecord = false,
  onStartGame,
  onResolveRandomEvent,
  onConfirmChoice,
  onAdvanceStage,
  onRestartGame,
  onBackToHardCases,
}) => {
  const [previewOptionId, setPreviewOptionId] = useState<JobLossOptionId | null>(null);
  const [confirmRestartOpen, setConfirmRestartOpen] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const lastSubmittedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    setPreviewOptionId(null);
    setConfirmRestartOpen(false);
    lastSubmittedKeyRef.current = null;
    if (topAnchorRef.current && typeof topAnchorRef.current.scrollIntoView === 'function') {
      topAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [gameState.currentStage, gameState.status, gameState.runId]);

  const handlePreviewChange = useCallback((id: JobLossOptionId | null) => {
    setPreviewOptionId(id);
  }, []);

  const stage = getJobLossStage(gameState.currentStage) ?? JOB_LOSS_STAGES[0];
  const confirmedRecord = getJobLossStageRecord(gameState, gameState.currentStage);
  const pendingEvent = onResolveRandomEvent
    ? getPendingJobLossRandomEvent(gameState, gameState.currentStage)
    : null;

  const previewOption = useMemo(() => {
    if (!previewOptionId) return null;
    return stage.options.find((o) => o.id === previewOptionId) ?? null;
  }, [stage, previewOptionId]);

  // =========================================================================
  // SCREEN A: INTRO
  // =========================================================================
  if (gameState.status === 'intro') {
    return (
      <div ref={topAnchorRef} className="space-y-4 academy-tab-enter scroll-mt-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToHardCases}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2457ED] hover:text-[#1B46D4] bg-white border border-[#DCE7F9] px-3 py-2 rounded-xl shadow-2xs active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            <span>Quay về Hồ sơ khó</span>
          </button>

          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6D28D9] bg-[#EDE9FE] border border-[#DDD6FE] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
            Vuốt thẻ sinh tồn
          </span>
        </div>

        <section className="bg-white rounded-[24px] p-4 sm:p-5 fintech-card text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <EmergencyBriefcaseHeroSvg />
            <ViBeMascot variant="hero" className="w-24 h-22 shrink-0" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#142348] tracking-tight">
              Mất việc bất ngờ – 30 ngày giữ vững tài chính
            </h2>
            <p className="text-xs sm:text-[13px] text-[#71809C] leading-relaxed">
              Vuốt thẻ quyết định vượt qua <strong>6 chặng (30 ngày)</strong> với quỹ dự phòng <strong>6.000.000 đ</strong>: trả hóa đơn đúng hạn, giữ sức khỏe, đẩy tiến độ tìm việc và tránh bẫy vay nóng!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-[#EDE9FE]/70 border border-[#DDD6FE] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Wallet className="w-4 h-4 text-[#6D28D9] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#6D28D9] tabular-nums whitespace-nowrap">
                6.000.000 đ
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Quỹ dự phòng</p>
            </div>

            <div className="bg-[#F4F7FF] border border-[#DCE6FF] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Calendar className="w-4 h-4 text-[#2457ED] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#142348] tabular-nums whitespace-nowrap">
                6 chặng
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">30 ngày</p>
            </div>

            <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Heart className="w-4 h-4 text-[#0BA877] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#0BA877] tabular-nums whitespace-nowrap">
                100/100
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Thiết yếu</p>
            </div>
          </div>

          <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-2xl p-3.5 text-left space-y-1.5 text-xs text-[#475569]">
            <p className="font-extrabold text-[#142348]">Bí kíp săn Hạng S:</p>
            <ul className="space-y-1 list-disc pl-4">
              <li>Vuốt trái/phải hoặc chạm phương án — để ý chấm nhấp nháy trên thanh chỉ số!</li>
              <li>Đẩy <strong>Tiến độ tìm việc ≥ 45%</strong> trước Chặng 5 để mở khóa thù lao thử việc +2.400.000 đ.</li>
              <li>Tuyệt đối không vay nóng app lãi cao và không bỏ bê sức khỏe / hóa đơn nhà trọ.</li>
              <li>Lưu cục bộ trên thiết bị, chơi 100% mượt mà khi ngoại tuyến.</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => {
              playGameSound('swipe');
              onStartGame();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-[1.03] text-white text-sm font-extrabold transition-all active:scale-[0.98] shadow-[0_8px_20px_-6px_rgba(36,87,237,0.45)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>Bắt đầu 30 ngày thử thách</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      </div>
    );
  }

  // =========================================================================
  // SCREEN C: RESULT SCREEN
  // =========================================================================
  if (gameState.status === 'completed') {
    const outcome = evaluateJobLossOutcome(gameState);
    const rankSummary = calculateJobLossRank(gameState);

    const sparklinePoints: SparklinePoint[] = [
      { label: 'Đầu tháng', value: JOB_LOSS_CONFIG.initialCash },
      ...gameState.history.map((h) => ({
        label: `C${h.stageNumber}`,
        value: h.cashAfter,
      })),
    ];

    const historySection = (
      <section className="bg-white rounded-[22px] p-4 fintech-card space-y-2.5">
        <button
          type="button"
          onClick={() => setShowHistory((prev) => !prev)}
          className="w-full flex items-center justify-between text-xs font-extrabold text-[#142348] cursor-pointer"
        >
          <span>Nhật ký 6 chặng (30 ngày)</span>
          {showHistory ? (
            <ChevronUp className="w-4 h-4 text-[#71809C]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#71809C]" />
          )}
        </button>

        {showHistory && (
          <div className="space-y-1.5 pt-1">
            {gameState.history.map((item) => (
              <div
                key={item.stageNumber}
                className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-xl p-2.5 text-xs flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#142348]">
                    {item.dayRangeLabel} • Phương án {item.optionId}
                  </p>
                  <p className="text-[11px] text-[#71809C] truncate">{item.optionLabel}</p>
                </div>
                <div className="text-right shrink-0 font-tabular whitespace-nowrap">
                  {item.incomeReceived > 0 && (
                    <p className="font-bold text-[#0BA877]">
                      +{formatJobLossVnd(item.incomeReceived)}
                    </p>
                  )}
                  <p className="font-bold text-[#F04452]">
                    -{formatJobLossVnd(item.essentialCost + item.nonEssentialCost)}
                  </p>
                  <p className="text-[10px] font-semibold text-[#71809C]">
                    Quỹ: {formatJobLossVnd(item.cashAfter)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    );

    return (
      <div ref={topAnchorRef} className="space-y-4 scroll-mt-4">
        <GameResultScreen
          rank={rankSummary.rank}
          rankTitle={rankSummary.rankTitle}
          summary={outcome.summary}
          vibeQuote={outcome.vibeClosing}
          isNewRecord={isNewRecord}
          metrics={[
            {
              label: 'Quỹ dự phòng còn',
              value: formatJobLossVnd(gameState.cash),
              tone: gameState.cash >= 1_500_000 ? 'blue' : 'amber',
            },
            {
              label: 'Thu nhập tạm thời',
              value: `+${formatJobLossVnd(gameState.totalTempIncome)}`,
              tone: 'green',
            },
            {
              label: 'Tiến độ tìm việc',
              value: `${gameState.jobSearchProgress}%`,
              tone: gameState.jobSearchProgress >= 60 ? 'blue' : 'amber',
            },
            {
              label: 'Nợ & Hóa đơn tồn',
              value: formatJobLossVnd(gameState.debt + gameState.unpaidBills),
              tone: gameState.debt + gameState.unpaidBills > 0 ? 'red' : 'green',
            },
          ]}
          sparklineTitle="Biến động quỹ dự phòng qua 30 ngày"
          sparklinePoints={sparklinePoints}
          formatSparklineValue={formatJobLossVnd}
          lessons={rankSummary.lessons}
          historySection={historySection}
          onReplay={onRestartGame}
          onBackToHub={onBackToHardCases}
        />

        <div className="bg-white border border-[#DCE7F9] rounded-2xl p-3 text-[11px] text-[#71809C] flex items-start gap-2">
          <Info className="w-4 h-4 text-[#2457ED] shrink-0 mt-0.5" />
          <span>
            Tiến độ & kỷ lục lưu trên thiết bị này. Tiền giả lập không làm thay đổi số dư thật hay XP.
          </span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN B: INTERACTIVE SWIPE GAMEPLAY (6 STAGES)
  // =========================================================================
  const totalObligations = gameState.debt + gameState.unpaidBills;
  const previewOutflow = previewOption
    ? previewOption.essentialCost + previewOption.nonEssentialCost
    : 0;
  const previewInflow = previewOption
    ? previewOption.guaranteedIncome +
      (previewOption.conditionalIncome &&
      gameState.jobSearchProgress >= previewOption.conditionalIncome.minJobProgress
        ? previewOption.conditionalIncome.amount
        : 0)
    : 0;
  const previewWillAddDebtOrBill =
    previewOption !== null &&
    (previewOption.borrowedDebt > 0 ||
      previewOption.unpaidBillsDelta > 0 ||
      gameState.cash + previewInflow < previewOutflow);

  const hudStats: HudStatItem[] = [
    {
      id: 'cash',
      label: 'Quỹ dự phòng',
      value: gameState.cash,
      formatValue: formatJobLossVnd,
      progressPercent: Math.min(100, Math.round((gameState.cash / JOB_LOSS_CONFIG.initialCash) * 100)),
      tone: gameState.cash >= 1_500_000 ? 'blue' : 'amber',
      danger: gameState.cash <= 800_000,
      previewAffected: previewOption !== null && (previewOutflow > 0 || previewInflow > 0),
      previewDirection: previewInflow > previewOutflow ? 'positive' : 'negative',
    },
    {
      id: 'job',
      label: 'Tìm việc',
      value: gameState.jobSearchProgress,
      formatValue: (v) => `${v}%`,
      formatDelta: (d) => `${d > 0 ? '+' : ''}${d}%`,
      progressPercent: gameState.jobSearchProgress,
      tone: 'purple',
      previewAffected: previewOption !== null && previewOption.jobProgressDelta !== 0,
      previewDirection: previewOption && previewOption.jobProgressDelta >= 0 ? 'positive' : 'negative',
    },
    {
      id: 'essentials',
      label: 'Thiết yếu',
      value: gameState.essentialsScore,
      formatValue: (v) => `${v}/100`,
      formatDelta: (d) => `${d > 0 ? '+' : ''}${d}`,
      progressPercent: gameState.essentialsScore,
      tone: gameState.essentialsScore >= 75 ? 'green' : 'amber',
      danger: gameState.essentialsScore < 65,
      previewAffected: previewOption !== null && previewOption.essentialsDelta !== 0,
      previewDirection: previewOption && previewOption.essentialsDelta >= 0 ? 'positive' : 'negative',
    },
    {
      id: 'obligations',
      label: 'Nợ / HĐ',
      value: totalObligations,
      formatValue: formatJobLossVnd,
      tone: totalObligations > 0 ? 'red' : 'green',
      danger: totalObligations > 0,
      invertDeltaColor: true,
      previewAffected:
        previewWillAddDebtOrBill ||
        Boolean(previewOption?.payDownUnpaidBills && gameState.unpaidBills > 0),
      previewDirection: previewWillAddDebtOrBill ? 'negative' : 'positive',
    },
  ];

  let mascotMood: ViBeGameMood = 'confident';
  if (confirmedRecord) {
    if (confirmedRecord.debtAdded > 0 || gameState.usedRiskyDebt) {
      mascotMood = gameState.usedRiskyDebt ? 'bankrupt' : 'sweating';
    } else if (confirmedRecord.incomeReceived >= 1_200_000) {
      mascotMood = 'celebrating';
    } else {
      mascotMood = 'confident';
    }
  } else if (pendingEvent) {
    mascotMood = pendingEvent.cashDelta < 0 ? 'sweating' : 'celebrating';
  } else if (previewOption) {
    mascotMood =
      previewOption.isRiskyDebt || previewOption.missedEssential || previewWillAddDebtOrBill
        ? 'sweating'
        : 'thinking';
  } else if (gameState.cash <= 1_000_000 || totalObligations > 0) {
    mascotMood = 'sweating';
  }

  const swipeOptions: SwipeChoiceOption<JobLossOptionId>[] = stage.options.map((opt) => ({
    id: opt.id,
    shortLabel: getShortLabel(opt.label),
    label: opt.label,
    description: opt.description,
    impactHint: opt.impactHint,
    tone:
      opt.isRiskyDebt || opt.missedEssential
        ? 'danger'
        : opt.guaranteedIncome > 0 && !opt.isRiskyDebt
        ? 'success'
        : opt.nonEssentialCost > 0 || opt.unpaidBillsDelta > 0
        ? 'warning'
        : 'primary',
  }));

  const handleSelectOption = (optionId: JobLossOptionId) => {
    const submitKey = `${gameState.runId}:${gameState.currentStage}`;
    if (lastSubmittedKeyRef.current === submitKey) return;
    lastSubmittedKeyRef.current = submitKey;

    const chosen = stage.options.find((o) => o.id === optionId);
    if (chosen) {
      if (chosen.isRiskyDebt || chosen.missedEssential || chosen.unpaidBillsDelta > 0) {
        playGameSound('warning');
      } else if (
        chosen.guaranteedIncome > 0 ||
        (chosen.conditionalIncome &&
          gameState.jobSearchProgress >= chosen.conditionalIncome.minJobProgress)
      ) {
        playGameSound('coin');
      } else {
        playGameSound('spend');
      }
    }
    onConfirmChoice(gameState.currentStage, optionId);
  };

  return (
    <div ref={topAnchorRef} className="space-y-3 academy-tab-enter scroll-mt-4">
      <GameHudBar
        title="Mất việc bất ngờ – 30 ngày"
        progressLabel={`Chặng ${gameState.currentStage}/6 • ${stage.dayRangeLabel}`}
        stats={hudStats}
        onBack={onBackToHardCases}
      />

      {/* 6-Stage Progress + Safe Restart */}
      <div className="flex items-center gap-2">
        <div className="flex-1 grid grid-cols-6 gap-1.5">
          {JOB_LOSS_STAGES.map((s) => {
            const isDone = gameState.history.some((r) => r.stageNumber === s.stageNumber);
            const isCurrent = s.stageNumber === gameState.currentStage;
            return (
              <div
                key={s.stageNumber}
                className={`h-2 rounded-full transition-all ${
                  isDone ? 'bg-[#0BA877]' : isCurrent ? 'bg-[#6D28D9]' : 'bg-[#DCE6FF]'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setConfirmRestartOpen((prev) => !prev)}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#71809C] hover:text-[#142348] bg-white border border-[#DCE7F9] px-2 py-1 rounded-lg active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Chơi lại</span>
        </button>
      </div>

      {confirmRestartOpen && (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-3 text-xs space-y-2">
          <p className="font-bold text-[#92400E]">
            Chơi lại Mất việc bất ngờ từ Chặng 1 với quỹ dự phòng 6.000.000 đ?
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setConfirmRestartOpen(false);
                onRestartGame();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#D97706] text-white font-bold cursor-pointer"
            >
              Xác nhận chơi lại
            </button>
            <button
              type="button"
              onClick={() => setConfirmRestartOpen(false)}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#DCE7F9] text-[#475569] font-bold cursor-pointer"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      {/* Ví Bé Dynamic Mascot */}
      <ViBeGameMascot
        mood={mascotMood}
        speakerLabel={
          pendingEvent
            ? 'Ví Bé • Tình huống bất ngờ!'
            : confirmedRecord
            ? 'Ví Bé phản hồi'
            : `Ví Bé • ${stage.dayRangeLabel}`
        }
        quote={
          pendingEvent
            ? pendingEvent.vibeReaction
            : confirmedRecord
            ? confirmedRecord.vibeReaction
            : stage.vibeIntro
        }
      />

      {/* Random Event Card OR Swipe Decision Card OR Consequence */}
      {pendingEvent && onResolveRandomEvent ? (
        <section
          role="region"
          aria-label="Thẻ sự kiện bất ngờ"
          className={`rounded-[24px] p-4 border-2 space-y-3.5 shadow-sm academy-fade-in ${
            pendingEvent.cashDelta < 0
              ? 'bg-gradient-to-b from-[#FFFBEB] to-white border-[#FCD34D]'
              : 'bg-gradient-to-b from-[#ECFDF5] to-white border-[#6EE7B7]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                pendingEvent.cashDelta < 0
                  ? 'bg-[#FEF3C7] text-[#B45309]'
                  : 'bg-[#D1FAE5] text-[#047857]'
              }`}
            >
              {pendingEvent.cashDelta < 0 ? (
                <Zap className="w-3 h-3" />
              ) : (
                <Sparkles className="w-3 h-3" />
              )}
              <span>{pendingEvent.tag}</span>
            </span>
            <span
              className={`text-xs font-extrabold font-tabular ${
                pendingEvent.cashDelta < 0 ? 'text-[#DC2626]' : 'text-[#0BA877]'
              }`}
            >
              {pendingEvent.cashDelta !== 0
                ? `${pendingEvent.cashDelta > 0 ? '+' : '-'}${formatJobLossVnd(Math.abs(pendingEvent.cashDelta))}`
                : `+${pendingEvent.jobProgressDelta}% việc`}
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-[16px] font-extrabold text-[#142348] leading-snug">
              {pendingEvent.title}
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">{pendingEvent.description}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              playGameSound(pendingEvent.cashDelta < 0 ? 'warning' : 'coin');
              onResolveRandomEvent(gameState.currentStage);
            }}
            className={`w-full py-3 px-4 rounded-2xl text-white text-xs font-extrabold transition-all active:scale-[0.98] cursor-pointer ${
              pendingEvent.cashDelta < 0
                ? 'bg-[#D97706] hover:bg-[#B45309]'
                : 'bg-[#0BA877] hover:bg-[#059669]'
            }`}
          >
            {pendingEvent.actionLabel}
          </button>
        </section>
      ) : !confirmedRecord ? (
        <SwipeDecisionCard
          turnKey={`${gameState.runId}-stage-${stage.stageNumber}`}
          tag={`${stage.dayRangeLabel} • ${stage.tag}`}
          stepLabel={`Chặng ${stage.stageNumber} / ${JOB_LOSS_CONFIG.totalStages}`}
          title={stage.title}
          description={stage.description}
          options={swipeOptions}
          onSelectOption={handleSelectOption}
          onPreviewOptionChange={handlePreviewChange}
        />
      ) : (
        <section className="bg-white rounded-[24px] p-4 fintech-card space-y-3 academy-fade-in">
          <div
            className={`rounded-2xl p-3.5 border text-xs space-y-1.5 ${
              confirmedRecord.debtAdded > 0 || confirmedRecord.unpaidBillsAfter > 0
                ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                : 'bg-[#ECFDF5] border-[#BBF7D0] text-[#065F46]'
            }`}
          >
            <div className="flex items-center gap-1.5 font-extrabold text-sm">
              {confirmedRecord.debtAdded > 0 ? (
                <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
              ) : (
                <Receipt className="w-4 h-4 text-[#0BA877] shrink-0" />
              )}
              <span>
                Kết quả {confirmedRecord.dayRangeLabel} (Phương án {confirmedRecord.optionId})
              </span>
            </div>
            <p className="font-bold text-[#142348]">{confirmedRecord.optionLabel}</p>
            <p className="leading-relaxed">{confirmedRecord.consequenceNote}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              playGameSound('swipe');
              onAdvanceStage();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-[1.03] text-white text-sm font-extrabold transition-all active:scale-[0.98] shadow-[0_8px_20px_-6px_rgba(36,87,237,0.45)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {gameState.currentStage < JOB_LOSS_CONFIG.totalStages
                ? `Sang Chặng ${gameState.currentStage + 1} / 6`
                : 'Xem xếp hạng & tổng kết 30 ngày'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      )}
    </div>
  );
};
