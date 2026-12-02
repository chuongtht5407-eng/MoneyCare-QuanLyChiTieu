import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Volume2, VolumeX } from 'lucide-react';
import {
  isGameSoundMuted,
  subscribeGameSoundMute,
  toggleGameSoundMuted,
} from '../../../utils/gameSound';

export interface HudStatItem {
  id: string;
  label: string;
  /** Numeric value for smooth animated count-up / count-down */
  value: number;
  /** Formatter converting animated integer into display text (e.g., "200.000 đ" or "85%") */
  formatValue: (val: number) => string;
  /** Optional custom formatter for floating delta popup (defaults to signed formatValue) */
  formatDelta?: (delta: number) => string;
  /** Optional progress bar percentage (0..100) */
  progressPercent?: number;
  /** Visual tone */
  tone?: 'blue' | 'green' | 'amber' | 'red' | 'purple';
  /** True when metric is in a dangerous zone (triggers subtle shake + red highlight) */
  danger?: boolean;
  /** True when the metric is being affected by the currently dragged/hovered choice */
  previewAffected?: boolean;
  /** Optional hint on preview dot tone ('positive' | 'negative' | 'neutral') */
  previewDirection?: 'positive' | 'negative' | 'neutral';
  /** If true, increasing value is bad (e.g. Debt or Interest) so +delta renders red */
  invertDeltaColor?: boolean;
}

interface GameHudBarProps {
  title: string;
  progressLabel: string;
  stats: readonly HudStatItem[];
  onBack: () => void;
  /** Optional compact badge (e.g. "Tiền giả lập") */
  subtitleBadge?: string;
}

