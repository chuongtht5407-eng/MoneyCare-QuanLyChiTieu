import React, { useEffect, useState } from 'react';

export type StatusBarTone = 'horizon' | 'light';

/**
 * Formats a Date into 24-hour local device time "HH:mm" (e.g., "09:05", "15:42").
 * Pure helper so unit tests can deterministically verify formatting without hardcoded clocks.
 */
export function formatDeviceTimeHHmm(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export interface StatusBarEnvSignals {
  userAgent: string;
  isStandaloneDisplay: boolean;
  isIosStandalone: boolean;
  isCoarsePointer: boolean;
  maxTouchPoints?: number;
}

/**
 * Determines whether the simulated phone status bar should be shown.
 * - Hidden on standalone PWA or real touch mobile browsers (iPhone / Android Mobile + coarse pointer or touch points)
 *   so it never duplicates the native OS status bar.
 * - Shown on desktop web and browser responsive previews (375px / 390px / 430px / 768px / Desktop).
 */
export function shouldShowSimulatedStatusBar(signals?: StatusBarEnvSignals): boolean {
  if (!signals) {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return true;
    }
    const navWithStandalone = navigator as Navigator & { standalone?: boolean };
    signals = {
      userAgent: navigator.userAgent || '',
      isStandaloneDisplay:
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(display-mode: standalone)').matches,
      isIosStandalone: Boolean(navWithStandalone.standalone),
      isCoarsePointer:
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches,
      maxTouchPoints: navigator.maxTouchPoints ?? 0,
    };
  }

  if (signals.isStandaloneDisplay || signals.isIosStandalone) {
    return false;
  }

  const isRealMobilePhoneUA = /(iPhone|iPod|Android.*Mobile)/i.test(signals.userAgent);
  const hasTouchInput = signals.isCoarsePointer || (signals.maxTouchPoints ?? 0) > 0;
  if (isRealMobilePhoneUA && hasTouchInput) {
    return false;
  }

  return true;
}

interface SimulatedStatusBarProps {
  tone?: StatusBarTone;
}

/**
 * Restored top phone status bar for MoneyCare web preview.
 * - Left: live device local time (HH:mm), minute-aligned auto-update (no hardcoded 9:41).
 * - Right: Signal, Wi-Fi, and Battery UI simulation icons (visual preview indicators only).
 * - Auto-hides on real phones & standalone PWA, falling back to safe-area top inset only.
 */
export const SimulatedStatusBar: React.FC<SimulatedStatusBarProps> = ({ tone = 'horizon' }) => {
  const [visible, setVisible] = useState<boolean>(() => shouldShowSimulatedStatusBar());
  const [timeText, setTimeText] = useState<string>(() => formatDeviceTimeHHmm(new Date()));

  useEffect(() => {
    setVisible(shouldShowSimulatedStatusBar());
  }, []);

  useEffect(() => {
    if (!visible) return;

    let minuteInterval: ReturnType<typeof setInterval> | null = null;

    const syncClock = () => {
      setTimeText(formatDeviceTimeHHmm(new Date()));
    };

    syncClock();

    // Align interval cleanly to the next minute boundary
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
    const alignTimer = setTimeout(() => {
      syncClock();
      minuteInterval = setInterval(syncClock, 60_000);
    }, Math.max(250, msUntilNextMinute));

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncClock();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearTimeout(alignTimer);
      if (minuteInterval) clearInterval(minuteInterval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [visible]);

  const bgClass =
    tone === 'horizon'
      ? 'bg-gradient-to-r from-[#123FC7] via-[#1542CE] to-[#1A4AD8] text-white'
      : 'bg-[#EAF3FF] text-[#142348]';

  // On real mobile phones / standalone PWA, keep only native OS safe-area padding (no duplicate bar)
  if (!visible) {
    return (
      <div
        aria-hidden="true"
        className={`w-full shrink-0 pt-[env(safe-area-inset-top)] ${bgClass}`}
      />
    );
  }

  return (
    <div
      data-testid="simulated-status-bar"
      aria-hidden="true"
      className={`w-full shrink-0 select-none z-30 px-6 pt-2.5 pb-1.5 flex items-center justify-between ${bgClass}`}
    >
      {/* Live Device Time (HH:mm) */}
      <span
        data-testid="status-bar-time"
        className="text-[13px] font-semibold tracking-tight leading-none font-tabular"
      >
        {timeText}
      </span>

      {/* UI Simulation Icons: Signal, Wi-Fi, Battery */}
      <div className="flex items-center gap-1.5 leading-none">
        {/* Cellular Signal (4 ascending bars) */}
        <svg
          viewBox="0 0 18 12"
          fill="currentColor"
          className="w-[15px] h-[11px]"
          aria-hidden="true"
        >
          <rect x="0.5" y="8" width="2.8" height="3.5" rx="0.9" />
          <rect x="5" y="5.7" width="2.8" height="5.8" rx="0.9" />
          <rect x="9.5" y="3.2" width="2.8" height="8.3" rx="0.9" />
          <rect x="14" y="0.8" width="2.8" height="10.7" rx="0.9" />
        </svg>

        {/* Wi-Fi */}
        <svg
          viewBox="0 0 16 12"
          fill="none"
          className="w-[15px] h-[11px]"
          aria-hidden="true"
        >
          <path
            d="M1.3 4.1C4.9 0.9 11.1 0.9 14.7 4.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M3.8 6.8C6.1 4.7 9.9 4.7 12.2 6.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="8" cy="10" r="1.4" fill="currentColor" />
        </svg>

        {/* Battery */}
        <svg
          viewBox="0 0 25 12"
          fill="none"
          className="w-[22px] h-[11px]"
          aria-hidden="true"
        >
          <rect
            x="0.75"
            y="1"
            width="20.5"
            height="10"
            rx="2.6"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.3"
          />
          <rect x="2.6" y="2.8" width="16.8" height="6.4" rx="1.4" fill="currentColor" />
          <path
            d="M22.8 4.2V7.8C23.5 7.5 24 6.8 24 6C24 5.2 23.5 4.5 22.8 4.2Z"
            fill="currentColor"
            fillOpacity="0.8"
          />
        </svg>
      </div>
    </div>
  );
};
