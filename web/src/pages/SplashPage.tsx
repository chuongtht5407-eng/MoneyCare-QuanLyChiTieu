import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLogo } from '../components/AppLogo';
import { HorizonWavesBackground } from '../components/illustrations/FintechIllustrations';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const onboardingDone = localStorage.getItem('moneycare_onboarding_completed');
      const currentUser = localStorage.getItem('moneycare_current_user');

      if (currentUser) {
        navigate('/home');
      } else if (onboardingDone) {
        navigate('/login');
      } else {
        navigate('/onboarding/1');
      }
    }, 1900);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex-1 min-h-0 w-full horizon-bg flex flex-col justify-between items-center py-14 px-6 text-white select-none relative overflow-hidden">
      {/* V3 Blue Horizon Soft Wave Layer */}
      <HorizonWavesBackground />

      <div className="pt-6" />

      <div className="flex flex-col items-center justify-center text-center z-10 animate-fade-in space-y-4">
        <div className="w-[88px] h-[88px] rounded-[28px] bg-white/20 backdrop-blur-md flex items-center justify-center shadow-[0_18px_40px_-10px_rgba(14,45,148,0.5)] border border-white/35">
          <AppLogo size="lg" showText={false} />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-[31px] font-bold tracking-tight leading-none text-white">
            MoneyCare
          </h1>
          <p className="text-[13px] font-medium text-white/85 max-w-[260px] leading-relaxed">
            Quản lý tài chính cá nhân thông minh
          </p>
        </div>
      </div>

      <div className="w-full max-w-[184px] flex flex-col items-center space-y-3 z-10">
        <div className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-white rounded-full animate-pulse" />
        </div>
        <p className="text-[11px] text-white/80 font-medium tracking-wide font-tabular">
          Phiên bản 3.0.0
        </p>
      </div>
    </div>
  );
};
