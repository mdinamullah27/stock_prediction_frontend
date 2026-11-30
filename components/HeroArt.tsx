export function HeroArt() {
  return (
    <svg
      viewBox="0 0 420 360"
      role="img"
      aria-label="Illustration of a brain with a heartbeat line"
    >
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eaf2fd" />
          <stop offset="1" stopColor="#e3f5f2" />
        </linearGradient>
        <linearGradient id="brainL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f93dd" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="brainR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#0b1a2e" floodOpacity="0.12" />
        </filter>
      </defs>

      <circle cx="210" cy="176" r="158" fill="url(#bg)" />
      <circle cx="210" cy="176" r="158" fill="none" stroke="#d4e4f5" strokeWidth="2" />

      {/* brain halves */}
      <g filter="url(#soft)">
        <path
          d="M162 74c-27 0-48 20-50 46-18 8-30 25-30 46 0 16 8 31 19 40-3 8-4 15-4 23 0 29 25 52 56 52h17V74h-8Z"
          fill="url(#brainL)"
        />
        <path
          d="M258 74c27 0 48 20 50 46 18 8 30 25 30 46 0 16-8 31-19 40 3 8 4 15 4 23 0 29-25 52-56 52h-17V74h8Z"
          fill="url(#brainR)"
        />
      </g>
      <path d="M210 74v247" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      <path
        d="M174 126c12 6 22 6 34 0M174 172c14 8 26 8 40 0M174 220c12 6 22 6 34 0"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.65"
      />
      <path
        d="M246 126c-12 6-22 6-34 0M246 172c-14 8-26 8-40 0M246 220c-12 6-22 6-34 0"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.65"
      />

      {/* heartbeat band */}
      <path
        d="M54 306h64l17-28 24 58 23-44 15 14h52"
        fill="none"
        stroke="#dc2626"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />

      <circle cx="344" cy="96" r="8" fill="#2563eb" opacity="0.3" />
      <circle cx="80" cy="116" r="6" fill="#0d9488" opacity="0.4" />
      <circle cx="330" cy="242" r="10" fill="#2563eb" opacity="0.18" />
    </svg>
  );
}
