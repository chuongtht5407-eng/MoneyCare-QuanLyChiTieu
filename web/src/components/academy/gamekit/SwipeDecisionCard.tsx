import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Check, Hand } from 'lucide-react';
import { playGameSound } from '../../../utils/gameSound';

export interface SwipeChoiceOption<TId extends string = string> {
  id: TId;
  /** Short punchy title displayed on swipe stamp & button */
  shortLabel: string;
  /** Full option title */
  label: string;
  /** Detailed description */
  description: string;
  /** Concise financial/stat hint pill (e.g. "-25.000 đ • Đủ bữa") */
  impactHint: string;
  /** Optional tone for button & stamp accent */
  tone?: 'primary' | 'danger' | 'success' | 'warning';
  /** Disabled state (e.g. cannot pay full balance over budget) */
  disabled?: boolean;
  disabledReason?: string;
}

interface SwipeDecisionCardProps<TId extends string = string> {
  /** Unique turn key (e.g., "boss-day-1") to reset drag state cleanly on new turn */
  turnKey: string;
  tag: string;
  stepLabel: string;
  title: string;
  description: string;
  /** 2 or 3 options: [0] = Swipe Left, [1] = Swipe Right, [2] = Optional 3rd pill/swipe-up */
  options: readonly SwipeChoiceOption<TId>[];
  disabled?: boolean;
  onSelectOption: (optionId: TId) => void;
  onPreviewOptionChange?: (optionId: TId | null) => void;
}

const SWIPE_THRESHOLD_PX = 68;
const SWIPE_UP_THRESHOLD_PX = 76;

function stampAccentClasses(tone?: SwipeChoiceOption['tone']): string {
  if (tone === 'danger') return 'bg-[#FEE2E2]/95 border-[#EF4444] text-[#B91C1C]';
  if (tone === 'success') return 'bg-[#DCFCE7]/95 border-[#10B981] text-[#047857]';
  if (tone === 'warning') return 'bg-[#FEF3C7]/95 border-[#F59E0B] text-[#B45309]';
  return 'bg-[#EAF3FF]/95 border-[#2457ED] text-[#1D4ED8]';
}

