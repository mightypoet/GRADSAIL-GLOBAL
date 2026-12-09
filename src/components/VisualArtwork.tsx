import React, { useState, useRef, useEffect } from 'react';

/**
 * Custom light-theme editorial vector illustrations & icons for Gradsail Global.
 * Uses crisp white, airy sky-blue, royal blue (#2835D6), lime (#D8F48C), and vibrant red (#E31B23)
 * with zero dark-blue backgrounds.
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
        stroke="#2835D6"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);

export const GraduationCapVectorIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-300 group-hover:scale-105 ${className}`}
    aria-hidden="true"
  >
    <circle
      cx="32"
      cy="32"
      r="30"
      fill="#FFFFFF"
      stroke="#2835D6"
      strokeOpacity="0.18"
      strokeWidth="2"
      className="transition-all duration-300 group-hover:stroke-[#2835D6]/65"
    />
    <g className="gs-svg-origin-center transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:-rotate-6">
      <polygon points="32,16 52,25 32,34 12,25" fill="#2835D6" />
      <path d="M21 29V39C21 39 26 44 32 44C38 44 43 39 43 39V29L32 34L21 29Z" fill="#87CEEB" />
      <g className="gs-svg-origin-top gs-hover-tassel-swing">
        <path d="M48 27V39" stroke="#2835D6" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="48" cy="41" r="2.5" fill="#E31B23" />
      </g>
    </g>
  </svg>
);

export const UniversityBuildingVectorIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-300 group-hover:scale-105 ${className}`}
    aria-hidden="true"
  >
    <circle
      cx="32"
      cy="32"
      r="30"
      fill="#FFFFFF"
      stroke="#2835D6"
      strokeOpacity="0.18"
      strokeWidth="2"
      className="transition-all duration-300 group-hover:stroke-[#2835D6]/65"
    />
    <polygon
      points="32,14 50,24 14,24"
      fill="#2835D6"
      className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
    />
    <rect
      x="16"
      y="25"
      width="32"
      height="4"
      rx="1"
      fill="#D8F48C"
      className="transition-transform duration-500 ease-out group-hover:-translate-y-1"
    />
    <rect x="19" y="30" width="4" height="15" fill="#87CEEB" className="transition-colors duration-300 group-hover:fill-[#2835D6]" />
    <rect x="26" y="30" width="4" height="15" fill="#87CEEB" className="transition-colors duration-300 delay-75 group-hover:fill-[#2835D6]" />
    <rect x="34" y="30" width="4" height="15" fill="#87CEEB" className="transition-colors duration-300 delay-100 group-hover:fill-[#2835D6]" />
    <rect x="41" y="30" width="4" height="15" fill="#87CEEB" className="transition-colors duration-300 delay-150 group-hover:fill-[#2835D6]" />
    <rect x="14" y="45" width="36" height="4" rx="1" fill="#2835D6" />
  </svg>
);

export const StudentEssentialVectorIcon: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-11 h-11',
}) => {
  switch (id) {
    case 'forex-blocked':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`transition-transform duration-300 group-hover:scale-105 ${className}`}
          aria-hidden="true"
        >
          <rect
            width="48"
            height="48"
            rx="12"
            fill="#D8F48C"
            fillOpacity="0.45"
            className="transition-colors duration-300 group-hover:fill-[#D8F48C]"
          />
          <g className="gs-svg-origin-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-3">
            <rect x="10" y="15" width="28" height="18" rx="3" stroke="#2835D6" strokeWidth="2" fill="#FFFFFF" />
            <line x1="10" y1="21" x2="38" y2="21" stroke="#87CEEB" strokeWidth="2" />
            <circle cx="31" cy="27" r="4.5" fill="#E31B23" fillOpacity="0.25" className="gs-svg-origin-center gs-hover-beacon" />
            <circle cx="31" cy="27" r="2.5" fill="#E31B23" />
            <path d="M15 27H22" stroke="#2835D6" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'apostille-attestation':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`transition-transform duration-300 group-hover:scale-105 ${className}`}
          aria-hidden="true"
        >
          <rect
            width="48"
            height="48"
            rx="12"
            fill="#87CEEB"
            fillOpacity="0.3"
            className="transition-colors duration-300 group-hover:fill-[#87CEEB]/65"
          />
          <g className="gs-svg-origin-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
            <path d="M15 11H28L34 17V37H15V11Z" fill="#FFFFFF" stroke="#2835D6" strokeWidth="2" strokeLinejoin="round" />
            <g className="gs-svg-origin-center gs-hover-float">
              <circle cx="24" cy="26" r="4.5" stroke="#2835D6" strokeWidth="2" fill="#D8F48C" fillOpacity="0.45" />
              <path d="M22 31L21 36L24 34L27 36L26 31" stroke="#E31B23" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      );
    case 'language-coaching':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`transition-transform duration-300 group-hover:scale-105 ${className}`}
          aria-hidden="true"
        >
          <rect
            width="48"
            height="48"
            rx="12"
            fill="#D8F48C"
            fillOpacity="0.45"
            className="transition-colors duration-300 group-hover:fill-[#D8F48C]"
          />
          <g className="gs-hover-talk-bob">
            <rect x="10" y="13" width="20" height="14" rx="4" fill="#FFFFFF" stroke="#2835D6" strokeWidth="2" />
            <path d="M16 27L13 32V27" fill="#2835D6" />
          </g>
          <g className="gs-hover-talk-bob-delay">
            <rect x="19" y="21" width="19" height="13" rx="4" fill="#EFF6FF" stroke="#2835D6" strokeWidth="2" />
            <path d="M23 27.5H34" stroke="#E31B23" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'housing-departure':
    default:
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`transition-transform duration-300 group-hover:scale-105 ${className}`}
          aria-hidden="true"
        >
          <rect
            width="48"
            height="48"
            rx="12"
            fill="#87CEEB"
            fillOpacity="0.3"
            className="transition-colors duration-300 group-hover:fill-[#87CEEB]/65"
          />
          <path
            d="M12 24L24 14L36 24"
            stroke="#2835D6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 ease-out group-hover:-translate-y-1"
          />
          <path d="M16 22V35H32V22" fill="#FFFFFF" stroke="#2835D6" strokeWidth="2" strokeLinejoin="round" />
          <rect
            x="21.5"
            y="27"
            width="5"
            height="8"
            rx="1"
            fill="#E31B23"
            className="gs-svg-origin-center transition-transform duration-300 group-hover:scale-y-110"
          />
        </svg>
      );
  }
};

export const ResourceGuideVectorBadge: React.FC<{ category: string; className?: string }> = ({
  category,
  className = 'w-10 h-10',
}) => {
  const isLang = category.includes('IELTS') || category.includes('German');
  const isVisa = category.includes('Visa') || category.includes('Pre-Departure');
  const accent = isLang ? '#D8F48C' : isVisa ? '#87CEEB' : '#2835D6';
  const stroke = isLang || isVisa ? '#0E1E25' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={`transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 ${className}`}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill={accent} />
      <g className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
        <path d="M13 11H24L28 15V29H13V11Z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
        <line
          x1="16"
          y1="19"
          x2="25"
          y2="19"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
        <line
          x1="16"
          y1="23"
          x2="22"
          y2="23"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          className="transition-transform duration-300 delay-75 group-hover:translate-x-1"
        />
      </g>
    </svg>
  );
};

export const HeroCampusIllustration: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [activeZone, setActiveZone] = useState<'destinations' | 'guidance' | 'language' | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const compassLayerRef = useRef<SVGGElement>(null);
  const sailsLayerRef = useRef<SVGGElement>(null);
  const campusLayerRef = useRef<SVGGElement>(null);
  const graduateLayerRef = useRef<SVGGElement>(null);

  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const animateParallax = () => {
      const dx = targetOffset.current.x - currentOffset.current.x;
      const dy = targetOffset.current.y - currentOffset.current.y;

      currentOffset.current.x += dx * 0.1;
      currentOffset.current.y += dy * 0.1;

      const cx = currentOffset.current.x;
      const cy = currentOffset.current.y;

      if (compassLayerRef.current) {
        compassLayerRef.current.setAttribute(
          'transform',
          `translate(${(-cx * 7).toFixed(2)}, ${(-cy * 6).toFixed(2)})`
        );
      }
      if (sailsLayerRef.current) {
        sailsLayerRef.current.setAttribute(
          'transform',
          `translate(${(cx * 10).toFixed(2)}, ${(cy * 5).toFixed(2)})`
        );
      }
      if (campusLayerRef.current) {
        campusLayerRef.current.setAttribute(
          'transform',
          `translate(${(cx * 5).toFixed(2)}, ${(cy * 3).toFixed(2)})`
        );
      }
      if (graduateLayerRef.current) {
        graduateLayerRef.current.setAttribute(
          'transform',
          `translate(${(96 + cx * 14).toFixed(2)}, ${(260 + cy * 7).toFixed(2)})`
        );
      }

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        rafRef.current = window.requestAnimationFrame(animateParallax);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animateParallax);
      }
    };

    const node = containerRef.current;
    if (!node) return;

    const handleMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetOffset.current = { x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) };
      startLoop();
    };

    const handleLeave = () => {
      targetOffset.current = { x: 0, y: 0 };
      startLoop();
    };

    node.addEventListener('mousemove', handleMove);
    node.addEventListener('mouseleave', handleLeave);

    return () => {
      node.removeEventListener('mousemove', handleMove);
      node.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const isDestinationsFocus = activeZone === 'destinations';
  const isGuidanceFocus = activeZone === 'guidance';
  const isLanguageFocus = activeZone === 'language';

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveZone(null);
      }}
      className="group relative w-full h-full min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-[#F4F8FF] border border-slate-200 hover:border-[#2835D6]/35 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-default"
    >
      <svg
        viewBox="0 0 760 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover"
        role="img"
        aria-label="Interactive daylight vector illustration of international campus architecture, compass arcs, and Gradsail sailing horizon"
      >
        <defs>
          <linearGradient id="gsHeroLightSky" x1="0" y1="0" x2="760" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#DBEAFE" />
          </linearGradient>
          <linearGradient id="gsSailLight" x1="480" y1="60" x2="680" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2835D6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#87CEEB" stopOpacity="0.52" />
          </linearGradient>
        </defs>

        <rect width="760" height="540" fill="url(#gsHeroLightSky)" />

        {/* Layer 1: Interactive Compass Meridian Rings & 6 Global Hub Beacons */}
        <g ref={compassLayerRef}>
          <g className="gs-svg-origin-center gs-hover-compass-spin">
            <circle
              cx="545"
              cy="195"
              r="210"
              stroke="#2835D6"
              strokeOpacity={hovered || isDestinationsFocus ? 0.3 : 0.14}
              strokeWidth={isDestinationsFocus ? 2 : 1.3}
              strokeDasharray="6 6"
              className="transition-all duration-500"
            />
          </g>

          <g className="gs-svg-origin-center gs-hover-compass-reverse">
            <circle
              cx="545"
              cy="195"
              r="145"
              stroke="#2835D6"
              strokeOpacity={hovered || isDestinationsFocus ? 0.28 : 0.14}
              strokeWidth="1.5"
              strokeDasharray="18 10"
              className="transition-all duration-500"
            />
          </g>

          {/* Expanding Lime Sun Halo */}
          <circle
            cx="545"
            cy="195"
            r={hovered || isDestinationsFocus ? 86 : 76}
            fill="#D8F48C"
            fillOpacity={hovered || isDestinationsFocus ? 0.62 : 0.4}
            className="transition-all duration-500"
          />

          {/* 6 Orbiting Global Destination Beacons */}
          {[
            { cx: 405, cy: 155 },
            { cx: 465, cy: 76 },
            { cx: 615, cy: 68 },
            { cx: 684, cy: 156 },
            { cx: 658, cy: 288 },
            { cx: 432, cy: 286 },
          ].map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r="8"
                fill={idx % 2 === 0 ? '#2835D6' : '#E31B23'}
                fillOpacity={hovered || isDestinationsFocus ? 0.25 : 0.08}
                className="gs-svg-origin-center gs-hover-beacon transition-opacity duration-300"
              />
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r={hovered || isDestinationsFocus ? 4 : 3}
                fill={idx % 2 === 0 ? '#2835D6' : '#E31B23'}
                stroke="#FFFFFF"
                strokeWidth="1.2"
                className="transition-all duration-300"
              />
            </g>
          ))}
        </g>

        {/* Layer 2: Interactive Wind-Swaying Sails */}
        <g ref={sailsLayerRef}>
          <g className="gs-svg-origin-center gs-hover-sail-sway">
            <path
              d="M475 390C515 245 552 140 582 72C628 165 650 280 622 390H475Z"
              fill="url(#gsSailLight)"
              stroke="#2835D6"
              strokeOpacity={hovered || isLanguageFocus ? 0.32 : 0}
              strokeWidth="1.4"
              className="transition-all duration-500"
            />
            <path
              d="M425 390C462 285 496 205 530 140C516 232 494 315 468 390H425Z"
              fill="#D8F48C"
              fillOpacity={hovered || isLanguageFocus ? 0.8 : 0.55}
              className="transition-all duration-500"
            />
          </g>
        </g>

        {/* Layer 3: Global Campus Skyline & Collegiate Rotunda */}
        <g ref={campusLayerRef}>
          <rect
            x="44"
            y="255"
            width="108"
            height="150"
            fill="#FFFFFF"
            stroke={hovered || isGuidanceFocus ? '#2835D6' : '#CBD5E1'}
            strokeOpacity={hovered || isGuidanceFocus ? 0.45 : 1}
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          <line x1="66" y1="255" x2="66" y2="405" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="96" y1="255" x2="96" y2="405" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="126" y1="255" x2="126" y2="405" stroke="#E2E8F0" strokeWidth="1.5" />

          {/* Central Collegiate Rotunda */}
          <path
            d="M200 295C200 245 242 208 292 208C342 208 384 245 384 295H200Z"
            fill={hovered || isGuidanceFocus ? '#D8F48C' : '#87CEEB'}
            fillOpacity={hovered || isGuidanceFocus ? 0.65 : 0.55}
            stroke="#2835D6"
            strokeOpacity={hovered || isGuidanceFocus ? 0.6 : 0.35}
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          <g className="transition-transform duration-500 group-hover:-translate-y-1.5">
            <rect x="285" y="170" width="14" height="38" fill="#2835D6" fillOpacity="0.88" />
            <polygon points="292,146 280,172 304,172" fill="#E31B23" />
          </g>
          <rect
            x="186"
            y="295"
            width="212"
            height="110"
            fill="#FFFFFF"
            stroke={hovered || isGuidanceFocus ? '#2835D6' : '#CBD5E1'}
            strokeOpacity={hovered || isGuidanceFocus ? 0.45 : 1}
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {[210, 242, 274, 306, 338, 370].map((wx, i) => (
            <rect
              key={wx}
              x={wx}
              y="312"
              width="11"
              height="78"
              fill={
                hovered || isGuidanceFocus
                  ? i % 2 === 0
                    ? '#D8F48C'
                    : '#BFDBFE'
                  : '#DBEAFE'
              }
              className="transition-colors duration-500"
            />
          ))}
        </g>

        {/* Layer 4: Animated Bright Waterline Horizon */}
        <rect x="0" y="405" width="760" height="135" fill="#F8FAFC" />
        <g className="gs-hover-wave-drift">
          <path
            d="M-30 418C200 400 490 436 790 412"
            stroke="#2835D6"
            strokeOpacity={hovered ? 0.42 : 0.25}
            strokeWidth="2.2"
            className="transition-opacity duration-300"
          />
        </g>
        <g className="gs-hover-wave-drift-slow">
          <path
            d="M-30 442C260 424 510 458 790 434"
            stroke="#87CEEB"
            strokeOpacity={hovered ? 0.85 : 0.6}
            strokeWidth="1.8"
            className="transition-opacity duration-300"
          />
        </g>

        {/* Layer 5: Foreground Graduate Silhouette + Interactive Tilting Mortarboard */}
        <g ref={graduateLayerRef} transform="translate(96, 260)">
          <g className="gs-svg-origin-center transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:-rotate-6">
            <polygon points="54,8 98,21 54,34 10,21" fill="#2835D6" />
            <path d="M34 27V41C34 41 44 47 54 47C64 47 74 41 74 41V27" fill="#87CEEB" />
            <line x1="92" y1="23" x2="96" y2="39" stroke="#E31B23" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="96" cy="41" r="2.6" fill="#E31B23" />
          </g>
          <circle cx="54" cy="54" r="16" fill="#FFFFFF" stroke="#2835D6" strokeWidth="1.8" />
          <path
            d="M16 155C18 110 32 86 54 86C76 86 92 110 96 155H16Z"
            fill="#2835D6"
            fillOpacity="0.9"
          />
          <g className="gs-svg-origin-center transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-3">
            <rect
              x="74"
              y="108"
              width="32"
              height="40"
              rx="4"
              transform="rotate(-8 74 108)"
              fill="#E31B23"
            />
          </g>
        </g>
      </svg>

      <div className="relative z-10 px-5 py-3.5 flex items-center justify-between gap-2 text-[11px] font-bold text-[#0E1E25] border-b border-slate-200/80 bg-white/85 backdrop-blur-xs">
        <span className="inline-flex items-center gap-2 tracking-wider uppercase text-[#2835D6]">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              hovered ? 'bg-[#E31B23] animate-pulse' : 'bg-[#2835D6]'
            }`}
            aria-hidden="true"
          />
          <span>Gradsail Global Compass</span>
        </span>
        <span className="text-slate-600">6 Study Hubs · 6 Core Services</span>
      </div>

      <div className="relative z-10 p-5 md:p-6 bg-gradient-to-t from-white via-white/95 to-transparent">
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200 text-[#0E1E25]">
          <div
            onMouseEnter={() => setActiveZone('destinations')}
            onMouseLeave={() => setActiveZone(null)}
            className={`rounded-xl px-2.5 py-1.5 transition-all duration-200 ${
              isDestinationsFocus ? 'bg-[#D8F48C]/45 -translate-y-0.5' : 'hover:bg-[#F5F9E8]'
            }`}
          >
            <p className="text-[11px] text-[#2835D6] font-bold">Destinations</p>
            <p className="text-xs sm:text-sm font-bold mt-0.5">6 Global Hubs</p>
          </div>
          <div
            onMouseEnter={() => setActiveZone('guidance')}
            onMouseLeave={() => setActiveZone(null)}
            className={`rounded-xl px-2.5 py-1.5 transition-all duration-200 ${
              isGuidanceFocus ? 'bg-[#D8F48C]/45 -translate-y-0.5' : 'hover:bg-[#F5F9E8]'
            }`}
          >
            <p className="text-[11px] text-[#2835D6] font-bold">Guidance</p>
            <p className="text-xs sm:text-sm font-bold mt-0.5">Zero Hidden Fees</p>
          </div>
          <div
            onMouseEnter={() => setActiveZone('language')}
            onMouseLeave={() => setActiveZone(null)}
            className={`rounded-xl px-2.5 py-1.5 transition-all duration-200 ${
              isLanguageFocus ? 'bg-[#D8F48C]/45 -translate-y-0.5' : 'hover:bg-[#F5F9E8]'
            }`}
          >
            <p className="text-[11px] text-[#2835D6] font-bold">Language Hub</p>
            <p className="text-xs sm:text-sm font-bold mt-0.5">IELTS, PTE &amp; German</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const COUNSELING_STAGES = [
  {
    id: 1 as const,
    code: '01',
    shortLabel: 'Verified Shortlists',
    detail: 'Profile-matched universities across 6 study hubs',
  },
  {
    id: 2 as const,
    code: '02',
    shortLabel: 'Fee Breakdowns',
    detail: 'Upfront tuition, blocked account & living cost clarity',
  },
  {
    id: 3 as const,
    code: '03',
    shortLabel: 'Mock Visa Prep',
    detail: 'Embassy file audits & 1-on-1 interview rehearsal',
  },
];

export const CounselingSessionIllustration: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3 | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const haloLayerRef = useRef<SVGGElement>(null);
  const boardLayerRef = useRef<SVGGElement>(null);
  const deskLayerRef = useRef<SVGGElement>(null);

  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const animateParallax = () => {
      const dx = targetOffset.current.x - currentOffset.current.x;
      const dy = targetOffset.current.y - currentOffset.current.y;

      currentOffset.current.x += dx * 0.1;
      currentOffset.current.y += dy * 0.1;

      const cx = currentOffset.current.x;
      const cy = currentOffset.current.y;

      if (haloLayerRef.current) {
        haloLayerRef.current.setAttribute(
          'transform',
          `translate(${(-cx * 7).toFixed(2)}, ${(-cy * 5).toFixed(2)})`
        );
      }
      if (boardLayerRef.current) {
        boardLayerRef.current.setAttribute(
          'transform',
          `translate(${(cx * 6).toFixed(2)}, ${(cy * 4).toFixed(2)})`
        );
      }
      if (deskLayerRef.current) {
        deskLayerRef.current.setAttribute(
          'transform',
          `translate(${(140 + cx * 12).toFixed(2)}, ${(222 + cy * 6).toFixed(2)})`
        );
      }

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        rafRef.current = window.requestAnimationFrame(animateParallax);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animateParallax);
      }
    };

    const node = containerRef.current;
    if (!node) return;

    const handleMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetOffset.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
      startLoop();
    };

    const handleLeave = () => {
      targetOffset.current = { x: 0, y: 0 };
      startLoop();
    };

    node.addEventListener('mousemove', handleMove);
    node.addEventListener('mouseleave', handleLeave);

    return () => {
      node.removeEventListener('mousemove', handleMove);
      node.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const currentStageMeta = COUNSELING_STAGES.find((s) => s.id === activeStage) ?? null;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveStage(null);
      }}
      className="group relative w-full h-full min-h-[360px] rounded-2xl overflow-hidden bg-[#F4F8FF] border border-slate-200 hover:border-[#2835D6]/35 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-default"
    >
      <svg
        viewBox="0 0 720 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover"
        role="img"
        aria-label="Interactive light-theme vector illustration of one-on-one overseas education counseling at Gradsail Global"
      >
        <defs>
          <linearGradient id="gsCounselSky" x1="0" y1="0" x2="720" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F4F8FF" />
            <stop offset="100%" stopColor="#E6F0FF" />
          </linearGradient>
        </defs>

        <rect width="720" height="480" fill="url(#gsCounselSky)" />

        {/* Layer 1: Ambient Parallax Orbit & Soft Sun Halo */}
        <g ref={haloLayerRef}>
          <g className="gs-svg-origin-center gs-hover-compass-spin">
            <circle
              cx="580"
              cy="96"
              r="116"
              stroke="#2835D6"
              strokeOpacity={hovered ? 0.24 : 0.12}
              strokeWidth="1.4"
              strokeDasharray="6 6"
              className="transition-opacity duration-500"
            />
          </g>
          <circle
            cx="580"
            cy="96"
            r={hovered ? 66 : 56}
            fill="#D8F48C"
            fillOpacity={hovered ? 0.55 : 0.35}
            className="transition-all duration-500"
          />
          <circle
            cx="112"
            cy="310"
            r={hovered ? 72 : 62}
            fill="#87CEEB"
            fillOpacity={hovered ? 0.26 : 0.15}
            className="transition-all duration-500"
          />
        </g>

        {/* Layer 2: Interactive Advisory Roadmap Whiteboard */}
        <g ref={boardLayerRef}>
          <rect
            x="44"
            y="48"
            width="632"
            height="220"
            rx="16"
            fill="#FFFFFF"
            stroke={hovered ? '#2835D6' : '#CBD5E1'}
            strokeOpacity={hovered ? 0.42 : 1}
            strokeWidth="1.6"
            className="transition-all duration-500"
          />

          {/* Subtle board header lines */}
          <rect x="70" y="72" width="110" height="7" rx="3.5" fill="#DBEAFE" />
          <rect
            x="190"
            y="72"
            width="54"
            height="7"
            rx="3.5"
            fill={hovered ? '#D8F48C' : '#EFF6FF'}
            className="transition-colors duration-500"
          />
          <circle cx="628" cy="75" r="4" fill="#D8F48C" />
          <circle cx="644" cy="75" r="4" fill="#87CEEB" />

          {/* Flowing Roadmap Connectors */}
          <line
            x1="184"
            y1="154"
            x2="330"
            y2="154"
            stroke="#2835D6"
            strokeOpacity={hovered || activeStage === 1 || activeStage === 2 ? 0.72 : 0.36}
            strokeWidth={hovered || activeStage === 1 || activeStage === 2 ? 2.4 : 1.8}
            strokeDasharray="6 6"
            className="gs-hover-dash-flow transition-all duration-300"
          />
          <line
            x1="390"
            y1="154"
            x2="536"
            y2="154"
            stroke="#2835D6"
            strokeOpacity={hovered || activeStage === 2 || activeStage === 3 ? 0.72 : 0.36}
            strokeWidth={hovered || activeStage === 2 || activeStage === 3 ? 2.4 : 1.8}
            strokeDasharray="6 6"
            className="gs-hover-dash-flow transition-all duration-300"
          />

          {/* Step 01 Node */}
          <g
            onMouseEnter={() => setActiveStage(1)}
            onMouseLeave={() => setActiveStage(null)}
            className="cursor-pointer"
          >
            <circle
              cx="155"
              cy="154"
              r="36"
              fill="#2835D6"
              fillOpacity={activeStage === 1 ? 0.24 : hovered ? 0.14 : 0}
              className="gs-svg-origin-center gs-hover-beacon transition-opacity duration-300"
            />
            <g
              className={`gs-svg-origin-center transition-transform duration-300 ${
                activeStage === 1 ? 'scale-110 -translate-y-1' : 'group-hover:-translate-y-0.5'
              }`}
            >
              <circle cx="155" cy="154" r="28" fill="#2835D6" />
              <text x="155" y="159" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                01
              </text>
            </g>
            <text
              x="155"
              y="206"
              textAnchor="middle"
              fill={activeStage === 1 ? '#2835D6' : '#475569'}
              fontSize="11"
              fontWeight="700"
              className="transition-colors duration-200"
            >
              SHORTLIST
            </text>
          </g>

          {/* Step 02 Node */}
          <g
            onMouseEnter={() => setActiveStage(2)}
            onMouseLeave={() => setActiveStage(null)}
            className="cursor-pointer"
          >
            <circle
              cx="360"
              cy="154"
              r="36"
              fill="#D8F48C"
              fillOpacity={activeStage === 2 ? 0.55 : hovered ? 0.32 : 0}
              className="gs-svg-origin-center gs-hover-beacon transition-opacity duration-300"
            />
            <g
              className={`gs-svg-origin-center transition-transform duration-300 ${
                activeStage === 2 ? 'scale-110 -translate-y-1' : 'group-hover:-translate-y-1'
              }`}
            >
              <circle cx="360" cy="154" r="28" fill="#D8F48C" stroke="#0E1E25" strokeOpacity="0.18" strokeWidth="1.5" />
              <text x="360" y="159" textAnchor="middle" fill="#0E1E25" fontSize="13" fontWeight="700">
                02
              </text>
            </g>
            <text
              x="360"
              y="206"
              textAnchor="middle"
              fill={activeStage === 2 ? '#2835D6' : '#475569'}
              fontSize="11"
              fontWeight="700"
              className="transition-colors duration-200"
            >
              FEE CLARITY
            </text>
          </g>

          {/* Step 03 Node */}
          <g
            onMouseEnter={() => setActiveStage(3)}
            onMouseLeave={() => setActiveStage(null)}
            className="cursor-pointer"
          >
            <circle
              cx="565"
              cy="154"
              r="36"
              fill="#E31B23"
              fillOpacity={activeStage === 3 ? 0.24 : hovered ? 0.14 : 0}
              className="gs-svg-origin-center gs-hover-beacon transition-opacity duration-300"
            />
            <g
              className={`gs-svg-origin-center transition-transform duration-300 ${
                activeStage === 3 ? 'scale-110 -translate-y-1' : 'group-hover:-translate-y-0.5'
              }`}
            >
              <circle cx="565" cy="154" r="28" fill="#E31B23" />
              <text x="565" y="159" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                03
              </text>
            </g>
            <text
              x="565"
              y="206"
              textAnchor="middle"
              fill={activeStage === 3 ? '#E31B23' : '#475569'}
              fontSize="11"
              fontWeight="700"
              className="transition-colors duration-200"
            >
              VISA PREP
            </text>
          </g>
        </g>

        {/* Layer 3: Foreground Counselor & Student Desk Scene */}
        <g ref={deskLayerRef} transform="translate(140, 222)">
          {/* Advisor Silhouette */}
          <g className="gs-hover-talk-bob">
            <circle cx="110" cy="44" r="24" fill="#D8F48C" stroke="#0E1E25" strokeOpacity="0.12" strokeWidth="1.2" />
            <path d="M62 145C62 104 82 80 110 80C138 80 158 104 158 145H62Z" fill="#2835D6" />
          </g>

          {/* Interactive Shared Counseling Laptop */}
          <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <polygon
              points="156,110 214,110 224,145 146,145"
              fill={hovered ? '#EFF6FF' : '#FFFFFF'}
              stroke={hovered ? '#2835D6' : '#CBD5E1'}
              strokeWidth="1.6"
              className="transition-all duration-300"
            />
            <line
              x1="168"
              y1="122"
              x2="202"
              y2="122"
              stroke="#2835D6"
              strokeOpacity={hovered ? 0.75 : 0.25}
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <line
              x1="164"
              y1="131"
              x2="196"
              y2="131"
              stroke="#E31B23"
              strokeOpacity={hovered ? 0.7 : 0.2}
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </g>

          {/* Floating Verified Check Badge Between Advisor & Student */}
          <g className="gs-svg-origin-center gs-hover-float">
            <circle
              cx="220"
              cy="64"
              r={hovered ? 17 : 14}
              fill="#FFFFFF"
              stroke="#2835D6"
              strokeOpacity={hovered ? 0.55 : 0.22}
              strokeWidth="1.5"
              className="transition-all duration-300"
            />
            <path
              d="M213 64.5L218 69.5L228 59.5"
              stroke="#2835D6"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Student Silhouette */}
          <g className="gs-hover-talk-bob-delay">
            <circle cx="330" cy="44" r="24" fill="#87CEEB" stroke="#2835D6" strokeOpacity="0.18" strokeWidth="1.2" />
            <path d="M282 145C282 104 302 80 330 80C358 80 378 104 378 145H282Z" fill="#3B82F6" />
          </g>

          {/* Desk Surface */}
          <rect x="20" y="145" width="400" height="14" rx="5" fill="#CBD5E1" />
        </g>
      </svg>

      {/* Top Subtle Status Strip */}
      <div className="relative z-10 px-5 py-3 flex items-center justify-between gap-2 text-[11px] font-bold text-[#0E1E25] border-b border-slate-200/80 bg-white/85 backdrop-blur-xs">
        <span className="inline-flex items-center gap-2 tracking-wider uppercase text-[#2835D6]">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              hovered ? 'bg-[#E31B23] animate-pulse' : 'bg-[#2835D6]'
            }`}
            aria-hidden="true"
          />
          <span>One-on-One Advisory Desk</span>
        </span>
        <span className="text-slate-600">3-Stage Readiness</span>
      </div>

      {/* Bottom Interactive Stage Overlay */}
      <div className="relative z-10 p-5 md:p-6 bg-gradient-to-t from-white via-white/95 to-transparent text-[#0E1E25] space-y-3">
        <div>
          <p className="text-xs text-[#2835D6] font-bold tracking-wide uppercase">
            {currentStageMeta ? `Stage ${currentStageMeta.code} · ${currentStageMeta.shortLabel}` : 'Student-First Counseling'}
          </p>
          <p className="text-sm sm:text-base font-bold mt-0.5">
            {currentStageMeta
              ? currentStageMeta.detail
              : 'Verified Shortlists, Transparent Fee Breakdowns & Mock Visa Preparation'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-200">
          {COUNSELING_STAGES.map((stage) => {
            const isActive = activeStage === stage.id;
            return (
              <div
                key={stage.id}
                onMouseEnter={() => setActiveStage(stage.id)}
                onMouseLeave={() => setActiveStage(null)}
                className={`rounded-xl px-2.5 py-1.5 transition-all duration-200 ${
                  isActive ? 'bg-[#D8F48C]/55 -translate-y-0.5' : 'hover:bg-[#F5F9E8]'
                }`}
              >
                <p className="text-[10px] font-mono font-bold text-[#2835D6]">STAGE {stage.code}</p>
                <p className="text-xs font-bold text-[#0E1E25] truncate mt-0.5">{stage.shortLabel}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const DestinationArtwork: React.FC<{
  slug: string;
  className?: string;
}> = ({ slug, className = 'h-48' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sunLayerRef = useRef<SVGGElement>(null);
  const sailLayerRef = useRef<SVGGElement>(null);
  const landmarkLayerRef = useRef<SVGGElement>(null);

  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const animateParallax = () => {
      const dx = targetOffset.current.x - currentOffset.current.x;
      const dy = targetOffset.current.y - currentOffset.current.y;

      currentOffset.current.x += dx * 0.12;
      currentOffset.current.y += dy * 0.12;

      const cx = currentOffset.current.x;
      const cy = currentOffset.current.y;

      if (sunLayerRef.current) {
        sunLayerRef.current.setAttribute(
          'transform',
          `translate(${(-cx * 6).toFixed(2)}, ${(-cy * 4).toFixed(2)})`
        );
      }
      if (sailLayerRef.current) {
        sailLayerRef.current.setAttribute(
          'transform',
          `translate(${(cx * 5).toFixed(2)}, ${(cy * 3).toFixed(2)})`
        );
      }
      if (landmarkLayerRef.current) {
        landmarkLayerRef.current.setAttribute(
          'transform',
          `translate(${(cx * 9).toFixed(2)}, ${(cy * 4).toFixed(2)})`
        );
      }

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        rafRef.current = window.requestAnimationFrame(animateParallax);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animateParallax);
      }
    };

    const node = containerRef.current;
    if (!node) return;

    const host = node.closest<HTMLElement>('article, .gs-artwork-card') ?? node;

    const handleMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetOffset.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
      startLoop();
    };

    const handleLeave = () => {
      targetOffset.current = { x: 0, y: 0 };
      startLoop();
    };

    host.addEventListener('mousemove', handleMove);
    host.addEventListener('mouseleave', handleLeave);

    return () => {
      host.removeEventListener('mousemove', handleMove);
      host.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const renderLandmark = () => {
    switch (slug) {
      case 'united-kingdom':
        return (
          <g>
            {/* St. Paul's Dome */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <path
                d="M90 155C90 118 122 92 160 92C198 92 230 118 230 155H90Z"
                fill="#2835D6"
                fillOpacity="0.85"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="transition-all duration-500 group-hover:fill-[#1E28B5]"
              />
              <rect
                x="78"
                y="155"
                width="164"
                height="45"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.2"
              />
              {[100, 128, 156, 184, 212].map((wx) => (
                <rect
                  key={wx}
                  x={wx}
                  y="165"
                  width="8"
                  height="24"
                  rx="4"
                  fill="#DBEAFE"
                  className="transition-colors duration-500 group-hover:fill-[#D8F48C]"
                />
              ))}
            </g>
            {/* Big Ben Clock Tower */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <rect x="280" y="58" width="42" height="142" fill="#2835D6" stroke="#FFFFFF" strokeWidth="1.5" />
              <polygon points="301,24 278,58 324,58" fill="#E31B23" />
              <circle
                cx="301"
                cy="86"
                r="14"
                fill="#D8F48C"
                fillOpacity="0.35"
                className="gs-svg-origin-center gs-hover-beacon"
              />
              <circle cx="301" cy="86" r="11" fill="#D8F48C" stroke="#FFFFFF" strokeWidth="1.2" />
              {/* Clock hands rotating on hover */}
              <g className="gs-svg-origin-center transition-transform duration-700 ease-out group-hover:rotate-90">
                <line x1="301" y1="86" x2="301" y2="79" stroke="#0E1E25" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="301" y1="86" x2="307" y2="86" stroke="#E31B23" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>
          </g>
        );
      case 'australia':
        return (
          <g>
            {/* Harbour Bridge Arch */}
            <path
              d="M40 190C95 130 175 130 230 190"
              stroke="#2835D6"
              strokeOpacity="0.5"
              strokeWidth="2.5"
              fill="none"
              className="transition-all duration-500 group-hover:stroke-[#1E28B5]"
            />
            <path
              d="M65 190C105 148 165 148 205 190"
              stroke="#87CEEB"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              fill="none"
            />
            {/* Opera House Billowing Sails */}
            <g className="gs-svg-origin-center gs-hover-sail-sway">
              <path
                d="M210 195C218 130 250 96 285 88C276 135 270 168 265 195H210Z"
                fill="#FFFFFF"
                stroke="#2835D6"
                strokeWidth="1.5"
                className="transition-transform duration-500 group-hover:-translate-y-1.5"
              />
              <path
                d="M252 195C262 140 292 110 325 104C316 144 308 172 302 195H252Z"
                fill="#87CEEB"
                stroke="#2835D6"
                strokeWidth="1.5"
                className="transition-transform duration-500 group-hover:-translate-y-2"
              />
              <path
                d="M294 195C302 155 324 132 348 128C342 156 336 178 332 195H294Z"
                fill="#D8F48C"
                stroke="#2835D6"
                strokeWidth="1.2"
                className="transition-transform duration-500 group-hover:-translate-y-2.5"
              />
            </g>
          </g>
        );
      case 'germany':
        return (
          <g>
            {/* Brandenburg Gate */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <rect
                x="75"
                y="102"
                width="210"
                height="14"
                fill="#D8F48C"
                stroke="#2835D6"
                strokeWidth="1.2"
                className="transition-transform duration-500 group-hover:-translate-y-1"
              />
              <rect
                x="95"
                y="84"
                width="170"
                height="18"
                fill="#2835D6"
                className="transition-transform duration-500 group-hover:-translate-y-1.5"
              />
              <rect x="166" y="70" width="28" height="14" rx="2" fill="#E31B23" className="transition-transform duration-500 group-hover:-translate-y-2" />
              {[92, 132, 172, 212, 252].map((cx) => (
                <rect
                  key={cx}
                  x={cx}
                  y="116"
                  width="14"
                  height="84"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1"
                  className="transition-colors duration-500 group-hover:stroke-[#2835D6]"
                />
              ))}
            </g>
            {/* Spinning Engineering Compass Ring */}
            <g className="gs-svg-origin-center gs-hover-compass-spin">
              <circle
                cx="332"
                cy="140"
                r="34"
                stroke="#2835D6"
                strokeOpacity="0.5"
                strokeWidth="1.6"
                strokeDasharray="5 5"
              />
              <circle cx="332" cy="140" r="18" stroke="#87CEEB" strokeWidth="1.5" strokeDasharray="8 6" />
            </g>
            <circle cx="332" cy="140" r="4" fill="#E31B23" />
          </g>
        );
      case 'dubai-uae':
        return (
          <g>
            {/* Burj Khalifa */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <circle
                cx="150"
                cy="24"
                r="9"
                fill="#E31B23"
                fillOpacity="0.28"
                className="gs-svg-origin-center gs-hover-beacon"
              />
              <circle cx="150" cy="24" r="3" fill="#E31B23" />
              <polygon points="150,24 138,195 162,195" fill="#2835D6" />
              <rect x="126" y="95" width="48" height="100" fill="#87CEEB" stroke="#2835D6" strokeWidth="1.2" />
              <rect x="112" y="135" width="76" height="60" fill="#FFFFFF" stroke="#2835D6" strokeWidth="1.2" />
            </g>
            {/* Museum of the Future floating torus */}
            <g className="gs-svg-origin-center gs-hover-float">
              <ellipse
                cx="285"
                cy="148"
                rx="46"
                ry="30"
                stroke="#2835D6"
                strokeWidth="3"
                fill="#FFFFFF"
                className="transition-all duration-500 group-hover:stroke-[#1E28B5]"
              />
              <ellipse
                cx="285"
                cy="148"
                rx="26"
                ry="15"
                stroke="#87CEEB"
                strokeWidth="2"
                fill="#EFF6FF"
                className="transition-colors duration-500 group-hover:fill-[#D8F48C]/55"
              />
            </g>
          </g>
        );
      case 'france':
        return (
          <g>
            {/* Eiffel Tower with pulsing top beacon */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <circle
                cx="145"
                cy="32"
                r="10"
                fill="#E31B23"
                fillOpacity="0.3"
                className="gs-svg-origin-center gs-hover-beacon"
              />
              <circle cx="145" cy="32" r="3.2" fill="#E31B23" />
              <path d="M145 32L110 195H132L145 140L158 195H180L145 32Z" fill="#2835D6" />
              <line x1="127" y1="122" x2="163" y2="122" stroke="#D8F48C" strokeWidth="2.4" />
              <line x1="134" y1="88" x2="156" y2="88" stroke="#FFFFFF" strokeWidth="1.8" />
            </g>
            {/* Grand Palais / Panthéon Dome */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <path
                d="M235 155C235 122 262 98 295 98C328 98 355 122 355 155H235Z"
                fill="#87CEEB"
                stroke="#2835D6"
                strokeWidth="1.4"
                className="transition-colors duration-500 group-hover:fill-[#D8F48C]/75"
              />
              <rect x="225" y="155" width="140" height="40" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            </g>
          </g>
        );
      case 'south-korea':
      default:
        return (
          <g>
            {/* Gyeongbokgung Hanok Palace */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <path d="M68 138C115 118 175 118 222 138L206 154H84L68 138Z" fill="#2835D6" />
              <rect x="92" y="154" width="106" height="42" fill="#FFFFFF" stroke="#2835D6" strokeWidth="1.2" />
              <rect
                x="133"
                y="166"
                width="24"
                height="30"
                rx="12"
                fill="#DBEAFE"
                className="transition-colors duration-500 group-hover:fill-[#D8F48C]"
              />
            </g>
            {/* N Seoul Tower with pulsing broadcast beacon */}
            <g className="transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <circle
                cx="296"
                cy="22"
                r="10"
                fill="#E31B23"
                fillOpacity="0.32"
                className="gs-svg-origin-center gs-hover-beacon"
              />
              <circle cx="296" cy="22" r="3.2" fill="#E31B23" />
              <line x1="296" y1="22" x2="296" y2="46" stroke="#2835D6" strokeWidth="2" />
              <rect x="288" y="46" width="16" height="150" fill="#87CEEB" stroke="#2835D6" strokeWidth="1.2" />
              <rect
                x="274"
                y="76"
                width="44"
                height="18"
                rx="4"
                fill="#E31B23"
                className="transition-transform duration-500 group-hover:scale-x-105 gs-svg-origin-center"
              />
            </g>
          </g>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#EFF6FF] border-b border-slate-100 ${className}`}
    >
      <svg
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-light-${slug}`} x1="0" y1="0" x2="420" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#DBEAFE" />
          </linearGradient>
        </defs>

        <rect width="420" height="220" fill={`url(#grad-light-${slug})`} />

        {/* Parallax Sun Halo & Subtle Orbit Ring */}
        <g ref={sunLayerRef}>
          <g className="gs-svg-origin-center gs-hover-compass-spin">
            <circle
              cx="350"
              cy="54"
              r="76"
              stroke="#2835D6"
              strokeOpacity="0.16"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </g>
          <circle
            cx="350"
            cy="54"
            r="62"
            fill="#D8F48C"
            fillOpacity="0.48"
            className="gs-svg-origin-center transition-all duration-500 ease-out group-hover:scale-110 group-hover:fill-[#D8F48C]"
          />
        </g>

        {/* Parallax Swelling Background Sail */}
        <g ref={sailLayerRef}>
          <g className="gs-svg-origin-center gs-hover-sail-sway">
            <path
              d="M340 195C360 135 375 88 390 52C405 100 410 148 398 195H340Z"
              fill="#87CEEB"
              fillOpacity="0.38"
              className="transition-all duration-500 group-hover:fill-[#60B6E5]"
            />
          </g>
        </g>

        {/* Parallax Country Landmark */}
        <g ref={landmarkLayerRef}>{renderLandmark()}</g>

        {/* Drifting Horizon Waterline */}
        <path d="M0 195H420V220H0V195Z" fill="#F8FAFC" />
        <g className="gs-hover-wave-drift">
          <path
            d="M-24 195C130 184 280 206 444 192"
            stroke="#2835D6"
            strokeOpacity="0.35"
            strokeWidth="1.8"
            className="transition-colors duration-300 group-hover:stroke-[#2835D6]"
          />
        </g>
        <g className="gs-hover-wave-drift-slow">
          <path
            d="M-24 207C150 199 290 215 444 204"
            stroke="#87CEEB"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        </g>
      </svg>
    </div>
  );
};
