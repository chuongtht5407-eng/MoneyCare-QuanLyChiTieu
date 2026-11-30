import React from 'react';

export const LoadingState: React.FC<{ message?: string }> = ({
  message = 'Đang tải dữ liệu...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-3 min-h-[180px]">
      <div className="w-9 h-9 border-[3px] border-[#2457ED] border-t-transparent rounded-full animate-spin" />
      <p className="text-xs text-[#71809C] font-medium">{message}</p>
    </div>
  );
};
