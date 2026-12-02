import React, { useEffect } from 'react';
import { Award, Lightbulb, RotateCcw, Sparkles, Trophy, ArrowLeft } from 'lucide-react';
import { GameRank } from '../../../services/hardCasesRecordsService';
import { playGameSound } from '../../../utils/gameSound';
import { ViBeGameMascot, ViBeGameMood } from './ViBeGameMascot';

export interface ResultMetricItem {
  label: string;
  value: string;
  tone?: 'blue' | 'green' | 'red' | 'amber' | 'dark';
}

export interface SparklinePoint {
  label: string;
  value: number;
}

interface GameResultScreenProps {
  rank: GameRank;
  rankTitle: string;
  summary: string;
  vibeQuote: string;
  isNewRecord?: boolean;
  metrics: readonly ResultMetricItem[];
  sparklineTitle: string;
  sparklinePoints: readonly SparklinePoint[];
  formatSparklineValue: (val: number) => string;
  lessons: readonly string[];
  /** Optional extra comparison box (e.g. Credit Card total paid vs original spent) */
  extraHighlight?: React.ReactNode;
  /** Optional collapsible detailed log of turns */
  historySection?: React.ReactNode;
  onReplay: () => void;
  onBackToHub: () => void;
}

const RANK_STYLE: Record<
  GameRank,
  {
    badgeLabel: string;
    gradient: string;
    ring: string;
    mood: ViBeGameMood;
  }
> = {
  S: {
    badgeLabel: 'HẠNG S',
    gradient: 'from-[#F59E0B] via-[#F97316] to-[#EAB308]',
    ring: 'ring-[#FDE047]/60',
    mood: 'celebrating',
  },
  A: {
    badgeLabel: 'HẠNG A',
    gradient: 'from-[#0BA877] via-[#10B981] to-[#14B8A6]',
    ring: 'ring-[#6EE7B7]/60',
    mood: 'celebrating',
  },
  B: {
    badgeLabel: 'HẠNG B',
    gradient: 'from-[#2457ED] via-[#3B82F6] to-[#60A5FA]',
    ring: 'ring-[#93C5FD]/60',
    mood: 'confident',
  },
  C: {
    badgeLabel: 'HẠNG C',
    gradient: 'from-[#D97706] via-[#F59E0B] to-[#FBBF24]',
    ring: 'ring-[#FDE68A]/60',
    mood: 'sweating',
  },
  F: {
    badgeLabel: 'THẤT BẠI',
    gradient: 'from-[#DC2626] via-[#EF4444] to-[#F87171]',
    ring: 'ring-[#FCA5A5]/60',
    mood: 'bankrupt',
  },
};

function MiniSparklineChart({
  points,
  formatValue,
}: {
  points: readonly SparklinePoint[];
  formatValue: (val: number) => string;
}) {
  if (points.length < 2) return null;

  const width = 300;
  const height = 88;
  const padX = 14;
  const padY = 14;

  const values = points.map((p) => p.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = Math.max(1, maxVal - minVal);

  const coords = points.map((p, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (p.value - minVal) / range) * (height - padY * 2);
    return { x, y, ...p };
  });

  const polylineStr = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaStr = `M ${coords[0].x.toFixed(1)},${(height - padY).toFixed(1)} L ${coords
    .map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(' L ')} L ${coords[coords.length - 1].x.toFixed(1)},${(height - padY).toFixed(1)} Z`;

  const last = points[points.length - 1];
  const first = points[0];
  const isUp = last.value >= first.value;
  const strokeColor = isUp ? '#0BA877' : '#2457ED';

  return (
    <div className="space-y-1.5">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[88px] overflow-visible"
        role="img"
        aria-label="Biểu đồ biến động tiền trong ván chơi"
      >
        <defs>
          <linearGradient id="gameSparklineFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.26" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal subtle guides */}
        <line
          x1={padX}
          y1={padY}
          x2={width - padX}
          y2={padY}
          stroke="#E2ECFC"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="#E2ECFC"
          strokeWidth="1"
        />

        {/* Gradient Area */}
        <path d={areaStr} fill="url(#gameSparklineFill)" />

        {/* Trend Polyline */}
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylineStr}
        />

        {/* Data Dots */}
        {coords.map((c, idx) => (
          <circle
            key={`${c.label}-${idx}`}
            cx={c.x}
            cy={c.y}
            r={idx === coords.length - 1 ? 4.2 : 2.8}
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth="2.2"
          />
        ))}
      </svg>

      <div className="flex items-center justify-between text-[10px] font-semibold text-[#71809C] font-tabular px-1">
        <span>
          {first.label}: <strong className="text-[#142348]">{formatValue(first.value)}</strong>
        </span>
        <span>
          {last.label}: <strong className="text-[#2457ED]">{formatValue(last.value)}</strong>
        </span>
      </div>
    </div>
  );
}

