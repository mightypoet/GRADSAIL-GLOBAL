import React from 'react';

/**
 * Custom high-craft SVG editorial & architectural vector illustrations for Gradsail Global.
 * 100% vector-only across hero, destinations, counseling, student essentials, and resource guides.
 * Incorporates subtle sailing, compass, and graduation-cap motifs in deep navy, royal blue, and cyan.
 */

export const SailDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8 md:h-12">
      <path
        d="M0 36C280 8 520 44 820 20C1080 0 1280 28 1440 12V48H0V36Z"
        fill="currentColor"
      />
      <path
        d="M0 24C340 46 640 4 980 28C1210 44 1350 18 1440 6"
        stroke="#0284c7"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);

export const HeroCampusIllustration: React.FC = () => (
  <div className="relative w-full h-full min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/90 shadow-xl flex flex-col justify-between">
    <svg
      viewBox="0 0 780 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full object-cover"
      role="img"
      aria-label="Vector illustration of an international student with a compass, sailing horizon, and global university landmarks"
    >
      <defs>
        <linearGradient id="heroNavy" x1="0" y1="0" x2="780" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#07162e" />
          <stop offset="55%" stopColor="#0f2d59" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="sailMain" x1="480" y1="60" x2="690" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="landmarkWall" x1="0" y1="220" x2="0" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0b1b36" />
        </linearGradient>
      </defs>

      <rect width="780" height="560" fill="url(#heroNavy)" />

      {/* Compass Rose & Global Latitude Arcs */}
      <g opacity="0.26">
        <circle cx="565" cy="215" r="205" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="5 6" />
        <circle cx="565" cy="215" r="145" stroke="#38bdf8" strokeWidth="1.2" />
        <path d="M565 55V375M405 215H725" stroke="#38bdf8" strokeWidth="0.9" />
        <polygon points="565,168 576,204 612,215 576,226 565,262 554,226 518,215 554,204" fill="#38bdf8" fillOpacity="0.25" />
      </g>

      {/* Gradsail Twin-Sail Vector Geometry */}
      <path d="M495 405C538 265 572 162 605 84C652 178 672 292 648 405H495Z" fill="url(#sailMain)" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M442 405C478 298 514 214 552 146C536 244 514 330 486 405H442Z" fill="#0ea5e9" fillOpacity="0.22" />

      {/* Global Landmarks Skyline (UK Dome, France Spire, Korea Pavilion, Germany Gate) */}
      <g opacity="0.94">
        {/* Modern Technical Wing */}
        <rect x="44" y="295" width="110" height="125" rx="3" fill="#132c52" stroke="#38bdf8" strokeOpacity="0.3" />
        <line x1="66" y1="295" x2="66" y2="420" stroke="#38bdf8" strokeOpacity="0.18" />
        <line x1="88" y1="295" x2="88" y2="420" stroke="#38bdf8" strokeOpacity="0.18" />
        <line x1="110" y1="295" x2="110" y2="420" stroke="#38bdf8" strokeOpacity="0.18" />
        <line x1="132" y1="295" x2="132" y2="420" stroke="#38bdf8" strokeOpacity="0.18" />

        {/* Oxford Radcliffe Dome */}
        <path d="M210 315C210 264 252 224 304 224C356 224 398 264 398 315H210Z" fill="#1d4078" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="1.4" />
        <rect x="297" y="182" width="14" height="42" fill="#38bdf8" fillOpacity="0.55" />
        <polygon points="304,158 293,184 315,184" fill="#bae6fd" fillOpacity="0.85" />
        <rect x="196" y="315" width="216" height="105" fill="url(#landmarkWall)" stroke="#38bdf8" strokeOpacity="0.35" />
        {[218, 250, 282, 318, 350, 382].map((x) => (
          <rect key={x} x={x} y="330" width="9" height="75" fill="#38bdf8" fillOpacity="0.22" />
        ))}

        {/* Collegiate & Eiffel Lattice Spire */}
        <path d="M446 210L424 420H440L446 355L452 420H468L446 210Z" fill="#0284c7" fillOpacity="0.5" stroke="#bae6fd" strokeOpacity="0.5" />
      </g>

      {/* Ocean Horizon & Sailing Hull Curve */}
      <rect x="0" y="420" width="780" height="140" fill="#061326" />
      <path d="M0 434C220 416 490 452 780 426" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M0 458C260 442 540 472 780 448" stroke="#0284c7" strokeOpacity="0.3" strokeWidth="1.5" />

      {/* Editorial Flat Vector International Student & Graduation Cap */}
      <g transform="translate(106, 256)">
        {/* Mortarboard Graduation Cap */}
        <polygon points="62,6 116,22 62,38 8,22" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.4" />
        <path d="M38 30V45C38 45 50 52 62 52C74 52 86 45 86 45V30" fill="#0284c7" />
        <path d="M22 25C15 37 12 49 16 60" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
        {/* Student Bust */}
        <circle cx="62" cy="58" r="19" fill="#0f294a" stroke="#7dd3fc" strokeWidth="1.4" />
        <path
          d="M16 178C18 124 36 94 62 94C88 94 108 124 112 178H16Z"
          fill="#102b52"
          stroke="#38bdf8"
          strokeWidth="1.5"
        />
        {/* Academic Portfolio / Degree Dossier */}
        <rect x="80" y="120" width="38" height="48" rx="4" transform="rotate(-8 80 120)" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.3" />
        <line x1="88" y1="136" x2="108" y2="133" stroke="#e0f2fe" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="90" y1="146" x2="106" y2="144" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>

    {/* Top vector coordinate header */}
    <div className="relative z-10 px-5 py-3.5 flex items-center justify-between text-[11px] text-sky-200 border-b border-white/10 bg-slate-950/50 backdrop-blur-xs">
      <span className="font-semibold tracking-wider">GRADSAIL GLOBAL ADVISORY</span>
      <span className="text-sky-300 font-medium">6 DESTINATIONS · 6 CORE SERVICES</span>
    </div>

    {/* Bottom Editorial Caption Strip */}
    <div className="relative z-10 p-5 bg-gradient-to-t from-slate-950 via-slate-950/92 to-transparent">
      <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/15 text-white">
        <div>
          <p className="text-[11px] text-sky-300 font-medium">Europe & UK</p>
          <p className="text-xs font-semibold mt-0.5">UK · Germany · France</p>
        </div>
        <div>
          <p className="text-[11px] text-sky-300 font-medium">Asia-Pacific</p>
          <p className="text-xs font-semibold mt-0.5">Australia · South Korea</p>
        </div>
        <div>
          <p className="text-[11px] text-sky-300 font-medium">Middle East</p>
          <p className="text-xs font-semibold mt-0.5">Dubai / UAE Campuses</p>
        </div>
      </div>
    </div>
  </div>
);