function useAnimatedValue(target: number, durationMs = 300): number {
  const [display, setDisplay] = useState<number>(target);
  const prevTargetRef = useRef<number>(target);

  useEffect(() => {
    const startVal = prevTargetRef.current;
    prevTargetRef.current = target;
    if (startVal === target) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return display;
}

const StatTile: React.FC<{ item: HudStatItem }> = ({ item }) => {
  const animatedVal = useAnimatedValue(item.value, 320);
  const prevValRef = useRef<number>(item.value);
  const [floatingDelta, setFloatingDelta] = useState<{
    key: number;
    delta: number;
  } | null>(null);
  const [shakeTick, setShakeTick] = useState<number>(0);

  useEffect(() => {
    const diff = item.value - prevValRef.current;
    prevValRef.current = item.value;
    if (diff !== 0) {
      const key = Date.now() + Math.random();
      setFloatingDelta({ key, delta: diff });
      const isBadChange = item.invertDeltaColor ? diff > 0 : diff < 0;
      if (item.danger || isBadChange) {
        setShakeTick((t) => t + 1);
      }
      const timer = window.setTimeout(() => {
        setFloatingDelta((cur) => (cur?.key === key ? null : cur));
      }, 950);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [item.value, item.danger, item.invertDeltaColor]);

  const valueColorClass = item.danger
    ? 'text-[#DC2626]'
    : item.tone === 'green'
    ? 'text-[#0BA877]'
    : item.tone === 'amber'
    ? 'text-[#D97706]'
    : item.tone === 'red'
    ? 'text-[#EF4444]'
    : item.tone === 'purple'
    ? 'text-[#7C3AED]'
    : 'text-[#2457ED]';

  const barColorClass = item.danger
    ? 'bg-[#EF4444]'
    : item.tone === 'green'
    ? 'bg-[#0BA877]'
    : item.tone === 'amber'
    ? 'bg-[#F59E0B]'
    : item.tone === 'red'
    ? 'bg-[#EF4444]'
    : item.tone === 'purple'
    ? 'bg-[#7C3AED]'
    : 'bg-[#2457ED]';

  const deltaIsGood = floatingDelta
    ? item.invertDeltaColor
      ? floatingDelta.delta < 0
      : floatingDelta.delta > 0
    : true;

  const formattedDelta = floatingDelta
    ? item.formatDelta
      ? item.formatDelta(floatingDelta.delta)
      : `${floatingDelta.delta > 0 ? '+' : '-'}${item.formatValue(Math.abs(floatingDelta.delta))}`
    : '';

  const previewDotClass =
    item.previewDirection === 'positive'
      ? 'bg-[#10B981]'
      : item.previewDirection === 'negative'
      ? 'bg-[#EF4444]'
      : 'bg-[#2457ED]';

  return (
    <div
      key={shakeTick > 0 && item.danger ? `shake-${shakeTick}` : 'static'}
      className={`relative rounded-[16px] px-2 py-2 border transition-all text-center min-w-0 ${
        item.danger
          ? 'bg-[#FFF5F5] border-[#FCA5A5] shadow-[0_0_0_2px_rgba(239,68,68,0.14)] game-danger-shake'
          : item.previewAffected
          ? 'bg-[#F0F6FF] border-[#60A5FA] shadow-[0_6px_16px_-8px_rgba(37,99,235,0.35)]'
          : 'bg-white border-[#DCE7F9]/90 shadow-[0_6px_16px_-10px_rgba(37,99,235,0.16)]'
      }`}
    >
      {/* Floating Delta Popup */}
      {floatingDelta && (
        <span
          key={floatingDelta.key}
          className={`pointer-events-none absolute -top-2 left-1/2 z-20 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-extrabold font-tabular shadow-sm game-float-delta ${
            deltaIsGood
              ? 'bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]'
              : 'bg-[#FEE2E2] text-[#DC2626] border border-[#FCA5A5]'
          }`}
        >
          {formattedDelta}
        </span>
      )}

      {/* Label + Preview Dot */}
      <div className="flex items-center justify-center gap-1 min-w-0">
        {item.previewAffected && (
          <span
            aria-label="Chỉ số sẽ thay đổi"
            className={`w-2 h-2 rounded-full shrink-0 animate-ping ${previewDotClass}`}
          />
        )}
        <p className="text-[10px] font-semibold text-[#71809C] truncate leading-tight">
          {item.label}
        </p>
      </div>

      {/* Animated Value */}
      <p
        className={`text-[12px] sm:text-[13px] font-extrabold font-tabular whitespace-nowrap truncate mt-0.5 leading-tight ${valueColorClass}`}
      >
        {item.formatValue(animatedVal)}
      </p>

      {/* Optional Mini Status Bar */}
      {typeof item.progressPercent === 'number' && (
        <div className="w-full h-1.5 bg-[#EAF1FC] rounded-full overflow-hidden mt-1.5">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColorClass}`}
            style={{ width: `${Math.max(0, Math.min(100, item.progressPercent))}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const GameHudBar: React.FC<GameHudBarProps> = ({
  title,
  progressLabel,
  stats,
  onBack,
  subtitleBadge = 'Tiền giả lập',
}) => {
  const [muted, setMuted] = useState<boolean>(() => isGameSoundMuted());

  useEffect(() => {
    return subscribeGameSoundMute(setMuted);
  }, []);

  const gridColsClass =
    stats.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3';

  return (
    <div className="space-y-2.5">
      {/* Compact Arcade Top Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#DCE7F9] text-xs font-bold text-[#142348] hover:border-[#2457ED] hover:text-[#2457ED] active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.4]" />
          <span>Hồ sơ khó</span>
        </button>

        <div className="min-w-0 flex-1 text-center">
          <p className="text-xs font-extrabold text-[#142348] truncate leading-tight">
            {title}
          </p>
          <p className="text-[10px] font-semibold text-[#71809C] truncate">
            {progressLabel} • {subtitleBadge}
          </p>
        </div>

        <button
          type="button"
          onClick={() => toggleGameSoundMuted()}
          aria-label={muted ? 'Bật âm thanh trò chơi' : 'Tắt âm thanh trò chơi'}
          aria-pressed={!muted}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all active:scale-95 cursor-pointer shrink-0 ${
            muted
              ? 'bg-[#F1F5F9] border-[#CBD5E1] text-[#64748B]'
              : 'bg-[#EAF3FF] border-[#BFDBFE] text-[#2457ED]'
          }`}
        >
          {muted ? (
            <VolumeX className="w-4 h-4 stroke-[2.2]" />
          ) : (
            <Volume2 className="w-4 h-4 stroke-[2.2]" />
          )}
        </button>
      </div>

      {/* Live Game HUD Metrics */}
      {stats.length > 0 && (
        <div className={`grid gap-2 ${gridColsClass}`}>
          {stats.map((item) => (
            <StatTile key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};
