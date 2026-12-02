import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock,
  FastForward,
  Info,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  Store,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  STICKY_RICE_CONFIG,
  STICKY_RICE_DAYS,
  STICKY_RICE_PRICE_OPTIONS,
  StickyRiceConfirmInput,
  StickyRiceGameState,
  StickyRicePrice,
  StickyRiceTacticId,
  StickyRiceWeatherKind,
  calculateBreakEvenPortions,
  calculateDayUpfrontCost,
  calculateStickyRiceRank,
  evaluateStickyRiceOutcome,
  formatSignedStickyRiceVnd,
  formatStickyRiceVnd,
  getMaxAffordablePortions,
  getStickyRiceDay,
  getStickyRiceDayRecord,
  getStickyRiceWeather,
  getUnitVariableCost,
} from '../../data/stickyRiceGame';
import { playGameSound } from '../../utils/gameSound';
import { GameHudBar, HudStatItem } from './gamekit/GameHudBar';
import { GameResultScreen, SparklinePoint } from './gamekit/GameResultScreen';
import { ViBeGameMascot, ViBeGameMood } from './gamekit/ViBeGameMascot';
import { ViBeMascot } from './ViBeMascot';

interface StickyRiceGameViewProps {
  gameState: StickyRiceGameState;
  isNewRecord?: boolean;
  onStartGame: () => void;
  onConfirmDay: (input: StickyRiceConfirmInput) => void;
  onAdvanceDay: () => void;
  onRestartGame: () => void;
  onBackToHardCases: () => void;
}

/**
 * Dynamic SVG Sticky Rice Cart that visually fills with steamed trays
 * proportionally to prepared portions (0..80) and reflects current weather.
 */
function DynamicStickyRiceCartSvg({
  portions,
  maxPortions = 70,
  weather = 'sunny',
  sellingProgress,
}: {
  portions: number;
  maxPortions?: number;
  weather?: StickyRiceWeatherKind;
  /** Optional 0..1 progress during fast-forward selling animation */
  sellingProgress?: number;
}) {
  const fillRatio = Math.max(0, Math.min(1, portions / Math.max(1, maxPortions)));
  // Remaining ratio visually empties as portions sell during animation
  const visualFill =
    typeof sellingProgress === 'number'
      ? Math.max(0.08, fillRatio * (1 - sellingProgress * 0.78))
      : fillRatio;
  const riceHeight = Math.round(visualFill * 20);
  const riceY = 58 - riceHeight;
  const trayCount = Math.min(5, Math.ceil(visualFill * 5));

  return (
    <svg
      viewBox="0 0 180 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-40 h-[102px] shrink-0"
      role="img"
      aria-label={`Xe bán xôi đang chuẩn bị ${portions} suất`}
    >
      {/* Sky Backdrop Circle */}
      <circle
        cx="90"
        cy="58"
        r="48"
        fill={
          weather === 'rainy'
            ? '#E0F2FE'
            : weather === 'hot'
            ? '#FEE2E2'
            : weather === 'event'
            ? '#EDE9FE'
            : '#FEF3C7'
        }
      />

      {/* Weather accents */}
      {weather === 'rainy' && (
        <g stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" opacity="0.9">
          <line x1="28" y1="22" x2="24" y2="32" />
          <line x1="42" y1="16" x2="38" y2="26" />
          <line x1="142" y1="20" x2="138" y2="30" />
          <line x1="154" y1="30" x2="150" y2="40" />
        </g>
      )}
      {weather === 'sunny' && (
        <g>
          <circle cx="152" cy="24" r="8" fill="#FACC15" />
          <circle cx="152" cy="24" r="12" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 3" />
        </g>
      )}
      {weather === 'event' && (
        <g>
          <path d="M26 24L28 29L33 31L28 33L26 38L24 33L19 31L24 29L26 24Z" fill="#8B5CF6" />
          <circle cx="152" cy="28" r="4" fill="#F472B6" />
          <circle cx="144" cy="18" r="2.8" fill="#FACC15" />
        </g>
      )}

      {/* Awning Roof */}
      <path d="M36 34L45 19H135L144 34H36Z" fill="#F97316" stroke="#2457ED" strokeWidth="2.6" />
      <path d="M36 34C36 39 43 41 49.5 39C56 41 63 39 63 34" fill="#FFFFFF" stroke="#2457ED" strokeWidth="2" />
      <path d="M63 34C63 39 70 41 76.5 39C83 41 90 39 90 34" fill="#FDBA74" stroke="#2457ED" strokeWidth="2" />
      <path d="M90 34C90 39 97 41 103.5 39C110 41 117 39 117 34" fill="#FFFFFF" stroke="#2457ED" strokeWidth="2" />
      <path d="M117 34C117 39 124 41 130.5 39C137 41 144 39 144 34" fill="#FDBA74" stroke="#2457ED" strokeWidth="2" />

      {/* Support Poles */}
      <line x1="46" y1="40" x2="46" y2="66" stroke="#2457ED" strokeWidth="3" />
      <line x1="134" y1="40" x2="134" y2="66" stroke="#2457ED" strokeWidth="3" />

      {/* Steam curls when cart has rice */}
      {portions > 0 && (
        <g stroke="#EA580C" strokeWidth="2" strokeLinecap="round" opacity="0.8">
          <path d="M74 44C72 41 75 39 73 36" />
          <path d="M88 42C86 39 89 37 87 34" />
          <path d="M102 44C100 41 103 39 101 36" />
        </g>
      )}

      {/* Dynamic Sticky Rice Mound inside Glass Counter */}
      <rect x="54" y="42" width="72" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.85" stroke="#2457ED" strokeWidth="2.2" />
      {riceHeight > 0 && (
        <rect
          x="58"
          y={riceY + 5}
          width="64"
          height={riceHeight}
          rx="4"
          fill="#FDE047"
          stroke="#D97706"
          strokeWidth="1.5"
        />
      )}
      {/* Individual visible boxed trays stacking dynamically */}
      {Array.from({ length: trayCount }).map((_, idx) => (
        <rect
          key={idx}
          x={60 + idx * 12}
          y={57}
          width="9"
          height="6"
          rx="1.8"
          fill="#FB923C"
          stroke="#9A3412"
          strokeWidth="1"
        />
      ))}

      {/* Cart Main Body */}
      <rect x="42" y="66" width="96" height="26" rx="8" fill="#2457ED" />
      <rect x="50" y="71" width="80" height="16" rx="4.5" fill="#EAF3FF" />
      <text x="90" y="82.5" textAnchor="middle" fill="#2457ED" fontSize="9.5" fontWeight="800">
        {portions > 0 ? `${portions} SUẤT XÔI NÓNG` : 'CHƯA NHẬP HÀNG'}
      </text>

      {/* Wheels */}
      <circle cx="62" cy="98" r="8.5" fill="#142348" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="62" cy="98" r="2.6" fill="#FACC15" />
      <circle cx="118" cy="98" r="8.5" fill="#142348" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="118" cy="98" r="2.6" fill="#FACC15" />
    </svg>
  );
}

