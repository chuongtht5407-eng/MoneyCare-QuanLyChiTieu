import React from 'react';

interface IllustrationProps {
  className?: string;
}

/**
 * Subtle organic Blue Horizon flowing waves for Dashboard & Hero backgrounds
 */
export const HorizonWavesBackground: React.FC<IllustrationProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 430 860"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none select-none absolute inset-0 w-full h-full ${className}`}
  >
    <defs>
      <linearGradient id="mcWaveTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#79BDFF" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#2457ED" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="mcWaveMid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9ED2FF" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#378CFF" stopOpacity="0.04" />
      </linearGradient>
      <radialGradient id="mcGlowTopRight" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#85C7FF" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#2457ED" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Top-right luminous sky swoop */}
    <path
      d="M235 -10 C285 45, 340 120, 445 145 L445 -10 Z"
      fill="url(#mcWaveTop)"
    />
    <circle cx="370" cy="40" r="140" fill="url(#mcGlowTopRight)" />
    {/* Gentle organic ribbon behind cards */}
    <path
      d="M-20 260 C80 205, 195 310, 310 250 C365 220, 410 230, 450 255 L450 430 C340 390, 210 470, 95 420 C40 396, 0 410, -20 420 Z"
      fill="url(#mcWaveMid)"
    />
    {/* Lower smooth horizon glow */}
    <path
      d="M-20 675 C95 625, 225 715, 355 660 C395 643, 420 648, 450 660 L450 870 L-20 870 Z"
      fill="#FFFFFF"
      fillOpacity="0.08"
    />
  </svg>
);

/**
 * Glossy 3D-style Piggy Bank + Gold Coins illustration for BalanceCard
 */
export const PiggyBankIllustration: React.FC<IllustrationProps> = ({
  className = 'w-[106px] h-[88px]',
}) => (
  <svg
    viewBox="0 0 132 108"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id="pigBody" cx="38%" cy="28%" r="68%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="52%" stopColor="#E6EEFF" />
        <stop offset="100%" stopColor="#B4C6F8" />
      </radialGradient>
      <linearGradient id="pigSnout" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4F7FF" />
        <stop offset="100%" stopColor="#C4D4FA" />
      </linearGradient>
      <linearGradient id="goldCoin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE98A" />
        <stop offset="55%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="goldCoinEdge" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>

    {/* Ground shadow */}
    <ellipse cx="64" cy="95" rx="46" ry="8" fill="#0B2273" fillOpacity="0.34" />

    {/* Sparkle rays top-right */}
    <path d="M98 18L104 12" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M104 26L112 24" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M101 35L108 37" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />

    {/* Piggy back legs */}
    <rect x="44" y="76" width="12" height="15" rx="6" fill="#B2C5F7" />
    <rect x="74" y="76" width="12" height="15" rx="6" fill="#9FB6F4" />

    {/* Piggy ears */}
    <ellipse cx="44" cy="34" rx="8" ry="11" transform="rotate(-18 44 34)" fill="#DCE7FF" />
    <ellipse cx="44" cy="34" rx="4.5" ry="6.5" transform="rotate(-18 44 34)" fill="#C5D5FB" />
    <ellipse cx="66" cy="31" rx="8" ry="10" transform="rotate(14 66 31)" fill="#E7EFFF" />

    {/* Piggy main body */}
    <ellipse cx="61" cy="59" rx="34" ry="27" fill="url(#pigBody)" />
    {/* Top specular highlight */}
    <ellipse cx="55" cy="43" rx="18" ry="8" fill="#FFFFFF" fillOpacity="0.65" />

    {/* Coin slot on back */}
    <rect x="52" y="34" width="18" height="4.5" rx="2.25" fill="#4E6EDB" />

    {/* Dropping gold coin */}
    <ellipse cx="61" cy="21" rx="11" ry="13.5" fill="url(#goldCoinEdge)" />
    <ellipse cx="60" cy="20" rx="10" ry="12.5" fill="url(#goldCoin)" />
    <ellipse cx="60" cy="20" rx="6.5" ry="8.5" stroke="#FEF08A" strokeWidth="1.4" fill="none" />
    <path d="M57 17L62 17M60 15V25" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />

    {/* Piggy snout */}
    <ellipse cx="30" cy="60" rx="9" ry="11" fill="url(#pigSnout)" stroke="#FFFFFF" strokeWidth="1.2" />
    <ellipse cx="27.5" cy="59" rx="1.7" ry="2.7" fill="#5D74B8" />
    <ellipse cx="32.5" cy="59" rx="1.7" ry="2.7" fill="#5D74B8" />

    {/* Cute face: eyes & blush */}
    <circle cx="43" cy="52" r="2.6" fill="#233770" />
    <circle cx="42.2" cy="51.1" r="0.9" fill="#FFFFFF" />
    <ellipse cx="47" cy="62" rx="4.5" ry="2.6" fill="#FCA5A5" fillOpacity="0.55" />
    <path d="M39 67C42 70 46 70 48.5 67.5" stroke="#4D65AC" strokeWidth="2" strokeLinecap="round" />

    {/* Front coin stack 1 (short) */}
    <g>
      <rect x="70" y="84" width="24" height="7" rx="3.5" fill="url(#goldCoinEdge)" />
      <ellipse cx="82" cy="84" rx="12" ry="4.5" fill="url(#goldCoin)" />
      <rect x="70" y="78" width="24" height="6" rx="3" fill="url(#goldCoinEdge)" />
      <ellipse cx="82" cy="78" rx="12" ry="4.5" fill="url(#goldCoin)" />
    </g>

    {/* Front coin stack 2 (tall) */}
    <g>
      <rect x="92" y="83" width="24" height="7" rx="3.5" fill="url(#goldCoinEdge)" />
      <ellipse cx="104" cy="83" rx="12" ry="4.5" fill="url(#goldCoin)" />
      <rect x="92" y="77" width="24" height="6" rx="3" fill="url(#goldCoinEdge)" />
      <ellipse cx="104" cy="77" rx="12" ry="4.5" fill="url(#goldCoin)" />
      <rect x="92" y="71" width="24" height="6" rx="3" fill="url(#goldCoinEdge)" />
      <ellipse cx="104" cy="71" rx="12" ry="4.5" fill="url(#goldCoin)" />
      <ellipse cx="104" cy="71" rx="8.5" ry="2.7" stroke="#FEF9C3" strokeWidth="1" fill="none" />
    </g>
  </svg>
);

