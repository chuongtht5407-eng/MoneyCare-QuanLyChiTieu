import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  icon,
  type = 'text',
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === 'password';

  return (
    <div className="space-y-1.5 text-left w-full">
      {label && (
        <label className="block text-xs font-bold text-[#142348] tracking-[-0.01em]">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3.5 text-[#71809C] pointer-events-none flex items-center">
            {icon}
          </div>
        )}

        <input
          type={isPasswordType && showPassword ? 'text' : type}
          className={`w-full py-3 ${icon ? 'pl-10' : 'pl-3.5'} ${
            isPasswordType ? 'pr-11' : 'pr-3.5'
          } bg-white border ${
            error
              ? 'border-[#F04452] focus:border-[#F04452] focus:ring-2 focus:ring-[#F04452]/18'
              : 'border-[#DCE7F9] hover:border-[#AEC8FA] focus:border-[#2457ED] focus:ring-2 focus:ring-[#2457ED]/18'
          } rounded-[15px] text-sm font-medium text-[#142348] placeholder:text-[#96A5BE] outline-none transition-all shadow-[0_2px_6px_rgba(20,35,72,0.03)] ${className}`}
          {...props}
        />

        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-[#71809C] hover:text-[#2457ED] p-1 rounded-lg transition-colors cursor-pointer"
            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-[#F04452] font-medium pt-0.5">{error}</p>}
    </div>
  );
};