export const CounselingSessionIllustration: React.FC = () => (
  <div className="relative w-full h-full min-h-[340px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm flex flex-col justify-end">
    <svg
      viewBox="0 0 720 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full object-cover"
      role="img"
      aria-label="Vector illustration of an education advisor and student reviewing university pathways and compass chart"
    >
      <defs>
        <linearGradient id="officeVectorBg" x1="0" y1="0" x2="720" y2="500" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#091830" />
          <stop offset="60%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <rect width="720" height="500" fill="url(#officeVectorBg)" />

      {/* Isometric Advisory Board & Sail Emblem */}
      <rect x="48" y="36" width="624" height="248" rx="12" fill="#0b192c" stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="1.5" />
      <line x1="256" y1="36" x2="256" y2="284" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1.5" />
      <line x1="464" y1="36" x2="464" y2="284" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1.5" />

      {/* 4-Step Pathway Nodes */}
      <circle cx="150" cy="155" r="28" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="150" y="160" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700">01</text>
      <line x1="178" y1="155" x2="332" y2="155" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="360" cy="155" r="28" fill="#0284c7" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="360" y="160" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700">02</text>
      <line x1="388" y1="155" x2="542" y2="155" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="570" cy="155" r="28" fill="#0ea5e9" fillOpacity="0.45" stroke="#bae6fd" strokeWidth="1.5" />
      <text x="570" y="160" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">03</text>

      {/* Advisory Consultation Desk */}
      <g transform="translate(140, 225)">
        <circle cx="110" cy="48" r="24" fill="#38bdf8" fillOpacity="0.88" />
        <path d="M62 150C62 108 82 84 110 84C138 84 158 108 158 150H62Z" fill="#0284c7" />
        <polygon points="155,115 215,115 225,150 145,150" fill="#e0f2fe" />
        <circle cx="330" cy="48" r="24" fill="#bae6fd" fillOpacity="0.92" />
        <path d="M282 150C282 108 302 84 330 84C358 84 378 108 378 150H282Z" fill="#0ea5e9" />
        <rect x="20" y="150" width="400" height="14" rx="4" fill="#7dd3fc" fillOpacity="0.35" />
      </g>
    </svg>

    <div className="relative z-10 p-6 bg-gradient-to-t from-slate-950/95 via-slate-950/80 to-transparent text-white">
      <p className="text-xs text-sky-300 font-medium">One-on-One Advisory</p>
      <p className="text-base font-semibold mt-1">
        Structured Shortlisting, Transparent Costs & Dedicated Visa Preparation
      </p>
    </div>
  </div>
);

export const DestinationArtwork: React.FC<{
  slug: string;
  className?: string;
}> = ({ slug, className = 'h-48' }) => {
  const renderLandmark = () => {
    switch (slug) {
      case 'united-kingdom':
        return (
          <g>
            <path d="M90 155C90 118 122 92 160 92C198 92 230 118 230 155H90Z" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="78" y="155" width="164" height="40" fill="#172554" stroke="#38bdf8" strokeOpacity="0.4" />
            <rect x="280" y="58" width="42" height="137" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.5" />
            <polygon points="301,24 278,58 324,58" fill="#0284c7" />
            <circle cx="301" cy="86" r="11" fill="#e0f2fe" fillOpacity="0.9" />
          </g>
        );
      case 'australia':
        return (
          <g>
            <path d="M40 190C95 130 175 130 230 190" stroke="#7dd3fc" strokeWidth="2.5" fill="none" />
            <path d="M210 195C218 130 250 96 285 88C276 135 270 168 265 195H210Z" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.2" />
            <path d="M252 195C262 140 292 110 325 104C316 144 308 172 302 195H252Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
            <path d="M294 195C302 155 324 132 348 128C342 156 336 178 332 195H294Z" fill="#7dd3fc" />
          </g>
        );
      case 'germany':
        return (
          <g>
            <rect x="75" y="102" width="210" height="14" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.2" />
            <rect x="95" y="84" width="170" height="18" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="92" y="116" width="14" height="79" fill="#38bdf8" fillOpacity="0.55" />
            <rect x="132" y="116" width="14" height="79" fill="#38bdf8" fillOpacity="0.55" />
            <rect x="172" y="116" width="14" height="79" fill="#38bdf8" fillOpacity="0.55" />
            <rect x="212" y="116" width="14" height="79" fill="#38bdf8" fillOpacity="0.55" />
            <rect x="252" y="116" width="14" height="79" fill="#38bdf8" fillOpacity="0.55" />
            <circle cx="332" cy="140" r="34" stroke="#7dd3fc" strokeWidth="1.5" strokeDasharray="4 4" />
          </g>
        );
      case 'dubai-uae':
        return (
          <g>
            <polygon points="150,24 138,195 162,195" fill="#38bdf8" fillOpacity="0.7" />
            <rect x="126" y="95" width="48" height="100" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="112" y="135" width="76" height="60" fill="#0f294a" stroke="#38bdf8" strokeWidth="1.2" />
            <ellipse cx="285" cy="148" rx="46" ry="30" stroke="#7dd3fc" strokeWidth="3" fill="none" />
            <ellipse cx="285" cy="148" rx="26" ry="15" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
          </g>
        );
      case 'france':
        return (
          <g>
            <path d="M145 32L110 195H132L145 140L158 195H180L145 32Z" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.4" />
            <path d="M235 155C235 122 262 98 295 98C328 98 355 122 355 155H235Z" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.4" />
            <rect x="225" y="155" width="140" height="40" fill="#172554" />
          </g>
        );
      case 'south-korea':
      default:
        return (
          <g>
            <path d="M68 138C115 118 175 118 222 138L206 154H84L68 138Z" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.4" />
            <rect x="92" y="154" width="106" height="41" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="288" y="46" width="16" height="149" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="274" y="76" width="44" height="18" rx="4" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.2" />
            <line x1="296" y1="22" x2="296" y2="46" stroke="#bae6fd" strokeWidth="2" />
          </g>
        );
    }
  };

  return (
    <div className={`relative w-full overflow-hidden bg-slate-900 ${className}`}>
      <svg
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${slug}`} x1="0" y1="0" x2="420" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#091930" />
            <stop offset="55%" stopColor="#12315e" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
        </defs>
        <rect width="420" height="220" fill={`url(#grad-${slug})`} />
        <circle cx="350" cy="54" r="72" fill="#38bdf8" fillOpacity="0.12" />
        <path d="M340 195C360 135 375 88 390 52C405 100 410 148 398 195H340Z" fill="#38bdf8" fillOpacity="0.16" />
        {renderLandmark()}
        <path d="M0 195H420V220H0V195Z" fill="#071326" />
        <path d="M0 195C140 185 280 205 420 192" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

export const StudentEssentialVectorIcon: React.FC<{
  type: 'forex' | 'apostille' | 'language' | 'housing';
  className?: string;
}> = ({ type, className = 'w-12 h-12' }) => {
  switch (type) {
    case 'forex':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <rect x="10" y="16" width="36" height="24" rx="4" fill="#0F294A" />
          <rect x="10" y="21" width="36" height="5" fill="#0284C7" />
          <circle cx="38" cy="33" r="4" fill="#38BDF8" />
          <circle cx="33" cy="33" r="4" fill="#7DD3FC" fillOpacity="0.7" />
          <path d="M15 33H24" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'apostille':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <rect x="14" y="11" width="24" height="32" rx="3" fill="#FFFFFF" stroke="#0F294A" strokeWidth="2" />
          <path d="M19 19H33M19 25H29" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <circle cx="36" cy="36" r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M33 36L35 38L39 34" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'language':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <path d="M12 16C12 13.8 13.8 12 16 12H36C38.2 12 40 13.8 40 16V28C40 30.2 38.2 32 36 32H22L15 37V32H16C13.8 32 12 30.2 12 28V16Z" fill="#0F294A" />
          <path d="M22 25H34C36.2 25 38 26.8 38 29V39C38 41.2 36.2 43 34 43H20V46L14 42H20C17.8 42 16 40.2 16 38V29C16 26.8 17.8 25 22 25Z" fill="#0284C7" fillOpacity="0.9" />
          <text x="27" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">A1-B2</text>
        </svg>
      );
    case 'housing':
    default:
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <path d="M12 27L28 14L44 27V42C44 43.1 43.1 44 42 44H14C12.9 44 12 43.1 12 42V27Z" fill="#0F294A" />
          <path d="M23 44V32H33V44" fill="#38BDF8" />
          <path d="M28 11L46 25" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M28 11L10 25" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
};

export const ResourceGuideVectorBadge: React.FC<{
  category: string;
  className?: string;
}> = ({ category, className = 'w-10 h-10' }) => {
  const isGerman = category.includes('German');
  const isVisa = category.includes('Visa');
  const isCost = category.includes('Cost');

  return (
    <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#0F294A" />
      <path d="M10 34C18 28 26 28 34 34" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      {isVisa ? (
        <path d="M16 14H28V26L22 29L16 26V14Z" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1.4" />
      ) : isCost ? (
        <circle cx="22" cy="20" r="7" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1.4" />
      ) : isGerman ? (
        <path d="M14 27C16 18 20 13 24 10C26 16 27 21 25 27H14Z" fill="#38BDF8" />
      ) : (
        <polygon points="22,11 32,16 22,21 12,16" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.2" />
      )}
    </svg>
  );
};
