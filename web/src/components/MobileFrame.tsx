import React from 'react';
import { useLocation } from 'react-router-dom';
import { SyncBanner } from './SyncBanner';
import { SimulatedStatusBar, StatusBarTone } from './SimulatedStatusBar';

interface MobileFrameProps {
  children: React.ReactNode;
  darkStatusBar?: boolean;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({
  children,
  darkStatusBar = false,
}) => {
  const { pathname } = useLocation();

  // Onboarding screens use light ice-blue top canvas; all other V3 screens use Blue Horizon royal blue top headers
  const isLightHeaderRoute = !darkStatusBar && pathname.startsWith('/onboarding');
  const statusTone: StatusBarTone = isLightHeaderRoute ? 'light' : 'horizon';

  return (
    <div className="w-full h-[100dvh] flex items-center justify-center sm:py-3 px-0 sm:px-4 overflow-hidden">
      {/* Full-Screen Responsive Mobile Shell (edge-to-edge on mobile, bounded height without outer scrollbar on desktop) */}
      <div
        data-testid="mobile-frame"
        className={`w-full max-w-none sm:max-w-[430px] h-[100dvh] sm:h-[min(860px,calc(100dvh-1.5rem))] rounded-none sm:rounded-[34px] shadow-none sm:shadow-[0_24px_60px_-15px_rgba(4,12,38,0.65)] flex flex-col overflow-hidden relative border-0 sm:border sm:border-white/20 ${
          statusTone === 'horizon' ? 'bg-[#123FC7]' : 'bg-[#EAF3FF]'
        }`}
      >
        {/* Restored Phone Status Bar (live device HH:mm + simulation icons; auto-hides on real phones/PWA) */}
        <SimulatedStatusBar tone={statusTone} />

        {/* Sync Status Banner */}
        <SyncBanner />

        {/* Single Smooth Scroll Container */}
        <div
          data-testid="mobile-frame-scroll"
          className="flex-1 min-h-0 flex flex-col overflow-y-auto no-scrollbar relative"
        >
          {children}
        </div>
      </div>
    </div>
  );
};
