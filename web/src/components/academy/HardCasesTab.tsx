import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CreditCard,
  Gamepad2,
  Info,
  Lock,
  Play,
  Star,
  Store,
  Trophy,
} from 'lucide-react';
import {
  BossBattleGameState,
  HARD_CASE_PROFILES,
  HardCaseId,
  HardCaseProfile,
  formatBossVnd,
} from '../../data/bossBattle200k';
import {
  StickyRiceGameState,
  formatSignedStickyRiceVnd,
  formatStickyRiceVnd,
} from '../../data/stickyRiceGame';
import { JobLossGameState, formatJobLossVnd } from '../../data/jobLossGame';
import { CreditCardGameState, formatCreditVnd } from '../../data/creditCardGame';
import {
  GameRank,
  HardCasesRecordsMap,
  formatGameRankBadge,
} from '../../services/hardCasesRecordsService';
import { ViBeMascot } from './ViBeMascot';

interface HardCasesTabProps {
  bossBattleState: BossBattleGameState;
  stickyRiceState: StickyRiceGameState;
  jobLossState: JobLossGameState;
  creditCardState: CreditCardGameState;
  records?: HardCasesRecordsMap;
  accessNotice: string | null;
  onDismissAccessNotice: () => void;
  onOpenHardCase: (caseId: HardCaseId) => void;
}

interface ArcadeProfileMeta {
  genreLabel: string;
  difficulty: 1 | 2 | 3;
}

const ARCADE_META: Record<HardCaseId, ArcadeProfileMeta> = {
  'boss-battle-200k': {
    genreLabel: 'Vuốt thẻ sinh tồn',
    difficulty: 2,
  },
  'ganh-xoi-khoi-nghiep': {
    genreLabel: 'Quản lý quầy hàng',
    difficulty: 2,
  },
  'mat-viec-bat-ngo': {
    genreLabel: 'Vuốt thẻ sinh tồn',
    difficulty: 3,
  },
  'the-tin-dung': {
    genreLabel: 'Vuốt thẻ lãi kép',
    difficulty: 2,
  },
};

