import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppLogo } from '../components/AppLogo';
import { TextInput } from '../components/common/TextInput';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';
import { registerUser } from '../services/authService';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!displayName.trim() || !email.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    if (password.length < 6) {
      setError('Mật khẩu phải từ 6 ký tự trở lên.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không trùng khớp.');
      return;
    }

    setIsLoading(true);
    try {
      await registerUser(displayName, email, password);
      localStorage.setItem('moneycare_onboarding_completed', 'true');
      navigate('/home');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Tạo tài khoản thất bại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between horizon-page-bg text-[#142348]">
      <div>
        {/* V3 Blue Horizon Hero Header */}
        <div className="horizon-header-bg px-5 pt-7 pb-12 rounded-b-[32px] text-white text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -left-8 bottom-0 w-32 h-32 rounded-full bg-white/15 blur-xl" />

          <div className="relative z-10 space-y-2">
            <div className="w-12 h-12 bg-white/20 border border-white/35 backdrop-blur-xs rounded-2xl mx-auto flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(14,45,148,0.45)]">
              <AppLogo size="sm" showText={false} />
            </div>
            <div className="space-y-0.5">
              <h1 className="text-[21px] font-bold text-white tracking-tight">
                Tạo tài khoản mới
              </h1>
              <p className="text-xs text-white/85">
                Bắt đầu quản lý tài chính thông minh cùng MoneyCare
              </p>
            </div>
          </div>
        </div>

        {/* Floating White V3 Register Form Card */}
        <div className="-mt-7 px-5 pb-3 relative z-10 max-w-sm w-full mx-auto">
          <form onSubmit={handleSubmit} className="v3-card p-5 space-y-3.5">
            {error && (
              <div className="p-3 bg-[#FFF0F2] border border-[#FECDD3] text-[#F04452] text-xs rounded-xl font-medium flex items-start gap-2 leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <TextInput
              label="Họ và tên"
              placeholder="Minh Hùng"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              icon={<User className="w-4 h-4" />}
              required
            />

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
              placeholder="Ít nhất 6 ký tự"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
            />

            <TextInput
              label="Xác nhận mật khẩu"
              type="password"
              placeholder="Nhập lại mật khẩu"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
            />

            <div className="pt-1.5">
              <PrimaryButton type="submit" isLoading={isLoading}>
                Đăng ký tài khoản
              </PrimaryButton>
            </div>
          </form>
        </div>
      </div>

      <div className="text-center py-4 text-xs text-[#71809C]">
        Đã có tài khoản?{' '}
        <Link to="/login" className="font-semibold text-[#2457ED] hover:text-[#1B46D4] hover:underline">
          Đăng nhập ngay
        </Link>
      </div>
    </div>
  );
};