export function SwipeDecisionCard<TId extends string = string>({
  turnKey,
  tag,
  stepLabel,
  title,
  description,
  options,
  disabled = false,
  onSelectOption,
  onPreviewOptionChange,
}: SwipeDecisionCardProps<TId>) {
  const leftOpt = options[0];
  const rightOpt = options[1];
  const thirdOpt = options[2];
  const extraOpts = options.slice(3);

  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [flyOutDir, setFlyOutDir] = useState<'left' | 'right' | 'up' | null>(null);
  const [hoveredId, setHoveredId] = useState<TId | null>(null);

  const pointerStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const commitLockRef = useRef<boolean>(false);

  // Reset state cleanly whenever turn changes
  useEffect(() => {
    commitLockRef.current = false;
    pointerStartRef.current = null;
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    setFlyOutDir(null);
    setHoveredId(null);
    onPreviewOptionChange?.(null);
  }, [turnKey, onPreviewOptionChange]);

  const activeSwipeDir: 'left' | 'right' | 'up' | null =
    dragOffset.x <= -22 && leftOpt && !leftOpt.disabled
      ? 'left'
      : dragOffset.x >= 22 && rightOpt && !rightOpt.disabled
      ? 'right'
      : thirdOpt && !thirdOpt.disabled && dragOffset.y <= -34 && Math.abs(dragOffset.x) < 42
      ? 'up'
      : null;

  const previewedId: TId | null =
    activeSwipeDir === 'left'
      ? leftOpt?.id ?? null
      : activeSwipeDir === 'right'
      ? rightOpt?.id ?? null
      : activeSwipeDir === 'up'
      ? thirdOpt?.id ?? null
      : hoveredId;

  useEffect(() => {
    onPreviewOptionChange?.(previewedId);
  }, [previewedId, onPreviewOptionChange]);

  const commitChoice = (opt: SwipeChoiceOption<TId> | undefined, dir: 'left' | 'right' | 'up') => {
    if (!opt || opt.disabled || disabled || commitLockRef.current) return;
    commitLockRef.current = true;
    playGameSound('swipe');
    setFlyOutDir(dir);
    setIsDragging(false);
    onPreviewOptionChange?.(null);

    window.setTimeout(() => {
      onSelectOption(opt.id);
    }, 150);
  };

  // Keyboard support (ArrowLeft / ArrowRight on desktop)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled || commitLockRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowLeft' && leftOpt && !leftOpt.disabled) {
        e.preventDefault();
        commitChoice(leftOpt, 'left');
      } else if (e.key === 'ArrowRight' && rightOpt && !rightOpt.disabled) {
        e.preventDefault();
        commitChoice(rightOpt, 'right');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, leftOpt?.id, leftOpt?.disabled, rightOpt?.id, rightOpt?.disabled, turnKey]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || commitLockRef.current) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture unavailable
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current || disabled || commitLockRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    // Clamp vertical movement to keep card centered and allow natural scroll unless intentional swipe-up
    const clampedX = Math.max(-140, Math.min(140, dx));
    const clampedY = thirdOpt ? Math.max(-100, Math.min(28, dy * 0.55)) : Math.max(-24, Math.min(24, dy * 0.25));
    setDragOffset({ x: clampedX, y: clampedY });
  };

  const handlePointerRelease = () => {
    if (!pointerStartRef.current) return;
    pointerStartRef.current = null;
    setIsDragging(false);

    if (dragOffset.x <= -SWIPE_THRESHOLD_PX && leftOpt && !leftOpt.disabled) {
      commitChoice(leftOpt, 'left');
      return;
    }
    if (dragOffset.x >= SWIPE_THRESHOLD_PX && rightOpt && !rightOpt.disabled) {
      commitChoice(rightOpt, 'right');
      return;
    }
    if (
      thirdOpt &&
      !thirdOpt.disabled &&
      dragOffset.y <= -SWIPE_UP_THRESHOLD_PX &&
      Math.abs(dragOffset.x) < 48
    ) {
      commitChoice(thirdOpt, 'up');
      return;
    }

    // Spring smoothly back to center
    setDragOffset({ x: 0, y: 0 });
  };

  const computeTransform = (): string => {
    if (flyOutDir === 'left') return 'translate3d(-120%, 10px, 0) rotate(-14deg)';
    if (flyOutDir === 'right') return 'translate3d(120%, 10px, 0) rotate(14deg)';
    if (flyOutDir === 'up') return 'translate3d(0, -110%, 0) scale(0.95)';
    const rot = dragOffset.x * 0.055;
    return `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${rot.toFixed(2)}deg)`;
  };

  const swipeProgress = Math.min(
    1,
    activeSwipeDir === 'up'
      ? Math.abs(dragOffset.y) / SWIPE_UP_THRESHOLD_PX
      : Math.abs(dragOffset.x) / SWIPE_THRESHOLD_PX
  );

  return (
    <div className="space-y-3 select-none">
      {/* Interactive Swipe Deck Container */}
      <div className="relative pt-1">
        {/* Stacked card depth effect underneath */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-3 bottom-[-6px] rounded-[24px] bg-[#DCEBFF]/75 border border-[#C7DDFC]"
        />

        {/* Active Draggable Decision Card */}
        <div
          role="region"
          aria-label={`Thẻ quyết định ${stepLabel}: ${title}`}
          data-swipe-card={turnKey}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerRelease}
          onPointerCancel={handlePointerRelease}
          style={{
            transform: computeTransform(),
            opacity: flyOutDir ? 0 : 1,
            transition: isDragging
              ? 'none'
              : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out',
            touchAction: 'pan-y',
          }}
          className={`relative z-10 rounded-[24px] bg-white border-2 p-4 shadow-[0_14px_30px_-14px_rgba(18,63,199,0.28)] cursor-grab active:cursor-grabbing ${
            activeSwipeDir === 'left'
              ? 'border-[#3B82F6]'
              : activeSwipeDir === 'right'
              ? 'border-[#10B981]'
              : activeSwipeDir === 'up'
              ? 'border-[#F59E0B]'
              : 'border-[#DCE7F9]'
          }`}
        >
          {/* Floating Swipe Choice Stamp Overlay */}
          {activeSwipeDir && (
            <div
              style={{ opacity: Math.max(0.35, swipeProgress) }}
              className={`pointer-events-none absolute inset-x-3 top-3 z-20 rounded-[14px] border-2 px-3 py-2 text-center shadow-md ${stampAccentClasses(
                activeSwipeDir === 'left'
                  ? leftOpt?.tone
                  : activeSwipeDir === 'right'
                  ? rightOpt?.tone
                  : thirdOpt?.tone
              )}`}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wider">
                {activeSwipeDir === 'left'
                  ? '← Thả tay để chọn Trái'
                  : activeSwipeDir === 'right'
                  ? 'Thả tay để chọn Phải →'
                  : '↑ Thả tay để chọn Phương án 3'}
              </p>
              <p className="text-xs font-extrabold leading-snug mt-0.5">
                {activeSwipeDir === 'left'
                  ? leftOpt?.shortLabel
                  : activeSwipeDir === 'right'
                  ? rightOpt?.shortLabel
                  : thirdOpt?.shortLabel}
              </p>
            </div>
          )}

          {/* Card Header */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF] px-2.5 py-0.5 rounded-full">
              {tag}
            </span>
            <span className="text-[11px] font-bold text-[#71809C] font-tabular">
              {stepLabel}
            </span>
          </div>

          {/* Scenario Title & Narrative */}
          <div className="mt-2.5 space-y-1.5">
            <h3 className="text-[16px] font-extrabold text-[#142348] leading-snug tracking-[-0.015em]">
              {title}
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">{description}</p>
          </div>

          {/* Subtle Swipe Hint Bar inside card */}
          <div className="mt-3.5 pt-2.5 border-t border-[#EDF3FC] flex items-center justify-between gap-1 text-[10px] font-bold text-[#71809C]">
            <span className="inline-flex items-center gap-1 truncate max-w-[42%]">
              <ArrowLeft className="w-3 h-3 text-[#2457ED] shrink-0" />
              <span className="truncate">{leftOpt?.shortLabel ?? 'Trái'}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#94A3B8] shrink-0">
              <Hand className="w-3 h-3" />
              <span>Vuốt thẻ</span>
            </span>
            <span className="inline-flex items-center gap-1 justify-end truncate max-w-[42%]">
              <span className="truncate">{rightOpt?.shortLabel ?? 'Phải'}</span>
              <ArrowRight className="w-3 h-3 text-[#0BA877] shrink-0" />
            </span>
          </div>
        </div>
      </div>

      {/* Direct Tap Choice Buttons (Accessible on all devices, preserves 100% of options) */}
      <div className="space-y-2 pt-1">
        {options.map((opt, idx) => {
          const dir: 'left' | 'right' | 'up' = idx === 0 ? 'left' : idx === 1 ? 'right' : 'up';
          const isHighlighted = previewedId === opt.id;
          const badgeIcon =
            idx === 0 ? (
              <ArrowLeft className="w-3 h-3" />
            ) : idx === 1 ? (
              <ArrowRight className="w-3 h-3" />
            ) : idx === 2 ? (
              <ArrowUp className="w-3 h-3" />
            ) : (
              <Check className="w-3 h-3" />
            );
          const dirPillText =
            idx === 0
              ? 'Vuốt trái'
              : idx === 1
              ? 'Vuốt phải'
              : idx === 2
              ? 'Phương án 3'
              : `Phương án ${idx + 1}`;

          return (
            <button
              key={opt.id}
              type="button"
              disabled={disabled || opt.disabled}
              data-choice-id={opt.id}
              onMouseEnter={() => !opt.disabled && setHoveredId(opt.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === opt.id ? null : prev))}
              onFocus={() => !opt.disabled && setHoveredId(opt.id)}
              onBlur={() => setHoveredId((prev) => (prev === opt.id ? null : prev))}
              onClick={() => commitChoice(opt, dir)}
              className={`w-full text-left rounded-[16px] p-3 border transition-all active:scale-[0.985] ${
                opt.disabled
                  ? 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60 cursor-not-allowed'
                  : isHighlighted
                  ? 'bg-[#F0F6FF] border-[#2457ED] ring-1 ring-[#2457ED]/20 shadow-[0_6px_16px_-10px_rgba(36,87,237,0.45)] cursor-pointer'
                  : 'bg-white border-[#DCE7F9] hover:border-[#79BDFF] cursor-pointer'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-[#2457ED] bg-[#EAF3FF] px-2 py-0.5 rounded-full shrink-0">
                      {badgeIcon}
                      <span>{dirPillText}</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        opt.tone === 'danger'
                          ? 'bg-[#FFF0F2] text-[#DC2626]'
                          : opt.tone === 'success'
                          ? 'bg-[#E6FAF2] text-[#0BA877]'
                          : opt.tone === 'warning'
                          ? 'bg-[#FFF7E6] text-[#B86E08]'
                          : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {opt.impactHint}
                    </span>
                  </div>
                  <p className="text-[13px] font-bold text-[#142348] leading-snug">
                    {opt.label}
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-snug">{opt.description}</p>
                  {opt.disabled && opt.disabledReason && (
                    <p className="text-[11px] font-semibold text-[#DC2626] mt-0.5">
                      {opt.disabledReason}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}

        {extraOpts.length > 0 && <div className="sr-only" />}
      </div>
    </div>
  );
}
