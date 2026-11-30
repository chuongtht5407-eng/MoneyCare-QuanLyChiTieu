import React from 'react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = true,
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyle =
    'py-3.5 px-5 rounded-[16px] font-bold text-sm sm:text-[15px] tracking-[-0.01em] transition-all duration-150 flex items-center justify-center gap-2 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2457ED] disabled:opacity-55 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-gradient-to-r from-[#2457ED] via-[#2B65F5] to-[#378CFF] hover:brightness-105 text-white shadow-[0_12px_24px_-8px_rgba(36,87,237,0.52)]',
    secondary:
      'bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#142348] shadow-none',
    danger:
      'bg-gradient-to-r from-[#F04452] to-[#E13241] hover:brightness-105 text-white shadow-[0_10px_20px_-8px_rgba(240,68,82,0.45)]',
    outline:
      'bg-white border border-[#2457ED] text-[#2457ED] hover:bg-[#EAF3FF] shadow-none',
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  );
};
