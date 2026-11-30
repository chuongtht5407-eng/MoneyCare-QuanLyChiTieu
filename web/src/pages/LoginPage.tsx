import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { AppLogo } from '../components/AppLogo';
import { TextInput } from '../components/common/TextInput';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { loginUser, sendPasswordReset } from '../services/authService';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get('expired') === '1') {
      setError('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ Email và Mật khẩu.');
      return;
    }

    setIsLoading(true);
    try {
      await loginUser(email, password);
      localStorage.setItem('moneycare_onboarding_completed', 'true');
      navigate('/home');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Đăng nhập không thành công.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setError('Vui lòng nhập Email trước khi chọn Khôi phục mật khẩu.');
      return;
    }
    try {
      await sendPasswordReset(email);
      setSuccessMsg(`Đã gửi email khôi phục tới ${email}. Vui lòng kiểm tra hộp thư.`);
      setError('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Không thể gửi email khôi phục.');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between horizon-page-bg text-[#142348]">
      <div>
        {/* V3 Blue Horizon Hero Header */}
        <div className="horizon-header-bg px-5 pt-9 pb-14 rounded-b-[32px] text-white text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -left-8 bottom-0 w-32 h-32 rounded-full bg-white/15 blur-xl" />

          <div className="relative z-10 space-y-2.5">
            <div className="w-14 h-14 bg-white/20 border border-white/35 backdrop-blur-xs rounded-2xl mx-auto flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(14,45,148,0.45)]">
              <AppLogo size="sm" showText={false} />
            </div>
            <div className="space-y-1">
              <h1 className="text-[22px] font-bold text-white tracking-tight">
                Chào mừng trở lại
              </h1>
              <p className="text-xs text-white/85">
                Đăng nhập MoneyCare để tiếp tục quản lý chi tiêu
              </p>
            </div>
          </div>
        </div>

        {/* Floating White V3 Auth Card */}
        <div className="-mt-8 px-5 pb-4 relative z-10 max-w-sm w-full mx-auto">
          <form onSubmit={handleSubmit} className="v3-card p-5 space-y-4">
            {error && (
              <div className="p-3 bg-[#FFF0F2] border border-[#FECDD3] text-[#F04452] text-xs rounded-xl font-medium flex items-start gap-2 leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3 bg-[#E6FAF2] border border-[#A7F3D0] text-[#0BA877] text-xs rounded-xl font-medium flex items-start gap-2 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <TextInput
              label="Email"
              type="email"
              placeholder="minhhung@student.edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4" />}
              required
            />

            <TextInput
              label="Mật khẩu"
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs font-semibold text-[#2457ED] hover:text-[#1B46D4] hover:underline transition-colors"
              >
                Quên mật khẩu?
              </button>
            </div>

            <PrimaryButton type="submit" isLoading={isLoading}>
              Đăng nhập
            </PrimaryButton>
          </form>
        </div>
      </div>

      <div className="text-center py-5 text-xs text-[#71809C]">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="font-semibold text-[#2457ED] hover:text-[#1B46D4] hover:underline">
          Đăng ký ngay
        </Link>
      </div>
    </div>
  );
};
