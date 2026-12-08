import React from 'react';
import { Globe } from 'lucide-react';

export type CountryKey =
  | 'united-kingdom'
  | 'australia'
  | 'germany'
  | 'dubai-uae'
  | 'france'
  | 'south-korea'
  | 'global';

export function resolveCountryKey(country?: string): CountryKey {
  if (!country) return 'global';
  const normalized = country.toLowerCase().trim();
  if (normalized.includes('kingdom') || normalized === 'uk') return 'united-kingdom';
  if (normalized.includes('australia') || normalized === 'au') return 'australia';
  if (normalized.includes('germany') || normalized === 'de') return 'germany';
  if (normalized.includes('dubai') || normalized.includes('uae')) return 'dubai-uae';
  if (normalized.includes('france') || normalized === 'fr') return 'france';
  if (normalized.includes('korea') || normalized === 'kr') return 'south-korea';
  return 'global';
}

export const COUNTRY_CODES: Record<CountryKey, string> = {
  'united-kingdom': 'UK',
  australia: 'AU',
  germany: 'DE',
  'dubai-uae': 'UAE',
  france: 'FR',
  'south-korea': 'KR',
  global: 'GLB',
};

interface CountryFlagProps {
  country: string;
  className?: string;
}

/**
 * Crisp cross-platform SVG flags for Gradsail Global's 6 study destinations.
 * Renders consistently on all operating systems without relying on platform emoji fonts.
 */
export const CountryFlag: React.FC<CountryFlagProps> = ({
  country,
  className = 'w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10 overflow-hidden',
}) => {
  const clipId = React.useId();
  const key = resolveCountryKey(country);

  switch (key) {
    case 'united-kingdom':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="United Kingdom flag">
          <clipPath id={clipId}>
            <rect width="60" height="40" rx="2" />
          </clipPath>
          <g clipPath={`url(#${clipId})`}>
            <rect width="60" height="40" fill="#012169" />
            <path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" strokeWidth="8" />
            <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4" />
            <path d="M30 0V40M0 20H60" stroke="#FFFFFF" strokeWidth="12" />
            <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7" />
          </g>
        </svg>
      );

    case 'australia':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Australia flag">
          <rect width="60" height="40" fill="#012169" />
          {/* Canton Union Jack */}
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="2" />
          <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.5" />
          {/* Commonwealth Star & Southern Cross */}
          <circle cx="15" cy="30" r="3.4" fill="#FFFFFF" />
          <circle cx="45" cy="9" r="2.2" fill="#FFFFFF" />
          <circle cx="52" cy="17" r="2.2" fill="#FFFFFF" />
          <circle cx="40" cy="19" r="2.2" fill="#FFFFFF" />
          <circle cx="45" cy="31" r="2.5" fill="#FFFFFF" />
          <circle cx="49" cy="24" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'germany':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Germany flag">
          <rect width="60" height="13.4" y="0" fill="#111827" />
          <rect width="60" height="13.4" y="13.3" fill="#DD0000" />
          <rect width="60" height="13.4" y="26.6" fill="#FFCE00" />
        </svg>
      );

    case 'dubai-uae':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="United Arab Emirates flag">
          <rect width="60" height="13.4" y="0" fill="#00732F" />
          <rect width="60" height="13.4" y="13.3" fill="#FFFFFF" />
          <rect width="60" height="13.4" y="26.6" fill="#111827" />
          <rect width="16" height="40" x="0" y="0" fill="#FF0000" />
        </svg>
      );

    case 'france':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="France flag">
          <rect width="20" height="40" x="0" fill="#002395" />
          <rect width="20" height="40" x="20" fill="#FFFFFF" />
          <rect width="20" height="40" x="40" fill="#ED2939" />
        </svg>
      );

    case 'south-korea':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="South Korea flag">
          <rect width="60" height="40" fill="#FFFFFF" />
          {/* Taegeuk */}
          <circle cx="30" cy="20" r="8.5" fill="#CD2E3A" />
          <path d="M21.5 20A8.5 8.5 0 0 0 38.5 20A4.25 4.25 0 0 1 30 20A4.25 4.25 0 0 0 21.5 20Z" fill="#0047A0" />
          {/* Corner Trigrams */}
          <g stroke="#111827" strokeWidth="1.6" strokeLinecap="square">
            <line x1="11" y1="11" x2="17" y2="7" />
            <line x1="12.5" y1="13" x2="18.5" y2="9" />
            <line x1="14" y1="15" x2="20" y2="11" />

            <line x1="43" y1="7" x2="49" y2="11" />
            <line x1="41.5" y1="9" x2="47.5" y2="13" />
            <line x1="40" y1="11" x2="46" y2="15" />

            <line x1="11" y1="29" x2="17" y2="33" />
            <line x1="12.5" y1="27" x2="18.5" y2="31" />
            <line x1="14" y1="25" x2="20" y2="29" />

            <line x1="43" y1="33" x2="49" y2="29" />
            <line x1="41.5" y1="31" x2="47.5" y2="27" />
            <line x1="40" y1="29" x2="46" y2="25" />
          </g>
        </svg>
      );

    case 'global':
    default:
      return (
        <span
          className="inline-flex items-center justify-center w-5 h-3.5 rounded-[3px] bg-[#EFF6FF] text-[#2835D6] shrink-0 ring-1 ring-[#2835D6]/20"
          aria-hidden="true"
        >
          <Globe className="w-3 h-3" />
        </span>
      );
  }
};