function BossNoodleIcon({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#FFF4E5" />
      <path d="M23 15C21.5 18 24.5 19.5 23 22" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 13C30.5 16 33.5 17.5 32 20" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M41 15C39.5 18 42.5 19.5 41 22" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 31C20 24 44 24 48 31" fill="#FACC15" stroke="#EA580C" strokeWidth="2" />
      <path d="M21 28.5C25 26 28 29.5 32 27.5C36 25.5 39 29.5 43 28" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 31H51C50.5 42 43 49 32 49C21 49 13.5 42 13 31Z" fill="#FFFFFF" stroke="#2F5BEA" strokeWidth="2.4" />
      <path d="M23 49H41L39 53H25L23 49Z" fill="#2F5BEA" />
      <path d="M23 36.5L27 38" stroke="#171923" strokeWidth="2" strokeLinecap="round" />
      <path d="M41 36.5L37 38" stroke="#171923" strokeWidth="2" strokeLinecap="round" />
      <circle cx="25.5" cy="40" r="1.8" fill="#171923" />
      <circle cx="38.5" cy="40" r="1.8" fill="#171923" />
      <path d="M29 44C30.5 42.5 33.5 42.5 35 44" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function renderProfileIcon(profile: HardCaseProfile) {
  if (profile.iconKey === 'noodles') {
    return <BossNoodleIcon className="w-12 h-12 shrink-0" />;
  }

  const Icon =
    profile.iconKey === 'store'
      ? Store
      : profile.iconKey === 'briefcase'
      ? Briefcase
      : CreditCard;

  return (
    <div
      className={`w-12 h-12 rounded-2xl ${profile.accentBg} ${profile.accentText} flex items-center justify-center shrink-0 border border-black/5`}
    >
      <Icon className="w-6 h-6" />
    </div>
  );
}

function rankBadgeClasses(rank: GameRank): string {
  switch (rank) {
    case 'S':
      return 'bg-[#FEF3C7] text-[#B45309] border border-[#FCD34D]';
    case 'A':
      return 'bg-[#DCFCE7] text-[#047857] border border-[#86EFAC]';
    case 'B':
      return 'bg-[#EAF3FF] text-[#1D4ED8] border border-[#BFDBFE]';
    case 'C':
      return 'bg-[#FFF7E6] text-[#B86E08] border border-[#FDE68A]';
    case 'F':
      return 'bg-[#FEE2E2] text-[#DC2626] border border-[#FCA5A5]';
  }
}

interface CardStatusMeta {
  isPlaying: boolean;
  isCompleted: boolean;
  playingBadge: string | null;
  ctaLabel: string;
  metrics: readonly [
    { label: string; value: string; tone?: 'blue' | 'green' | 'red' | 'dark' },
    { label: string; value: string; tone?: 'blue' | 'green' | 'red' | 'dark' },
    { label: string; value: string; tone?: 'blue' | 'green' | 'red' | 'dark' }
  ] | null;
}

function getCardStatusMeta(id: HardCaseId, props: HardCasesTabProps): CardStatusMeta {
  if (id === 'boss-battle-200k') {
    const s = props.bossBattleState;
    const isPlaying = s.status === 'playing';
    const isCompleted = s.status === 'completed';
    return {
      isPlaying,
      isCompleted,
      playingBadge: isPlaying ? `Đang chơi: Ngày ${s.currentDay}/7` : null,
      ctaLabel: isPlaying
        ? `Tiếp tục Ngày ${s.currentDay}/7`
        : isCompleted
        ? 'Xem kết quả / Săn Hạng S'
        : 'Chơi ngay',
      metrics: isPlaying
        ? [
            { label: 'Ví tiền', value: formatBossVnd(s.budget), tone: 'blue' },
            { label: 'Nợ', value: formatBossVnd(s.debt), tone: s.debt > 0 ? 'red' : 'green' },
            { label: 'Thiết yếu', value: `${s.essentialsScore}/100`, tone: 'dark' },
          ]
        : null,
    };
  }

  if (id === 'ganh-xoi-khoi-nghiep') {
    const s = props.stickyRiceState;
    const isPlaying = s.status === 'playing';
    const isCompleted = s.status === 'completed';
    return {
      isPlaying,
      isCompleted,
      playingBadge: isPlaying ? `Đang chơi: Ngày ${s.currentDay}/7` : null,
      ctaLabel: isPlaying
        ? `Tiếp tục Ngày ${s.currentDay}/7`
        : isCompleted
        ? 'Xem kết quả / Săn Hạng S'
        : 'Chơi ngay',
      metrics: isPlaying
        ? [
            { label: 'Tiền mặt', value: formatStickyRiceVnd(s.cash), tone: 'blue' },
            {
              label: 'Lãi / lỗ',
              value: formatSignedStickyRiceVnd(s.totalProfit),
              tone: s.totalProfit >= 0 ? 'green' : 'red',
            },
            { label: 'Đã bán', value: `${s.totalPortionsSold} suất`, tone: 'dark' },
          ]
        : null,
    };
  }

  if (id === 'mat-viec-bat-ngo') {
    const s = props.jobLossState;
    const isPlaying = s.status === 'playing';
    const isCompleted = s.status === 'completed';
    return {
      isPlaying,
      isCompleted,
      playingBadge: isPlaying ? `Đang chơi: Chặng ${s.currentStage}/6` : null,
      ctaLabel: isPlaying
        ? `Tiếp tục Chặng ${s.currentStage}/6`
        : isCompleted
        ? 'Xem kết quả / Săn Hạng S'
        : 'Chơi ngay',
      metrics: isPlaying
        ? [
            { label: 'Dự phòng', value: formatJobLossVnd(s.cash), tone: 'blue' },
            {
              label: 'Nợ / HĐ',
              value: formatJobLossVnd(s.debt + s.unpaidBills),
              tone: s.debt + s.unpaidBills > 0 ? 'red' : 'green',
            },
            { label: 'Tìm việc', value: `${s.jobSearchProgress}%`, tone: 'dark' },
          ]
        : null,
    };
  }

  const s = props.creditCardState;
  const isPlaying = s.status === 'playing';
  const isCompleted = s.status === 'completed';
  return {
    isPlaying,
    isCompleted,
    playingBadge: isPlaying ? `Đang chơi: Kỳ ${s.currentCycle}/3` : null,
    ctaLabel: isPlaying
      ? `Tiếp tục Kỳ ${s.currentCycle}/3`
      : isCompleted
      ? 'Xem kết quả / Săn Hạng S'
      : 'Chơi ngay',
    metrics: isPlaying
      ? [
          {
            label: 'Dư nợ',
            value: formatCreditVnd(s.currentBalance),
            tone: s.currentBalance > 0 ? 'red' : 'green',
          },
          {
            label: 'Lãi & phí',
            value: formatCreditVnd(s.totalInterest + s.totalLateFees),
            tone: s.totalInterest + s.totalLateFees > 0 ? 'red' : 'green',
          },
          { label: 'Khả dụng', value: formatCreditVnd(s.availableLimit), tone: 'blue' },
        ]
      : null,
  };
}

function metricToneClass(tone?: 'blue' | 'green' | 'red' | 'dark'): string {
  if (tone === 'blue') return 'text-[#2457ED]';
  if (tone === 'green') return 'text-[#0BA877]';
  if (tone === 'red') return 'text-[#F04452]';
  return 'text-[#142348]';
}

export const HardCasesTab: React.FC<HardCasesTabProps> = (props) => {
  const { accessNotice, onDismissAccessNotice, onOpenHardCase, records = {} } = props;

  const totalRankS = HARD_CASE_PROFILES.filter((p) => records[p.id]?.bestRank === 'S').length;
  const totalConquered = HARD_CASE_PROFILES.filter((p) => {
    const rec = records[p.id];
    return rec && rec.bestRank !== 'F';
  }).length;

  return (
    <div className="space-y-4 academy-tab-enter">
      {/* Arcade Hub Hero Card (Blue Horizon V3) */}
      <section
        aria-label="Giới thiệu tab Hồ sơ khó"
        className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#123FC7] via-[#2457ED] to-[#5B7CFA] text-white p-4 shadow-[0_14px_28px_-14px_rgba(36,87,237,0.58)]"
      >
        <div className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/12" />
        <div className="pointer-events-none absolute -bottom-10 right-14 w-24 h-24 rounded-full bg-white/10" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0 space-y-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white px-2.5 py-0.5 rounded-full">
              <Gamepad2 className="w-3 h-3" />
              <span>Arcade Tài Chính • 4 Mini-Game</span>
            </span>
            <h2 className="text-base sm:text-lg font-extrabold leading-tight tracking-tight">
              Hồ sơ khó – Thực chiến giữ ví
            </h2>
            <p className="text-xs text-blue-50/95 leading-relaxed">
              Vuốt thẻ quyết định, mở gánh xôi sáng và săn trọn 4 huy hiệu <strong>Hạng S</strong> bằng tiền giả lập!
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[10px] font-extrabold">
              <span className="bg-white/20 px-2.5 py-0.5 rounded-full">
                Đã chinh phục: {totalConquered}/4
              </span>
              <span className="bg-[#FDE047] text-[#78350F] px-2.5 py-0.5 rounded-full">
                Hạng S: {totalRankS}/4
              </span>
            </div>
          </div>

          <div className="shrink-0 -mr-1 -mb-2">
            <ViBeMascot variant="banner" className="w-[80px] h-[74px]" />
          </div>
        </div>
      </section>

      {/* URL Access Notice */}
      {accessNotice && (
        <div
          role="alert"
          className="bg-[#FFF7E6] border border-[#FDE2A8] text-[#92400E] rounded-2xl p-3 text-xs flex items-start justify-between gap-2"
        >
          <div className="flex items-start gap-2">
            <Lock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
            <span>{accessNotice}</span>
          </div>
          <button
            onClick={onDismissAccessNotice}
            type="button"
            className="text-[11px] font-bold text-[#92400E] underline shrink-0 cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* 4 Interactive Arcade Cards */}
      <section aria-label="Danh sách 4 mini-game Hồ sơ khó" className="space-y-3">
        {HARD_CASE_PROFILES.map((profile) => {
          const meta = getCardStatusMeta(profile.id, props);
          const arcade = ARCADE_META[profile.id];
          const record = records[profile.id];

          return (
            <div
              key={profile.id}
              data-hard-case-id={profile.id}
              className="fintech-card rounded-[22px] p-4 space-y-3 hover:border-[#79BDFF] transition-colors"
            >
              <div className="flex items-start gap-3">
                {renderProfileIcon(profile)}

                <div className="flex-1 min-w-0 space-y-1">
                  {/* Top Badge Row: Genre + Difficulty Stars + Status/Best Rank */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap ${profile.accentText} ${profile.accentBg}`}
                      >
                        {arcade.genreLabel}
                      </span>

                      <span
                        aria-label={`Độ khó ${arcade.difficulty} trên 3 sao`}
                        className="inline-flex items-center gap-0.5"
                      >
                        {[1, 2, 3].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3 h-3 ${
                              starIdx <= arcade.difficulty
                                ? 'fill-[#F59E0B] text-[#F59E0B]'
                                : 'text-[#CBD5E1]'
                            }`}
                          />
                        ))}
                      </span>
                    </div>

                    {/* Right Status Pill: Playing > Best Rank > Chưa chơi */}
                    {meta.isPlaying && meta.playingBadge ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2457ED] bg-[#EAF3FF] border border-[#BFDBFE] px-2 py-0.5 rounded-full whitespace-nowrap">
                        <Play className="w-2.5 h-2.5 fill-[#2457ED]" />
                        {meta.playingBadge}
                      </span>
                    ) : record ? (
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap ${rankBadgeClasses(
                          record.bestRank
                        )}`}
                      >
                        <Trophy className="w-3 h-3" />
                        {formatGameRankBadge(record.bestRank)}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-[#71809C] bg-[#F1F5F9] px-2 py-0.5 rounded-full whitespace-nowrap">
                        Chưa chơi
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-[15px] font-extrabold text-[#142348] leading-snug">
                    {profile.title}
                  </h3>
                  <p className="text-xs text-[#71809C] leading-relaxed">{profile.description}</p>
                </div>
              </div>

              {/* Live In-Progress Metrics OR Personal Best Strip */}
              {meta.metrics ? (
                <div className="bg-[#F4F8FF] border border-[#DCE7F9] rounded-xl px-2.5 py-2 grid grid-cols-3 gap-1.5 text-center text-[11px]">
                  {meta.metrics.map((m, idx) => (
                    <div
                      key={m.label}
                      className={`min-w-0 ${idx === 1 ? 'border-x border-[#DCE7F9] px-1' : ''}`}
                    >
                      <p className="text-[10px] font-medium text-[#71809C] truncate">{m.label}</p>
                      <p
                        className={`font-bold font-tabular whitespace-nowrap ${metricToneClass(
                          m.tone
                        )}`}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : record ? (
                <div className="bg-[#FAFBFD] border border-[#DCE7F9] rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#475569] truncate">
                    Kỷ lục: <strong className="text-[#142348]">{record.bestMetricLabel}</strong>
                  </span>
                  <span className="font-bold text-[#71809C] whitespace-nowrap shrink-0 font-tabular">
                    {record.playsCount} lượt chơi
                  </span>
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => onOpenHardCase(profile.id)}
                className="w-full py-3 px-4 rounded-[14px] bg-gradient-to-r from-[#2457ED] to-[#378CFF] hover:brightness-105 text-white text-[13px] font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-[0_8px_18px_-10px_rgba(36,87,237,0.6)] cursor-pointer"
              >
                <span>{meta.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          );
        })}
      </section>

      {/* Honest Device-Local & Offline Disclosure */}
      <div className="fintech-card rounded-[20px] p-3.5 text-[11px] text-[#71809C] flex items-start gap-2.5 leading-relaxed">
        <Info className="w-4 h-4 text-[#2457ED] shrink-0 mt-0.5" />
        <span>
          <strong className="text-[#142348]">Tiến độ & kỷ lục trò chơi được lưu trên thiết bị này, có thể chơi mượt khi ngoại tuyến.</strong> Tiền trong Hồ sơ khó là tiền giả lập, không làm thay đổi số dư MoneyCare, giao dịch, ngân sách, XP hay Streak của bạn.
        </span>
      </div>
    </div>
  );
};
