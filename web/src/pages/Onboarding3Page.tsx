import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { AIMascotIllustration } from '../components/illustrations/FintechIllustrations';
import { ChevronLeft } from 'lucide-react';

export const Onboarding3Page: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/onboarding/2');
  };

  const handleFinish = () => {
    localStorage.setItem('moneycare_onboarding_completed', 'true');
    navigate('/login');
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 horizon-page-bg text-[#142348]">
      {/* Top Bar with Back button */}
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
          03 / 03
        </span>
        <div className="w-9" />
      </div>

      {/* V3 Blue Horizon Analytics + AI Showcase */}
      <div className="flex-1 flex items-center justify-center my-4">
        <div className="w-full max-w-[310px] v3-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#142348]">Phân tích chi tiêu</p>
              <p className="text-[11px] text-[#71809C]">Biểu đồ trực quan &amp; Trợ lý AI</p>
            </div>
            <AIMascotIllustration className="w-11 h-11 shrink-0" />
          </div>

          <div className="flex items-center justify-center py-2">
            <svg viewBox="0 0 140 140" className="w-32 h-32">
              <circle cx="70" cy="70" r="48" fill="none" stroke="#EAF3FF" strokeWidth="16" />
              <circle
                cx="70"
                cy="70"
                r="48"
                fill="none"
                stroke="#2457ED"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="175 302"
                transform="rotate(-90 70 70)"
              />
              <circle
                cx="70"
                cy="70"
                r="48"
                fill="none"
                stroke="#0BA877"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="75 302"
                strokeDashoffset="-185"
                transform="rotate(-90 70 70)"
              />
              <text
                x="70"
                y="67"
                textAnchor="middle"
                fill="#142348"
                fontSize="16"
                fontWeight="700"
              >
                +28%
              </text>
              <text
                x="70"
                y="84"
                textAnchor="middle"
                fill="#71809C"
                fontSize="10"
                fontWeight="500"
              >
                Tiết kiệm
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-[#F5F9FF] border border-[#DCE7F9] py-2 px-2.5">
              <p className="text-[10px] text-[#71809C]">Thiết yếu</p>
              <p className="text-xs font-bold font-tabular text-[#2457ED]">58%</p>
            </div>
            <div className="rounded-xl bg-[#F5F9FF] border border-[#DCE7F9] py-2 px-2.5">
              <p className="text-[10px] text-[#71809C]">Tiết kiệm</p>
              <p className="text-xs font-bold font-tabular text-[#0BA877]">28%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-2 px-2">
        <h2 className="text-[22px] font-bold text-[#142348] tracking-tight leading-snug">
          Hiểu rõ tài chính của bạn
        </h2>
        <p className="text-[13px] text-[#71809C] leading-relaxed max-w-[290px] mx-auto">
          Thống kê trực quan, Trợ lý AI và MoneyCare Academy đồng hành cùng bạn mỗi ngày.
        </p>
      </div>

      <div className="space-y-5 pt-6 pb-2">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C8DBF8]" />
          <span className="w-2 h-2 rounded-full bg-[#C8DBF8]" />
          <span className="w-7 h-2 rounded-full bg-gradient-to-r from-[#2457ED] to-[#378CFF] transition-all" />
        </div>

        <PrimaryButton onClick={handleFinish}>
          Bắt đầu ngay
        </PrimaryButton>
      </div>
    </div>
  );
};
