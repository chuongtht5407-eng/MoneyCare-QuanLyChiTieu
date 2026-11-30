import React from 'react';
import { Sparkles, User } from 'lucide-react';
import { ChatMessage } from '../../types/ai';

interface AIChatMessageProps {
  message: ChatMessage;
}

export const AIChatMessage: React.FC<AIChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Format basic bold formatting (**text**) safely into formatted JSX
  const formatContent = (content: string) => {
    const parts = content.split(/(\*\*.*?\*\*|\n)/g);
    return parts.map((part, index) => {
      if (part === '\n') {
        return <br key={index} />;
      }
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-bold text-inherit">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className={`flex gap-2.5 py-1.5 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-fade-in`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
          isUser
            ? 'bg-[#142348] text-white'
            : 'bg-[#EAF3FF] text-[#2457ED] border border-[#D4E6FF]'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
      </div>

      {/* Bubble Content */}
      <div className={`max-w-[82%] space-y-1 flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed font-tabular break-words ${
            isUser
              ? 'bg-gradient-to-br from-[#2457ED] to-[#378CFF] text-white rounded-tr-md shadow-[0_8px_18px_-10px_rgba(36,87,237,0.65)]'
              : message.isError
              ? 'bg-[#FFF0F2] text-[#D93040] border border-[#FDD5DA] rounded-tl-md'
              : 'bg-white text-[#142348] border border-[#DCE7F9] rounded-tl-md shadow-[0_4px_12px_-8px_rgba(20,35,72,0.14)]'
          }`}
        >
          {formatContent(message.content)}
        </div>

        <p className={`text-[10px] text-[#71809C] font-tabular px-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp}
        </p>
      </div>
    </div>
  );
};
