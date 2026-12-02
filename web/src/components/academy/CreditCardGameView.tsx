import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CreditCard,
  Flame,
  Info,
  Percent,
  Receipt,
  RotateCcw,
} from 'lucide-react';
import {
  CREDIT_CARD_CONFIG,
  CREDIT_CARD_CYCLES,
  CYCLE_1_PURCHASE_ITEMS,
  ConfirmCreditCycleInput,
  CreditCardGameState,
  CreditCardPaymentPlanId,
  calculateCreditCardRank,
  calculateMinimumPayment,
  calculatePaymentQuotes,
  evaluateCreditCardOutcome,
  formatCreditVnd,
  getCreditCardCycle,
  getCreditCardCycleRecord,
} from '../../data/creditCardGame';
import { playGameSound } from '../../utils/gameSound';
import { GameHudBar, HudStatItem } from './gamekit/GameHudBar';
import { GameResultScreen, SparklinePoint } from './gamekit/GameResultScreen';
import { SwipeChoiceOption, SwipeDecisionCard } from './gamekit/SwipeDecisionCard';
import { ViBeGameMascot, ViBeGameMood } from './gamekit/ViBeGameMascot';
import { ViBeMascot } from './ViBeMascot';

interface CreditCardGameViewProps {
  gameState: CreditCardGameState;
  isNewRecord?: boolean;
  onStartGame: () => void;
  onConfirmCycle: (input: ConfirmCreditCycleInput) => void;
  onAdvanceCycle: () => void;
  onRestartGame: () => void;
  onBackToHardCases: () => void;
}

function SimulatedCreditCardHeroSvg() {
  return (
    <svg
      viewBox="0 0 138 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-24 shrink-0"
      role="img"
      aria-label="Thẻ tín dụng mô phỏng giáo dục"
    >
      <circle cx="68" cy="56" r="44" fill="#E0F2FE" />
      <rect x="16" y="28" width="104" height="62" rx="12" fill="#2457ED" />
      <rect x="16" y="42" width="104" height="10" fill="#1E3A8A" opacity="0.45" />
      <rect x="28" y="48" width="16" height="12" rx="3" fill="#FDE047" />
      <line x1="36" y1="48" x2="36" y2="60" stroke="#CA8A04" strokeWidth="1.2" />
      <text x="28" y="75" fill="#FFFFFF" fontSize="8.5" fontWeight="800" letterSpacing="1">
        DEMO CARD • 10M
      </text>
      <text x="28" y="83" fill="#BFDBFE" fontSize="6.5" fontWeight="600">
        KHÔNG PHẢI THẺ THẬT
      </text>
      <circle cx="110" cy="30" r="11" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
      <text x="110" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">
        %
      </text>
    </svg>
  );
}

function shortPaymentTitle(id: CreditCardPaymentPlanId): string {
  switch (id) {
    case 'full':
      return 'Trả 100% miễn lãi';
    case 'major':
      return 'Trả phần lớn';
    case 'minimum':
      return 'Chỉ trả tối thiểu 5%';
    case 'missed':
      return 'Trễ hạn (0 đ)';
  }
}

