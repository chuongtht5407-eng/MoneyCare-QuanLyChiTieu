import React, { useState } from 'react';
import { Plus, MessageSquare, Trash2, Edit3, X, Search, Check } from 'lucide-react';
import { AIConversation } from '../../types/ai';
import { ConfirmDialog } from '../common/ConfirmDialog';

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: AIConversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
  onRenameConversation: (id: string, newTitle: string) => void;
}

export const AIChatDrawer: React.FC<AIChatDrawerProps> = ({
  isOpen,
  onClose,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  onRenameConversation,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const filteredConversations = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStartRename = (conv: AIConversation, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(conv.id);
    setEditingTitle(conv.title);
  };

  const handleSaveRename = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (editingTitle.trim()) {
      onRenameConversation(id, editingTitle.trim());
    }
    setEditingId(null);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      onDeleteConversation(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex">
      {/* Backdrop overlay bounded inside application container */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0D1A3B]/50 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel attached to left edge of MoneyCare container */}
      <div className="relative w-80 max-w-[86%] sm:w-72 bg-white h-full shadow-2xl flex flex-col z-10 animate-fade-in border-r border-[#DCE7F9]">
        {/* Blue Horizon Drawer Header */}
        <div className="px-4 py-3.5 horizon-header-bg text-white flex items-center justify-between">
          <h2 className="text-[15px] font-bold tracking-tight">
            Lịch sử trò chuyện
          </h2>
          <button
            onClick={onClose}
            type="button"
            className="w-8 h-8 flex items-center justify-center text-white/85 hover:text-white rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
            aria-label="Đóng lịch sử"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-4 border-b border-[#EAF1FC]">
          <button
            onClick={() => {
              onNewConversation();
              onClose();
            }}
            type="button"
            className="w-full py-2.5 px-4 rounded-[14px] bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 text-white text-[13px] font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-[0_8px_18px_-10px_rgba(36,87,237,0.65)] cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.25]" />
            <span>Cuộc trò chuyện mới</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="px-4 pt-3 pb-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#71809C]" />
            <input
              type="text"
              placeholder="Tìm cuộc trò chuyện..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-8 pr-3 bg-[#F4F8FF] border border-[#DCE7F9] rounded-xl text-xs text-[#142348] placeholder:text-[#71809C] outline-none focus:border-[#2457ED] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 no-scrollbar">
          {filteredConversations.length === 0 ? (
            <div className="text-center py-10 text-xs text-[#71809C] space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-[#EAF3FF] border border-[#D4E6FF] flex items-center justify-center mx-auto text-[#2457ED]">
                <MessageSquare className="w-5 h-5" />
              </div>
              <p>Chưa có cuộc trò chuyện nào.</p>
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const isActive = conv.id === activeConversationId;
              const isEditing = editingId === conv.id;

              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    onSelectConversation(conv.id);
                    onClose();
                  }}
                  className={`p-3 rounded-xl flex items-center justify-between gap-2 text-xs cursor-pointer transition-all border ${
                    isActive
                      ? 'bg-[#EAF3FF] border-[#79BDFF]/60 text-[#123FC7] font-bold'
                      : 'border-transparent hover:bg-[#F4F8FF] text-[#142348]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <MessageSquare
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#2457ED]' : 'text-[#71809C]'
                      }`}
                    />

                    {isEditing ? (
                      <div className="flex items-center gap-1 flex-1 min-w-0" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="w-full bg-white border border-[#2457ED] rounded-lg px-2 py-1 text-xs text-[#142348] outline-none"
                          autoFocus
                        />
                        <button
                          onClick={(e) => handleSaveRename(conv.id, e)}
                          type="button"
                          className="p-1.5 text-[#0BA877] hover:bg-[#E6FAF2] rounded-lg shrink-0 cursor-pointer"
                          aria-label="Lưu tên mới"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{conv.title}</p>
                        {conv.lastMessagePreview && (
                          <p className="text-[11px] text-[#71809C] truncate font-normal mt-0.5">
                            {conv.lastMessagePreview}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {!isEditing && (
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        onClick={(e) => handleStartRename(conv, e)}
                        type="button"
                        className="p-1.5 text-[#71809C] hover:text-[#2457ED] rounded-lg hover:bg-white transition-colors cursor-pointer"
                        title="Đổi tên"
                        aria-label="Đổi tên cuộc trò chuyện"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTargetId(conv.id);
                        }}
                        type="button"
                        className="p-1.5 text-[#71809C] hover:text-[#F04452] rounded-lg hover:bg-white transition-colors cursor-pointer"
                        title="Xóa"
                        aria-label="Xóa cuộc trò chuyện"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Xóa cuộc trò chuyện?"
        message="Bạn có chắc chắn muốn xóa cuộc trò chuyện này cùng toàn bộ lịch sử tin nhắn không?"
        confirmText="Xóa"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
