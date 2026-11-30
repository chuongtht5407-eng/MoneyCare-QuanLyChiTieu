import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { PiggyBankIllustration } from '../components/illustrations/FintechIllustrations';
import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';

export const Onboarding1Page: React.FC = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/onboarding/2');
  };

  const handleSkip = () => {
    localStorage.setItem('moneycare_onboarding_completed', 'true');
    navigate('/login');
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 horizon-page-bg text-[#142348]">
      <div className="flex items-center justify-between pt-1">
        <span className="text-[11px] font-semibold text-[#71809C] bg-white/80 border border-[#DCE7F9] px-2.5 py-1 rounded-full font-tabular">
          01 / 03
        </span>
        <button
          onClick={handleSkip}
          type="button"
          className="text-xs font-semibold text-[#71809C] hover:text-[#2457ED] transition-colors py-1.5 px-3 rounded-xl hover:bg-white/80"
        >
          Bỏ qua
        </button>
      </div>

      {/* V3 Blue Horizon Visual Showcase */}
      <div className="flex-1 flex items-center justify-center my-4">
        <div className="w-full max-w-[310px] v3-card p-5 space-y-3.5">
          <div className="rounded-2xl bg-gradient-to-br from-[#123FC7] via-[#2457ED] to-[#378CFF] p-4 text-white shadow-[0_14px_28px_-12px_rgba(18,63,199,0.55)] relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 relative z-10">
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 px-2 py-0.5 rounded-full">
                  <Wallet className="w-3 h-3 text-white" />
                  <span className="text-[10px] font-semibold text-white/95">Ví MoneyCare</span>
                </div>
                <p className="text-xl font-bold font-tabular tracking-tight whitespace-nowrap">
                  4.390.000 đ
                </p>
              </div>
              <PiggyBankIllustration className="w-16 h-14 shrink-0" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F9FF] border border-[#DCE7F9]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E6FAF2] text-[#0BA877] flex items-center justify-center">
                  <ArrowDownLeft className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#142348]">Thu nhập</p>
                  <p className="text-[10px] text-[#71809C]">Lương làm thêm</p>
                </div>
              </div>
              <span className="text-xs font-bold font-tabular text-[#0BA877]">+2.500.000 đ</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F9FF] border border-[#DCE7F9]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FFF0F2] text-[#F04452] flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#142348]">Ăn uống</p>
                  <p className="text-[10px] text-[#71809C]">Cơm trưa sinh viên</p>
                </div>
              </div>
              <span className="text-xs font-bold font-tabular text-[#F04452]">-45.000 đ</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-2 px-2">
        <h2 className="text-[22px] font-bold text-[#142348] tracking-tight leading-snug">
          Ghi chép thu chi dễ dàng
        </h2>
        <p className="text-[13px] text-[#71809C] leading-relaxed max-w-[290px] mx-auto">
          Theo dõi mọi khoản thu nhập và chi tiêu hằng ngày chỉ trong vài giây.
        </p>
      </div>

      <div className="space-y-5 pt-6 pb-2">
        <div className="flex items-center justify-center gap-2">
          <span className="w-7 h-2 rounded-full bg-gradient-to-r from-[#2457ED] to-[#378CFF] transition-all" />
          <span className="w-2 h-2 rounded-full bg-[#C8DBF8]" />
          <span className="w-2 h-2 rounded-full bg-[#C8DBF8]" />
        </div>

        <PrimaryButton onClick={handleNext}>
          Tiếp tục
        </PrimaryButton>
      </div>
    </div>
  );
};
