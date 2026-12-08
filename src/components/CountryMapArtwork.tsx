import React from 'react';

interface CountryMapArtworkProps {
  slug: string;
}

/**
 * Minimal architectural SVG country silhouettes styled to match Gradsail Global's
 * light white, warm neutral (#F8F8F6), lime (#D8F48C), charcoal (#0E1E25), and cobalt (#2835D6) aesthetic.
 */
export const CountryMapArtwork: React.FC<CountryMapArtworkProps> = ({ slug }) => {
  const renderCountrySilhouette = () => {
    const landClass =
      'fill-[#EBF8C6] group-hover:fill-[#D8F48C] stroke-[#0E1E25] transition-colors duration-300';

    switch (slug) {
      case 'united-kingdom':
        return (
          <g transform="translate(0, -6)">
            {/* Great Britain */}
            <path
              d="M111 18 C117 19 123 24 123 31 C123 36 118 41 120 46 C123 53 132 58 134 66 C136 73 132 78 136 84 C140 89 146 93 144 100 C142 106 134 109 125 110 C116 111 107 114 98 113 C95 112 96 108 100 105 C105 102 107 98 104 93 C101 88 104 83 107 79 C104 74 100 68 101 61 C102 55 106 50 103 44 C100 37 103 24 111 18 Z"
              className={landClass}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Northern Ireland */}
            <path
              d="M84 56 C89 54 94 57 94 62 C94 67 89 70 84 69 C80 68 79 60 84 56 Z"
              className={landClass}
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Minimal London hub marker */}
            <circle cx="131" cy="99" r="6" fill="#2835D6" fillOpacity="0.14" />
            <circle cx="131" cy="99" r="2.6" fill="#2835D6" />
          </g>
        );

      case 'australia':
        return (
          <g transform="translate(0, -5)">
            {/* Mainland Australia */}
            <path
              d="M64 60 C72 48 84 44 96 42 C104 40 109 30 117 30 C123 30 124 41 131 41 C138 41 142 29 147 32 C153 36 159 50 165 63 C170 74 168 89 158 98 C150 105 140 105 133 98 C126 91 116 89 104 90 C92 91 80 95 69 91 C59 87 57 71 64 60 Z"
              className={landClass}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Tasmania */}
            <path
              d="M142 108 C147 107 151 108 150 113 C149 116 144 116 142 113 Z"
              className={landClass}
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Minimal Sydney hub marker */}
            <circle cx="158" cy="88" r="6" fill="#2835D6" fillOpacity="0.14" />
            <circle cx="158" cy="88" r="2.6" fill="#2835D6" />
          </g>
        );

      case 'germany':
        return (
          <g transform="translate(0, -6)">
            {/* Germany */}
            <path
              d="M107 18 C115 19 121 25 130 26 C138 27 143 32 145 41 C147 50 144 59 149 67 C154 74 150 83 144 89 C140 94 143 103 138 109 C132 114 121 114 111 113 C101 112 91 113 86 107 C82 102 85 93 82 85 C79 77 77 69 80 60 C83 51 82 42 89 35 C95 29 99 17 107 18 Z"
              className={landClass}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Minimal Berlin hub marker */}
            <circle cx="131" cy="48" r="6" fill="#2835D6" fillOpacity="0.14" />
            <circle cx="131" cy="48" r="2.6" fill="#2835D6" />
          </g>
        );

      case 'dubai-uae':
        return (
          <g transform="translate(0, -4)">
            {/* United Arab Emirates */}
            <path
              d="M54 91 C58 82 65 77 75 76 C89 75 103 68 117 60 C131 52 146 42 159 33 C165 29 170 30 170 37 C170 46 167 56 163 63 C158 68 155 71 155 80 C155 89 152 96 143 97 C124 99 98 101 74 101 C62 101 51 98 54 91 Z"
              className={landClass}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Minimal Dubai hub marker */}
            <circle cx="143" cy="51" r="6" fill="#2835D6" fillOpacity="0.14" />
            <circle cx="143" cy="51" r="2.6" fill="#2835D6" />
          </g>
        );

      case 'france':
        return (
          <g transform="translate(0, -6)">
            {/* Metropolitan France */}
            <path
              d="M111 21 C122 25 135 33 148 41 C154 45 153 54 149 62 C146 69 151 77 151 85 C151 94 143 102 133 105 C124 108 116 105 107 109 C98 113 88 111 82 104 C79 98 83 89 81 81 C78 72 68 65 65 56 C63 49 71 45 81 44 C91 43 97 34 103 26 C105 22 108 20 111 21 Z"
              className={landClass}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Corsica */}
            <path
              d="M161 95 C164 96 166 101 165 107 C164 111 161 112 159 108 C158 104 158 96 161 95 Z"
              className={landClass}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            {/* Minimal Paris hub marker */}
            <circle cx="112" cy="48" r="6" fill="#2835D6" fillOpacity="0.14" />
            <circle cx="112" cy="48" r="2.6" fill="#2835D6" />
          </g>
        );

      case 'south-korea':
      default:
        return (
          <g transform="translate(0, -6)">
            {/* South Korea */}
            <path
              d="M94 25 C104 22 115 23 123 29 C132 37 139 51 142 66 C144 79 140 92 132 99 C123 106 111 107 99 105 C91 103 87 95 89 86 C91 78 93 70 89 62 C85 53 84 44 88 35 C90 30 91 26 94 25 Z"
              className={landClass}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Jeju Island */}
            <ellipse
              cx="102"
              cy="115"
              rx="8.5"
              ry="3.6"
              className={landClass}
              strokeWidth="1.3"
            />
            {/* Minimal Seoul hub marker */}
            <circle cx="105" cy="44" r="6" fill="#2835D6" fillOpacity="0.14" />
            <circle cx="105" cy="44" r="2.6" fill="#2835D6" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 220 156"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      {/* Crisp warm-white paper background matching site surface */}
      <rect width="220" height="156" fill="#FAFAF8" />

      {/* Whisper-subtle minimal compass ring */}
      <circle
        cx="112"
        cy="66"
        r="54"
        stroke="#0E1E25"
        strokeOpacity="0.06"
        strokeWidth="1"
      />
      <circle
        cx="112"
        cy="66"
        r="34"
        stroke="#0E1E25"
        strokeOpacity="0.045"
        strokeWidth="1"
        strokeDasharray="2 4"
      />

      {renderCountrySilhouette()}
    </svg>
  );
};
