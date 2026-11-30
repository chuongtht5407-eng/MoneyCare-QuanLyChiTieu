import React, { useRef, useEffect, useState } from 'react';
import { AIChatHeader } from '../components/ai/AIChatHeader';
import { AIChatMessage } from '../components/ai/AIChatMessage';
import { AIChatSuggestions } from '../components/ai/AIChatSuggestions';
import { AIChatLoading } from '../components/ai/AIChatLoading';
import { AIChatInput } from '../components/ai/AIChatInput';
import { AIFinanceConsent } from '../components/ai/AIFinanceConsent';
import { AIChatDrawer } from '../components/ai/AIChatDrawer';
import { AIMascotIllustration } from '../components/illustrations/FintechIllustrations';
import { useAIChat } from '../hooks/useAIChat';
import { RotateCw } from 'lucide-react';

export const AIAssistantPage: React.FC = () => {
  const {
    conversations,
    activeConversationId,
    messages,
    isLoading,
    includeFinanceContext,
    toggleConsent,
    sendMessage,
    retryLastMessage,
    createNewConversation,
    selectConversation,
    removeConversation,
    renameConv,
  } = useAIChat();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeConv = conversations.find((c) => c.id === activeConversationId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const hasError = messages.some((m) => m.isError);

  return (
    <div className="relative flex-1 min-h-0 flex flex-col horizon-page-bg text-[#142348] overflow-hidden">
      {/* 1. Sticky Blue Horizon Header */}
      <AIChatHeader
        onToggleDrawer={() => setIsDrawerOpen(true)}
        onNewChat={createNewConversation}
        activeTitle={activeConv?.title}
      />

      {/* 2. Scrollable Bright Chat Content Area */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar">
        {/* Privacy Consent Banner */}
        <AIFinanceConsent
          includeFinanceContext={includeFinanceContext}
          onToggle={toggleConsent}
        />

        {/* Welcome Empty State with V3 Robot Mascot */}
        {messages.length === 0 && (
          <div className="pt-3 pb-2 space-y-5 animate-fade-in">
            <div className="fintech-card rounded-[24px] p-5 text-center space-y-2.5">
              <div className="w-[76px] h-[76px] rounded-[22px] bg-gradient-to-br from-[#EAF3FF] to-[#D8E9FF] border border-[#C6DFFF] flex items-center justify-center mx-auto shadow-[0_8px_20px_-10px_rgba(36,87,237,0.35)]">
                <AIMascotIllustration className="w-[64px] h-[64px]" />
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5">
                  <h2 className="text-[17px] font-extrabold text-[#142348] tracking-tight">
                    Trợ lý MoneyCare AI
                  </h2>
                  <span className="text-[10px] font-extrabold text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF] px-2 py-0.5 rounded-full">
                    AI
                  </span>
                </div>
                <p className="text-xs text-[#71809C] max-w-[290px] mx-auto leading-relaxed">
                  Hỏi nhanh về chi tiêu tháng này, cảnh báo ngân sách hoặc kế hoạch tiết kiệm phù hợp với bạn.
                </p>
              </div>
            </div>

            <AIChatSuggestions onSelectSuggestion={sendMessage} />
          </div>
        )}

        {/* Chat Messages */}
        <div className="space-y-1">
          {messages.map((msg) => (
            <AIChatMessage key={msg.id} message={msg} />
          ))}
        </div>

        {/* Retry Button if last response had error */}
        {hasError && !isLoading && (
          <div className="flex justify-center pt-1 pb-2">
            <button
              onClick={retryLastMessage}
              type="button"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white text-xs font-bold flex items-center gap-1.5 shadow-[0_8px_18px_-8px_rgba(36,87,237,0.6)] hover:brightness-105 transition-all active:scale-95 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Thử lại</span>
            </button>
          </div>
        )}

        {/* Loading Dots Indicator */}
        {isLoading && <AIChatLoading />}

        <div ref={messagesEndRef} />
      </div>

      {/* 3. Input & Disclaimer Bar */}
      <div className="shrink-0 bg-white border-t border-[#DCE7F9] shadow-[0_-8px_20px_-14px_rgba(20,35,72,0.14)]">
        <AIChatInput onSend={sendMessage} isLoading={isLoading} />
        <p className="text-[11px] text-[#71809C] text-center px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-0.5">
          Thông tin từ AI chỉ mang tính chất tham khảo.
        </p>
      </div>

      {/* 4. Chat History Drawer Panel Bounded Inside Frame Container */}
      <AIChatDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={selectConversation}
        onNewConversation={createNewConversation}
        onDeleteConversation={removeConversation}
        onRenameConversation={renameConv}
      />
    </div>
  );
};
