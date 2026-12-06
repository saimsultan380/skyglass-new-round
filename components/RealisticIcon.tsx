import { useId } from 'react';

export type RealisticIconName =
  | 'tv-4k'
  | 'cinema'
  | 'uhd-4k'
  | 'shield-bolt'
  | 'epg-clock'
  | 'rocket'
  | 'plans'
  | 'devices'
  | 'support'
  | 'firestick'
  | 'android'
  | 'tv-box'
  | 'smart-tv'
  | 'roku'
  | 'apple'
  | 'laptop'
  | 'satellite'
  | 'player'
  | 'payment'
  | 'key'
  | 'play-live'
  | 'crown'
  | 'reseller'
  | 'megaphone'
  | 'wrench'
  | 'whatsapp'
  | 'check';

export type IconTone = 'amber-rose' | 'rose-orchid' | 'orchid-cobalt' | 'sky-spectrum' | 'cobalt-violet' | 'emerald';

const toneMap: Record<IconTone, [string, string, string]> = {
  'amber-rose': ['#FE9024', '#FF5A49', '#FD297B'],
  'rose-orchid': ['#FF4B6E', '#FD297B', '#BC34DB'],
  'orchid-cobalt': ['#BC34DB', '#7844FA', '#4B5BFF'],
  'cobalt-violet': ['#4B5BFF', '#6652FF', '#BC34DB'],
  'sky-spectrum': ['#FE9024', '#FD297B', '#4B5BFF'],
  emerald: ['#34D399', '#10B981', '#059669'],
};

const defaultToneForIcon: Record<RealisticIconName, IconTone> = {
  'tv-4k': 'sky-spectrum',
  cinema: 'amber-rose',
  'uhd-4k': 'orchid-cobalt',
  'shield-bolt': 'cobalt-violet',
  'epg-clock': 'rose-orchid',
  rocket: 'amber-rose',
  plans: 'orchid-cobalt',
  devices: 'sky-spectrum',
  support: 'rose-orchid',
  firestick: 'amber-rose',
  android: 'emerald',
  'tv-box': 'cobalt-violet',
  'smart-tv': 'sky-spectrum',
  roku: 'orchid-cobalt',
  apple: 'rose-orchid',
  laptop: 'cobalt-violet',
  satellite: 'amber-rose',
  player: 'rose-orchid',
  payment: 'orchid-cobalt',
  key: 'amber-rose',
  'play-live': 'sky-spectrum',
  crown: 'amber-rose',
  reseller: 'cobalt-violet',
  megaphone: 'rose-orchid',
  wrench: 'orchid-cobalt',
  whatsapp: 'emerald',
  check: 'sky-spectrum',
};

interface RealisticIconProps {
  name: RealisticIconName;
  tone?: IconTone;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Tactile 3D-shaded realistic icon medallion using the Sky Glass logo color scheme,
 * multi-stop gradients, inner specular glass highlights, and zero sharp edges.
 */
export default function RealisticIcon({
  name,
  tone,
  size = 'md',
  className = '',
}: RealisticIconProps) {
  const uid = useId().replace(/:/g, '');
  const activeTone = tone ?? defaultToneForIcon[name];
  const [c1, c2, c3] = toneMap[activeTone];

  const sizeMap = {
    xs: 'h-6 w-6 rounded-full',
    sm: 'h-10 w-10 rounded-2xl',
    md: 'h-12 w-12 rounded-2xl',
    lg: 'h-14 w-14 rounded-[20px]',
  };

  const glyphSize = {
    xs: 14,
    sm: 22,
    md: 26,
    lg: 30,
  }[size];

  const gradId = `rg-${uid}`;
  const glassId = `gl-${uid}`;

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex flex-shrink-0 items-center justify-center overflow-hidden shadow-md ${sizeMap[size]} ${className}`.trim()}
      style={{
        background: `linear-gradient(135deg, ${c1} 0%, ${c2} 52%, ${c3} 100%)`,
        boxShadow: `0 8px 20px -6px ${c2}66, inset 0 1px 1px rgba(255,255,255,0.45)`,
      }}
    >
      {/* Top specular glass reflection */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-inherit"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.03) 100%)',
        }}
      />

      <svg
        width={glyphSize}
        height={glyphSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-sm"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E9EEFF" />
          </linearGradient>
          <linearGradient id={glassId} x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.18)" />
          </linearGradient>
        </defs>

        {name === 'check' && (
          <path
            d="M9.5 16.5L13.8 20.8L22.8 11.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {(name === 'tv-4k' || name === 'smart-tv') && (
          <>
            <rect x="3.5" y="6" width="25" height="16.5" rx="4" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M13.5 11.2L20 14.25L13.5 17.3V11.2Z" fill="#FFFFFF" />
            <path d="M11 26H21" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M16 22.5V26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {name === 'cinema' && (
          <>
            <rect x="4" y="10" width="24" height="16" rx="4" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M4 13.5H28" stroke="#FFFFFF" strokeWidth="1.6" />
            <path d="M6 6.5L25.5 4.5C26.6 4.4 27.6 5.2 27.7 6.3L28 9.5L4.3 11.5L4 8.5C3.9 7.4 4.8 6.6 6 6.5Z" fill="#FFFFFF" />
            <path d="M14 16.5L19.5 19.5L14 22.5V16.5Z" fill="#FFFFFF" />
          </>
        )}

        {name === 'uhd-4k' && (
          <>
            <rect x="3.5" y="7" width="25" height="18" rx="5" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
              4K
            </text>
          </>
        )}

        {name === 'shield-bolt' && (
          <>
            <path
              d="M16 4L25.5 7.8V15.2C25.5 21.1 21.4 25.8 16 28C10.6 25.8 6.5 21.1 6.5 15.2V7.8L16 4Z"
              fill={`url(#${glassId})`}
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M17.2 10L12.5 16.5H16.2L14.8 22L19.8 15.2H16.1L17.2 10Z"
              fill="#FFFFFF"
            />
          </>
        )}

