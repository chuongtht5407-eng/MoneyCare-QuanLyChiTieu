import React from 'react';
import { Home, ArrowLeftRight, Plus, BarChart3, User } from 'lucide-react';

interface BottomNavigationProps {
  activeTab?: string;
  onTabClick: (tabName: string) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab = 'home',
  onTabClick,
}) => {
  const navBtnClass = (tabKey: string) =>
    `flex flex-col items-center justify-center py-1.5 px-2.5 min-w-[60px] rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ED]/30 cursor-pointer ${
      activeTab === tabKey
        ? 'bg-[#EAF3FF] text-[#2457ED]'
        : 'text-[#71809C] hover:text-[#142348] hover:bg-[#F5F9FF]'
    }`;

  return (
    <nav
      aria-label="Điều hướng chính"
      className="sticky bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md rounded-t-[26px] border-t border-white/80 px-2.5 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-8px_rgba(18,63,199,0.22)]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto relative">
        {/* Tab 1: Trang chủ */}
        <button
          onClick={() => onTabClick('home')}
          className={navBtnClass('home')}
          type="button"
          aria-current={activeTab === 'home' ? 'page' : undefined}
        >
          <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
          <span className={`text-[10px] mt-1 ${activeTab === 'home' ? 'font-bold' : 'font-medium'}`}>
            Trang chủ
          </span>
        </button>

        {/* Tab 2: Giao dịch */}
        <button
          onClick={() => onTabClick('transactions')}
          className={navBtnClass('transactions')}
          type="button"
          aria-current={activeTab === 'transactions' ? 'page' : undefined}
        >
          <ArrowLeftRight className={`w-5 h-5 ${activeTab === 'transactions' ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
          <span className={`text-[10px] mt-1 ${activeTab === 'transactions' ? 'font-bold' : 'font-medium'}`}>
            Giao dịch
          </span>
        </button>

        {/* Center Floating (+) Button */}
        <div className="relative -top-5 flex items-center justify-center px-1">
          <button
            onClick={() => onTabClick('add')}
            className="w-[56px] h-[56px] rounded-full bg-gradient-to-b from-[#378CFF] via-[#2457ED] to-[#123FC7] hover:brightness-105 text-white flex items-center justify-center shadow-[0_12px_26px_-6px_rgba(18,63,199,0.68)] hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2457ED] transition-all border-[3.5px] border-white cursor-pointer"
            type="button"
            aria-label="Thêm giao dịch"
            title="Thêm giao dịch"
          >
            <Plus className="w-6 h-6 stroke-[2.7]" />
          </button>
        </div>

        {/* Tab 4: Thống kê */}
        <button
          onClick={() => onTabClick('statistics')}
          className={navBtnClass('statistics')}
          type="button"
          aria-current={activeTab === 'statistics' ? 'page' : undefined}
        >
          <BarChart3 className={`w-5 h-5 ${activeTab === 'statistics' ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
          <span className={`text-[10px] mt-1 ${activeTab === 'statistics' ? 'font-bold' : 'font-medium'}`}>
            Thống kê
          </span>
        </button>

        {/* Tab 5: Cá nhân */}
        <button
          onClick={() => onTabClick('profile')}
          className={navBtnClass('profile')}
          type="button"
          aria-current={activeTab === 'profile' ? 'page' : undefined}
        >
          <User className={`w-5 h-5 ${activeTab === 'profile' ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
          <span className={`text-[10px] mt-1 ${activeTab === 'profile' ? 'font-bold' : 'font-medium'}`}>
            Cá nhân
          </span>
        </button>
      </div>
    </nav>
  );
};
