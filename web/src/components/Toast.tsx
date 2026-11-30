import React, { useEffect } from 'react';
import { Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  onClose,
  duration = 2500,
}) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#142348]/95 text-white text-xs sm:text-[13px] font-medium rounded-full shadow-[0_12px_28px_-6px_rgba(18,63,199,0.42)] backdrop-blur-md flex items-center gap-2 border border-white/15 animate-fade-in max-w-[90%] text-center"
    >
      <Info className="w-4 h-4 text-[#79BDFF] shrink-0" />
      <span>{message}</span>
    </div>
  );
};