function formatMorningClock(progress01: number): string {
  // 06:00 -> 10:00 (240 minutes)
  const totalMinutes = Math.round(6 * 60 + Math.max(0, Math.min(1, progress01)) * 240);
  const hh = Math.floor(totalMinutes / 60);
  const mm = totalMinutes % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export const StickyRiceGameView: React.FC<StickyRiceGameViewProps> = ({
  gameState,
  isNewRecord = false,
  onStartGame,
  onConfirmDay,
  onAdvanceDay,
  onRestartGame,
  onBackToHardCases,
}) => {
  const currentDayData = getStickyRiceDay(gameState.currentDay) ?? STICKY_RICE_DAYS[0];
  const weather = getStickyRiceWeather(currentDayData.dayNumber);
  const maxAffordable = useMemo(
    () => getMaxAffordablePortions(gameState.cash, currentDayData),
    [gameState.cash, currentDayData]
  );

  const [portions, setPortions] = useState<number>(() => Math.min(40, maxAffordable));
  const [unitPrice, setUnitPrice] = useState<StickyRicePrice>(20_000);
  const [tacticId, setTacticId] = useState<StickyRiceTacticId>('A');
  const [confirmRestartOpen, setConfirmRestartOpen] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Fast-forward selling animation state (2.8 seconds, skippable)
  const [sellingAnimDay, setSellingAnimDay] = useState<number | null>(null);
  const [sellingProgress, setSellingProgress] = useState<number>(0);
  const [coinPops, setCoinPops] = useState<Array<{ id: number; amount: number; left: number }>>([]);

  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const lastSubmittedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const day = getStickyRiceDay(gameState.currentDay) ?? STICKY_RICE_DAYS[0];
    const maxNow = getMaxAffordablePortions(gameState.cash, day);
    setPortions(Math.min(40, maxNow));
    setUnitPrice(20_000);
    setTacticId('A');
    setConfirmRestartOpen(false);
    setSellingAnimDay(null);
    setSellingProgress(0);
    setCoinPops([]);
    lastSubmittedKeyRef.current = null;

    if (topAnchorRef.current && typeof topAnchorRef.current.scrollIntoView === 'function') {
      topAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.currentDay, gameState.status, gameState.runId]);

  const confirmedRecord = getStickyRiceDayRecord(gameState, gameState.currentDay);

  // Drive the 2.8s fast-forward selling loop smoothly via requestAnimationFrame
  useEffect(() => {
    if (sellingAnimDay !== gameState.currentDay || !confirmedRecord) return;

    const DURATION_MS = 2800;
    const startTime = performance.now();
    let rafId = 0;
    let lastSoundBucket = -1;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / DURATION_MS);
      setSellingProgress(progress);

      // Fire 4 subtle coin popups + gentle audio pings across the selling morning
      const bucket = Math.floor(progress * 4.99);
      if (bucket > lastSoundBucket && bucket >= 1 && bucket <= 4 && confirmedRecord.soldPortions > 0) {
        lastSoundBucket = bucket;
        playGameSound('coin');
        const popId = Date.now() + bucket;
        const leftPct = 20 + ((bucket * 17) % 58);
        setCoinPops((prev) => [
          ...prev.slice(-3),
          { id: popId, amount: confirmedRecord.unitPrice, left: leftPct },
        ]);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setSellingAnimDay(null);
        setCoinPops([]);
        if (confirmedRecord.profit < 0) {
          playGameSound('warning');
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [sellingAnimDay, gameState.currentDay, confirmedRecord]);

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

          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
            Quản lý quầy hàng
          </span>
        </div>

        <section className="bg-white rounded-[24px] p-4 sm:p-5 fintech-card text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <DynamicStickyRiceCartSvg portions={45} weather="sunny" />
            <ViBeMascot variant="hero" className="w-24 h-22 shrink-0" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#142348] tracking-tight">
              Gánh xôi khởi nghiệp – 7 ngày làm chủ
            </h2>
            <p className="text-xs sm:text-[13px] text-[#71809C] leading-relaxed">
              Quản lý xe xôi sáng với <strong>1.000.000 đ vốn giả lập</strong>: kéo thanh nhập nguyên liệu theo thời tiết, chốt giá bán, theo dõi ca bán sáng tua nhanh 06:00 → 10:00 và săn <strong>Hạng S</strong>!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-[#FEF3C7]/70 border border-[#FDE68A] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Wallet className="w-4 h-4 text-[#D97706] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#B45309] tabular-nums whitespace-nowrap">
                1.000.000 đ
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Vốn ban đầu</p>
            </div>

            <div className="bg-[#F4F7FF] border border-[#DCE6FF] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Calendar className="w-4 h-4 text-[#2457ED] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#142348] tabular-nums whitespace-nowrap">
                7 ngày
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Kinh doanh</p>
            </div>

            <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <TrendingUp className="w-4 h-4 text-[#0BA877] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#0BA877] tabular-nums whitespace-nowrap">
                Hạng S
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Lãi &ge; 1,8tr</p>
            </div>
          </div>

          <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-2xl p-3.5 text-left space-y-1.5 text-xs text-[#475569]">
            <p className="font-extrabold text-[#142348]">Nguyên tắc kinh doanh chuẩn:</p>
            <ul className="space-y-1 list-disc pl-4">
              <li>Đọc dự báo thời tiết & sự kiện mỗi sáng trước khi chốt số suất nấu.</li>
              <li>Chi phí cố định <strong>50.000 đ/ngày</strong> + giá vốn từng suất; xôi tồn không bán lại hôm sau.</li>
              <li>Xem ngay <strong>Điểm hòa vốn</strong> để tránh đặt giá bán mỏng hoặc nhập quá tay.</li>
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
            <Store className="w-4 h-4 shrink-0" />
            <span>Mở gánh xôi ngay</span>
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
    const outcome = evaluateStickyRiceOutcome(gameState);
    const rankSummary = calculateStickyRiceRank(gameState);

    const sparklinePoints: SparklinePoint[] = [
      { label: 'Vốn gốc', value: STICKY_RICE_CONFIG.initialCapital },
      ...gameState.history.map((h) => ({
        label: `N${h.dayNumber}`,
        value: h.endingCash,
      })),
    ];

    const historySection = (
      <section className="bg-white rounded-[22px] p-4 fintech-card space-y-2.5">
        <button
          type="button"
          onClick={() => setShowHistory((prev) => !prev)}
          className="w-full flex items-center justify-between text-xs font-extrabold text-[#142348] cursor-pointer"
        >
          <span>Sổ thu chi gánh xôi 7 ngày ({gameState.history.length} ngày)</span>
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
                key={item.dayNumber}
                className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-xl p-2.5 text-xs flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#142348]">
                    Ngày {item.dayNumber}: Bán {item.soldPortions}/{item.preparedPortions} suất ({formatStickyRiceVnd(item.unitPrice)})
                  </p>
                  <p className="text-[11px] text-[#71809C] truncate">
                    Thu {formatStickyRiceVnd(item.revenue)} • Chi {formatStickyRiceVnd(item.totalCost)}
                    {item.unsoldPortions > 0 ? ` • Ế ${item.unsoldPortions}` : ''}
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums whitespace-nowrap">
                  <p
                    className={`font-extrabold ${
                      item.profit >= 0 ? 'text-[#0BA877]' : 'text-[#F04452]'
                    }`}
                  >
                    {formatSignedStickyRiceVnd(item.profit)}
                  </p>
                  <p className="text-[10px] font-semibold text-[#71809C]">
                    Quỹ: {formatStickyRiceVnd(item.endingCash)}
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
              label: 'Tiền mặt cuối kỳ',
              value: formatStickyRiceVnd(gameState.cash),
              tone: 'blue',
            },
            {
              label: 'Tổng lãi / lỗ ròng',
              value: formatSignedStickyRiceVnd(gameState.totalProfit),
              tone: gameState.totalProfit >= 0 ? 'green' : 'red',
            },
            {
              label: 'Tổng doanh thu',
              value: formatStickyRiceVnd(gameState.totalRevenue),
              tone: 'dark',
            },
            {
              label: 'Đã bán / Xôi ế',
              value: `${gameState.totalPortionsSold} bán • ${gameState.totalPortionsUnsold} ế`,
              tone: gameState.totalPortionsUnsold > 25 ? 'amber' : 'green',
            },
          ]}
          sparklineTitle="Tăng trưởng tiền mặt qua 7 ngày"
          sparklinePoints={sparklinePoints}
          formatSparklineValue={formatStickyRiceVnd}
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
  // SCREEN B: INTERACTIVE TYCOON GAMEPLAY (PREP -> FAST-FORWARD SELL -> P&L)
  // =========================================================================
  const unitVariableCost = getUnitVariableCost(currentDayData);
  const selectedTactic =
    currentDayData.tactics.find((t) => t.id === tacticId) ?? currentDayData.tactics[0];
  const selectedPriceObj =
    STICKY_RICE_PRICE_OPTIONS.find((p) => p.price === unitPrice) ?? STICKY_RICE_PRICE_OPTIONS[1];

  const upfrontPreview = calculateDayUpfrontCost(
    currentDayData,
    portions,
    selectedTactic,
    gameState.cash
  );
  const breakEvenPortions = calculateBreakEvenPortions(currentDayData, unitPrice, selectedTactic);
  const isSellingAnim = sellingAnimDay === gameState.currentDay && Boolean(confirmedRecord);

  const hudStats: HudStatItem[] = [
    {
      id: 'cash',
      label: 'Tiền mặt',
      value: gameState.cash,
      formatValue: formatStickyRiceVnd,
      tone: 'blue',
      danger: gameState.cash < 300_000,
    },
    {
      id: 'profit',
      label: 'Lãi / Lỗ',
      value: gameState.totalProfit,
      formatValue: formatSignedStickyRiceVnd,
      formatDelta: formatSignedStickyRiceVnd,
      tone: gameState.totalProfit >= 0 ? 'green' : 'red',
      danger: gameState.totalProfit < 0,
    },
    {
      id: 'sold',
      label: 'Đã bán',
      value: gameState.totalPortionsSold,
      formatValue: (v) => `${v} suất`,
      formatDelta: (d) => `+${d} suất`,
      tone: 'amber',
    },
  ];

  let mascotMood: ViBeGameMood = 'confident';
  if (isSellingAnim) {
    mascotMood = 'celebrating';
  } else if (confirmedRecord) {
    mascotMood =
      confirmedRecord.profit >= 200_000
        ? 'celebrating'
        : confirmedRecord.profit < 0
        ? 'sweating'
        : 'confident';
  } else if (!upfrontPreview.canAfford || weather.kind === 'rainy' || weather.kind === 'hot') {
    mascotMood = 'sweating';
  } else {
    mascotMood = 'thinking';
  }

  const handleConfirmCurrentDay = () => {
    if (confirmedRecord || !upfrontPreview.canAfford) return;
    const submitKey = `${gameState.runId}:${gameState.currentDay}`;
    if (lastSubmittedKeyRef.current === submitKey) return;
    lastSubmittedKeyRef.current = submitKey;

    playGameSound('swipe');
    setSellingProgress(0);
    setSellingAnimDay(gameState.currentDay);
    onConfirmDay({
      dayNumber: gameState.currentDay,
      basePortions: portions,
      unitPrice,
      tacticId: selectedTactic.id,
    });
  };

  return (
    <div ref={topAnchorRef} className="space-y-3 academy-tab-enter scroll-mt-4">
      <GameHudBar
        title="Gánh xôi khởi nghiệp"
        progressLabel={`Ngày ${gameState.currentDay}/7`}
        stats={hudStats}
        onBack={onBackToHardCases}
      />

      {/* 7-Day Progress Bar + Restart */}
      <div className="flex items-center gap-2">
        <div
          className="flex-1 grid grid-cols-7 gap-1.5"
          aria-label={`Tiến độ ngày ${gameState.currentDay} trên 7`}
        >
          {STICKY_RICE_DAYS.map((day) => {
            const isDone = gameState.history.some((r) => r.dayNumber === day.dayNumber);
            const isCurrent = day.dayNumber === gameState.currentDay;
            return (
              <div
                key={day.dayNumber}
                className={`h-2 rounded-full transition-all ${
                  isDone ? 'bg-[#0BA877]' : isCurrent ? 'bg-[#F97316]' : 'bg-[#DCE6FF]'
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
            Chơi lại Gánh xôi khởi nghiệp từ Ngày 1 với vốn 1.000.000 đ?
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

      {/* Weather & Daily Context Banner */}
      <div className="bg-white rounded-[20px] p-3 border border-[#DCE7F9] flex items-center justify-between gap-2.5 shadow-2xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shrink-0 ${weather.badgeBg}`}
            aria-hidden="true"
          >
            {weather.emoji}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${weather.badgeBg} ${weather.badgeText}`}
              >
                {weather.label}
              </span>
              <span className="text-[10px] font-bold text-[#71809C]">
                Vốn {formatStickyRiceVnd(unitVariableCost)}/suất
              </span>
            </div>
            <p className="text-xs font-extrabold text-[#142348] truncate mt-0.5">
              {currentDayData.title}
            </p>
          </div>
        </div>
      </div>

      {/* Ví Bé Mascot */}
      <ViBeGameMascot
        mood={mascotMood}
        speakerLabel={
          isSellingAnim
            ? 'Ví Bé • Đang bán hàng!'
            : confirmedRecord
            ? 'Ví Bé • Tổng kết ca sáng'
            : `Ví Bé • Ngày ${currentDayData.dayNumber}`
        }
        quote={
          isSellingAnim
            ? 'Khách đang xếp hàng mua xôi nóng hổi kìa chủ nhân ơi!'
            : confirmedRecord
            ? confirmedRecord.vibeReaction
            : currentDayData.vibeIntro
        }
      />

      {/* PHASE 1: INTERACTIVE PREP */}
      {!confirmedRecord ? (
        <div className="space-y-3">
          {/* Dynamic Cart Visual + Portion Slider */}
          <section className="bg-white rounded-[22px] p-4 fintech-card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#142348]">1. Nồi xôi hôm nay</h3>
              <span className="text-[11px] font-bold text-[#71809C] font-tabular">
                Tối đa: {maxAffordable} suất
              </span>
            </div>

            <div className="flex flex-col items-center">
              <DynamicStickyRiceCartSvg
                portions={portions + selectedTactic.extraPortions}
                weather={weather.kind}
              />
            </div>

            {/* Smooth Range Slider + +/- Stepper */}
            <div className="bg-[#F4F7FF] border border-[#DCE6FF] rounded-2xl p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-label="Giảm 5 suất"
                  disabled={portions <= 0}
                  onClick={() =>
                    setPortions((p) => Math.max(0, p - STICKY_RICE_CONFIG.portionStep))
                  }
                  className="w-9 h-9 rounded-xl bg-white border border-[#DCE6FF] text-[#2457ED] flex items-center justify-center disabled:opacity-40 active:scale-95 transition-all cursor-pointer"
                >
                  <Minus className="w-4 h-4 stroke-[2.5]" />
                </button>

                <div className="text-center">
                  <p className="text-lg font-extrabold text-[#142348] font-tabular leading-tight">
                    {portions} suất
                    {selectedTactic.extraPortions > 0 && (
                      <span className="text-xs font-extrabold text-[#0BA877]">
                        {' '}+{selectedTactic.extraPortions}
                      </span>
                    )}
                  </p>
                  <p className="text-[11px] font-semibold text-[#71809C] font-tabular">
                    Nguyên liệu + bao bì: {formatStickyRiceVnd((portions + selectedTactic.extraPortions) * unitVariableCost)}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Tăng 5 suất"
                  disabled={portions + STICKY_RICE_CONFIG.portionStep > maxAffordable}
                  onClick={() =>
                    setPortions((p) =>
                      Math.min(maxAffordable, p + STICKY_RICE_CONFIG.portionStep)
                    )
                  }
                  className="w-9 h-9 rounded-xl bg-[#2457ED] text-white flex items-center justify-center disabled:opacity-40 active:scale-95 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <input
                type="range"
                min={0}
                max={Math.max(0, maxAffordable)}
                step={STICKY_RICE_CONFIG.portionStep}
                value={Math.min(portions, maxAffordable)}
                onChange={(e) => setPortions(Number(e.target.value))}
                aria-label="Chọn số suất xôi chuẩn bị"
                className="w-full accent-[#2457ED] cursor-pointer"
              />

              <div className="grid grid-cols-5 gap-1.5">
                {STICKY_RICE_CONFIG.portionPresets.map((preset) => {
                  const disabled = preset > maxAffordable;
                  const active = portions === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      disabled={disabled}
                      onClick={() => setPortions(preset)}
                      className={`py-1.5 rounded-xl text-xs font-extrabold font-tabular transition-all border cursor-pointer ${
                        active
                          ? 'bg-[#2457ED] text-white border-[#2457ED]'
                          : disabled
                          ? 'bg-[#F1F5F9] text-[#94A3B8] border-[#E2E8F0] cursor-not-allowed'
                          : 'bg-white text-[#475569] border-[#DCE7F9] hover:border-[#2457ED]'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Price Selection + Live Break-even */}
          <section className="bg-white rounded-[22px] p-4 fintech-card space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#142348]">2. Định giá bán</h3>
              {breakEvenPortions !== null && (
                <span className="text-[11px] font-bold text-[#2457ED] bg-[#EAF3FF] px-2.5 py-0.5 rounded-full font-tabular">
                  Hòa vốn: {breakEvenPortions} suất
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {STICKY_RICE_PRICE_OPTIONS.map((opt) => {
                const isSelected = unitPrice === opt.price;
                const margin = opt.price - unitVariableCost;
                return (
                  <button
                    key={opt.price}
                    type="button"
                    onClick={() => setUnitPrice(opt.price)}
                    className={`rounded-2xl p-2.5 text-center border-2 transition-all space-y-1 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F4F7FF] border-[#2457ED]'
                        : 'bg-white border-[#DCE7F9] hover:border-[#BFD3FF]'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-extrabold text-[#142348] font-tabular whitespace-nowrap">
                      {opt.label}
                    </p>
                    <p className="text-[10px] font-bold text-[#0BA877] font-tabular whitespace-nowrap">
                      Lãi +{Math.round(margin / 1000)}k/suất
                    </p>
                    <p className="text-[10px] font-semibold text-[#71809C] font-tabular whitespace-nowrap">
                      ~{opt.baseDemand} khách
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#71809C]">{selectedPriceObj.tagline}</p>
          </section>

          {/* Daily Tactic + Launch Open Shop CTA */}
          <section className="bg-white rounded-[22px] p-4 fintech-card space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-[#142348]">3. Chiến thuật xử lý</h3>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#EA580C] bg-[#FFF4E5] px-2 py-0.5 rounded-full">
                  {currentDayData.tag}
                </span>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">{currentDayData.description}</p>
            </div>

            <div className="space-y-2">
              {currentDayData.tactics.map((tac) => {
                const preview = calculateDayUpfrontCost(
                  currentDayData,
                  portions,
                  tac,
                  gameState.cash
                );
                const isSelected = selectedTactic.id === tac.id;
                return (
                  <button
                    key={tac.id}
                    type="button"
                    disabled={!preview.canAfford}
                    onClick={() => setTacticId(tac.id)}
                    className={`w-full text-left rounded-2xl p-3 border-2 transition-all space-y-1 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F4F7FF] border-[#2457ED]'
                        : !preview.canAfford
                        ? 'bg-[#F8FAFC] border-[#E2E8F0] opacity-55 cursor-not-allowed'
                        : 'bg-white border-[#DCE7F9] hover:border-[#BFD3FF]'
                    }`}
                  >
                    <span className="text-xs font-extrabold text-[#142348] leading-snug block">
                      {tac.id}. {tac.label}
                    </span>
                    <p className="text-[11px] text-[#71809C] leading-snug">{tac.description}</p>
                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[10px] font-bold">
                      <span className="text-[#2457ED]">{tac.impactHint}</span>
                      {!preview.canAfford && (
                        <span className="text-[#F04452]">Không đủ tiền mặt</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Upfront Cost Summary */}
            <div
              className={`rounded-2xl p-3 border text-xs space-y-1 ${
                upfrontPreview.canAfford
                  ? 'bg-[#FAFBFD] border-[#DCE7F9]'
                  : 'bg-[#FEF2F2] border-[#FECACA]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#71809C] font-semibold">Tổng chi mở bán:</span>
                <span
                  className={`font-extrabold font-tabular ${
                    upfrontPreview.canAfford ? 'text-[#142348]' : 'text-[#F04452]'
                  }`}
                >
                  -{formatStickyRiceVnd(upfrontPreview.totalCost)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#71809C]">
                <span>Tiền mặt còn sau khi nhập hàng:</span>
                <span className="font-bold text-[#142348] font-tabular">
                  {formatStickyRiceVnd(Math.max(0, gameState.cash - upfrontPreview.totalCost))}
                </span>
              </div>
              {!upfrontPreview.canAfford && (
                <p className="text-[11px] font-bold text-[#F04452] flex items-center gap-1 pt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Không đủ tiền mặt! Hãy giảm số suất hoặc đổi chiến thuật.</span>
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={!upfrontPreview.canAfford}
              onClick={handleConfirmCurrentDay}
              className={`w-full py-3.5 px-4 rounded-2xl text-sm font-extrabold transition-all flex items-center justify-center gap-2 ${
                upfrontPreview.canAfford
                  ? 'bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-[1.03] text-white shadow-[0_8px_20px_-6px_rgba(36,87,237,0.45)] active:scale-[0.98] cursor-pointer'
                  : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Mở bán ca sáng (06:00 → 10:00)</span>
            </button>
          </section>
        </div>
      ) : isSellingAnim ? (
        /* PHASE 2: FAST-FORWARD SELLING SIMULATION (2.8s, WITH SKIP BUTTON) */
        <section
          role="status"
          aria-label="Đang mô phỏng ca bán sáng"
          className="relative overflow-hidden bg-white rounded-[24px] p-5 border-2 border-[#60A5FA] shadow-[0_14px_30px_-14px_rgba(36,87,237,0.35)] space-y-4 academy-fade-in"
        >
          {/* Floating Coin Popups */}
          {coinPops.map((pop) => (
            <span
              key={pop.id}
              style={{ left: `${pop.left}%` }}
              className="pointer-events-none absolute top-14 z-20 rounded-full bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] text-xs font-extrabold font-tabular px-2.5 py-0.5 shadow-sm game-coin-pop"
            >
              +{formatStickyRiceVnd(pop.amount)}
            </span>
          ))}

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2457ED] bg-[#EAF3FF] px-3 py-1 rounded-full font-tabular">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatMorningClock(sellingProgress)}</span>
            </span>

            <button
              type="button"
              onClick={() => {
                setSellingAnimDay(null);
                setCoinPops([]);
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#475569] hover:text-[#2457ED] bg-[#F1F5F9] px-3 py-1 rounded-full cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>Bỏ qua</span>
            </button>
          </div>

          <div className="flex flex-col items-center">
            <DynamicStickyRiceCartSvg
              portions={confirmedRecord.preparedPortions}
              weather={weather.kind}
              sellingProgress={sellingProgress}
            />
          </div>

          {/* Clock Progress Bar */}
          <div className="space-y-1.5">
            <div className="w-full h-2.5 rounded-full bg-[#EAF1FC] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2457ED] to-[#0BA877]"
                style={{ width: `${Math.round(sellingProgress * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-bold text-[#71809C] font-tabular">
              <span>06:00 Mở hàng</span>
              <span>08:00 Cao điểm</span>
              <span>10:00 Đóng quầy</span>
            </div>
          </div>

          {/* Live Ticking Counters */}
          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#BBF7D0] p-3">
              <p className="text-[10px] font-bold text-[#047857]">Đã bán được</p>
              <p className="text-lg font-extrabold text-[#0BA877] font-tabular">
                {Math.round(confirmedRecord.soldPortions * sellingProgress)} / {confirmedRecord.preparedPortions} suất
              </p>
            </div>
            <div className="rounded-2xl bg-[#F0F6FF] border border-[#BFDBFE] p-3">
              <p className="text-[10px] font-bold text-[#1D4ED8]">Doanh thu ca sáng</p>
              <p className="text-lg font-extrabold text-[#2457ED] font-tabular">
                +{formatStickyRiceVnd(Math.round(confirmedRecord.revenue * sellingProgress))}
              </p>
            </div>
          </div>
        </section>
      ) : (
        /* PHASE 3: CRISP DAY P&L SUMMARY */
        <section className="bg-white rounded-[24px] p-4 border-2 border-[#DCE6FF] shadow-xs space-y-3.5 academy-fade-in">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-[#142348]">
              Chốt sổ Ngày {confirmedRecord.dayNumber}
            </h3>
            <span
              className={`text-xs font-extrabold px-2.5 py-1 rounded-full font-tabular whitespace-nowrap ${
                confirmedRecord.profit >= 0
                  ? 'bg-[#ECFDF5] text-[#0BA877]'
                  : 'bg-[#FEF2F2] text-[#F04452]'
              }`}
            >
              {formatSignedStickyRiceVnd(confirmedRecord.profit)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-xl p-2 min-w-0">
              <p className="text-[10px] font-semibold text-[#71809C]">Chuẩn bị</p>
              <p className="text-sm font-extrabold text-[#142348] font-tabular">
                {confirmedRecord.preparedPortions} suất
              </p>
            </div>
            <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl p-2 min-w-0">
              <p className="text-[10px] font-semibold text-[#0BA877]">Đã bán</p>
              <p className="text-sm font-extrabold text-[#0BA877] font-tabular">
                {confirmedRecord.soldPortions} suất
              </p>
            </div>
            <div
              className={`rounded-xl p-2 border min-w-0 ${
                confirmedRecord.unsoldPortions > 0
                  ? 'bg-[#FFFBEB] border-[#FDE68A]'
                  : 'bg-[#FAFBFD] border-[#DCE7F9]'
              }`}
            >
              <p className="text-[10px] font-semibold text-[#71809C]">Xôi ế</p>
              <p
                className={`text-sm font-extrabold font-tabular ${
                  confirmedRecord.unsoldPortions > 0 ? 'text-[#D97706]' : 'text-[#142348]'
                }`}
              >
                {confirmedRecord.unsoldPortions} suất
              </p>
            </div>
          </div>

          <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-2xl p-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#71809C]">Doanh thu ({confirmedRecord.soldPortions} × {formatStickyRiceVnd(confirmedRecord.unitPrice)}):</span>
              <span className="font-extrabold text-[#0BA877] font-tabular">
                +{formatStickyRiceVnd(confirmedRecord.revenue)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#71809C]">Tổng chi phí (hàng + cố định):</span>
              <span className="font-extrabold text-[#F04452] font-tabular">
                -{formatStickyRiceVnd(confirmedRecord.totalCost)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#DCE7F9]">
              <span className="font-bold text-[#142348]">Tiền mặt cuối ngày:</span>
              <span className="font-extrabold text-[#2457ED] font-tabular">
                {formatStickyRiceVnd(confirmedRecord.endingCash)}
              </span>
            </div>
          </div>

          {confirmedRecord.unsoldPortions > 0 && (
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-2.5 text-[11px] text-[#92400E] flex items-start gap-2">
              <Package className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <span>
                Tồn {confirmedRecord.unsoldPortions} suất xôi (giá vốn {formatStickyRiceVnd(confirmedRecord.spoilageValue)} đã nằm trong tổng chi phí hôm nay).
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              playGameSound('swipe');
              onAdvanceDay();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-[1.03] text-white text-sm font-extrabold transition-all active:scale-[0.98] shadow-[0_8px_20px_-6px_rgba(36,87,237,0.45)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {gameState.currentDay < STICKY_RICE_CONFIG.totalDays
                ? `Sang Ngày ${gameState.currentDay + 1} / 7`
                : 'Xem xếp hạng & tổng kết 7 ngày'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      )}
    </div>
  );
};
