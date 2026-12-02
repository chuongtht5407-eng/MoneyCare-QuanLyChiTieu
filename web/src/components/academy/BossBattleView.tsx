import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Heart,
  Info,
  RotateCcw,
  Sparkles,
  Wallet,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BOSS_BATTLE_CONFIG,
  BOSS_BATTLE_DAYS,
  BossBattleGameState,
  BossOptionId,
  calculateBossBattleRank,
  evaluateBossBattleOutcome,
  formatBossVnd,
  getBossBattleDay,
  getDayRecord,
  getPendingBossRandomEvent,
} from '../../data/bossBattle200k';
import { playGameSound } from '../../utils/gameSound';
import { GameHudBar, HudStatItem } from './gamekit/GameHudBar';
import { GameResultScreen, SparklinePoint } from './gamekit/GameResultScreen';
import { SwipeChoiceOption, SwipeDecisionCard } from './gamekit/SwipeDecisionCard';
import { ViBeGameMascot, ViBeGameMood } from './gamekit/ViBeGameMascot';
import { ViBeMascot } from './ViBeMascot';

interface BossBattleViewProps {
  gameState: BossBattleGameState;
  isNewRecord?: boolean;
  onStartGame: () => void;
  onResolveRandomEvent?: (dayNumber: number) => void;
  onConfirmChoice: (dayNumber: number, optionId: BossOptionId) => void;
  onAdvanceDay: () => void;
  onRestartGame: () => void;
  onBackToHardCases: () => void;
}