export const CreditCardGameView: React.FC<CreditCardGameViewProps> = ({
  gameState,
  isNewRecord = false,
  onStartGame,
  onConfirmCycle,
  onAdvanceCycle,
  onRestartGame,
  onBackToHardCases,
}) => {
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>(['course-fee']);
  const [selectedSpendOptId, setSelectedSpendOptId] = useState<string>('c2-none');
  const [previewPlanId, setPreviewPlanId] = useState<CreditCardPaymentPlanId | null>(null);
  const [limitWarning, setLimitWarning] = useState<string | null>(null);
  const [confirmRestartOpen, setConfirmRestartOpen] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const lastSubmittedKeyRef = useRef<string | null>(null);

  const currentCycleData =
    getCreditCardCycle(gameState.currentCycle) ?? CREDIT_CARD_CYCLES[0];

  useEffect(() => {
    setLimitWarning(null);
    setConfirmRestartOpen(false);
    setPreviewPlanId(null);
    lastSubmittedKeyRef.current = null;

    if (gameState.currentCycle === 1) {
      setSelectedItemIds(['course-fee']);
    } else if (gameState.currentCycle === 2) {
      setSelectedSpendOptId('c2-none');
    } else {
      setSelectedSpendOptId('c3-none');
    }

    if (topAnchorRef.current && typeof topAnchorRef.current.scrollIntoView === 'function') {
      topAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [gameState.currentCycle, gameState.status, gameState.runId]);

  const handlePreviewPlanChange = useCallback((id: CreditCardPaymentPlanId | null) => {
    setPreviewPlanId(id);
  }, []);

  const cycle1PurchasesTotal = useMemo(() => {
    return CYCLE_1_PURCHASE_ITEMS.filter((i) => selectedItemIds.includes(i.id)).reduce(
      (sum, item) => sum + item.amount,
      0
    );
  }, [selectedItemIds]);

  const cycleNewPurchases = useMemo(() => {
    if (gameState.currentCycle === 1) return cycle1PurchasesTotal;
    const found = currentCycleData.spendingOptions.find((o) => o.id === selectedSpendOptId);
    return found ? found.amount : 0;
  }, [gameState.currentCycle, cycle1PurchasesTotal, currentCycleData, selectedSpendOptId]);

  const cyclePurchaseSummary = useMemo(() => {
    if (gameState.currentCycle === 1) {
      const picked = CYCLE_1_PURCHASE_ITEMS.filter((i) => selectedItemIds.includes(i.id));
      if (picked.length === 0) return 'Không quẹt thẻ kỳ 1';
      return picked.map((p) => p.label).join(', ');
    }
    const found = currentCycleData.spendingOptions.find((o) => o.id === selectedSpendOptId);
    return found ? found.label : 'Không phát sinh chi tiêu mới';
  }, [gameState.currentCycle, selectedItemIds, currentCycleData, selectedSpendOptId]);

  const projectedStatementBalance = gameState.currentBalance + cycleNewPurchases;
  const paymentQuotes = useMemo(
    () => calculatePaymentQuotes(projectedStatementBalance),
    [projectedStatementBalance]
  );
  const previewQuote = useMemo(
    () => paymentQuotes.find((q) => q.id === previewPlanId) ?? null,
    [paymentQuotes, previewPlanId]
  );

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

          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0369A1] bg-[#E0F2FE] border border-[#BAE6FD] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
            Vuốt thẻ lãi kép
          </span>
        </div>

        <section className="bg-white rounded-[24px] p-4 sm:p-5 fintech-card text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <SimulatedCreditCardHeroSvg />
            <ViBeMascot variant="hero" className="w-24 h-22 shrink-0" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#142348] tracking-tight">
              Thẻ tín dụng không phải tiền miễn phí
            </h2>
            <p className="text-xs font-extrabold text-[#EA580C]">
              &ldquo;{CREDIT_CARD_CONFIG.subtitle}&rdquo;
            </p>
            <p className="text-xs sm:text-[13px] text-[#71809C] leading-relaxed pt-1">
              Trải nghiệm trực quan <strong>3 kỳ sao kê</strong> với hạn mức demo <strong>10.000.000 đ</strong> và ngân sách trả thẻ <strong>4.500.000 đ/kỳ</strong>: xem lãi kép 2%/tháng ăn mòn ví ra sao nếu chỉ trả tối thiểu!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-[#E0F2FE]/70 border border-[#BAE6FD] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <CreditCard className="w-4 h-4 text-[#0369A1] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#0369A1] tabular-nums whitespace-nowrap">
                10.000.000 đ
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Hạn mức demo</p>
            </div>

            <div className="bg-[#F4F7FF] border border-[#DCE6FF] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Calendar className="w-4 h-4 text-[#2457ED] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#142348] tabular-nums whitespace-nowrap">
                3 kỳ sao kê
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Thời lượng</p>
            </div>

            <div className="bg-[#FFF4E5] border border-[#FED7AA] rounded-2xl px-1.5 py-2.5 space-y-1 min-w-0">
              <Percent className="w-4 h-4 text-[#EA580C] mx-auto" />
              <p className="text-xs sm:text-sm font-extrabold text-[#EA580C] tabular-nums whitespace-nowrap">
                2%/tháng
              </p>
              <p className="text-[10px] font-semibold text-[#71809C]">Lãi mô phỏng</p>
            </div>
          </div>

          <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-2xl p-3.5 text-left space-y-1.5 text-xs text-[#475569]">
            <p className="font-extrabold text-[#142348]">Quy tắc mô phỏng giáo dục (minh bạch):</p>
            <ul className="space-y-1 list-disc pl-4">
              <li>
                <strong>Hạng S:</strong> Chi tiêu thiết yếu trong ngân sách 4,5 triệu/kỳ và trả 100% đúng hạn → <strong>0 đ lãi, 0 đ phí</strong>.
              </li>
              <li>
                <strong>Hiệu ứng lãi kép:</strong> Lãi đơn giản hóa 2%/tháng tính trên dư nợ chưa trả (KHÔNG tính trên hạn mức). Trả dưới mức tối thiểu 5% bị phí trễ hạn 200.000 đ.
              </li>
              <li>
                Tuyệt đối không dùng thẻ thật. Lưu cục bộ trên thiết bị, chơi mượt khi ngoại tuyến.
              </li>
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
            <CreditCard className="w-4 h-4 shrink-0" />
            <span>Bắt đầu 3 kỳ sao kê</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      </div>
    );
  }

  // =========================================================================
  // SCREEN C: RESULT SCREEN (With Total Actual Cost vs Original Spent comparison!)
  // =========================================================================
  if (gameState.status === 'completed') {
    const outcome = evaluateCreditCardOutcome(gameState);
    const rankSummary = calculateCreditCardRank(gameState);

    const sparklinePoints: SparklinePoint[] = [
      { label: 'Mở thẻ', value: 0 },
      ...gameState.history.map((h) => ({
        label: `Kỳ ${h.cycleNumber}`,
        value: h.closingBalance,
      })),
    ];

    const extraHighlight = (
      <section
        className={`rounded-[22px] p-4 border space-y-2.5 ${
          rankSummary.extraCostFromInterestAndFees > 0
            ? 'bg-[#FFF5F5] border-[#FECACA]'
            : 'bg-[#ECFDF5] border-[#BBF7D0]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#142348]">
            So sánh Tiền mua ban đầu vs Thực tế phải gánh
          </h3>
          <span
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full font-tabular ${
              rankSummary.extraCostFromInterestAndFees > 0
                ? 'bg-[#FEE2E2] text-[#DC2626]'
                : 'bg-[#DCFCE7] text-[#15803D]'
            }`}
          >
            {rankSummary.extraCostFromInterestAndFees > 0
              ? `Đội thêm +${formatCreditVnd(rankSummary.extraCostFromInterestAndFees)}`
              : 'Miễn lãi 0 đ'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-center">
          <div className="bg-white rounded-2xl p-3 border border-[#DCE7F9]">
            <p className="text-[10px] font-bold text-[#71809C]">Tiền mua hàng ban đầu</p>
            <p className="text-sm font-extrabold text-[#142348] font-tabular mt-0.5">
              {formatCreditVnd(gameState.totalSpent)}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-3 border border-[#DCE7F9]">
            <p className="text-[10px] font-bold text-[#71809C]">Tổng thực tế phải gánh</p>
            <p
              className={`text-sm font-extrabold font-tabular mt-0.5 ${
                rankSummary.extraCostFromInterestAndFees > 0
                  ? 'text-[#DC2626]'
                  : 'text-[#0BA877]'
              }`}
            >
              {formatCreditVnd(rankSummary.totalActualCost)}
            </p>
          </div>
        </div>
        <p className="text-[11px] text-[#475569] leading-relaxed">
          {rankSummary.extraCostFromInterestAndFees > 0
            ? `Bạn đã trả ${formatCreditVnd(gameState.totalPaid)} và vẫn còn nợ ${formatCreditVnd(gameState.currentBalance)} — tổng cộng mất thêm ${formatCreditVnd(rankSummary.extraCostFromInterestAndFees)} tiền lãi & phí so với giá mua ban đầu!`
            : 'Bạn trả đúng bằng giá trị món hàng đã mua, không biếu không ngân hàng một đồng lãi hay phí trễ hạn nào!'}
        </p>
      </section>
    );

    const historySection = (
      <section className="bg-white rounded-[22px] p-4 fintech-card space-y-2.5">
        <button
          type="button"
          onClick={() => setShowHistory((prev) => !prev)}
          className="w-full flex items-center justify-between text-xs font-extrabold text-[#142348] cursor-pointer"
        >
          <span>Chi tiết 3 kỳ sao kê</span>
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
                key={item.cycleNumber}
                className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-xl p-2.5 text-xs flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#142348]">
                    Kỳ {item.cycleNumber} (Hạn {item.dueDateLabel})
                  </p>
                  <p className="text-[11px] text-[#71809C] truncate">
                    Sao kê {formatCreditVnd(item.statementBalance)} • Trả {formatCreditVnd(item.paymentAmount)}
                  </p>
                </div>
                <div className="text-right shrink-0 font-tabular whitespace-nowrap">
                  <p
                    className={`font-extrabold ${
                      item.interestCharged + item.lateFeeCharged > 0
                        ? 'text-[#EA580C]'
                        : 'text-[#0BA877]'
                    }`}
                  >
                    Lãi/phí: {formatCreditVnd(item.interestCharged + item.lateFeeCharged)}
                  </p>
                  <p className="text-[10px] font-semibold text-[#71809C]">
                    Nợ cuối kỳ: {formatCreditVnd(item.closingBalance)}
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
              label: 'Tổng đã chi',
              value: formatCreditVnd(gameState.totalSpent),
              tone: 'dark',
            },
            {
              label: 'Tổng đã trả',
              value: formatCreditVnd(gameState.totalPaid),
              tone: 'green',
            },
            {
              label: 'Tổng lãi & phí',
              value: formatCreditVnd(rankSummary.extraCostFromInterestAndFees),
              tone: rankSummary.extraCostFromInterestAndFees > 0 ? 'red' : 'green',
            },
            {
              label: 'Dư nợ còn lại',
              value: formatCreditVnd(gameState.currentBalance),
              tone: gameState.currentBalance > 0 ? 'red' : 'blue',
            },
          ]}
          sparklineTitle="Biến động dư nợ thẻ qua 3 kỳ sao kê"
          sparklinePoints={sparklinePoints}
          formatSparklineValue={formatCreditVnd}
          lessons={rankSummary.lessons}
          extraHighlight={extraHighlight}
          historySection={historySection}
          onReplay={onRestartGame}
          onBackToHub={onBackToHardCases}
        />

        <div className="bg-white border border-[#DCE7F9] rounded-2xl p-3 text-[11px] text-[#71809C] flex items-start gap-2">
          <Info className="w-4 h-4 text-[#2457ED] shrink-0 mt-0.5" />
          <span>
            Mô phỏng giáo dục (lãi suất đơn giản hóa 2%/tháng). Tiến độ & kỷ lục lưu trên thiết bị này.
          </span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN B: INTERACTIVE SPENDING + SWIPE PAYMENT PLAN + SNOWBALL ALERT
  // =========================================================================
  const confirmedRecord = getCreditCardCycleRecord(gameState, gameState.currentCycle);
  const currentMinPay = calculateMinimumPayment(projectedStatementBalance);

  const toggleCycle1Item = (itemId: string, itemAmount: number) => {
    setLimitWarning(null);
    setSelectedItemIds((prev) => {
      if (prev.includes(itemId)) {
        playGameSound('swipe');
        return prev.filter((id) => id !== itemId);
      }
      const nextTotal = cycle1PurchasesTotal + itemAmount;
      if (gameState.currentBalance + nextTotal > gameState.creditLimit) {
        playGameSound('warning');
        setLimitWarning(
          `Không thể chọn thêm vì tổng quẹt (${formatCreditVnd(nextTotal)}) vượt hạn mức ${formatCreditVnd(gameState.creditLimit)}!`
        );
        return prev;
      }
      playGameSound('spend');
      return [...prev, itemId];
    });
  };

  const handleSelectPaymentPlan = (planId: CreditCardPaymentPlanId) => {
    if (confirmedRecord) return;
    const chosenQuote = paymentQuotes.find((q) => q.id === planId);
    if (!chosenQuote || !chosenQuote.available) return;
    if (gameState.currentBalance + cycleNewPurchases > gameState.creditLimit) {
      setLimitWarning('Tổng dư nợ vượt hạn mức thẻ cho phép.');
      return;
    }

    const submitKey = `${gameState.runId}:${gameState.currentCycle}`;
    if (lastSubmittedKeyRef.current === submitKey) return;
    lastSubmittedKeyRef.current = submitKey;

    if (chosenQuote.projectedInterest + chosenQuote.projectedLateFee > 0) {
      playGameSound('warning');
    } else {
      playGameSound('coin');
    }

    onConfirmCycle({
      cycleNumber: gameState.currentCycle,
      newPurchases: cycleNewPurchases,
      purchaseSummary: cyclePurchaseSummary,
      paymentPlanId: planId,
    });
  };

  const totalFeesAndInterest = gameState.totalInterest + gameState.totalLateFees;
  const previewAddsFeeOrInterest =
    previewQuote !== null &&
    previewQuote.projectedInterest + previewQuote.projectedLateFee > 0;

  const hudStats: HudStatItem[] = [
    {
      id: 'balance',
      label: 'Dư nợ thẻ',
      value: gameState.currentBalance,
      formatValue: formatCreditVnd,
      progressPercent: Math.min(100, Math.round((gameState.currentBalance / gameState.creditLimit) * 100)),
      tone: gameState.currentBalance > 0 ? 'red' : 'green',
      danger: gameState.currentBalance >= CREDIT_CARD_CONFIG.highRiskBalanceThreshold,
      invertDeltaColor: true,
      previewAffected: previewQuote !== null,
      previewDirection:
        previewQuote && previewQuote.projectedClosingBalance === 0 ? 'positive' : 'negative',
    },
    {
      id: 'interest',
      label: 'Lãi & Phí',
      value: totalFeesAndInterest,
      formatValue: formatCreditVnd,
      tone: totalFeesAndInterest > 0 ? 'red' : 'green',
      danger: totalFeesAndInterest > 0,
      invertDeltaColor: true,
      previewAffected: previewAddsFeeOrInterest,
      previewDirection: 'negative',
    },
    {
      id: 'avail',
      label: 'Khả dụng',
      value: gameState.availableLimit,
      formatValue: formatCreditVnd,
      tone: 'blue',
      danger: gameState.availableLimit < 2_000_000,
    },
    {
      id: 'budget',
      label: 'Ngân sách/kỳ',
      value: CREDIT_CARD_CONFIG.monthlyPaymentBudget,
      formatValue: formatCreditVnd,
      tone: 'green',
    },
  ];

  let mascotMood: ViBeGameMood = 'confident';
  if (confirmedRecord) {
    if (confirmedRecord.lateFeeCharged > 0) {
      mascotMood = 'bankrupt';
    } else if (confirmedRecord.interestCharged > 0) {
      mascotMood = 'sweating';
    } else {
      mascotMood = 'celebrating';
    }
  } else if (previewQuote) {
    mascotMood =
      previewQuote.projectedLateFee > 0
        ? 'bankrupt'
        : previewQuote.projectedInterest > 0
        ? 'sweating'
        : 'celebrating';
  } else if (projectedStatementBalance > CREDIT_CARD_CONFIG.monthlyPaymentBudget) {
    mascotMood = 'sweating';
  } else {
    mascotMood = 'thinking';
  }

  const swipePaymentOptions: SwipeChoiceOption<CreditCardPaymentPlanId>[] = paymentQuotes.map(
    (q) => ({
      id: q.id,
      shortLabel: shortPaymentTitle(q.id),
      label: q.label,
      description: q.description,
      impactHint:
        q.projectedInterest + q.projectedLateFee === 0
          ? '0 đ lãi • 0 đ phí'
          : `+${formatCreditVnd(q.projectedInterest + q.projectedLateFee)} lãi/phí`,
      tone:
        q.projectedLateFee > 0
          ? 'danger'
          : q.projectedInterest > 0
          ? 'warning'
          : 'success',
      disabled: !q.available,
      disabledReason: q.disabledReason,
    })
  );

  return (
    <div ref={topAnchorRef} className="space-y-3 academy-tab-enter scroll-mt-4">
      <GameHudBar
        title="Thẻ tín dụng – 3 kỳ sao kê"
        progressLabel={`Kỳ ${gameState.currentCycle}/3 • Hạn ${currentCycleData.dueDateLabel}`}
        stats={hudStats}
        onBack={onBackToHardCases}
      />

      {/* 3-Cycle Progress + Restart */}
      <div className="flex items-center gap-2">
        <div className="flex-1 grid grid-cols-3 gap-2">
          {CREDIT_CARD_CYCLES.map((c) => {
            const isDone = gameState.history.some((r) => r.cycleNumber === c.cycleNumber);
            const isCurrent = c.cycleNumber === gameState.currentCycle;
            return (
              <div
                key={c.cycleNumber}
                className={`h-2 rounded-full transition-all ${
                  isDone ? 'bg-[#0BA877]' : isCurrent ? 'bg-[#0284C7]' : 'bg-[#DCE6FF]'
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
            Chơi lại Thẻ tín dụng từ Kỳ 1 với hạn mức 10.000.000 đ?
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

      {/* Ví Bé Mascot */}
      <ViBeGameMascot
        mood={mascotMood}
        speakerLabel={
          confirmedRecord
            ? `Ví Bé • Kết quả Kỳ ${confirmedRecord.cycleNumber}`
            : `Ví Bé • Kỳ ${gameState.currentCycle}`
        }
        quote={
          confirmedRecord
            ? confirmedRecord.vibeReaction
            : previewQuote && previewAddsFeeOrInterest
            ? `Cẩn thận! Chọn cách này sẽ phát sinh ngay +${formatCreditVnd(previewQuote.projectedInterest + previewQuote.projectedLateFee)} tiền lãi & phí đó!`
            : currentCycleData.vibeIntro
        }
      />

      {!confirmedRecord ? (
        <div className="space-y-3">
          {/* Step 1: Spending Decision */}
          <section className="bg-white rounded-[22px] p-4 fintech-card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#142348]">
                1. Quẹt thẻ trong Kỳ {gameState.currentCycle}
              </h3>
              <span className="text-[11px] font-extrabold text-[#2457ED] bg-[#EAF3FF] px-2.5 py-0.5 rounded-full font-tabular">
                Sao kê: {formatCreditVnd(projectedStatementBalance)}
              </span>
            </div>

            {gameState.currentCycle === 1 ? (
              <div className="space-y-2">
                {CYCLE_1_PURCHASE_ITEMS.map((item) => {
                  const checked = selectedItemIds.includes(item.id);
                  const wouldExceed =
                    !checked &&
                    gameState.currentBalance + cycle1PurchasesTotal + item.amount >
                      gameState.creditLimit;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCycle1Item(item.id, item.amount)}
                      className={`w-full text-left rounded-2xl p-2.5 border-2 transition-all space-y-0.5 cursor-pointer ${
                        checked
                          ? 'bg-[#F4F7FF] border-[#2457ED]'
                          : wouldExceed
                          ? 'bg-[#FEF2F2]/60 border-[#FECACA]'
                          : 'bg-white border-[#DCE7F9] hover:border-[#BFD3FF]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                              checked
                                ? 'bg-[#2457ED] border-[#2457ED] text-white'
                                : 'bg-white border-[#CBD5E1]'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                          <span className="text-xs font-extrabold text-[#142348] leading-snug">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-xs font-extrabold text-[#F04452] bg-[#FEF2F2] px-2 py-0.5 rounded-lg font-tabular whitespace-nowrap shrink-0">
                          {formatCreditVnd(item.amount)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#71809C] pl-7 leading-snug">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                {currentCycleData.spendingOptions.map((opt) => {
                  const isSelected = selectedSpendOptId === opt.id;
                  const exceedsLimit =
                    gameState.currentBalance + opt.amount > gameState.creditLimit;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={exceedsLimit}
                      onClick={() => {
                        playGameSound('swipe');
                        setLimitWarning(null);
                        setSelectedSpendOptId(opt.id);
                      }}
                      className={`w-full text-left rounded-2xl p-3 border-2 transition-all space-y-1 cursor-pointer ${
                        isSelected
                          ? 'bg-[#F4F7FF] border-[#2457ED]'
                          : exceedsLimit
                          ? 'bg-[#F8FAFC] border-[#E2E8F0] opacity-55 cursor-not-allowed'
                          : 'bg-white border-[#DCE7F9] hover:border-[#BFD3FF]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#142348] leading-snug">
                          {opt.label}
                        </span>
                        <span className="text-xs font-extrabold text-[#2457ED] font-tabular whitespace-nowrap shrink-0">
                          {opt.amount > 0 ? `+${formatCreditVnd(opt.amount)}` : '0 đ'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#71809C] leading-snug">{opt.description}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {limitWarning && (
              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-2.5 text-xs font-bold text-[#DC2626] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{limitWarning}</span>
              </div>
            )}

            {/* Compact Statement Summary Strip */}
            <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-xl p-2.5 text-[11px] flex flex-wrap items-center justify-between gap-2 font-tabular">
              <span className="text-[#475569]">
                Tối thiểu 5%: <strong className="text-[#EA580C]">{formatCreditVnd(currentMinPay)}</strong>
              </span>
              <span
                className={
                  projectedStatementBalance > CREDIT_CARD_CONFIG.monthlyPaymentBudget
                    ? 'font-extrabold text-[#DC2626]'
                    : 'font-bold text-[#0BA877]'
                }
              >
                {projectedStatementBalance > CREDIT_CARD_CONFIG.monthlyPaymentBudget
                  ? 'Vượt ngân sách 4,5tr — không thể trả 100%!'
                  : 'Trong ngân sách trả 100% miễn lãi'}
              </span>
            </div>
          </section>

          {/* Compound Interest Snowball Visual Alert when previewing risky plan */}
          {previewQuote && previewAddsFeeOrInterest && (
            <div
              role="alert"
              className="rounded-2xl bg-[#FFF5F5] border-2 border-[#FCA5A5] p-3 flex items-start gap-2.5 text-xs text-[#991B1B] academy-fade-in"
            >
              <Flame className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-extrabold">Cảnh báo hiệu ứng quả cầu tuyết lãi kép!</p>
                <p className="text-[11px] leading-snug">
                  Lãi giả lập 2%: <strong>+{formatCreditVnd(previewQuote.projectedInterest)}</strong>
                  {previewQuote.projectedLateFee > 0 && (
                    <>
                      {' '}• Phí trễ hạn: <strong>+{formatCreditVnd(previewQuote.projectedLateFee)}</strong>
                    </>
                  )}
                  {' '}→ Nợ chuyển sang kỳ sau phình lên{' '}
                  <strong>{formatCreditVnd(previewQuote.projectedClosingBalance)}</strong>!
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Interactive Swipe Card for Payment Plan */}
          <SwipeDecisionCard
            turnKey={`${gameState.runId}-cycle-${gameState.currentCycle}-${projectedStatementBalance}`}
            tag={`Thanh toán Kỳ ${gameState.currentCycle}`}
            stepLabel={`Sao kê ${formatCreditVnd(projectedStatementBalance)}`}
            title={`2. Chọn cách thanh toán hạn ${currentCycleData.dueDateLabel}`}
            description={`Dư nợ sao kê hiện tại là ${formatCreditVnd(projectedStatementBalance)} (gồm dư nợ cũ ${formatCreditVnd(gameState.currentBalance)} + quẹt mới ${formatCreditVnd(cycleNewPurchases)}). Vuốt thẻ hoặc chạm phương án bên dưới!`}
            options={swipePaymentOptions}
            onSelectOption={handleSelectPaymentPlan}
            onPreviewOptionChange={handlePreviewPlanChange}
          />
        </div>
      ) : (
        /* POST-CONFIRM STATEMENT RECEIPT */
        <section className="bg-white rounded-[24px] p-4 border-2 border-[#DCE6FF] shadow-xs space-y-3.5 academy-fade-in">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-[#2457ED]" />
              <h3 className="text-sm font-extrabold text-[#142348]">
                Biên lai sao kê Kỳ {confirmedRecord.cycleNumber}
              </h3>
            </div>
            <span
              className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap ${
                confirmedRecord.interestCharged + confirmedRecord.lateFeeCharged === 0
                  ? 'bg-[#ECFDF5] text-[#0BA877]'
                  : 'bg-[#FEF2F2] text-[#F04452]'
              }`}
            >
              {confirmedRecord.interestCharged + confirmedRecord.lateFeeCharged === 0
                ? 'Miễn lãi 0 đ'
                : `+${formatCreditVnd(confirmedRecord.interestCharged + confirmedRecord.lateFeeCharged)} lãi/phí`}
            </span>
          </div>

          <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-2xl p-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#71809C]">Dư nợ sao kê kỳ này:</span>
              <span className="font-bold text-[#142348] font-tabular">
                {formatCreditVnd(confirmedRecord.statementBalance)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#71809C]">Đã thanh toán:</span>
              <span className="font-bold text-[#0BA877] font-tabular">
                -{formatCreditVnd(confirmedRecord.paymentAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#71809C]">Lãi 2% trên dư nợ chưa trả:</span>
              <span className="font-bold text-[#EA580C] font-tabular">
                +{formatCreditVnd(confirmedRecord.interestCharged)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#71809C]">Phí trễ hạn:</span>
              <span className="font-bold text-[#F04452] font-tabular">
                +{formatCreditVnd(confirmedRecord.lateFeeCharged)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#DCE7F9]">
              <span className="font-extrabold text-[#142348]">Dư nợ chuyển kỳ sau:</span>
              <span className="font-extrabold text-[#2457ED] font-tabular">
                {formatCreditVnd(confirmedRecord.closingBalance)}
              </span>
            </div>
          </div>

          {confirmedRecord.interestCharged + confirmedRecord.lateFeeCharged > 0 && (
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-2.5 text-[11px] text-[#92400E] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <span>
                Phần dư nợ chưa trả ({formatCreditVnd(confirmedRecord.unpaidAfterPayment)}) đã sinh lãi kép. Kỳ sau ưu tiên dừng quẹt thêm để cắt đứt vòng xoáy nợ!
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              playGameSound('swipe');
              onAdvanceCycle();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-[1.03] text-white text-sm font-extrabold transition-all active:scale-[0.98] shadow-[0_8px_20px_-6px_rgba(36,87,237,0.45)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {gameState.currentCycle < CREDIT_CARD_CONFIG.totalCycles
                ? `Sang Kỳ sao kê ${gameState.currentCycle + 1} / 3`
                : 'Xem xếp hạng & so sánh chi phí'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      )}
    </div>
  );
};
