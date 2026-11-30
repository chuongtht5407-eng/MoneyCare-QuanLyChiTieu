import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { ChevronLeft, ShieldCheck } from 'lucide-react';

export const Onboarding2Page: React.FC = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/onboarding/3');
  };

  const handleBack = () => {
    navigate('/onboarding/1');
  };

  const handleSkip = () => {
    localStorage.setItem('moneycare_onboarding_completed', 'true');
    navigate('/login');
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 horizon-page-bg text-[#142348]">
      {/* Top Bar with Back & Skip buttons */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={handleBack}
          type="button"
          className="w-9 h-9 rounded-xl bg-white border border-[#DCE7F9] flex items-center justify-center text-[#142348] hover:bg-[#EAF3FF] hover:text-[#2457ED] transition-colors active:scale-95"
          aria-label="Quay lại"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.25]" />
        </button>

        <span className="text-[11px] font-semibold text-[#71809C] bg-white/80 border border-[#DCE7F9] px-2.5 py-1 rounded-full font-tabular">
          02 / 03
        </span>

        <button
          onClick={handleSkip}
          type="button"
          className="text-xs font-semibold text-[#71809C] hover:text-[#2457ED] transition-colors py-1.5 px-3 rounded-xl hover:bg-white/80"
        >
          Bỏ qua
        </button>
      </div>

      {/* V3 Blue Horizon Budget Showcase */}
      <div className="flex-1 flex items-center justify-center my-4">
        <div className="w-full max-w-[310px] v3-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2457ED] to-[#378CFF] text-white flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(36,87,237,0.45)]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#142348]">Ngân sách tháng</p>
                <p className="text-[11px] text-[#71809C]">Kiểm soát hạn mức thông minh</p>
              </div>
            </div>
            <span className="text-[11px] font-bold font-tabular px-2.5 py-0.5 rounded-full bg-[#E6FAF2] text-[#0BA877] border border-[#A7F3D0]">
              An toàn
            </span>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#142348]">Ăn uống</span>
                <span className="text-[#2457ED] font-tabular">62%</span>
              </div>
              <div className="w-full h-2.5 bg-[#EAF3FF] rounded-full overflow-hidden">
                <div className="h-full w-[62%] bg-gradient-to-r from-[#2457ED] to-[#378CFF] rounded-full" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#142348]">Di chuyển</span>
                <span className="text-[#0BA877] font-tabular">38%</span>
              </div>
              <div className="w-full h-2.5 bg-[#E6FAF2] rounded-full overflow-hidden">
                <div className="h-full w-[38%] bg-[#0BA877] rounded-full" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#142348]">Mua sắm</span>
                <span className="text-[#D97706] font-tabular">82%</span>
              </div>
              <div className="w-full h-2.5 bg-[#FFFBEB] rounded-full overflow-hidden">
                <div className="h-full w-[82%] bg-[#F59E0B] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-2 px-2">
        <h2 className="text-[22px] font-bold text-[#142348] tracking-tight leading-snug">
          Kiểm soát ngân sách thông minh
        </h2>
        <p className="text-[13px] text-[#71809C] leading-relaxed max-w-[290px] mx-auto">
          Thiết lập hạn mức rõ ràng và nhận cảnh báo sớm khi sắp vượt chi tiêu.
        </p>
      </div>

      <div className="space-y-5 pt-6 pb-2">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C8DBF8]" />
          <span className="w-7 h-2 rounded-full bg-gradient-to-r from-[#2457ED] to-[#378CFF] transition-all" />
          <span className="w-2 h-2 rounded-full bg-[#C8DBF8]" />
        </div>

        <PrimaryButton onClick={handleNext}>
          Tiếp tục
        </PrimaryButton>
      </div>
    </div>
  );
};
