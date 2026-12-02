import React from 'react';
import {
  Globe,
  GraduationCap,
  FileCheck2,
  Landmark,
  Stamp,
  Languages,
  PlaneTakeoff,
  UserCheck,
  FilePenLine,
  Compass,
} from 'lucide-react';

interface StrokedIconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Custom monoline stroked landmark icons representing each Gradsail Global
 * destination country, crafted to match Lucide's 24x24 stroke geometry.
 */
export const CountryIcon: React.FC<
  StrokedIconProps & { country: string }
> = ({ country, className = 'w-4 h-4 shrink-0', strokeWidth = 1.75 }) => {
  const key = country.trim().toLowerCase();

  // United Kingdom — Elizabeth Tower (Big Ben)
  if (key === 'united-kingdom' || key === 'united kingdom' || key === 'uk') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M12 2.5L9.5 7.5h5L12 2.5z" />
        <rect x="8.5" y="7.5" width="7" height="6" rx="0.5" />
        <circle cx="12" cy="10.5" r="1.6" />
        <path d="M9.5 13.5v8" />
        <path d="M14.5 13.5v8" />
        <path d="M12 16v5.5" />
        <path d="M6.5 21.5h11" />
      </svg>
    );
  }

  // Australia — Sydney Opera House Sails
  if (key === 'australia') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M3 18.5h18" />
        <path d="M4.5 18.5C5.5 13.5 8 9.5 11.2 7.5C10.4 11.8 9.8 15.2 9.4 18.5" />
        <path d="M9.8 18.5C11 12.2 13.8 8 17.5 6.2C16.5 11.2 15.7 15 15.2 18.5" />
        <path d="M15.4 18.5C16.3 14.5 18 11.8 20.5 10.6C19.9 13.8 19.5 16.2 19.2 18.5" />
        <path d="M4 21.2c2.5-.9 5 .9 8 0s5.5.9 8 0" />
      </svg>
    );
  }

  // Germany — Brandenburg Gate
  if (key === 'germany') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M9.5 5.5h5L13.5 3.5h-3L9.5 5.5z" />
        <rect x="4" y="5.5" width="16" height="3.2" rx="0.5" />
        <path d="M5.5 8.7V20.5" />
        <path d="M9.8 8.7V20.5" />
        <path d="M14.2 8.7V20.5" />
        <path d="M18.5 8.7V20.5" />
        <path d="M3 20.5h18" />
      </svg>
    );
  }

  // Dubai (UAE) — Burj Khalifa Spire
  if (
    key === 'dubai-uae' ||
    key === 'dubai (uae)' ||
    key === 'dubai / uae' ||
    key === 'dubai' ||
    key === 'uae'
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M12 2v5" />
        <path d="M10.5 11.5L12 6.5l1.5 5" />
        <path d="M9 16L10.2 11.5h3.6L15 16" />
        <path d="M7 21L8.6 16h6.8L17 21" />
        <path d="M12 11.5V21" />
        <path d="M4.5 21h15" />
      </svg>
    );
  }

  // France — Eiffel Tower
  if (key === 'france') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M12 2.5v2.5" />
        <path d="M10.8 5L8.2 15.5L5.5 21" />
        <path d="M13.2 5L15.8 15.5L18.5 21" />
        <path d="M9.4 11h5.2" />
        <path d="M7.6 15.5h8.8" />
        <path d="M8.8 21a3.2 3.2 0 0 1 6.4 0" />
        <path d="M4.5 21h15" />
      </svg>
    );
  }

  // South Korea — Traditional Curved Giwa Gate / Pavilion
  if (key === 'south-korea' || key === 'south korea' || key === 'korea') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M3.5 8.5c4.2 1.8 12.8 1.8 17 0" />
        <path d="M5.5 11.2c3.8 1.2 9.2 1.2 13 0" />
        <path d="M12 4.5c-2.5 2-5.5 3.4-8.5 4" />
        <path d="M12 4.5c2.5 2 5.5 3.4 8.5 4" />
        <path d="M7.5 11.7V20.5" />
        <path d="M16.5 11.7V20.5" />
        <path d="M10.5 20.5v-4.2a1.5 1.5 0 0 1 3 0v4.2" />
        <path d="M4.5 20.5h15" />
      </svg>
    );
  }

  return <Globe className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
};

/**
 * Stroked Lucide icon mapping for each of the 6 core Gradsail Global advisory services.
 */
export const ServiceIcon: React.FC<StrokedIconProps & { slug: string }> = ({
  slug,
  className = 'w-4 h-4 shrink-0',
  strokeWidth = 1.75,
}) => {
  switch (slug) {
    case 'admissions-university-selection':
      return <GraduationCap className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'visa-guidance-preparation':
      return <FileCheck2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'forex-blocked-account-assistance':
      return <Landmark className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'apostille-legal-attestation':
      return <Stamp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'language-coaching-hub':
      return <Languages className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'pre-departure-accommodation':
      return <PlaneTakeoff className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <Compass className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
};

/**
 * Stroked Lucide icon mapping for the 4-step student journey.
 */
export const JourneyStepIcon: React.FC<StrokedIconProps & { step: string }> = ({
  step,
  className = 'w-5 h-5 shrink-0',
  strokeWidth = 1.75,
}) => {
  switch (step) {
    case '01':
      return <UserCheck className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case '02':
      return <FilePenLine className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case '03':
      return <FileCheck2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case '04':
      return <PlaneTakeoff className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <Compass className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
};