function BossNoodleHeroSvg() {
  return (
    <svg
      viewBox="0 0 128 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-24 shrink-0"
      role="img"
      aria-label="Biểu tượng Boss Battle 7 ngày với 200k"
    >
      <circle cx="64" cy="58" r="44" fill="#FFF4E5" />
      <path d="M22 24L24 29L29 31L24 33L22 38L20 33L15 31L20 29L22 24Z" fill="#FACC15" />
      <circle cx="106" cy="28" r="3" fill="#60A5FA" />
      <path d="M48 16C45 21 51 24 48 29" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
      <path d="M64 12C61 17 67 20 64 25" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 16C77 21 83 24 80 29" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
      <path d="M29 48C36 33 92 33 99 48" fill="#FDE047" stroke="#EA580C" strokeWidth="2.8" />
      <path
        d="M38 43C46 38 52 45 60 41C68 37 74 45 82 41C87 39 91 42 94 44"
        stroke="#EA580C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="64" cy="96" rx="34" ry="6" fill="#CBD5E1" opacity="0.6" />
      <path
        d="M24 48H104C103 71 88 86 64 86C40 86 25 71 24 48Z"
        fill="#FFFFFF"
        stroke="#2457ED"
        strokeWidth="3.2"
      />
      <path d="M46 86H82L78 94H50L46 86Z" fill="#2457ED" />
      <path d="M44 59L54 63" stroke="#142348" strokeWidth="3" strokeLinecap="round" />
      <path d="M84 59L74 63" stroke="#142348" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="66.5" r="3.4" fill="#142348" />
      <circle cx="51" cy="65.5" r="1.1" fill="#FFFFFF" />
      <circle cx="78" cy="66.5" r="3.4" fill="#142348" />
      <circle cx="79" cy="65.5" r="1.1" fill="#FFFFFF" />
      <ellipse cx="42" cy="72" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="86" cy="72" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.85" />
      <path d="M58 75C61 72 67 72 70 75" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function getShortLabel(label: string): string {
  const words = label.split(/\s+/);
  if (words.length <= 4) return label;
  return `${words.slice(0, 4).join(' ')}…`;
}

export const BossBattleView: React.FC<BossBattleViewProps> = ({
  gameState,
  isNewRecord = false,
  onStartGame,
  onResolveRandomEvent,
  onConfirmChoice,
  onAdvanceDay,
  onRestartGame,
  onBackToHardCases,
}) => {
  const [previewOptionId, setPreviewOptionId] = useState<BossOptionId | null>(null);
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
  }, [gameState.currentDay, gameState.status, gameState.runId]);

  const handlePreviewChange = useCallback((id: BossOptionId | null) => {
    setPreviewOptionId(id);
  }, []);

  const scenario = getBossBattleDay(gameState.currentDay);
  const confirmedRecord = getDayRecord(gameState, gameState.currentDay);
  const pendingEvent = onResolveRandomEvent
    ? getPendingBossRandomEvent(gameState, gameState.currentDay)
    : null;

  const previewOption = useMemo(() => {
    if (!scenario || !previewOptionId) return null;
    return scenario.options.find((o) => o.id === previewOptionId) ?? null;
  }, [scenario, previewOptionId]);

  // =========================================================================
  // SCREEN A: INTRO SCREEN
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

          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#EA580C] bg-[#FFF4E5] border border-[#FED7AA] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
            Vuốt thẻ sinh tồn
          </span>
        </div>

        <section className="bg-white rounded-[24px] p-4 sm:p-5 fintech-card text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <BossNoodleHeroSvg />
            <ViBeMascot variant="hero" className="w-24 h-22 shrink-0" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-[#142348] tracking-tight">
              Boss Battle – 7 ngày với 200k
            </h2>
            <p className="text-xs sm:text-[13px] text-[#71809C] leading-relaxed">
              Vuốt trái/phải hoặc chạm nút để vượt qua <strong>7 ngày</strong> cùng <strong>200.000 đ giả lập</strong> và các sự kiện bất ngờ. Đủ bữa, 0 đồng nợ và dư từ 30k trở lên để đạt <strong>Hạng S</strong>!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-[#F4F7FF] border border-[#DCE6FF] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Calendar className="w-4 h-4 text-[#2457ED] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#142348] tabular-nums whitespace-nowrap">
                {BOSS_BATTLE_CONFIG.totalDays} ngày
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Sinh tồn</p>
            </div>

            <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Wallet className="w-4 h-4 text-[#0BA877] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#0BA877] tabular-nums whitespace-nowrap">
                200.000 đ
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Ngân sách</p>
            </div>

            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Heart className="w-4 h-4 text-[#D97706] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#142348] tabular-nums whitespace-nowrap">
                100/100
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Thiết yếu</p>
            </div>
          </div>

          <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-2xl p-3.5 text-left space-y-1.5 text-xs text-[#475569]">
            <p className="font-extrabold text-[#142348]">Cách chơi mới:</p>
            <ul className="space-y-1 list-disc pl-4">
              <li>Vuốt thẻ sang <strong>Trái / Phải</strong> (hoặc chạm nút chọn bên dưới) mỗi ngày.</li>
              <li>Sẵn sàng ứng phó <strong>Thẻ Sự Kiện Bất Ngờ</strong> (thủng lốp, mưa rào, hoàn tiền...).</li>
              <li><strong>Cấm lách luật:</strong> Nhịn ăn hoặc để Thiết yếu tụt thấp sẽ Thất bại ngay!</li>
              <li>Tiến độ & kỷ lục lưu trên thiết bị này, chơi mượt 100% khi ngoại tuyến.</li>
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
            <span>Vào trận ngay</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      </div>
    );
  }

  // =========================================================================
  // SCREEN C: RESULT SCREEN (GameResultScreen with Rank S/A/B/C/F + Sparkline)
  // =========================================================================
  if (gameState.status === 'completed') {
    const outcome = evaluateBossBattleOutcome(gameState);
    const rankSummary = calculateBossBattleRank(gameState);
    const essentialsMetDays = BOSS_BATTLE_CONFIG.totalDays - gameState.essentialsMissed;

    const sparklinePoints: SparklinePoint[] = [
      { label: 'Bắt đầu', value: BOSS_BATTLE_CONFIG.initialBudget },
      ...gameState.history.map((h) => ({
        label: `N${h.dayNumber}`,
        value: h.budgetAfter,
      })),
    ];

    const historySection = (
      <section className="bg-white rounded-[22px] p-4 fintech-card space-y-2.5">
        <button
          type="button"
          onClick={() => setShowHistory((prev) => !prev)}
          className="w-full flex items-center justify-between text-xs font-extrabold text-[#142348] cursor-pointer"
        >
          <span>Nhật ký quyết định 7 ngày ({gameState.history.length} lượt)</span>
          {showHistory ? (
            <ChevronUp className="w-4 h-4 text-[#71809C]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#71809C]" />
          )}
        </button>

        {showHistory && (
          <div className="divide-y divide-[#F1F5F9] pt-1">
            {gameState.history.map((rec) => (
              <div key={rec.dayNumber} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-[#2457ED] bg-[#EAF0FF] px-2 py-0.5 rounded-full">
                    Ngày {rec.dayNumber} • {rec.optionId}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold font-tabular">
                    {rec.income > 0 && (
                      <span className="text-[#0BA877]">+{formatBossVnd(rec.income)}</span>
                    )}
                    <span className={rec.cost > 0 ? 'text-[#F04452]' : 'text-[#71809C]'}>
                      {rec.cost > 0 ? `-${formatBossVnd(rec.cost)}` : '0 đ'}
                    </span>
                  </div>
                </div>
                <p className="text-xs font-bold text-[#142348] leading-snug">{rec.optionLabel}</p>
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold">
                  <span className="text-[#71809C]">Ví còn: {formatBossVnd(rec.budgetAfter)}</span>
                  {rec.debtAdded > 0 && (
                    <span className="text-[#F04452]">Nợ: +{formatBossVnd(rec.debtAdded)}</span>
                  )}
                  {rec.missedEssential && (
                    <span className="text-[#EA580C]">Bỏ nhu cầu thiết yếu</span>
                  )}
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
              label: 'Ví còn lại',
              value: formatBossVnd(gameState.budget),
              tone: gameState.budget > 0 ? 'green' : 'red',
            },
            {
              label: 'Nợ phát sinh',
              value: gameState.debt > 0 ? `-${formatBossVnd(gameState.debt)}` : '0 đ',
              tone: gameState.debt > 0 ? 'red' : 'green',
            },
            {
              label: 'Tổng đã chi',
              value: `-${formatBossVnd(gameState.totalSpent)}`,
              tone: 'dark',
            },
            {
              label: 'Thiết yếu',
              value: `${essentialsMetDays}/7 ngày (${gameState.essentialsScore})`,
              tone: gameState.essentialsMissed === 0 ? 'blue' : 'amber',
            },
          ]}
          sparklineTitle="Biến động ví tiền qua 7 ngày"
          sparklinePoints={sparklinePoints}
          formatSparklineValue={formatBossVnd}
          lessons={rankSummary.lessons}
          historySection={historySection}
          onReplay={onRestartGame}
          onBackToHub={onBackToHardCases}
        />

        <div className="bg-white border border-[#DCE7F9] rounded-2xl p-3 text-[11px] text-[#71809C] flex items-start gap-2 leading-relaxed">
          <Info className="w-4 h-4 text-[#2457ED] shrink-0 mt-0.5" />
          <span>
            Tiến độ & kỷ lục được lưu trên thiết bị này. Tiền giả lập không ảnh hưởng giao dịch thật hay XP.
          </span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN B: INTERACTIVE SWIPE GAMEPLAY
  // =========================================================================
  if (!scenario) return null;

  const previewWillAddDebt =
    previewOption !== null && gameState.budget + previewOption.income < previewOption.cost;

  const hudStats: HudStatItem[] = [
    {
      id: 'budget',
      label: 'Ví tiền',
      value: gameState.budget,
      formatValue: formatBossVnd,
      progressPercent: Math.min(100, Math.round((gameState.budget / BOSS_BATTLE_CONFIG.initialBudget) * 100)),
      tone: gameState.budget <= 40_000 ? 'amber' : 'green',
      danger: gameState.budget <= 20_000,
      previewAffected: previewOption !== null && (previewOption.cost > 0 || previewOption.income > 0),
      previewDirection:
        previewOption && previewOption.income > previewOption.cost ? 'positive' : 'negative',
    },
    {
      id: 'essentials',
      label: 'Thiết yếu',
      value: gameState.essentialsScore,
      formatValue: (v) => `${v}/100`,
      formatDelta: (d) => `${d > 0 ? '+' : ''}${d}`,
      progressPercent: gameState.essentialsScore,
      tone: gameState.essentialsScore >= 70 ? 'blue' : 'amber',
      danger: gameState.essentialsScore < 60,
      previewAffected: previewOption !== null && previewOption.essentialDelta !== 0,
      previewDirection:
        previewOption && previewOption.essentialDelta > 0 ? 'positive' : 'negative',
    },
    {
      id: 'debt',
      label: 'Nợ',
      value: gameState.debt,
      formatValue: (v) => (v > 0 ? formatBossVnd(v) : '0 đ'),
      formatDelta: (d) => (d > 0 ? `+${formatBossVnd(d)}` : `-${formatBossVnd(d)}`),
      tone: gameState.debt > 0 ? 'red' : 'green',
      danger: gameState.debt > 0,
      invertDeltaColor: true,
      previewAffected: previewWillAddDebt,
      previewDirection: 'negative',
    },
  ];

  // Dynamic Ví Bé Mood
  let mascotMood: ViBeGameMood = 'confident';
  if (confirmedRecord) {
    if (confirmedRecord.missedEssential || confirmedRecord.debtAdded > 0) {
      mascotMood = gameState.debt > 50_000 || gameState.essentialsScore < 50 ? 'bankrupt' : 'sweating';
    } else if (confirmedRecord.income > confirmedRecord.cost) {
      mascotMood = 'celebrating';
    } else {
      mascotMood = 'confident';
    }
  } else if (pendingEvent) {
    mascotMood = pendingEvent.budgetDelta >= 0 ? 'celebrating' : 'sweating';
  } else if (previewOption) {
    mascotMood =
      previewOption.missedEssential || previewWillAddDebt ? 'sweating' : 'thinking';
  } else if (gameState.debt > 0 || gameState.budget <= 35_000 || gameState.essentialsScore < 65) {
    mascotMood = 'sweating';
  }

  const mascotQuote = pendingEvent
    ? pendingEvent.vibeReaction
    : confirmedRecord
    ? confirmedRecord.vibeReaction
    : scenario.vibeIntro;

  const swipeOptions: SwipeChoiceOption<BossOptionId>[] = scenario.options.map((opt) => {
    const moneyTag =
      opt.income > 0
        ? `+${formatBossVnd(opt.income)} / -${formatBossVnd(opt.cost)}`
        : opt.cost > 0
        ? `-${formatBossVnd(opt.cost)}`
        : '0 đ';
    return {
      id: opt.id,
      shortLabel: getShortLabel(opt.label),
      label: opt.label,
      description: opt.description,
      impactHint: `${moneyTag} • ${opt.impactHint}`,
      tone: opt.missedEssential
        ? 'danger'
        : opt.income > opt.cost
        ? 'success'
        : opt.cost >= 95_000
        ? 'warning'
        : 'primary',
    };
  });

  const handleSelectOption = (optionId: BossOptionId) => {
    const submitKey = `${gameState.runId}:${scenario.dayNumber}`;
    if (lastSubmittedKeyRef.current === submitKey) return;
    lastSubmittedKeyRef.current = submitKey;

    const chosen = scenario.options.find((o) => o.id === optionId);
    if (chosen) {
      const willDebt = gameState.budget + chosen.income < chosen.cost;
      if (chosen.missedEssential || willDebt) {
        playGameSound('warning');
      } else if (chosen.income > chosen.cost) {
        playGameSound('coin');
      } else {
        playGameSound('spend');
      }
    }
    onConfirmChoice(scenario.dayNumber, optionId);
  };

  return (
    <div ref={topAnchorRef} className="space-y-3 academy-tab-enter scroll-mt-4">
      <GameHudBar
        title="Boss Battle – 7 ngày 200k"
        progressLabel={`Ngày ${gameState.currentDay}/${BOSS_BATTLE_CONFIG.totalDays}`}
        stats={hudStats}
        onBack={onBackToHardCases}
      />

      {/* 7-Day Progress Pills + Safe Restart */}
      <div className="flex items-center gap-2">
        <div
          className="flex-1 grid grid-cols-7 gap-1.5"
          role="progressbar"
          aria-valuenow={gameState.currentDay}
          aria-valuemin={1}
          aria-valuemax={BOSS_BATTLE_CONFIG.totalDays}
          aria-label={`Tiến độ Boss Battle Ngày ${gameState.currentDay} trên 7`}
        >
          {BOSS_BATTLE_DAYS.map((d) => {
            const done = Boolean(getDayRecord(gameState, d.dayNumber));
            const current = d.dayNumber === gameState.currentDay;
            return (
              <div
                key={d.dayNumber}
                className={`h-2 rounded-full transition-colors ${
                  done ? 'bg-[#0BA877]' : current ? 'bg-[#2457ED]' : 'bg-[#DCE6FF]'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setConfirmRestartOpen((prev) => !prev)}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#71809C] hover:text-[#F04452] bg-white border border-[#DCE7F9] px-2 py-1 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Chơi lại</span>
        </button>
      </div>

      {confirmRestartOpen && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-3 space-y-2 text-xs text-[#991B1B]"
        >
          <p className="font-bold">
            Hủy ván đang chơi (Ngày {gameState.currentDay}/7) và bắt đầu lại với 200.000 đ?
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setConfirmRestartOpen(false);
                onRestartGame();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#F04452] text-white font-bold text-xs cursor-pointer"
            >
              Xác nhận chơi lại
            </button>
            <button
              type="button"
              onClick={() => setConfirmRestartOpen(false)}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#FECACA] text-[#991B1B] font-bold text-xs cursor-pointer"
            >
              Giữ ván hiện tại
            </button>
          </div>
        </div>
      )}

      {/* Ví Bé Dynamic Mascot */}
      <ViBeGameMascot
        mood={mascotMood}
        speakerLabel={
          pendingEvent
            ? 'Ví Bé • Sự kiện bất ngờ!'
            : confirmedRecord
            ? 'Ví Bé phản hồi'
            : `Ví Bé • Ngày ${scenario.dayNumber}`
        }
        quote={mascotQuote}
      />

      {/* SURPRISE RANDOM EVENT CARD (Triggers before daily decision on scheduled days) */}
      {pendingEvent && onResolveRandomEvent ? (
        <section
          role="region"
          aria-label="Thẻ sự kiện bất ngờ"
          className={`rounded-[24px] p-4 border-2 space-y-3.5 shadow-sm academy-fade-in ${
            pendingEvent.budgetDelta >= 0
              ? 'bg-gradient-to-b from-[#ECFDF5] to-white border-[#6EE7B7]'
              : 'bg-gradient-to-b from-[#FFFBEB] to-white border-[#FCD34D]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                pendingEvent.budgetDelta >= 0
                  ? 'bg-[#D1FAE5] text-[#047857]'
                  : 'bg-[#FEF3C7] text-[#B45309]'
              }`}
            >
              {pendingEvent.budgetDelta >= 0 ? (
                <Sparkles className="w-3 h-3" />
              ) : (
                <Zap className="w-3 h-3" />
              )}
              <span>{pendingEvent.tag}</span>
            </span>
            <span
              className={`text-xs font-extrabold font-tabular ${
                pendingEvent.budgetDelta >= 0 ? 'text-[#0BA877]' : 'text-[#DC2626]'
              }`}
            >
              {pendingEvent.budgetDelta >= 0
                ? `+${formatBossVnd(pendingEvent.budgetDelta)}`
                : `-${formatBossVnd(pendingEvent.budgetDelta)}`}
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
              playGameSound(pendingEvent.budgetDelta >= 0 ? 'coin' : 'warning');
              onResolveRandomEvent(gameState.currentDay);
            }}
            className={`w-full py-3 px-4 rounded-2xl text-white text-xs font-extrabold transition-all active:scale-[0.98] cursor-pointer ${
              pendingEvent.budgetDelta >= 0
                ? 'bg-[#0BA877] hover:bg-[#059669]'
                : 'bg-[#D97706] hover:bg-[#B45309]'
            }`}
          >
            {pendingEvent.actionLabel}
          </button>
        </section>
      ) : !confirmedRecord ? (
        /* INTERACTIVE SWIPE DECISION CARD */
        <SwipeDecisionCard
          turnKey={`${gameState.runId}-day-${scenario.dayNumber}`}
          tag={scenario.tag}
          stepLabel={`Ngày ${scenario.dayNumber} / ${BOSS_BATTLE_CONFIG.totalDays}`}
          title={scenario.title}
          description={scenario.description}
          options={swipeOptions}
          onSelectOption={handleSelectOption}
          onPreviewOptionChange={handlePreviewChange}
        />
      ) : (
        /* POST-CHOICE CONSEQUENCE + NEXT DAY CTA */
        <section className="bg-white rounded-[24px] p-4 fintech-card space-y-3 academy-fade-in">
          <div
            role="status"
            className={`rounded-2xl p-3.5 border space-y-1.5 text-xs ${
              confirmedRecord.debtAdded > 0 || confirmedRecord.missedEssential
                ? 'bg-[#FFFBEB] border-[#FDE68A]'
                : 'bg-[#ECFDF5] border-[#BBF7D0]'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm">
              {confirmedRecord.missedEssential ? (
                <>
                  <XCircle className="w-5 h-5 text-[#F04452] shrink-0" />
                  <span className="text-[#991B1B]">Cảnh báo nhu cầu thiết yếu!</span>
                </>
              ) : confirmedRecord.debtAdded > 0 ? (
                <>
                  <AlertCircle className="w-5 h-5 text-[#D97706] shrink-0" />
                  <span className="text-[#92400E]">
                    Vượt ngân sách — nợ +{formatBossVnd(confirmedRecord.debtAdded)}
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#0BA877] shrink-0" />
                  <span className="text-[#15803D]">
                    Đã chốt Ngày {scenario.dayNumber} ({confirmedRecord.optionId})
                  </span>
                </>
              )}
            </div>
            <p className="text-xs font-bold text-[#142348]">{confirmedRecord.optionLabel}</p>
            <p className="text-[#334155] leading-relaxed">{confirmedRecord.consequence}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              playGameSound('swipe');
              onAdvanceDay();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#0BA877] hover:bg-[#059669] text-white text-sm font-extrabold transition-all active:scale-[0.98] shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {gameState.currentDay < BOSS_BATTLE_CONFIG.totalDays
                ? `Sang Ngày ${gameState.currentDay + 1} / ${BOSS_BATTLE_CONFIG.totalDays}`
                : 'Xem xếp hạng & tổng kết 7 ngày'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      )}
    </div>
  );
};