        {name === 'epg-clock' && (
          <>
            <circle cx="16" cy="16.5" r="10.5" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M16 11V16.8L20 19.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.5 6.5L5.5 9.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <path d="M23.5 6.5L26.5 9.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {name === 'rocket' && (
          <>
            <path
              d="M23.8 8.2C25.2 12.8 22.8 18.2 18.2 21.2L10.8 13.8C13.8 9.2 19.2 6.8 23.8 8.2Z"
              fill="#FFFFFF"
            />
            <circle cx="18.5" cy="13.5" r="2.1" fill={c2} />
            <path d="M10.8 13.8L6.5 15.2L9.2 18.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18.2 21.2L16.8 25.5L13.5 22.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 25C8.2 22.8 9.8 21.8 11.5 20.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {name === 'plans' && (
          <>
            <rect x="5" y="8" width="22" height="17" rx="4.5" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M11 5.5V9.5M21 5.5V9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M5 13H27" stroke="#FFFFFF" strokeWidth="1.6" />
            <circle cx="12" cy="18.5" r="2" fill="#FFFFFF" />
            <circle cx="20" cy="18.5" r="2" fill="#FFFFFF" />
          </>
        )}

        {name === 'devices' && (
          <>
            <rect x="4" y="7" width="19" height="13" rx="3" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <rect x="19" y="13" width="9" height="13.5" rx="2.5" fill="#FFFFFF" />
            <circle cx="23.5" cy="24" r="0.9" fill={c2} />
            <path d="M9.5 23.5H16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {name === 'support' && (
          <>
            <path d="M7.5 17V15C7.5 10.3 11.3 6.5 16 6.5C20.7 6.5 24.5 10.3 24.5 15V17" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="5" y="15" width="4.8" height="8" rx="2.4" fill="#FFFFFF" />
            <rect x="22.2" y="15" width="4.8" height="8" rx="2.4" fill="#FFFFFF" />
            <path d="M24.5 22.5C24.5 24.8 22.2 26.5 19 26.5H16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {name === 'firestick' && (
          <>
            <rect x="10.5" y="4.5" width="11" height="23" rx="5.5" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="16" cy="11.5" r="3.2" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="16" cy="18.5" r="1.3" fill="#FFFFFF" />
            <circle cx="13.5" cy="22" r="1" fill="#FFFFFF" />
            <circle cx="18.5" cy="22" r="1" fill="#FFFFFF" />
          </>
        )}

        {name === 'android' && (
          <>
            <path d="M8 18C8 13.6 11.6 10 16 10C20.4 10 24 13.6 24 18V23C24 24.7 22.7 26 21 26H11C9.3 26 8 24.7 8 23V18Z" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M11.2 10.5L9 7M20.8 10.5L23 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <circle cx="13" cy="16" r="1.4" fill="#FFFFFF" />
            <circle cx="19" cy="16" r="1.4" fill="#FFFFFF" />
          </>
        )}

