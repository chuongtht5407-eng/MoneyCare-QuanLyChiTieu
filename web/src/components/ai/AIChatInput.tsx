import React, { useState } from 'react';
import { SendHorizontal } from 'lucide-react';

interface AIChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export const AIChatInput: React.FC<AIChatInputProps> = ({
  onSend,
  isLoading,
}) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input);
    setInput('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-3.5 pt-2.5 pb-1.5 bg-white flex items-center gap-2"
    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Hỏi về chi tiêu, ngân sách..."
        className="flex-1 min-w-0 h-11 px-4 bg-[#F4F8FF] border border-[#DCE7F9] rounded-[14px] text-[13px] font-medium text-[#142348] placeholder:text-[#71809C] outline-none focus:border-[#2457ED] focus:bg-white focus:ring-2 focus:ring-[#2457ED]/18 transition-all"
        disabled={isLoading}
      />

      <button
        type="submit"
        disabled={!input.trim() || isLoading}
        className="w-11 h-11 rounded-[14px] bg-gradient-to-br from-[#2457ED] to-[#378CFF] hover:brightness-105 disabled:from-[#CFD9EC] disabled:to-[#CFD9EC] disabled:text-white/80 text-white flex items-center justify-center transition-all shrink-0 active:scale-95 shadow-[0_6px_14px_-6px_rgba(36,87,237,0.55)] cursor-pointer disabled:shadow-none disabled:cursor-not-allowed"
        aria-label="Gửi câu hỏi"
      >
        <SendHorizontal className="w-[18px] h-[18px]" />
      </button>
    </form>
  );
};