function toneClass(tone?: ResultMetricItem['tone']): string {
  if (tone === 'blue') return 'text-[#2457ED]';
  if (tone === 'green') return 'text-[#0BA877]';
  if (tone === 'red') return 'text-[#EF4444]';
  if (tone === 'amber') return 'text-[#D97706]';
  return 'text-[#142348]';
}

export const GameResultScreen: React.FC<GameResultScreenProps> = ({
  rank,
  rankTitle,
  summary,
  vibeQuote,
  isNewRecord = false,
  metrics,
  sparklineTitle,
  sparklinePoints,
  formatSparklineValue,
  lessons,
  extraHighlight,
  historySection,
  onReplay,
  onBackToHub,
}) => {
  const style = RANK_STYLE[rank];

  useEffect(() => {
    playGameSound(rank === 'F' ? 'lose' : 'win');
  }, [rank]);

  return (
    <div className="space-y-4 academy-fade-in">
      {/* Rank Hero Banner */}
      <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#123FC7] via-[#2457ED] to-[#4B89FF] text-white p-5 shadow-[0_16px_32px_-14px_rgba(18,63,199,0.58)]">
        <div className="pointer-events-none absolute -top-10 -right-8 w-32 h-32 rounded-full bg-white/15 blur-xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 w-32 h-32 rounded-full bg-[#79BDFF]/20 blur-xl" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-2.5">
          {isNewRecord && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDE047] text-[#78350F] text-[11px] font-extrabold shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Kỷ lục mới!
            </span>
          )}

          {/* Medal Circle */}
          <div
            className={`w-20 h-20 rounded-full bg-gradient-to-br ${style.gradient} ring-4 ${style.ring} flex flex-col items-center justify-center shadow-lg`}
          >
            {rank === 'S' || rank === 'A' ? (
              <Trophy className="w-5 h-5 text-white mb-0.5" />
            ) : (
              <Award className="w-5 h-5 text-white mb-0.5" />
            )}
            <span className="text-xl font-black tracking-tight leading-none text-white">
              {rank === 'F' ? '!' : rank}
            </span>
          </div>

          <div className="space-y-1">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.12em] bg-white/20 px-2.5 py-0.5 rounded-full">
              {style.badgeLabel}
            </span>
            <h2 className="text-[18px] font-extrabold leading-snug tracking-tight">
              {rankTitle}
            </h2>
            <p className="text-xs text-blue-50/95 leading-relaxed max-w-[320px] mx-auto">
              {summary}
            </p>
          </div>
        </div>
      </section>

      {/* Ví Bé Reaction */}
      <ViBeGameMascot mood={style.mood} quote={vibeQuote} />

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="fintech-card rounded-[18px] px-3.5 py-3 text-center space-y-0.5"
          >
            <p className="text-[11px] font-semibold text-[#71809C]">{m.label}</p>
            <p className={`text-[15px] font-extrabold font-tabular ${toneClass(m.tone)}`}>
              {m.value}
            </p>
          </div>
        ))}
      </div>

      {/* Extra Custom Highlight (e.g. Credit Card Total Cost vs Original Spent) */}
      {extraHighlight}

      {/* Mini SVG Sparkline Chart */}
      {sparklinePoints.length >= 2 && (
        <section className="fintech-card rounded-[22px] p-4 space-y-2">
          <h3 className="text-xs font-extrabold text-[#142348] uppercase tracking-wider">
            {sparklineTitle}
          </h3>
          <MiniSparklineChart
            points={sparklinePoints}
            formatValue={formatSparklineValue}
          />
        </section>
      )}

      {/* Concrete Personalized Financial Lessons */}
      {lessons.length > 0 && (
        <section className="rounded-[22px] bg-[#FFFBEB] border border-[#FDE68A] p-4 space-y-2">
          <div className="flex items-center gap-2 text-[#B45309]">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider">
              Bài học rút ra từ ván chơi của bạn
            </h3>
          </div>
          <ul className="space-y-1.5 text-xs text-[#78350F] leading-relaxed">
            {lessons.slice(0, 2).map((lesson, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-[#FDE68A] text-[#92400E] text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{lesson}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Optional Turn History */}
      {historySection}

      {/* Primary CTAs */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={onReplay}
          className="w-full py-3.5 px-4 rounded-[16px] bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_rgba(36,87,237,0.65)] active:scale-[0.98] transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 stroke-[2.4]" />
          <span>{rank === 'S' ? 'Chơi lại phá kỷ lục' : 'Chơi lại săn Hạng S'}</span>
        </button>

        <button
          type="button"
          onClick={onBackToHub}
          className="w-full py-3 px-4 rounded-[16px] bg-white border border-[#DCE7F9] hover:border-[#2457ED] text-[#142348] text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về Hồ sơ khó</span>
        </button>
      </div>
    </div>
  );
};