/**
 * Friendly Glossy Robot Mascot for MoneyCare AI card & AI Assistant Welcome
 */
export const AIMascotIllustration: React.FC<IllustrationProps> = ({
  className = 'w-14 h-14',
}) => (
  <svg
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="botShell" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#E6F0FF" />
        <stop offset="100%" stopColor="#C4D9FD" />
      </linearGradient>
      <linearGradient id="botVisor" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0E2052" />
        <stop offset="100%" stopColor="#1D3E91" />
      </linearGradient>
      <linearGradient id="botAccent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="100%" stopColor="#2457ED" />
      </linearGradient>
    </defs>

    {/* Soft shadow */}
    <ellipse cx="42" cy="76" rx="22" ry="4.5" fill="#2457ED" fillOpacity="0.16" />

    {/* Sparkles top-right */}
    <path d="M68 15L73 10" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M72 22L79 20" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M71 29L76 31" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />

    {/* Antenna */}
    <line x1="42" y1="11" x2="42" y2="19" stroke="#5B8DF9" strokeWidth="3" strokeLinecap="round" />
    <circle cx="42" cy="10" r="4" fill="url(#botAccent)" />

    {/* Ear pods */}
    <rect x="11" y="30" width="8" height="17" rx="4" fill="url(#botAccent)" />
    <rect x="65" y="30" width="8" height="17" rx="4" fill="url(#botAccent)" />

    {/* Head */}
    <rect x="17" y="18" width="50" height="38" rx="18" fill="url(#botShell)" stroke="#FFFFFF" strokeWidth="1.5" />
    {/* Head glossy shine */}
    <path d="M27 24C34 21 48 21 56 24" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />

    {/* Visor */}
    <rect x="23" y="27" width="38" height="22" rx="11" fill="url(#botVisor)" />
    {/* Happy cyan curved eyes */}
    <path d="M30 39C31.5 34.5 36.5 34.5 38 39" stroke="#67E8F9" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M46 39C47.5 34.5 52.5 34.5 54 39" stroke="#67E8F9" strokeWidth="2.8" strokeLinecap="round" />

    {/* Torso */}
    <path d="M27 59C27 55 33 54 42 54C51 54 57 55 57 59L54 71C53 73.5 48 74 42 74C36 74 31 73.5 30 71L27 59Z" fill="url(#botShell)" stroke="#FFFFFF" strokeWidth="1.2" />
    {/* Chest star sparkle */}
    <path d="M42 59.5L43.5 63L47 64.5L43.5 66L42 69.5L40.5 66L37 64.5L40.5 63L42 59.5Z" fill="#2457ED" />
  </svg>
);

/**
 * 3D-style Graduation Cap on Stacked Books for MoneyCare Academy Card
 */
export const AcademyBooksIllustration: React.FC<IllustrationProps> = ({
  className = 'w-14 h-14',
}) => (
  <svg
    viewBox="0 0 88 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="capTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6387FF" />
        <stop offset="100%" stopColor="#2D3FA8" />
      </linearGradient>
      <linearGradient id="capBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#394EC4" />
        <stop offset="100%" stopColor="#202D82" />
      </linearGradient>
      <linearGradient id="bookBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5EB4FF" />
        <stop offset="100%" stopColor="#2463EB" />
      </linearGradient>
      <linearGradient id="bookYellow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>

    {/* Sparkles */}
    <path d="M68 14L73 9" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M74 20L80 18" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />

    {/* Bottom shadow */}
    <ellipse cx="44" cy="77" rx="30" ry="5" fill="#1E1B4B" fillOpacity="0.3" />

    {/* Bottom Blue Book */}
    <path d="M14 63L45 74L74 64L43 54L14 63Z" fill="url(#bookBlue)" />
    <path d="M14 63V69L45 80V74L14 63Z" fill="#1D4ED8" />
    <path d="M45 74V80L74 70V64L45 74Z" fill="#EBF4FF" />
    <path d="M45 76.5L74 66.5" stroke="#BFDBFE" strokeWidth="1.2" />

    {/* Top Yellow Book */}
    <path d="M17 51L46 61L71 52L42 43L17 51Z" fill="url(#bookYellow)" />
    <path d="M17 51V57L46 67V61L17 51Z" fill="#D97706" />
    <path d="M46 61V67L71 58V52L46 61Z" fill="#FFFBEB" />
    <path d="M46 63.5L71 54.5" stroke="#FDE68A" strokeWidth="1.2" />

    {/* Graduation Cap Crown */}
    <path d="M28 33V44C28 48 35 51 44 51C53 51 60 48 60 44V33H28Z" fill="url(#capBase)" />
    {/* Graduation Cap Top Board */}
    <path d="M14 31L44 19L74 31L44 43L14 31Z" fill="url(#capTop)" stroke="#93B4FF" strokeWidth="1" />
    {/* Golden button & tassel */}
    <circle cx="44" cy="30" r="2.8" fill="#FDE047" />
    <path d="M44 30C53 32 62 35 64 44" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="64" cy="45.5" r="2.8" fill="#FDE047" />
  </svg>
);
