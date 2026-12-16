/**
 * Hand-built SVG illustration for the homepage hero.
 * Shows a website build, cloud infrastructure, a security shield, an
 * automation workflow and the connections between them.
 */
export function HeroIllustration() {
  const F = "var(--font-sans)";
  return (
    <svg
      viewBox="0 0 560 500"
      role="img"
      aria-labelledby="hero-ill-title hero-ill-desc"
      className="h-auto w-full"
    >
      <title id="hero-ill-title">Connected technology environment</title>
      <desc id="hero-ill-desc">
        Web and mobile apps, Generative AI, cloud servers, security and automated workflows connected in one business system.
      </desc>
      <defs>
        <linearGradient id="g-royal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1748D8" />
          <stop offset="1" stopColor="#286BFF" />
        </linearGradient>
        <linearGradient id="g-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#286BFF" />
          <stop offset="1" stopColor="#21B9E8" />
        </linearGradient>
        <linearGradient id="g-navy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B2463" />
          <stop offset="1" stopColor="#071B4B" />
        </linearGradient>
        <radialGradient id="g-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#286BFF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#286BFF" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#071B4B" floodOpacity="0.14" />
        </filter>
        <filter id="shadow-sm" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#071B4B" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* ambient */}
      <circle cx="290" cy="250" r="230" fill="url(#g-glow)" />
      <circle cx="290" cy="250" r="196" fill="none" stroke="#1748D8" strokeOpacity="0.08" />
      <circle cx="290" cy="250" r="150" fill="none" stroke="#1748D8" strokeOpacity="0.08" strokeDasharray="3 6" />

      {/* connectors */}
      <g fill="none" stroke="#286BFF" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 8" className="animate-dash">
        <path d="M150 360 C 150 300, 200 300, 220 300" />
        <path d="M415 140 C 470 140, 470 190, 440 210" />
        <path d="M400 345 C 440 345, 470 330, 480 300" />
        <path d="M200 105 C 200 80, 230 70, 260 70" />
      </g>

      {/* Cloud infrastructure (back) */}
      <g filter="url(#shadow)">
        <path
          d="M330 196 h134 a46 46 0 0 0 4 -91.8 a62 62 0 0 0 -118 -14 a40 40 0 0 0 -20 105.8 z"
          fill="url(#g-navy)"
        />
      </g>
      <g transform="translate(360 112)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 24})`}>
            <rect width="92" height="18" rx="4" fill="#fff" fillOpacity="0.08" stroke="#fff" strokeOpacity="0.18" />
            <circle cx="10" cy="9" r="2.6" fill={i === 1 ? "#21B9E8" : "#4ADE80"} />
            <rect x="20" y="7" width="36" height="4" rx="2" fill="#fff" fillOpacity="0.35" />
            <rect x="66" y="6" width="18" height="6" rx="3" fill="#fff" fillOpacity="0.15" />
          </g>
        ))}
      </g>
      <text x="340" y="96" fill="#fff" fontFamily={F} fontSize="10.5" fontWeight="700" letterSpacing="1.2" opacity="0.7">
        MULTI-CLOUD
      </text>

      {/* Website / browser window (front, center) */}
      <g filter="url(#shadow)" className="animate-float" style={{ animationDelay: "-2s" }}>
        <rect x="110" y="150" width="300" height="200" rx="16" fill="#fff" stroke="#E3E8F1" />
        <path d="M110 166 a16 16 0 0 1 16 -16 h268 a16 16 0 0 1 16 16 v14 h-300 z" fill="#F5F7FA" />
        <circle cx="128" cy="165" r="4" fill="#FF6B6B" opacity="0.8" />
        <circle cx="141" cy="165" r="4" fill="#FBBF24" opacity="0.8" />
        <circle cx="154" cy="165" r="4" fill="#34D399" opacity="0.8" />
        <rect x="176" y="159" width="150" height="12" rx="6" fill="#fff" stroke="#E3E8F1" />
        <rect x="184" y="163" width="60" height="4" rx="2" fill="#C9D3E6" />
        {/* page content */}
        <rect x="130" y="198" width="118" height="10" rx="5" fill="#071B4B" />
        <rect x="130" y="214" width="88" height="10" rx="5" fill="url(#g-royal)" />
        <rect x="130" y="234" width="126" height="5" rx="2.5" fill="#C9D3E6" />
        <rect x="130" y="244" width="104" height="5" rx="2.5" fill="#C9D3E6" />
        <rect x="130" y="260" width="56" height="18" rx="6" fill="url(#g-royal)" />
        <rect x="192" y="260" width="50" height="18" rx="6" fill="#fff" stroke="#C9D3E6" />
        <rect x="272" y="196" width="118" height="84" rx="12" fill="#EEF3FF" />
        <path d="M290 262 l22 -26 l16 16 l12 -12 l26 22 z" fill="url(#g-cyan)" opacity="0.85" />
        <circle cx="300" cy="216" r="8" fill="#286BFF" opacity="0.5" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${130 + i * 89} 296)`}>
            <rect width="82" height="38" rx="8" fill="#fff" stroke="#E3E8F1" />
            <rect x="9" y="9" width="12" height="12" rx="3" fill={i === 1 ? "#21B9E8" : "#1748D8"} opacity="0.9" />
            <rect x="27" y="11" width="44" height="4" rx="2" fill="#071B4B" opacity="0.7" />
            <rect x="9" y="27" width="62" height="3" rx="1.5" fill="#C9D3E6" />
          </g>
        ))}
        {/* code tag */}
        <g transform="translate(378 322)">
          <rect width="54" height="28" rx="8" fill="url(#g-navy)" />
          <text x="27" y="19" textAnchor="middle" fill="#21B9E8" fontFamily="ui-monospace, monospace" fontSize="12" fontWeight="700">
            {"</>"}
          </text>
        </g>
      </g>

      {/* Security shield card */}
      <g filter="url(#shadow-sm)" className="animate-float" style={{ animationDelay: "-4s" }}>
        <rect x="40" y="350" width="180" height="96" rx="16" fill="#fff" stroke="#E3E8F1" />
        <path d="M80 370 l22 8 v16 c0 15 -10 24 -22 29 c-12 -5 -22 -14 -22 -29 v-16 z" fill="url(#g-royal)" />
        <path d="M71 397 l6 6 l12 -13" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="114" y="386" fill="#071B4B" fontFamily={F} fontSize="13" fontWeight="700">Security</text>
        <text x="114" y="402" fill="#4A5873" fontFamily={F} fontSize="10.5">Hardened · Patched</text>
        <rect x="114" y="414" width="88" height="6" rx="3" fill="#EEF3FF" />
        <rect x="114" y="414" width="66" height="6" rx="3" fill="url(#g-cyan)" />
      </g>

      {/* Automation workflow card */}
      <g filter="url(#shadow-sm)" className="animate-float">
        <rect x="372" y="236" width="164" height="110" rx="16" fill="#fff" stroke="#E3E8F1" />
        <text x="390" y="262" fill="#071B4B" fontFamily={F} fontSize="13" fontWeight="700">Automation</text>
        <g fill="none" stroke="#C9D3E6" strokeWidth="2">
          <path d="M404 300 h30" />
          <path d="M462 300 h30" />
        </g>
        <circle cx="398" cy="300" r="12" fill="#EEF3FF" stroke="#1748D8" strokeWidth="2" />
        <rect x="434" y="288" width="28" height="24" rx="7" fill="url(#g-royal)" />
        <path d="M443 300 l4 4 l7 -8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="504" cy="300" r="12" fill="url(#g-cyan)" />
        <path d="M499 300 h10 m-4 -4 l4 4 l-4 4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <rect x="390" y="324" width="56" height="5" rx="2.5" fill="#C9D3E6" />
        <rect x="452" y="324" width="34" height="5" rx="2.5" fill="#C9D3E6" />
      </g>

      {/* Email / collaboration chip */}
      <g filter="url(#shadow-sm)">
        <rect x="188" y="44" width="150" height="50" rx="14" fill="#fff" stroke="#E3E8F1" />
        <rect x="200" y="56" width="26" height="26" rx="8" fill="#EEF3FF" />
        <path d="M206 64 h14 v10 h-14 z M206 64 l7 6 l7 -6" fill="none" stroke="#1748D8" strokeWidth="1.8" strokeLinejoin="round" />
        <text x="236" y="67" fill="#071B4B" fontFamily={F} fontSize="11.5" fontWeight="700">Business Email</text>
        <text x="236" y="81" fill="#4A5873" fontFamily={F} fontSize="9.5">SPF · DKIM · DMARC</text>
      </g>

      {/* Monitoring chip */}
      <g filter="url(#shadow-sm)">
        <rect x="56" y="104" width="128" height="50" rx="14" fill="#fff" stroke="#E3E8F1" />
        <path d="M70 136 l12 0 l6 -12 l8 20 l6 -10 l10 0" fill="none" stroke="#21B9E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="122" y="126" fill="#071B4B" fontFamily={F} fontSize="11" fontWeight="700">Monitoring</text>
        <circle cx="127" cy="139" r="3" fill="#4ADE80" />
        <text x="134" y="142" fill="#4A5873" fontFamily={F} fontSize="9.5">Healthy</text>
      </g>

      {/* nodes */}
      {[
        [220, 300],
        [440, 210],
        [480, 300],
        [260, 70],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#fff" stroke="#286BFF" strokeWidth="2" />
      ))}
      <g transform="translate(206 21)">
        <g aria-hidden className="animate-float" style={{ animationDelay: "-1s" }}>
          <rect x="32" y="360" width="110" height="68" rx="14" fill="#fff" stroke="#E3E8F1" />
          <rect x="45" y="375" width="18" height="32" rx="4" fill="#EEF3FF" stroke="#1748D8" strokeWidth="2" />
          <path d="M51 401h6" stroke="#1748D8" strokeWidth="2" strokeLinecap="round" />
          <text x="72" y="389" fontFamily={F} fontSize="12" fontWeight="700" fill="#071B4B">Mobile</text>
          <text x="72" y="405" fontFamily={F} fontSize="11" fill="#4A5873">Apps</text>
        </g>
      </g>
      <g aria-hidden>
        <path d="M420 374v-24M293 381v-31" stroke="#286BFF" strokeDasharray="4 7" strokeWidth="2" fill="none" />
        <rect x="374" y="374" width="154" height="54" rx="14" fill="#071B4B" />
        <path d="M395 386l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#21B9E8" />
        <text x="415" y="405" fontFamily={F} fontSize="13" fontWeight="700" fill="#fff">Generative AI</text>
      </g>
    </svg>
  );
}
