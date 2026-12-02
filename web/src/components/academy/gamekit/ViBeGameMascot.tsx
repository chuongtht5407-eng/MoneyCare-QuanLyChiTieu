    import React from 'react';

export type ViBeGameMood =
  | 'confident'
  | 'thinking'
  | 'sweating'
  | 'celebrating'
  | 'bankrupt';

interface ViBeGameMascotProps {
  mood: ViBeGameMood;
  quote?: string;
  speakerLabel?: string;
  compact?: boolean;
  className?: string;
}

function ViBeMoodSvg({ mood, sizeClass }: { mood: ViBeGameMood; sizeClass: string }) {
  const walletBodyFill =
    mood === 'bankrupt'
      ? '#64748B'
      : mood === 'sweating'
      ? '#2563EB'
      : mood === 'celebrating'
      ? '#2457ED'
      : '#2F5BEA';

  const walletInnerFill =
    mood === 'bankrupt'
      ? '#94A3B8'
      : mood === 'celebrating'
      ? '#3B82F6'
      : '#4C82FB';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClass} shrink-0 ${
        mood === 'celebrating' || mood === 'confident' ? 'game-mascot-bob' : ''
      }`}
      role="img"
      aria-label={`Ví Bé đang ở trạng thái ${mood}`}
    >
      {/* Celebratory sparkles */}
      {mood === 'celebrating' && (
        <>
          <path
            d="M12 18L13.8 22.2L18 24L13.8 25.8L12 30L10.2 25.8L6 24L10.2 22.2L12 18Z"
            fill="#FACC15"
          />
          <circle cx="69" cy="18" r="2.8" fill="#FACC15" />
          <circle cx="66" cy="30" r="2" fill="#34D399" />
        </>
      )}

      {/* Thinking dots */}
      {mood === 'thinking' && (
        <>
          <circle cx="66" cy="21" r="2" fill="#60A5FA" />
          <circle cx="71" cy="15" r="3" fill="#93C5FD" />
        </>
      )}

      {/* Graduation Cap */}
      <path
        d="M17 24L40 13L63 24L40 35L17 24Z"
        fill={mood === 'bankrupt' ? '#475569' : '#1E3A8A'}
      />
      <path
        d="M27 29V35.5C27 37.8 32.8 39.5 40 39.5C47.2 39.5 53 37.8 53 35.5V29"
        fill={mood === 'bankrupt' ? '#64748B' : '#1D4ED8'}
      />
      <path d="M58 25.5V35.5" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="58" cy="37" r="2.5" fill="#FACC15" />

      {/* Wallet Body */}
      <rect x="16" y="31" width="46" height="36" rx="12" fill={walletBodyFill} />
      <rect x="18.5" y="33.5" width="41" height="31" rx="10" fill={walletInnerFill} />
      <path
        d="M22 36C30 33 44 33 54 36"
        stroke="#BFDBFE"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Clasp */}
      <rect
        x="53"
        y="44"
        width="12"
        height="11"
        rx="5.5"
        fill={mood === 'bankrupt' ? '#475569' : '#2563EB'}
        stroke={mood === 'bankrupt' ? '#334155' : '#1E40AF'}
        strokeWidth="1.6"
      />
      <circle cx="59" cy="49.5" r="2.2" fill="#FDE047" />

      {/* Sweat drop for sweating mood */}
      {mood === 'sweating' && (
        <path
          d="M52 38C52 38 56 42.5 56 45C56 47.2 54.2 49 52 49C49.8 49 48 47.2 48 45C48 42.5 52 38 52 38Z"
          fill="#BAE6FD"
          stroke="#0284C7"
          strokeWidth="1.3"
        />
      )}

      {/* Eyes & Mouth by mood */}
      {mood === 'confident' && (
        <>
          <circle cx="31" cy="47.5" r="3.2" fill="#0F172A" />
          <circle cx="32" cy="46.4" r="1.1" fill="#FFFFFF" />
          <circle cx="45" cy="47.5" r="3.2" fill="#0F172A" />
          <circle cx="46" cy="46.4" r="1.1" fill="#FFFFFF" />
          <ellipse cx="26" cy="52" rx="2.8" ry="1.6" fill="#FDA4AF" opacity="0.85" />
          <ellipse cx="50" cy="52" rx="2.8" ry="1.6" fill="#FDA4AF" opacity="0.85" />
          <path
            d="M34 53C36 56 40 56 42 53"
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      )}

      {mood === 'thinking' && (
        <>
          <circle cx="31" cy="47" r="3" fill="#0F172A" />
          <circle cx="32.2" cy="46" r="1" fill="#FFFFFF" />
          <circle cx="45" cy="46.2" r="3" fill="#0F172A" />
          <circle cx="46.2" cy="45.2" r="1" fill="#FFFFFF" />
          <path d="M27 42.5L34 43.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 41.5L49 40.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M35 54.5C37 53.5 39.5 53.5 41.5 54.8"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}

      {mood === 'sweating' && (
        <>
          <circle cx="31" cy="48" r="3.2" fill="#0F172A" />
          <circle cx="32" cy="47" r="1.1" fill="#FFFFFF" />
          <circle cx="45" cy="48" r="3.2" fill="#0F172A" />
          <circle cx="46" cy="47" r="1.1" fill="#FFFFFF" />
          <path d="M27 43.5L34 42" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 42L49 43.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M33.5 56C35.2 53.8 36.8 56 38.5 54C40.2 56 41.8 53.8 43.5 55.8"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}

      {mood === 'celebrating' && (
        <>
          <path d="M27.5 48.5C29 45.5 33 45.5 34.5 48.5" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M41.5 48.5C43 45.5 47 45.5 48.5 48.5" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="25.5" cy="52" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.9" />
          <ellipse cx="50.5" cy="52" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.9" />
          <path
            d="M33 52.5C35 57 41 57 43 52.5Z"
            fill="#FDE047"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </>
      )}

      {mood === 'bankrupt' && (
        <>
          {/* X_X dizzy eyes */}
          <path d="M28.5 45L33.5 50M33.5 45L28.5 50" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M42.5 45L47.5 50M47.5 45L42.5 50" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M34 56.5C36 53.5 40 53.5 42 56.5"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

const MOOD_BADGE_META: Record<
  ViBeGameMood,
  { label: string; bubbleBorder: string; bubbleBg: string; labelColor: string }
> = {
  confident: {
    label: 'Ví Bé tự tin',
    bubbleBorder: 'border-[#DCE7F9]',
    bubbleBg: 'bg-white',
    labelColor: 'text-[#2457ED]',
  },
  thinking: {
    label: 'Ví Bé đang tính',
    bubbleBorder: 'border-[#BFDBFE]',
    bubbleBg: 'bg-[#F5F9FF]',
    labelColor: 'text-[#1D4ED8]',
  },
  sweating: {
    label: 'Ví Bé toát mồ hôi',
    bubbleBorder: 'border-[#FDE2A8]',
    bubbleBg: 'bg-[#FFFDF5]',
    labelColor: 'text-[#B86E08]',
  },
  celebrating: {
    label: 'Ví Bé ăn mừng',
    bubbleBorder: 'border-[#A7F3D0]',
    bubbleBg: 'bg-[#F0FDF4]',
    labelColor: 'text-[#0BA877]',
  },
  bankrupt: {
    label: 'Ví Bé xỉu ngang',
    bubbleBorder: 'border-[#FECACA]',
    bubbleBg: 'bg-[#FFF5F5]',
    labelColor: 'text-[#DC2626]',
  },
};

export const ViBeGameMascot: React.FC<ViBeGameMascotProps> = ({
  mood,
  quote,
  speakerLabel,
  compact = false,
  className = '',
}) => {
  const meta = MOOD_BADGE_META[mood];

  if (!quote) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <ViBeMoodSvg mood={mood} sizeClass={compact ? 'w-11 h-11' : 'w-14 h-14'} />
      </div>
    );
  }

  return (
    <div
      className={`rounded-[18px] border ${meta.bubbleBorder} ${meta.bubbleBg} px-3 py-2.5 flex items-center gap-2.5 shadow-[0_6px_16px_-12px_rgba(20,35,72,0.2)] transition-colors ${className}`}
    >
      <ViBeMoodSvg mood={mood} sizeClass={compact ? 'w-11 h-11' : 'w-12 h-12'} />
      <div className="min-w-0 flex-1">
        <p className={`text-[10px] font-extrabold uppercase tracking-wider ${meta.labelColor}`}>
          {speakerLabel ?? meta.label}
        </p>
        <p className="text-xs text-[#142348] font-medium leading-snug mt-0.5">{quote}</p>
      </div>
    </div>
  );
};
