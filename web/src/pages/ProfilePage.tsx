import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNavigation } from '../components/BottomNavigation';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Toast } from '../components/Toast';
import { TextInput } from '../components/common/TextInput';
import { PrimaryButton } from '../components/common/PrimaryButton';
import {
  ChevronRight,
  Grid,
  DollarSign,
  Cloud,
  LogOut,
  Sliders,
  User,
  Mail,
  CheckCircle2,
  AlertCircle,
  CloudOff,
  Pencil,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useSyncStatus } from '../hooks/useSyncStatus';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, updateName } = useAuth();
  const { mode, lastSyncedAt } = useSyncStatus();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Trạng thái modal sửa tên
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [isSavingName, setIsSavingName] = useState(false);
  const [editError, setEditError] = useState('');

  const handleLogout = async () => {
    await logout();
    setShowLogoutConfirm(false);
    navigate('/login');
  };

  const displayName = user?.displayName || 'Minh Hùng';
  const email = user?.email || 'minhhung@student.edu.vn';

  const handleOpenEditProfile = () => {
    setEditName(displayName);
    setEditError('');
    setIsEditProfileOpen(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditError('');

    const trimmed = editName.trim();
    if (!trimmed) {
      setEditError('Họ và tên không được để trống.');
      return;
    }
    if (trimmed.length > 50) {
      setEditError('Họ và tên không được vượt quá 50 ký tự.');
      return;
    }

    setIsSavingName(true);
    try {
      await updateName(trimmed);
      setIsEditProfileOpen(false);
      setToastMessage('Đã cập nhật hồ sơ');
    } catch (err: unknown) {
      setEditError(err instanceof Error ? err.message : 'Lỗi khi cập nhật hồ sơ');
    } finally {
      setIsSavingName(false);
    }
  };

  const formatSyncTime = (date: Date | null): string => {
    if (!date) return '';
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const handleSyncRowClick = () => {
    if (mode === 'cloud') {
      const timeStr = lastSyncedAt ? ` lúc ${formatSyncTime(lastSyncedAt)}` : '';
      setToastMessage(`Đã đồng bộ an toàn với Cloud Firestore${timeStr}.`);
    } else if (mode === 'connecting') {
      setToastMessage('Đang kết nối với Cloud Firestore...');
    } else if (mode === 'local') {
      setToastMessage('Chế độ ngoại tuyến: dữ liệu chỉ lưu trên thiết bị này, chưa lên cloud.');
    } else {
      setToastMessage('Không thể kết nối máy chủ. Dữ liệu đang được lưu tạm trên máy.');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between horizon-page-bg text-[#142348]">
      <div className="flex-1">
        {/* Blue Horizon Profile Banner */}
        <section className="relative overflow-hidden horizon-header-bg rounded-b-[30px] px-4 sm:px-5 pt-4 pb-10 text-white shadow-[0_14px_30px_-14px_rgba(18,63,199,0.52)]">
          <div className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#79BDFF]/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h1 className="text-[20px] font-bold tracking-[-0.02em] leading-tight">
                Cá nhân
              </h1>
              <p className="text-xs text-white/80 font-medium mt-0.5">
                Hồ sơ tài khoản & thiết lập ứng dụng
              </p>
            </div>
            <button
              type="button"
              onClick={handleOpenEditProfile}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/18 border border-white/25 text-white hover:bg-white/28 text-xs font-bold transition-all cursor-pointer backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <Pencil className="w-3 h-3 stroke-[2.2]" />
              <span>Chỉnh sửa</span>
            </button>
          </div>
        </section>

        <div className="px-4 sm:px-5 -mt-6 pb-9 space-y-5 relative z-20">
          {/* Thẻ thông tin tài khoản nổi */}
          <button
            type="button"
            onClick={handleOpenEditProfile}
            className="w-full v3-card rounded-[22px] p-4 flex items-center justify-between gap-3 text-left hover:border-[#79BDFF] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ED]/30 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className="w-14 h-14 rounded-full bg-white p-0.5 ring-2 ring-[#2457ED]/25 shadow-sm overflow-hidden shrink-0">
                <div className="w-full h-full rounded-full bg-[#EAF3FF] flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
                    <rect width="100" height="100" fill="#EAF3FF" />
                    <path d="M 20 42 C 20 20, 80 20, 80 42 L 80 50 L 20 50 Z" fill="#142348" />
                    <circle cx="50" cy="50" r="20" fill="#FFE8D6" />
                    <circle cx="43" cy="48" r="2.5" fill="#142348" />
                    <circle cx="57" cy="48" r="2.5" fill="#142348" />
                    <path
                      d="M 44 56 Q 50 62 56 56"
                      stroke="#142348"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path d="M 15 95 C 20 70, 80 70, 85 95 Z" fill="#2457ED" />
                  </svg>
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-[16px] font-extrabold text-[#142348] tracking-[-0.015em] truncate">
                    {displayName}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#2457ED] font-bold bg-[#EAF3FF] border border-[#D4E6FF] px-2 py-0.5 rounded-full shrink-0">
                    <Pencil className="w-2.5 h-2.5" />
                    Sửa
                  </span>
                </div>
                <p className="text-xs text-[#71809C] truncate mt-0.5">{email}</p>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-[#71809C] group-hover:text-[#2457ED] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>

          {/* Nhóm 1: Quản lý tài chính */}
          <section className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#71809C] px-1">
              Quản lý tài chính
            </h4>
            <div className="fintech-card rounded-[22px] divide-y divide-[#EAF1FC] overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setToastMessage('Chức năng quản lý danh mục đã được đồng bộ.')
                }
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F5F9FF] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
                    <Grid className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="text-[13px] font-semibold text-[#142348] truncate">
                    Danh mục chi tiêu
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#93A3BE] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/budget')}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F5F9FF] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
                    <Sliders className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="text-[13px] font-semibold text-[#142348] truncate">
                    Thiết lập ngân sách
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#93A3BE] shrink-0" />
              </button>

              <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
                    <DollarSign className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="text-[13px] font-semibold text-[#142348] truncate">
                    Đơn vị tiền tệ
                  </span>
                </div>
                <span className="text-xs font-bold text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF] px-2.5 py-1 rounded-lg shrink-0">
                  VND (đ)
                </span>
              </div>
            </div>
          </section>

          {/* Nhóm 2: Ứng dụng & Đồng bộ */}
          <section className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#71809C] px-1">
              Ứng dụng & đồng bộ
            </h4>
            <div className="fintech-card rounded-[22px] divide-y divide-[#EAF1FC] overflow-hidden">
              <button
                type="button"
                onClick={handleSyncRowClick}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F5F9FF] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#2457ED] flex items-center justify-center shrink-0">
                    <Cloud className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="text-[13px] font-semibold text-[#142348] truncate">
                    Sao lưu & đồng bộ
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold shrink-0">
                  {mode === 'cloud' && (
                    <span className="inline-flex items-center gap-1 text-[#0BA877] bg-[#E6FAF2] border border-[#C3F0DD] px-2 py-0.5 rounded-full text-[11px] font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      Đã đồng bộ {lastSyncedAt ? `(${formatSyncTime(lastSyncedAt)})` : ''}
                    </span>
                  )}
                  {mode === 'connecting' && (
                    <span className="inline-flex items-center gap-1 text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF] px-2 py-0.5 rounded-full text-[11px] font-bold">
                      Đang kết nối...
                    </span>
                  )}
                  {mode === 'local' && (
                    <span className="inline-flex items-center gap-1 text-[#B86E08] bg-[#FFF7E6] border border-[#FDE2A8] px-2 py-0.5 rounded-full text-[11px] font-bold">
                      <CloudOff className="w-3 h-3" />
                      Ngoại tuyến
                    </span>
                  )}
                  {mode === 'degraded' && (
                    <span className="inline-flex items-center gap-1 text-[#D93040] bg-[#FFF0F2] border border-[#FDD5DA] px-2 py-0.5 rounded-full text-[11px] font-bold">
                      <AlertCircle className="w-3 h-3" />
                      Lỗi đồng bộ {lastSyncedAt ? `(${formatSyncTime(lastSyncedAt)})` : ''}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-[#93A3BE]" />
                </div>
              </button>
            </div>
          </section>

          {/* Nhóm 3: Thao tác tài khoản nhạy cảm (tách biệt rõ ràng) */}
          <section className="pt-1">
            <button
              type="button"
              onClick={() => setShowLogoutConfirm(true)}
              className="w-full bg-white rounded-[20px] px-4 py-3.5 border border-[#FDD5DA] hover:bg-[#FFF4F5] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04452]/30 flex items-center justify-between gap-3 text-left transition-all text-[#F04452] shadow-[0_6px_16px_-10px_rgba(240,68,82,0.2)] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0F2] text-[#F04452] flex items-center justify-center shrink-0">
                  <LogOut className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-[13px] font-bold block leading-tight">
                    Đăng xuất
                  </span>
                  <span className="text-[11px] text-[#71809C] font-medium">
                    Thoát phiên đăng nhập trên thiết bị này
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#F04452]/70 shrink-0" />
            </button>
          </section>
        </div>
      </div>

      <BottomNavigation
        activeTab="profile"
        onTabClick={(tab) => {
          if (tab === 'home') navigate('/home');
          if (tab === 'transactions') navigate('/transactions');
          if (tab === 'add') navigate('/transactions/new');
          if (tab === 'statistics') navigate('/analytics');
        }}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Modal Chỉnh sửa Họ và tên */}
      {isEditProfileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chỉnh sửa thông tin"
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0D1A3B]/55 backdrop-blur-xs animate-fade-in"
        >
          <div className="w-full max-w-sm bg-white rounded-[24px] p-6 shadow-2xl border border-[#DCE7F9] space-y-4">
            <div className="space-y-1">
              <h3 className="text-[17px] font-bold text-[#142348] tracking-[-0.015em]">
                Chỉnh sửa thông tin
              </h3>
              <p className="text-xs text-[#71809C]">
                Cập nhật tên hiển thị trong hồ sơ của bạn
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              {editError && (
                <div className="p-3 bg-[#FFF0F2] border border-[#FDD5DA] text-[#C9303E] text-xs rounded-[14px] font-medium">
                  {editError}
                </div>
              )}

              <TextInput
                label="Họ và tên"
                placeholder="Nhập họ và tên"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                icon={<User className="w-4 h-4" />}
                required
                maxLength={50}
              />

              <TextInput
                label="Email (không thể thay đổi)"
                value={email}
                disabled
                readOnly
                icon={<Mail className="w-4 h-4 text-[#93A3BE]" />}
                className="bg-[#F4F8FF] text-[#71809C]"
              />

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <PrimaryButton
                  type="button"
                  variant="secondary"
                  onClick={() => setIsEditProfileOpen(false)}
                  disabled={isSavingName}
                >
                  Hủy
                </PrimaryButton>
                <PrimaryButton type="submit" isLoading={isSavingName}>
                  Lưu
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal xác nhận đăng xuất */}
      <ConfirmDialog
        isOpen={showLogoutConfirm}
        title="Đăng xuất?"
        message="Bạn có chắc chắn muốn đăng xuất khỏi tài khoản MoneyCare?"
        confirmText="Đăng xuất"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </div>
  );
};