        {name === 'tv-box' && (
          <>
            <rect x="4" y="11" width="24" height="11" rx="4" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M9 16.5H15" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="22.5" cy="16.5" r="1.8" fill="#FFFFFF" />
            <path d="M12 7.5C14.5 5.5 17.5 5.5 20 7.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}

        {name === 'roku' && (
          <>
            <rect x="5" y="9" width="22" height="14" rx="7" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="12" cy="16" r="2.2" fill="#FFFFFF" />
            <path d="M17.5 13.5C19.2 14.8 19.2 17.2 17.5 18.5M20.8 11.8C23.5 14.1 23.5 17.9 20.8 20.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}

        {name === 'apple' && (
          <>
            <rect x="9" y="4.5" width="14" height="23" rx="4" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M14 7.5H18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="16" cy="23.5" r="1.3" fill="#FFFFFF" />
          </>
        )}

        {name === 'laptop' && (
          <>
            <rect x="6" y="7" width="20" height="13.5" rx="3" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M3.5 23.5H28.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M14 13.8L18.5 11.5V16.1L14 13.8Z" fill="#FFFFFF" />
          </>
        )}

        {name === 'satellite' && (
          <>
            <path d="M8.5 23.5C6 18.5 8 11.5 13.5 8.5L23.5 18.5C20.5 24 13.5 26 8.5 23.5Z" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M18.5 13.5L23.5 8.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <circle cx="24" cy="8" r="2" fill="#FFFFFF" />
            <path d="M9 25.5H17" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {name === 'player' && (
          <>
            <circle cx="16" cy="16" r="11" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M13.8 11.5L21.2 16L13.8 20.5V11.5Z" fill="#FFFFFF" />
          </>
        )}

        {name === 'payment' && (
          <>
            <rect x="4" y="8" width="24" height="16" rx="4" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M4 13H28" stroke="#FFFFFF" strokeWidth="2.4" />
            <rect x="8" y="17.5" width="6" height="3.2" rx="1.2" fill="#FFFFFF" />
          </>
        )}

        {name === 'key' && (
          <>
            <circle cx="11.5" cy="16" r="5.5" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="2" />
            <path d="M17 16H26.5M23 16V19.8M26 16V18.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {name === 'play-live' && (
          <>
            <circle cx="16" cy="16" r="7.5" fill="#FFFFFF" />
            <path d="M14.5 12.8L19.5 16L14.5 19.2V12.8Z" fill={c2} />
            <path d="M6.5 10.5C4.5 13.8 4.5 18.2 6.5 21.5M25.5 10.5C27.5 13.8 27.5 18.2 25.5 21.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {name === 'crown' && (
          <>
            <path
              d="M5.5 22.5L7.5 10.5L13 15.2L16 8.5L19 15.2L24.5 10.5L26.5 22.5H5.5Z"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </>
        )}

        {name === 'reseller' && (
          <>
            <rect x="5" y="6.5" width="22" height="19" rx="4.5" fill={`url(#${glassId})`} stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M10 20.5V16M16 20.5V12M22 20.5V14" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}

        {name === 'megaphone' && (
          <>
            <path d="M7 14.5L23.5 8.5V23.5L7 17.5V14.5Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M9.5 18L11.2 24.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}

        {name === 'wrench' && (
          <>
            <path
              d="M21.5 6.5C18.8 6.5 16.6 8.7 16.6 11.4C16.6 12.1 16.8 12.8 17.1 13.4L8.2 22.3C7.3 23.2 7.3 24.6 8.2 25.5C9.1 26.4 10.5 26.4 11.4 25.5L20.3 16.6C20.9 16.9 21.6 17.1 22.3 17.1C25 17.1 27.2 14.9 27.2 12.2L23.8 15.2L20.5 11.9L23.5 8.5C22.9 7.2 22.2 6.5 21.5 6.5Z"
              fill="#FFFFFF"
            />
          </>
        )}

        {name === 'whatsapp' && (
          <>
            <path
              d="M16 5.5C10.2 5.5 5.5 10.1 5.5 15.8C5.5 17.8 6.1 19.6 7.1 21.2L5.8 26.2L11 24.9C12.5 25.7 14.2 26.1 16 26.1C21.8 26.1 26.5 21.5 26.5 15.8C26.5 10.1 21.8 5.5 16 5.5Z"
              fill={`url(#${glassId})`}
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 11.8C12 11.8 11.3 12.3 11.3 13.4C11.3 15.2 13.1 17.6 14.6 18.8C16.2 20.1 18.2 20.6 19.5 20.3C20.4 20.1 21 19.3 21 18.7L18.9 17.6L17.7 18.7C16.4 18.1 14.9 16.7 14.2 15.3L15.1 14.2L14.1 11.8H12.5Z"
              fill="#FFFFFF"
            />
          </>
        )}
      </svg>
    </span>
  );
}