interface CountryFlagBadgeProps {
  country: string;
  label?: string;
  size?: 'sm' | 'md';
  variant?: 'light' | 'pill' | 'overlay';
  className?: string;
}

export const CountryFlagBadge: React.FC<CountryFlagBadgeProps> = ({
  country,
  label,
  size = 'sm',
  variant = 'pill',
  className = '',
}) => {
  const key = resolveCountryKey(country);
  const displayLabel = label ?? (key === 'global' ? country : COUNTRY_CODES[key]);
  const flagClasses =
    size === 'md'
      ? 'w-6 h-4 rounded-[3px] shrink-0 ring-1 ring-black/10 overflow-hidden'
      : 'w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10 overflow-hidden';

  const variantClasses =
    variant === 'overlay'
      ? 'bg-white/95 backdrop-blur-xs text-[#0E1E25] border border-slate-200/90 shadow-xs'
      : variant === 'light'
        ? 'bg-[#F8F8F6] text-[#0E1E25] border border-slate-200'
        : 'bg-white text-[#0E1E25] border border-slate-200 shadow-2xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold whitespace-nowrap shrink-0 ${
        size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]'
      } ${variantClasses} ${className}`}
    >
      <CountryFlag country={country} className={flagClasses} />
      <span>{displayLabel}</span>
    </span>
  );
};

interface CountryFlagCoverProps {
  country: string;
  className?: string;
}

/**
 * Minimal, editorial-palette vector flags styled to harmonize with Gradsail Global's
 * light white (#FFFFFF / #FAFAF8), lime (#D8F48C), charcoal (#0E1E25), and cobalt (#2835D6) aesthetic.
 */
export const CountryFlagCover: React.FC<CountryFlagCoverProps> = ({
  country,
  className = 'w-24 h-16 rounded-xl ring-1 ring-[#0E1E25]/10 shadow-2xs overflow-hidden transition-transform duration-300 group-hover:scale-105',
}) => {
  const key = resolveCountryKey(country);

  switch (key) {
    case 'united-kingdom':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#1E3A6D" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" strokeWidth="7.5" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#D63638" strokeWidth="3.5" />
          <path d="M30 0V40M0 20H60" stroke="#FFFFFF" strokeWidth="11" />
          <path d="M30 0V40M0 20H60" stroke="#D63638" strokeWidth="6" />
        </svg>
      );

    case 'australia':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#1E3A6D" />
          {/* Minimal Canton Union Jack */}
          <rect width="30" height="20" fill="#1E3A6D" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="3.8" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#D63638" strokeWidth="1.8" />
          <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="5.6" />
          <path d="M15 0V20M0 10H30" stroke="#D63638" strokeWidth="3.1" />
          {/* Clean minimalist Commonwealth & Southern Cross stars */}
          <polygon
            points="15,26 16.1,28.7 19,28.5 16.8,30.5 17.8,33.2 15,31.7 12.2,33.2 13.2,30.5 11,28.5 13.9,28.7"
            fill="#FFFFFF"
          />
          <circle cx="45" cy="9" r="2.1" fill="#FFFFFF" />
          <circle cx="52" cy="17" r="2.1" fill="#FFFFFF" />
          <circle cx="39.5" cy="19" r="2.1" fill="#FFFFFF" />
          <circle cx="45" cy="30.5" r="2.4" fill="#FFFFFF" />
          <circle cx="49" cy="23.5" r="1.3" fill="#FFFFFF" />
        </svg>
      );

    case 'germany':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="13.4" y="0" fill="#1E293B" />
          <rect width="60" height="13.4" y="13.3" fill="#D63638" />
          <rect width="60" height="13.4" y="26.6" fill="#F2C94C" />
        </svg>
      );

    case 'dubai-uae':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="13.4" y="0" fill="#1F7A53" />
          <rect width="60" height="13.4" y="13.3" fill="#FFFFFF" />
          <rect width="60" height="13.4" y="26.6" fill="#1E293B" />
          <rect width="15.5" height="40" x="0" y="0" fill="#D63638" />
        </svg>
      );

    case 'france':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="20" height="40" x="0" fill="#1E3A8A" />
          <rect width="20" height="40" x="20" fill="#FFFFFF" />
          <rect width="20" height="40" x="40" fill="#D63638" />
        </svg>
      );

    case 'south-korea':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#FFFFFF" />
          {/* Taegeuk */}
          <circle cx="30" cy="20" r="8.2" fill="#D63638" />
          <path
            d="M21.8 20A8.2 8.2 0 0 0 38.2 20A4.1 4.1 0 0 1 30 20A4.1 4.1 0 0 0 21.8 20Z"
            fill="#1E3A8A"
          />
          {/* Minimal Corner Trigrams */}
          <g stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round">
            <line x1="11" y1="11.5" x2="17" y2="7.5" />
            <line x1="12.5" y1="13.5" x2="18.5" y2="9.5" />
            <line x1="14" y1="15.5" x2="20" y2="11.5" />

            <line x1="43" y1="7.5" x2="45.4" y2="9.1" />
            <line x1="46.6" y1="9.9" x2="49" y2="11.5" />
            <line x1="41.5" y1="9.5" x2="47.5" y2="13.5" />
            <line x1="40" y1="11.5" x2="42.4" y2="13.1" />
            <line x1="43.6" y1="13.9" x2="46" y2="15.5" />

            <line x1="14" y1="24.5" x2="20" y2="28.5" />
            <line x1="12.5" y1="26.5" x2="14.9" y2="28.1" />
            <line x1="16.1" y1="28.9" x2="18.5" y2="30.5" />
            <line x1="11" y1="28.5" x2="17" y2="32.5" />

            <line x1="40" y1="28.5" x2="42.4" y2="26.9" />
            <line x1="43.6" y1="26.1" x2="46" y2="24.5" />
            <line x1="41.5" y1="30.5" x2="43.9" y2="28.9" />
            <line x1="45.1" y1="28.1" x2="47.5" y2="26.5" />
            <line x1="43" y1="32.5" x2="45.4" y2="30.9" />
            <line x1="46.6" y1="30.1" x2="49" y2="28.5" />
          </g>
        </svg>
      );

    case 'global':
    default:
      return (
        <div
          className={`${className} bg-[#EFF6FF] flex items-center justify-center text-[#2835D6]`}
          aria-hidden="true"
        >
          <Globe className="w-8 h-8" />
        </div>
      );
  }
};

